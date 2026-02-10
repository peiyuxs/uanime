import fs from 'fs/promises';
import path from 'path';

const CACHE_PATH = path.join(process.cwd(), 'data', 'geocode-cache.json');

async function ensureCache(): Promise<Record<string, { lat: number; lng: number }>> {
  try {
    await fs.mkdir(path.dirname(CACHE_PATH), { recursive: true });
    const raw = await fs.readFile(CACHE_PATH, 'utf8').catch(() => '{}');
    return JSON.parse(raw || '{}');
  } catch (err) {
    return {};
  }
}

async function saveCache(cache: Record<string, { lat: number; lng: number }>) {
  try {
    await fs.mkdir(path.dirname(CACHE_PATH), { recursive: true });
    await fs.writeFile(CACHE_PATH, JSON.stringify(cache, null, 2), 'utf8');
  } catch (err) {
    // ignore
  }
}

export async function geocode(query: string) {
  if (!query) return null;
  const key = query.trim();
  const cache = await ensureCache();
  if (cache[key]) return cache[key];
  // Prefer server-side Google Geocoding key if provided
  const GOOGLE_KEY = process.env.GOOGLE_GEOCODING_KEY || process.env.GOOGLE_MAPS_API_KEY || '';
  if (GOOGLE_KEY) {
    // Restrict to Singapore for better results
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(query)}&components=country:SG&key=${GOOGLE_KEY}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Geocoding request failed');
    const json = await res.json();
    if (!json.results || json.results.length === 0) return null;
    const loc = json.results[0].geometry?.location;
    if (!loc) return null;

    const result = { lat: Number(loc.lat), lng: Number(loc.lng) };
    cache[key] = result;
    saveCache(cache).catch(() => {});
    return result;
  }

  // Fallback to OpenStreetMap Nominatim (free, but be polite and cache results)
  const nomUrl = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=sg&q=${encodeURIComponent(query)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Geocoding request failed');
  const json = await res.json();
  if (!Array.isArray(json) || json.length === 0) return null;
  const first = json[0];
  const result = { lat: Number(first.lat), lng: Number(first.lon) };
  cache[key] = result;
  saveCache(cache).catch(() => {});
  return result;
}
