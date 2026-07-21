'use client';

import { useTransition } from 'react';
import { useLocale, useTranslations } from 'next-intl';

import { useRouter, usePathname } from '@/i18n/navigation';
import type { Locale } from '@/shared/types';

export default function LanguageSwitcher({
  className,
}: {
  className?: string;
}) {
  const t = useTranslations('LanguageSwitcher');
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const nextLocale: Locale = locale === 'zh' ? 'en' : 'zh';

  function handleToggle() {
    startTransition(() => {
      document.cookie = `NEXT_LOCALE=${nextLocale};path=/;max-age=${60 * 60 * 24 * 365};samesite=lax`;
      router.replace(pathname, { locale: nextLocale });
    });
  }


  const currentLabel = locale === 'zh' ? t('zh') : t('en');
  const targetLabel = nextLocale === 'zh' ? '中文' : 'English';

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={isPending}
      aria-label={`Switch to ${targetLabel}`}
      title={`Switch to ${targetLabel}`}
      className={`
        inline-flex items-center rounded px-2.5 py-1.5 cursor-pointer
        font-sans text-label-md
        text-on-surface-variant hover:text-primary
        border border-outline-variant hover:border-primary
        transition-colors duration-200
        disabled:opacity-50 disabled:cursor-default
        ${className ?? ''}
      `}
    >
      {currentLabel}
    </button>
  );
}
