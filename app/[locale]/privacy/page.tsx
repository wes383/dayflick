import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';

import Footer from '@/components/Footer';

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('Privacy');

  return (
    <>
      <main
        className="
          mx-auto max-w-container-max
          px-margin-mobile md:px-margin-desktop
          pt-16 md:pt-24 pb-section-gap
        "
      >
        <header className="mb-12">
          <h1 className="font-sans text-display-lg text-primary mb-4 leading-[1.1]">
            {t('title')}
          </h1>
          <p className="font-sans text-body-lg text-on-surface-variant max-w-2xl">
            {t('subtitle')}
          </p>
        </header>

        <article className="max-w-2xl space-y-8">
          <section>
            <h2 className="font-sans text-headline-md text-primary mb-3">
              {t('dataCollection.title')}
            </h2>
            <p className="font-sans text-body-md text-on-surface leading-relaxed">
              {t('dataCollection.body')}
            </p>
          </section>

          <section>
            <h2 className="font-sans text-headline-md text-primary mb-3">
              {t('cookies.title')}
            </h2>
            <p className="font-sans text-body-md text-on-surface leading-relaxed">
              {t('cookies.body')}
            </p>
          </section>

          <section>
            <h2 className="font-sans text-headline-md text-primary mb-3">
              {t('thirdParty.title')}
            </h2>
            <p className="font-sans text-body-md text-on-surface leading-relaxed">
              {t('thirdParty.body')}
            </p>
          </section>

          <section>
            <h2 className="font-sans text-headline-md text-primary mb-3">
              {t('contact.title')}
            </h2>
            <p className="font-sans text-body-md text-on-surface leading-relaxed">
              {t('contact.body')}{' '}
              <a
                href={t('contact.link')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-secondary underline underline-offset-4 transition-colors break-all"
              >
                {t('contact.link')}
              </a>
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
