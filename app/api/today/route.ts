import { NextResponse } from 'next/server';

import type { Locale } from '@/shared/types';
import { getTodayMovie } from '@/lib/services/movieService';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'zh';

  const movie = await getTodayMovie(lang as Locale);
  if (!movie) {
    return NextResponse.json(
      { error: 'No movie found for today.' },
      { status: 404 },
    );
  }
  return NextResponse.json({ movie });
}
