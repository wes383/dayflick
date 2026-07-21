import { NextResponse } from 'next/server';

const ALLOWED_HOSTS = new Set(['image.tmdb.org']);

export async function GET(request: Request) {
  const url = new URL(request.url);
  const src = url.searchParams.get('src');
  if (!src) {
    return NextResponse.json(
      { error: 'Missing src parameter.' },
      { status: 400 },
    );
  }

  let parsed: URL;
  try {
    parsed = new URL(src);
  } catch {
    return NextResponse.json({ error: 'Invalid src URL.' }, { status: 400 });
  }

  if (parsed.protocol !== 'https:' || !ALLOWED_HOSTS.has(parsed.hostname)) {
    return NextResponse.json(
      { error: 'src must be an https URL on an allowed host.' },
      { status: 403 },
    );
  }

  try {
    const upstream = await fetch(parsed.toString(), {
      headers: { 'User-Agent': 'DayFlick/1.0 (+image-proxy)' },
    });

    if (!upstream.ok || !upstream.body) {
      return NextResponse.json(
        { error: `Upstream responded ${upstream.status}.` },
        { status: 502 },
      );
    }

    const contentType =
      upstream.headers.get('content-type') ?? 'image/jpeg';
    const contentLength = upstream.headers.get('content-length');

    const headers = new Headers({
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=86400, immutable',
      'Access-Control-Allow-Origin': '*',
    });
    if (contentLength) headers.set('Content-Length', contentLength);

    return new NextResponse(upstream.body, { status: 200, headers });
  } catch (err) {
    console.error('image proxy: upstream fetch failed', err);
    return NextResponse.json(
      { error: 'Failed to fetch upstream image.' },
      { status: 502 },
    );
  }
}
