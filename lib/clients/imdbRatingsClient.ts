const IMDB_RATINGS_BASE =
  process.env.IMDB_RATINGS_API_BASE ??
  'https://imdb-ratings-ten.vercel.app/api';

export interface ImdbRating {
  imdbId: string;
  rating: number;
  numVotes: number;
  updatedAt: string;
}

export async function fetchImdbRating(
  imdbId: string,
): Promise<ImdbRating | null> {
  const url = `${IMDB_RATINGS_BASE}/rating?imdbId=${encodeURIComponent(imdbId)}`;

  try {
    const res = await fetch(url, {
      next: { revalidate: 60 * 60 },
    });
    if (!res.ok) {
      return null;
    }
    const data = (await res.json()) as Partial<ImdbRating>;
    if (typeof data.rating !== 'number' || Number.isNaN(data.rating)) {
      return null;
    }
    return {
      imdbId: data.imdbId ?? imdbId,
      rating: data.rating,
      numVotes: typeof data.numVotes === 'number' ? data.numVotes : 0,
      updatedAt: data.updatedAt ?? new Date().toISOString(),
    };
  } catch {
    return null;
  }
}
