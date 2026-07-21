import Image from 'next/image';
import { Link } from '@/i18n/navigation';

import type { ArchiveItem, Locale } from '@/shared/types';
import { formatDisplayDate } from '@/lib/utils/date';

export default function MovieCard({
  item,
  locale,
  priority = false,
}: {
  item: ArchiveItem;
  locale: Locale;
  priority?: boolean;
}) {
  const year = item.year || (item.date ? item.date.slice(0, 4) : '');
  const caption = [item.genres, year].filter(Boolean).join(' • ');
  const dateLabel = item.date ? formatDisplayDate(item.date, locale) : '';

  return (
    <Link href={`/movie/${item.imdbId}`} className="group block">
      <div
        className="
          relative aspect-[2/3] rounded bg-surface-container-high mb-4
          overflow-hidden
        "
      >
        {item.posterUrl ? (
          <Image
            src={item.posterUrl}
            alt={item.title}
            fill
            priority={priority}
            sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className="object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
          />
        ) : null}
      </div>
      {dateLabel ? (
        <p className="font-sans text-label-md text-on-surface-variant mb-1">
          {dateLabel}
        </p>
      ) : null}
      <h3 className="font-sans text-headline-md text-primary group-hover:text-secondary transition-colors line-clamp-2 mb-1">
        {item.title}
      </h3>
      <p className="font-sans text-label-sm text-outline uppercase tracking-widest">
        {caption || '—'}
      </p>
    </Link>
  );
}
