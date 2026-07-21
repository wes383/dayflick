import { useTranslations } from 'next-intl';

import type { MovieDetail } from '@/shared/types';

export default function Synopsis({ movie }: { movie: MovieDetail }) {
  const t = useTranslations('Synopsis');
  const tmdb = movie.tmdb;

  const overview = tmdb.overview?.trim() || '';
  const tagline = tmdb.tagline?.trim();

  return (
    <section className="space-y-6">
      <h2
        className="
          font-sans text-headline-md text-primary
          border-b border-surface-container-high pb-4
        "
      >
        {t('title')}
      </h2>

      {tagline ? (
        <p
          className="
            font-sans text-headline-md text-on-surface-variant italic
            leading-snug
          "
        >
          “{tagline}”
        </p>
      ) : null}

      <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
        {overview || t('noOverview')}
      </p>
    </section>
  );
}
