import type { WeslumaMovie } from '@/shared/types';
import { isValidSeed } from '@/lib/utils/date';

const WESLUMA_BASE =
  process.env.WESLUMA_API_BASE ?? 'https://movie.wesluma.com/api';

export async function fetchWeslumaMovie(seed: string): Promise<WeslumaMovie> {
  if (!isValidSeed(seed)) {
    throw new Error(`Invalid seed: ${seed}`);
  }

  const url = `${WESLUMA_BASE}/random-movie?seed=${encodeURIComponent(seed)}`;

  const res = await fetch(url, {
    next: { revalidate: 60 * 60 * 24 },
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }

  return (await res.json()) as WeslumaMovie;
}
