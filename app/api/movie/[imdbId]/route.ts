import { NextResponse } from 'next/server';

import type { Locale } from '@/shared/types';
import { getMovieByImdb } from '@/lib/services/movieService';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ imdbId: string }> },
) {
  const { imdbId } = await params;

  const url = new URL(request.url);
  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'zh';

  const movie = await getMovieByImdb(imdbId, lang as Locale);
  if (!movie) {
    return NextResponse.json({ error: 'Movie not found.' }, { status: 404 });
  }
  return NextResponse.json({ movie });
}
