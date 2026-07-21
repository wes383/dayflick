import type { Locale } from '@/shared/types';

/**
 * Map our app locale to TMDB API language code.
 */
export function localeToTMDBLanguage(locale: Locale): 'zh-CN' | 'en-US' {
  return locale === 'zh' ? 'zh-CN' : 'en-US';
}

export function localeLabel(locale: Locale): string {
  return locale === 'zh' ? '中' : 'EN';
}

export function otherLocaleLabel(locale: Locale): string {
  return locale === 'zh' ? 'EN' : '中';
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'zh' ? 'en' : 'zh';
}
