import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import type { Locale } from '@/shared/types';
import { getMovieByImdb } from '@/lib/services/movieService';
import { formatDisplayDate } from '@/lib/utils/date';

import Footer from '@/components/Footer';
import Synopsis from '@/components/Synopsis';
import ExternalLinks from '@/components/ExternalLinks';
import SaveImageButton from '@/components/SaveImageButton';
import { Link } from '@/i18n/navigation';

export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ locale: string; imdbId: string }>;
}) {
  const { locale, imdbId } = await params;
  setRequestLocale(locale);

  const movie = await getMovieByImdb(imdbId, locale as Locale);
  if (!movie) {
    notFound();
  }

  const t = await getTranslations('MovieDetail');
  const tMeta = await getTranslations('Metadata');

  const castNames = movie.cast.slice(0, 3).map((c) => c.name).join(', ');
  const year = movie.releaseDate
    ? movie.releaseDate.slice(0, 4)
    : movie.wesluma.year;
  const releaseLabel = movie.releaseDate
    ? formatDisplayDate(movie.releaseDate, locale as Locale)
    : '—';

  return (
    <>
      <main className="pb-section-gap">
        {/* Backdrop hero */}
        <header
          className="
            relative h-[60vh] md:h-[70vh] w-full overflow-hidden
            flex items-end
          "
        >
          {movie.backdropUrl ? (
            <Image
              src={movie.backdropUrl}
              alt={movie.tmdb.title}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          ) : (
            <div className="absolute inset-0 bg-surface-container-high" />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
          <div
            className="
              relative z-10 w-full
              mx-auto max-w-container-max
              px-margin-mobile md:px-margin-desktop
              pb-12
            "
          >
            <h1 className="font-sans text-display-lg text-white leading-[1.1] mb-2">
              {movie.tmdb.title}
            </h1>
            <p className="mt-2 font-sans text-label-sm text-primary-fixed uppercase tracking-widest">
              {movie.topGenres.join(' • ')} {year ? `• ${year}` : ''}
            </p>
          </div>
        </header>

        {/* Body */}
        <section
          className="
            mx-auto max-w-container-max
            px-margin-mobile md:px-margin-desktop
            pt-16
            grid grid-cols-1 md:grid-cols-12 gap-gutter md:gap-16
          "
        >
          {/* Left: synopsis */}
          <div className="md:col-span-8 space-y-8">
            <Synopsis movie={movie} />
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <ExternalLinks movie={movie} />
              <SaveImageButton movie={movie} locale={locale as Locale} />
            </div>
          </div>

          {/* Right: sidebar */}
          <aside className="md:col-span-4">
            <div className="sticky top-32 space-y-8">
              <div>
                <h3
                  className="
                    font-sans text-label-md text-on-surface-variant
                    uppercase tracking-widest mb-4
                  "
                >
                  {tMeta('title')}
                </h3>
                <ul className="space-y-4">
                  <SidebarRow label={t('directedBy')} value={movie.director} />
                  <SidebarRow
                    label={tMeta('cast')}
                    value={castNames || '—'}
                  />
                  <SidebarRow
                    label={tMeta('releaseDate')}
                    value={releaseLabel}
                  />
                  <SidebarRow
                    label={tMeta('runtime')}
                    value={
                      movie.runtime
                        ? `${movie.runtime} ${t('minutes')}`
                        : '—'
                    }
                  />
                  <SidebarRow
                    label={tMeta('genre')}
                    value={movie.topGenres.join(', ') || '—'}
                  />
                  <SidebarRow
                    label={tMeta('rating')}
                    value={`${movie.rating.toFixed(1)} / 10`}
                  />
                </ul>
              </div>

              <Link
                href="/"
                className="
                  inline-flex items-center gap-1
                  font-sans text-label-md uppercase tracking-widest
                  text-on-surface-variant hover:text-primary transition-colors
                "
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                {t('backToToday')}
              </Link>
            </div>
          </aside>
        </section>
      </main>
      <Footer />
    </>
  );
}

function SidebarRow({ label, value }: { label: string; value: string }) {
  return (
    <li className="flex justify-between border-b border-surface-container-high pb-2 gap-4">
      <span className="font-sans text-label-sm text-outline uppercase tracking-widest whitespace-nowrap">
        {label}
      </span>
      <span className="font-sans text-body-md font-medium text-primary text-right">
        {value}
      </span>
    </li>
  );
}
