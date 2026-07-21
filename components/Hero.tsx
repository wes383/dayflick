import Image from 'next/image';

import type { MovieDetail, Locale } from '@/shared/types';
import { backdropUrl } from '@/lib/utils/image';
import { formatDisplayDate } from '@/lib/utils/date';

export default function Hero({
  movie,
  locale,
}: {
  movie: MovieDetail;
  locale: Locale;
}) {
  const bg = movie.backdropUrl ?? backdropUrl(movie.tmdb.backdrop_path, 'w1280');
  const year = movie.releaseDate
    ? movie.releaseDate.slice(0, 4)
    : movie.wesluma.year;
  // The home page always shows "today's" movie; movie.date is the recommendation
  // date (YYYY-MM-DD). Format it locale-aware for the label above the poster.
  const dateLabel = movie.date ? formatDisplayDate(movie.date, locale) : '';

  return (
    <div className="mb-gutter dayflick-fade-in">
      {/* Date label */}
      {dateLabel ? (
        <p className="font-sans text-label-md text-on-surface-variant mb-6 md:mb-8">
          {dateLabel}
        </p>
      ) : null}

      <header
        className="
          relative rounded-lg overflow-hidden
          h-[60vh] md:h-[70vh]
          flex items-end
        "
      >
        {bg ? (
          <Image
            src={bg}
            alt={movie.tmdb.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-surface-container-high" />
        )}

        {/* gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        <div className="relative z-10 p-8 md:p-12 w-full">
          <h1
            className="
              font-sans text-display-lg text-white mb-2
              leading-[1.1] tracking-tight
            "
          >
            {movie.tmdb.title || movie.wesluma.title}
          </h1>
          <p className="font-sans text-headline-md text-primary-fixed">
            {year}
          </p>
        </div>
      </header>
    </div>
  );
}
