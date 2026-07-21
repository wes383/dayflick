import type { ArchiveItem, Locale } from '@/shared/types';
import { getArchiveItems, getTodayMovie } from '@/lib/services/movieService';

const SITE_ORIGIN = 'https://dayflick.wesluma.com';
const DAYS = 30;

function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale: localeParam } = await params;
  const locale: Locale = localeParam === 'en' ? 'en' : 'zh';

  // Build the item list: today's pick first, then the past DAYS archive.
  const [todayMovie, archive] = await Promise.all([
    getTodayMovie(locale),
    getArchiveItems(DAYS, locale),
  ]);

  const allItems: ArchiveItem[] = [];
  if (todayMovie) {
    allItems.push({
      date: todayMovie.date,
      imdbId: todayMovie.wesluma.imdb_id,
      title: todayMovie.tmdb.title || todayMovie.wesluma.title,
      year: todayMovie.wesluma.year,
      genres: todayMovie.topGenres.join(', '),
      posterUrl: todayMovie.posterUrl,
    });
  }
  for (const item of archive) {
    // Defensive: skip duplicates if today's pick somehow leaked into archive.
    if (todayMovie && item.date === todayMovie.date) continue;
    allItems.push(item);
  }

  const channelTitle =
    locale === 'zh' ? 'DayFlick · 每日一片' : 'DayFlick · Daily Film';
  const channelDesc =
    locale === 'zh'
      ? '为影像爱好者精选的每日电影推荐。'
      : 'A daily curated film for the intellectual explorer.';
  const selfUrl = `${SITE_ORIGIN}/feed/${locale}`;
  const siteUrl = `${SITE_ORIGIN}/${locale}`;

  const itemsXml = allItems
    .map((item) => {
      const link = `${SITE_ORIGIN}/${locale}/movie/${item.imdbId}`;
      const pubDate = new Date(
        // Treat the seed as UTC midnight for stable publication dates.
        Date.UTC(
          Number(item.date.slice(0, 4)),
          Number(item.date.slice(5, 7)) - 1,
          Number(item.date.slice(8, 10)),
        ),
      ).toUTCString();
      const title = `${item.title} (${item.year})`;
      const description = item.genres
        ? locale === 'zh'
          ? `类型：${item.genres}`
          : `Genres: ${item.genres}`
        : '';
      return `    <item>
      <title>${escapeXml(title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(description)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(channelTitle)}</title>
    <link>${escapeXml(siteUrl)}</link>
    <description>${escapeXml(channelDesc)}</description>
    <language>${locale === 'zh' ? 'zh-CN' : 'en-US'}</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${escapeXml(selfUrl)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      // RSS readers poll; a 1-hour revalidation is reasonable.
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
