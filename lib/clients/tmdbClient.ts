import type {
  Locale,
  TMDBFindResult,
  TMDBMovieWithCredits,
} from '@/shared/types';
import { localeToTMDBLanguage } from '@/lib/utils/locale';

const TMDB_API_BASE = 'https://api.themoviedb.org/3';

function apiKey(): string {
  const key = process.env.TMDB_API_KEY;
  if (!key) {
    throw new Error(
      'TMDB_API_KEY is not set. Please add it to .env.local (see .env.example).',
    );
  }
  return key;
}

async function tmdbFetch<T>(path: string, searchParams: Record<string, string>): Promise<T> {
  const url = new URL(`${TMDB_API_BASE}${path}`);
  for (const [k, v] of Object.entries(searchParams)) {
    url.searchParams.set(k, v);
  }
  url.searchParams.set('api_key', apiKey());

  const res = await fetch(url, {
    next: { revalidate: 60 * 60 },
  });
  if (!res.ok) {
    throw new Error(`TMDB API error: ${res.status} ${res.statusText} for ${url.pathname}`);
  }
  return (await res.json()) as T;
}

export async function findTMDBMovieByImdb(
  imdbId: string,
  locale: Locale,
): Promise<TMDBMovieWithCredits | null> {
  const language = localeToTMDBLanguage(locale);

  const findResult = await tmdbFetch<TMDBFindResult>(
    `/find/${encodeURIComponent(imdbId)}`,
    { external_source: 'imdb_id', language },
  );

  if (findResult.movie_results.length === 0) {
    return null;
  }

  const tmdbId = findResult.movie_results[0].id;

  const detail = await tmdbFetch<TMDBMovieWithCredits>(
    `/movie/${tmdbId}`,
    {
      language,
      append_to_response: 'credits',
      include_image_language: locale === 'zh' ? 'zh,null' : 'en,null',
    },
  );

  return detail;
}
