/**
 * Shared types across server and client.
 */

export type Locale = 'zh' | 'en';

export interface WeslumaMovie {
  id: number;
  title: string;
  year: number;
  genres: string; // "Comedy;Drama"
  imdb_id: string; // "tt0071129"
  directors: string; // "Federico Fellini"
  created_at: string; // ISO timestamp
}

export interface TMDBMovie {
  id: number;
  title: string;
  original_title: string;
  tagline: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  runtime: number | null;
  vote_average: number;
  vote_count: number;
  genres: { id: number; name: string }[];
  imdb_id: string;
}

export interface TMDBCastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
}

export interface TMDBCrewMember {
  id: number;
  name: string;
  job: string;
  department: string;
}

export interface TMDBCredits {
  cast: TMDBCastMember[];
  crew: TMDBCrewMember[];
}

export interface TMDBFindResult {
  movie_results: TMDBMovie[];
}

export type TMDBMovieWithCredits = TMDBMovie & { credits: TMDBCredits };

export interface MovieDetail {
  date: string;
  locale: Locale;
  wesluma: WeslumaMovie;
  tmdb: TMDBMovieWithCredits;
  posterUrl: string | null;
  backdropUrl: string | null;
  cast: TMDBCastMember[];
  director: string;
  topGenres: string[];
  rating: number;
  voteCount: number;
  runtime: number | null;
  releaseDate: string;
}

export interface ArchiveItem {
  date: string;
  imdbId: string;
  title: string;
  year: number;
  genres: string;
  posterUrl: string | null;
}
