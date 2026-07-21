/** Format a Date as YYYY-MM-DD (UTC). */
export function formatSeedDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Today's seed (UTC). */
export function todaySeed(): string {
  return formatSeedDate(new Date());
}

/** Return the seed for `n` days ago from today (UTC). */
export function daysAgoSeed(daysAgo: number): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - daysAgo);
  return formatSeedDate(d);
}

/** Parse a YYYY-MM-DD string into a Date (UTC midnight). */
export function parseSeedDate(seed: string): Date {
  const [y, m, d] = seed.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

/**
 * Validate that `value` is a YYYY-MM-DD string.
 */
export function isValidSeed(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(parseSeedDate(value).getTime());
}

/**
 * Format a YYYY-MM-DD seed into a locale-aware display string.
 */
export function formatDisplayDate(
  seed: string,
  locale: 'zh' | 'en',
): string {
  const date = parseSeedDate(seed);
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();

  if (locale === 'zh') {
    return `${year} 年 ${month} 月 ${day} 日`;
  }
  // English: "July 21, 2026"
  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  return `${monthNames[month - 1]} ${day}, ${year}`;
}
