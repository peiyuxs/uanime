import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const target = url.searchParams.get('url');
    if (!target) {
      return NextResponse.json({ error: 'Missing `url` query param' }, { status: 400 });
    }

    const res = await fetch(target, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) return NextResponse.json({ error: 'Failed to fetch target' }, { status: 502 });
    const text = await res.text();

    // Title: try og:title, otherwise first H1
    let title = '';
    const og = text.match(/<meta\s+property=["']og:title["']\s+content=["']([^"']+)["']/i);
    if (og && og[1]) title = og[1].trim();
    else {
      const h1 = text.match(/<h1[^>]*>([^<]+)<\/h1>/i);
      if (h1 && h1[1]) title = h1[1].trim();
    }

    // Find embedded google maps iframe
    const iframe = text.match(/<iframe[^>]+src=["']([^"']*google\.com\/maps[^"']*)["']/i);
    let mapSrc = '';
    let lat: number | null = null;
    let lng: number | null = null;
    if (iframe && iframe[1]) {
      mapSrc = iframe[1];
      const decoded = decodeURIComponent(mapSrc);
      const atMatch = decoded.match(/@(-?\d+\.\d+),\s*(-?\d+\.\d+)/);
      const threeMatch = decoded.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
      const centerMatch = decoded.match(/center=(-?\d+\.\d+),(-?\d+\.\d+)/);
      const qMatch = decoded.match(/[?&]q=(-?\d+\.\d+),(-?\d+\.\d+)/);
      if (atMatch) {
        lat = parseFloat(atMatch[1]);
        lng = parseFloat(atMatch[2]);
      } else if (threeMatch) {
        lat = parseFloat(threeMatch[1]);
        lng = parseFloat(threeMatch[2]);
      } else if (centerMatch) {
        lat = parseFloat(centerMatch[1]);
        lng = parseFloat(centerMatch[2]);
      } else if (qMatch) {
        lat = parseFloat(qMatch[1]);
        lng = parseFloat(qMatch[2]);
      }
    }

    // Naive date extraction: look for common date formats (e.g., 7 Mar 2026)
    const dateRegex = /(\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4})/ig;
    const dates: string[] = [];
    let m: RegExpExecArray | null;
    while ((m = dateRegex.exec(text)) !== null) {
      dates.push(m[1]);
    }

    // Also try ISO-like date strings
    const isoRegex = /(\d{4}-\d{2}-\d{2})/g;
    const isoDates: string[] = [];
    while ((m = isoRegex.exec(text)) !== null) isoDates.push(m[1]);

    // Return a compact response with what we found (include short snippet for debugging)
    return NextResponse.json(
      {
        title,
        lat,
        lng,
        mapSrc,
        dates,
        isoDates,
        snippet: text.slice(0, 4000),
        source: target,
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
