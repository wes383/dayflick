import { NextResponse } from 'next/server';

import type { Locale } from '@/shared/types';
import { getMovieByDate } from '@/lib/services/movieService';
import { isValidSeed } from '@/lib/utils/date';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ date: string }> },
) {
  const { date } = await params;
  if (!isValidSeed(date)) {
    return NextResponse.json(
      { error: `Invalid date: ${date}. Expected YYYY-MM-DD.` },
      { status: 400 },
    );
  }

  const url = new URL(request.url);
  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'zh';

  const movie = await getMovieByDate(date, lang as Locale);
  if (!movie) {
    return NextResponse.json(
      { error: 'Movie not found for that date.' },
      { status: 404 },
    );
  }
  return NextResponse.json({ movie });
}
