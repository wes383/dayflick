import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';

import type { Locale } from '@/shared/types';
import { getArchiveItems } from '@/lib/services/movieService';

import Footer from '@/components/Footer';
import MovieCard from '@/components/MovieCard';

export default async function ArchivePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('Archive');

  // 30 days of past picks, already sorted newest-first by getArchiveItems.
  const items = await getArchiveItems(30, locale as Locale);

  return (
    <>
      <main
        className="
          mx-auto max-w-container-max
          px-margin-mobile md:px-margin-desktop
          pt-16 md:pt-24 pb-section-gap
        "
      >
        <header className="mb-16">
          <h1 className="font-sans text-display-lg text-primary mb-4 leading-[1.1]">
            {t('title')}
          </h1>
          <p className="font-sans text-body-lg text-on-surface-variant max-w-2xl">
            {t('subtitle')}
          </p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-gutter">
          {items.map((item) => (
            <MovieCard
              key={item.imdbId + item.date}
              item={item}
              locale={locale as Locale}
            />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
