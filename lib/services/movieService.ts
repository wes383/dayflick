import { unstable_cache } from 'next/cache';

import type { ArchiveItem, Locale, MovieDetail } from '@/shared/types';
import { fetchWeslumaMovie } from '@/lib/clients/weslumaClient';
import { findTMDBMovieByImdb } from '@/lib/clients/tmdbClient';
import { fetchImdbRating } from '@/lib/clients/imdbRatingsClient';
import { backdropUrl, posterUrl } from '@/lib/utils/image';
import { daysAgoSeed, todaySeed } from '@/lib/utils/date';

async function resolveRating(
  imdbId: string,
  tmdbFallback: { rating: number; votes: number },
): Promise<{ rating: number; votes: number }> {
  const imdb = await fetchImdbRating(imdbId);
  if (imdb) {
    return { rating: imdb.rating, votes: imdb.numVotes };
  }
  return { rating: tmdbFallback.rating, votes: tmdbFallback.votes };
}

async function buildMovieDetail(
  seed: string,
  locale: Locale,
): Promise<MovieDetail | null> {
  const wesluma = await fetchWeslumaMovie(seed);

  const tmdb = await findTMDBMovieByImdb(wesluma.imdb_id, locale);
  if (!tmdb) {
    return null;
  }

  const directorFromCrew = tmdb.credits.crew.find((c) => c.job === 'Director')?.name;
  const director = directorFromCrew ?? wesluma.directors ?? '—';
  const cast = tmdb.credits.cast
    .slice()
    .sort((a, b) => a.order - b.order)
    .slice(0, 6);
  const topGenres = tmdb.genres.map((g) => g.name);

  const { rating, votes } = await resolveRating(wesluma.imdb_id, {
    rating: tmdb.vote_average,
    votes: tmdb.vote_count,
  });

  return {
    date: seed,
    locale,
    wesluma,
    tmdb,
    posterUrl: posterUrl(tmdb.poster_path, 'w500'),
    backdropUrl: backdropUrl(tmdb.backdrop_path, 'w1280'),
    cast,
    director,
    topGenres,
    rating,
    voteCount: votes,
    runtime: tmdb.runtime,
    releaseDate: tmdb.release_date,
  };
}

export const getMovieByDate = unstable_cache(
  async (seed: string, locale: Locale): Promise<MovieDetail | null> => {
    return buildMovieDetail(seed, locale);
  },
  ['movie-by-date'],
  { revalidate: 60 * 60 },
);

export const getMovieByImdb = unstable_cache(
  async (imdbId: string, locale: Locale): Promise<MovieDetail | null> => {
    const tmdb = await findTMDBMovieByImdb(imdbId, locale);
    if (!tmdb) return null;

    const directorFromCrew = tmdb.credits.crew.find((c) => c.job === 'Director')?.name;
    const cast = tmdb.credits.cast
      .slice()
      .sort((a, b) => a.order - b.order)
      .slice(0, 6);
    const topGenres = tmdb.genres.map((g) => g.name);

    const weslumaLike = {
      id: 0,
      title: tmdb.title,
      year: tmdb.release_date ? Number(tmdb.release_date.slice(0, 4)) : 0,
      genres: topGenres.join(';'),
      imdb_id: tmdb.imdb_id || imdbId,
      directors: directorFromCrew ?? '',
      created_at: new Date().toISOString(),
    };

    const { rating, votes } = await resolveRating(
      tmdb.imdb_id || imdbId,
      { rating: tmdb.vote_average, votes: tmdb.vote_count },
    );

    return {
      // For detail pages reached via direct IMDb link, the date field isn't
      // semantically meaningful; we use today's date as a placeholder.
      date: todaySeed(),
      locale,
      wesluma: weslumaLike,
      tmdb,
      posterUrl: posterUrl(tmdb.poster_path, 'w500'),
      backdropUrl: backdropUrl(tmdb.backdrop_path, 'w1280'),
      cast,
      director: directorFromCrew ?? '—',
      topGenres,
      rating,
      voteCount: votes,
      runtime: tmdb.runtime,
      releaseDate: tmdb.release_date,
    };
  },
  ['movie-by-imdb'],
  { revalidate: 60 * 60 },
);

/**
 * Get the movie for today, in the requested locale.
 */
export async function getTodayMovie(locale: Locale): Promise<MovieDetail | null> {
  return getMovieByDate(todaySeed(), locale);
}

/**
 * Get a list of archive items for the past `days` days (excluding today).
 * Requests run in parallel for throughput.
 */
export async function getArchiveItems(
  days: number,
  locale: Locale,
): Promise<ArchiveItem[]> {
  const seeds = Array.from({ length: days }, (_, i) => daysAgoSeed(i + 1));

  const results = await Promise.all(
    seeds.map(async (seed) => {
      const [movie, enMovie] = await Promise.all([
        getMovieByDate(seed, locale),
        locale === 'zh' ? getMovieByDate(seed, 'en') : Promise.resolve(null),
      ]);
      if (!movie) return null;
      const item: ArchiveItem = {
        date: seed,
        imdbId: movie.wesluma.imdb_id,
        title: movie.tmdb.title || movie.wesluma.title,
        year: movie.wesluma.year,
        genres: movie.topGenres.join(', '),
        posterUrl: enMovie?.posterUrl ?? movie.posterUrl,
      };
      return item;
    }),
  );

  // Newest first
  return results
    .filter((item): item is ArchiveItem => item !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
