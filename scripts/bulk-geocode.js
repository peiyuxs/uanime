#!/usr/bin/env node
/**
 * Bulk geocode script
 * Usage: node scripts/bulk-geocode.js
 * Reads the sheet CSV (you can set SHEET_ID and GID in env or edit constants below),
 * geocodes missing lat/lng using Google (if GOOGLE_GEOCODING_KEY env var present)
 * otherwise uses Nominatim politely. Results are cached to data/geocode-cache.json
 * and written to data/geocoded-events.json
 */

const fs = require('fs');
const path = require('path');

const SHEET_ID = process.env.GOOGLE_SHEET_ID || '1QUEuL86soUeJThQMXzJAnPK3mRlesp14m8a-KApIl6Y';
const GID = process.env.GOOGLE_SHEET_GID || '1173785481';
const CACHE_PATH = path.join(process.cwd(), 'data', 'geocode-cache.json');
const OUT_PATH = path.join(process.cwd(), 'data', 'geocoded-events.json');

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

function parseCSV(text) {
  const rows = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') { if (inQ && text[i+1] === '"') { cur += '"'; i++; } else { inQ = !inQ; } continue; }
    if (ch === '\n' && !inQ) { rows.push(cur); cur = ''; continue; }
    cur += ch;
  }
  if (cur.length) rows.push(cur);
  return rows.map((r) => {
    const cols = [];
    let cell = '';
    let q = false;
    for (let i = 0; i < r.length; i++) {
      const ch = r[i];
      if (ch === '"') { if (q && r[i+1] === '"') { cell += '"'; i++; } else { q = !q; } continue; }
      if (ch === ',' && !q) { cols.push(cell); cell = ''; continue; }
      cell += ch;
    }
    cols.push(cell);
    return cols;
  });
}

async function ensureCache() {
  try { await fs.promises.mkdir(path.dirname(CACHE_PATH), { recursive: true }); } catch (e) {}
  try { const raw = await fs.promises.readFile(CACHE_PATH, 'utf8'); return JSON.parse(raw || '{}'); } catch (e) { return {}; }
}

async function saveCache(cache) { try { await fs.promises.writeFile(CACHE_PATH, JSON.stringify(cache, null, 2), 'utf8'); } catch (e) {} }

async function geocodeWithGoogle(query, key) {
  const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(query)}&components=country:SG&key=${key}`;
  const r = await fetch(url);
  if (!r.ok) return null;
  const j = await r.json();
  if (!j.results || j.results.length === 0) return null;
  const loc = j.results[0].geometry.location;
  return { lat: Number(loc.lat), lng: Number(loc.lng) };
}

async function geocodeWithNominatim(query) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=sg&q=${encodeURIComponent(query)}`;
  const r = await fetch(url, { headers: { 'User-Agent': 'uanime-hackathon/1.0 (contact: none)' } });
  if (!r.ok) return null;
  const j = await r.json();
  if (!Array.isArray(j) || j.length === 0) return null;
  return { lat: Number(j[0].lat), lng: Number(j[0].lon) };
}

async function main() {
  console.log('Bulk geocode starting...');
  const GOOGLE_KEY = process.env.GOOGLE_GEOCODING_KEY || process.env.GOOGLE_MAPS_API_KEY || '';
  const cache = await ensureCache();

  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${GID}`;
  console.log('Fetching sheet', url);
  const res = await fetch(url);
  if (!res.ok) { console.error('Failed to fetch sheet', res.status); process.exit(1); }
  const text = await res.text();
  const parsed = parseCSV(text);
  if (!parsed || parsed.length < 2) { console.error('No rows'); process.exit(1); }
  const headers = parsed[0].map(h=>h.trim());
  const rows = parsed.slice(1).map(r=>{ const o={}; for (let i=0;i<headers.length;i++) o[headers[i]||`col_${i}`]=''+(r[i]||''); return o; });

  const out = [];
  for (let i=0;i<rows.length;i++) {
    const row = rows[i];
    // try existing lat/lng
    const keys = Object.keys(row).reduce((acc,k)=>{ acc[k.toLowerCase()]=row[k]; return acc; },{});
    const latCandidates=['lat','latitude','latitude_deg','lat_deg'];
    const lngCandidates=['lng','lon','longitude','long','lng_deg'];
    let lat=null,lng=null;
    for (const k of latCandidates) if (keys[k]) { const v=parseFloat(keys[k].replace(/[^0-9eE+\-.]/g,'')); if (!Number.isNaN(v)){ lat=v; break; }}
    for (const k of lngCandidates) if (keys[k]) { const v=parseFloat(keys[k].replace(/[^0-9eE+\-.]/g,'')); if (!Number.isNaN(v)){ lng=v; break; }}
    if (lat!==null && lng!==null) { out.push({...row, lat, lng}); continue; }

    // pick place string
    const prefer=['location','venue','address','place','title','event','location name','google map','map'];
    let place='';
    for (const p of prefer) {
      const k = Object.keys(row).find(kk=>kk.toLowerCase().includes(p));
      if (k && row[k] && row[k].length>2) { place=row[k]; break; }
    }
    if (!place) {
      // fallback: any longer field
      const k = Object.keys(row).find(kk=>row[kk] && row[kk].length>4);
      if (k) place = row[k];
    }
    if (!place) { out.push({...row}); continue; }

    const key = place.trim();
    if (cache[key]) { out.push({...row, lat: cache[key].lat, lng: cache[key].lng}); continue; }

    console.log(`Geocoding ${i+1}/${rows.length}:`, place);
    let geo = null;
    try {
      if (GOOGLE_KEY) geo = await geocodeWithGoogle(place, GOOGLE_KEY);
      else geo = await geocodeWithNominatim(place);
    } catch (e) { console.warn('geocode failed', e.message || e); }

    if (geo) { cache[key]=geo; out.push({...row, lat: geo.lat, lng: geo.lng}); }
    else { out.push({...row}); }

    // be polite: wait 1s between external requests (especially for Nominatim)
    await sleep(1000);
  }

  await saveCache(cache);
  await fs.promises.mkdir(path.dirname(OUT_PATH), { recursive: true });
  await fs.promises.writeFile(OUT_PATH, JSON.stringify(out, null, 2), 'utf8');
  console.log('Done. Wrote', OUT_PATH);
}

main().catch((e)=>{ console.error(e); process.exit(1); });
