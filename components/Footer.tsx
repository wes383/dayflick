import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';

import { Link } from '@/i18n/navigation';

import LanguageSwitcher from './LanguageSwitcher';

export default function Footer() {
  const t = useTranslations('Footer');
  const tNav = useTranslations('Nav');
  const locale = useLocale() as 'zh' | 'en';
  const rssHref = `/feed/${locale}`;

  return (
    <footer
      className="
        w-full py-12 border-t border-outline-variant
        bg-surface-container-low
      "
    >
      <div
        className="
          mx-auto max-w-container-max
          px-margin-mobile md:px-margin-desktop
          flex flex-col gap-8
        "
      >
        <div className="grid grid-cols-2 md:grid-cols-[auto_1fr_auto] items-center">
          <Link
            href="/"
            className="
              justify-self-start
              font-sans text-headline-md text-primary
              hover:text-secondary transition-colors
            "
          >
            DayFlick
          </Link>

          {/* Desktop-only centered links */}
          <div
            className="
              hidden md:flex items-center justify-center gap-6 font-sans text-body-md
            "
          >
            <Link
              href="/archive"
              className="whitespace-nowrap text-on-surface-variant hover:text-primary transition-colors"
            >
              {tNav('archive')}
            </Link>
            <Link
              href="/privacy"
              className="whitespace-nowrap text-on-surface-variant hover:text-primary transition-colors"
            >
              {t('privacyPolicy')}
            </Link>
            <a
              className="whitespace-nowrap text-on-surface-variant hover:text-primary transition-colors"
              href={rssHref}
            >
              {t('rssFeed')}
            </a>
          </div>

          <LanguageSwitcher className="justify-self-end" />
        </div>

        {/* Mobile-only centered links */}
        <div className="flex md:hidden flex-wrap items-center justify-center gap-x-6 gap-y-2 font-sans text-body-md">
          <Link
            href="/archive"
            className="whitespace-nowrap text-on-surface-variant hover:text-primary transition-colors"
          >
            {tNav('archive')}
          </Link>
          <Link
            href="/privacy"
            className="whitespace-nowrap text-on-surface-variant hover:text-primary transition-colors"
          >
            {t('privacyPolicy')}
          </Link>
          <a
            className="whitespace-nowrap text-on-surface-variant hover:text-primary transition-colors"
            href={rssHref}
          >
            {t('rssFeed')}
          </a>
        </div>
      </div>

      <div
        className="
          mx-auto max-w-container-max
          px-margin-mobile md:px-margin-desktop
          mt-10
          flex flex-row items-start md:items-center justify-center gap-3
        "
      >
        <a
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="The Movie Database (TMDB)"
          className="shrink-0 mt-0.5"
        >
          <Image
            src="https://www.themoviedb.org/assets/2/v4/logos/v2/blue_square_2-d537fb228cf3ded904ef09b136fe3fec72548ebc1fea3fbbd1ad9e36364db38b.svg"
            alt="TMDB logo"
            width={24}
            height={18}
            className="shrink-0"
          />
        </a>
        <p className="font-sans text-label-sm text-on-surface-variant text-center max-w-3xl leading-relaxed">
          This product uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB.
        </p>
      </div>
    </footer>
  );
}
