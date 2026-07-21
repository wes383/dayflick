/**
 * TMDB image URL helpers.
 */

const DEFAULT_BASE = 'https://image.tmdb.org/t/p';

function getBaseUrl(): string {
  return process.env.TMDB_IMAGE_BASE_URL ?? DEFAULT_BASE;
}

export type PosterSize =
  | 'w92'
  | 'w154'
  | 'w185'
  | 'w342'
  | 'w500'
  | 'w780'
  | 'original';
export type BackdropSize = 'w300' | 'w780' | 'w1280' | 'original';
export type ProfileSize = 'w45' | 'w185' | 'h632' | 'original';

export function posterUrl(path: string | null | undefined, size: PosterSize = 'w500'): string | null {
  if (!path) return null;
  return `${getBaseUrl()}/${size}${path}`;
}

export function backdropUrl(
  path: string | null | undefined,
  size: BackdropSize = 'w1280',
): string | null {
  if (!path) return null;
  return `${getBaseUrl()}/${size}${path}`;
}

export function profileUrl(
  path: string | null | undefined,
  size: ProfileSize = 'w185',
): string | null {
  if (!path) return null;
  return `${getBaseUrl()}/${size}${path}`;
}
