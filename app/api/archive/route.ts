import { NextResponse } from 'next/server';

import type { Locale } from '@/shared/types';
import { getArchiveItems } from '@/lib/services/movieService';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'zh';
  const daysRaw = Number(url.searchParams.get('days') ?? '30');
  const days = Number.isFinite(daysRaw) ? Math.min(Math.max(daysRaw, 1), 90) : 30;

  const items = await getArchiveItems(days, lang as Locale);
  return NextResponse.json({ items });
}
