import { NextResponse } from 'next/server';
import { geocode } from '@/lib/geocode';

// Simple CSV parser that handles quoted fields
function parseCSV(text: string) {
  const rows: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      if (inQuotes && text[i + 1] === '"') {
        cur += '"';
        i++; // skip escaped quote
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }
    if (ch === '\n' && !inQuotes) {
      rows.push(cur);
      cur = '';
      continue;
    }
    cur += ch;
  }
  if (cur.length) rows.push(cur);

  return rows.map((r) => {
    const cols: string[] = [];
    let cell = '';
    let q = false;
    for (let i = 0; i < r.length; i++) {
      const ch = r[i];
      if (ch === '"') {
        if (q && r[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          q = !q;
        }
        continue;
      }
      if (ch === ',' && !q) {
        cols.push(cell);
        cell = '';
        continue;
      }
      cell += ch;
    }
    cols.push(cell);
    return cols;
  });
}

export async function GET(req: Request) {
  try {
    const SHEET_ID = '1QUEuL86soUeJThQMXzJAnPK3mRlesp14m8a-KApIl6Y';
    const GID = '1173785481';

    const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${GID}`;
    const res = await fetch(url);
    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to fetch sheet' }, { status: 502 });
    }
    const text = await res.text();
    const parsed = parseCSV(text);
    if (parsed.length === 0) return NextResponse.json([], { status: 200 });

    const headers = parsed[0].map((h) => h.trim());
    const rows = parsed.slice(1).map((row) => {
      const obj: Record<string, string> = {};
      for (let i = 0; i < headers.length; i++) {
        obj[headers[i] || `col_${i}`] = row[i] ? row[i].trim() : '';
      }
      return obj;
    });

    // helper to extract numeric lat/lng from row keys
    function extractLatLng(row: Record<string, string>) {
      const keys = Object.keys(row).reduce((acc: Record<string, string>, k) => {
        acc[k.toLowerCase()] = row[k];
        return acc;
      }, {} as Record<string, string>);
      const latKeys = ['lat', 'latitude', 'latitude_deg', 'lat_deg'];
      const lngKeys = ['lng', 'lon', 'longitude', 'long', 'lng_deg'];
      let lat: number | null = null;
      let lng: number | null = null;
      for (const k of latKeys) {
        if (keys[k]) {
          const v = parseFloat(keys[k].replace(/[^0-9eE+\-.]/g, ''));
          if (!Number.isNaN(v)) { lat = v; break; }
        }
      }
      for (const k of lngKeys) {
        if (keys[k]) {
          const v = parseFloat(keys[k].replace(/[^0-9eE+\-.]/g, ''));
          if (!Number.isNaN(v)) { lng = v; break; }
        }
      }
      if (lat !== null && lng !== null) return { lat, lng };
      return null;
    }

    // helper to pick a sensible text field to geocode
    function pickPlaceString(row: Record<string, string>) {
      const prefer = ['location', 'venue', 'address', 'place', 'title', 'event', 'location name', 'google map', 'map'];
      const keys = Object.keys(row);
      for (const p of prefer) {
        const k = keys.find((kk) => kk.toLowerCase().includes(p));
        if (k && row[k]) return row[k];
      }
      // fallback: any non-empty value
      for (const k of keys) {
        if (row[k] && row[k].length > 3) return row[k];
      }
      return '';
    }

    // resolve coordinates: use existing lat/lng or geocode a place string
    const out: Array<Record<string, any>> = [];
    for (const r of rows) {
      const coords = extractLatLng(r);
      if (coords) {
        out.push({ ...r, lat: coords.lat, lng: coords.lng });
        continue;
      }
      const place = pickPlaceString(r);
      if (!place) {
        out.push({ ...r });
        continue;
      }
      try {
        const g = await geocode(place);
        if (g) out.push({ ...r, lat: g.lat, lng: g.lng });
        else out.push({ ...r });
      } catch (err) {
        out.push({ ...r, geocodeError: String(err) });
      }
    }

    return NextResponse.json({ data: out }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
