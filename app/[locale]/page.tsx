import { setRequestLocale } from 'next-intl/server';

import type { Locale } from '@/shared/types';
import { getTodayMovie } from '@/lib/services/movieService';

import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Synopsis from '@/components/Synopsis';
import Metadata from '@/components/Metadata';
import ExternalLinks from '@/components/ExternalLinks';
import SaveImageButton from '@/components/SaveImageButton';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const today = await getTodayMovie(locale as Locale);

  return (
    <>
      <main
        className="
          mx-auto max-w-container-max
          px-margin-mobile md:px-margin-desktop
          pt-12 md:pt-16 pb-section-gap
        "
      >
        {today ? (
          <>
            <Hero movie={today} locale={locale as Locale} />

            <section
              className="
                grid grid-cols-1 md:grid-cols-12 gap-gutter md:gap-16
                mb-section-gap mt-16
              "
            >
              <div className="md:col-span-8 space-y-8">
                <Synopsis movie={today} />
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <ExternalLinks movie={today} />
                  <SaveImageButton movie={today} locale={locale as Locale} />
                </div>
              </div>
              <div className="md:col-span-4 mt-12 md:mt-0">
                <Metadata movie={today} locale={locale as Locale} />
              </div>
            </section>
          </>
        ) : (
          <div className="min-h-[50vh] flex items-center justify-center">
            <p className="font-sans text-headline-md text-on-surface-variant">
              …
            </p>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
