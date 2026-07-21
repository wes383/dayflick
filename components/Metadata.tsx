import { useTranslations } from 'next-intl';

import type { MovieDetail, Locale } from '@/shared/types';
import { formatDisplayDate } from '@/lib/utils/date';

export default function Metadata({
  movie,
  locale,
}: {
  movie: MovieDetail;
  locale: Locale;
}) {
  const t = useTranslations('Metadata');
  const tMeta = useTranslations('MetadataValue');

  const castNames = movie.cast.slice(0, 3).map((c) => c.name).join(', ');
  const genres = movie.topGenres.join(', ');
  const releaseLabel = movie.releaseDate
    ? formatDisplayDate(movie.releaseDate, locale)
    : t('unknown');
  const runtimeLabel = movie.runtime
    ? `${movie.runtime} ${t('minutes')}`
    : t('unknown');
  const ratingLabel = movie.rating
    ? `${movie.rating.toFixed(1)}${tMeta('ratingSuffix')}`
    : t('unknown');

  const rows: { label: string; value: React.ReactNode }[] = [
    {
      label: t('director'),
      value: movie.director,
    },
    {
      label: t('cast'),
      value: castNames || t('unknown'),
    },
    {
      label: t('genre'),
      value: genres || t('unknown'),
    },
    {
      label: t('rating'),
      value: (
        <span className="flex items-center gap-1">
          {ratingLabel}
          {movie.rating ? (
            <span
              className="material-symbols-outlined filled text-secondary text-sm"
              aria-hidden="true"
            >
              star
            </span>
          ) : null}
        </span>
      ),
    },
    {
      label: t('releaseDate'),
      value: releaseLabel,
    },
    {
      label: t('runtime'),
      value: runtimeLabel,
    },
  ];

  return (
    <aside>
      <div className="sticky top-32 space-y-8">
        <div>
          <h3
            className="
              font-sans text-label-md text-on-surface-variant
              uppercase tracking-widest mb-4
            "
          >
            {t('title')}
          </h3>
          <ul className="space-y-4">
            {rows.map((row) => (
              <li
                key={row.label}
                className="flex justify-between border-b border-surface-container-high pb-2 gap-4"
              >
                <span className="font-sans text-label-sm text-outline uppercase tracking-widest whitespace-nowrap">
                  {row.label}
                </span>
                <span className="font-sans text-body-md font-medium text-primary text-right">
                  {row.value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
