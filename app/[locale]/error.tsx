'use client';

import { useTranslations } from 'next-intl';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('Error');

  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="text-center max-w-md">
        <h1 className="font-sans text-headline-lg text-primary mb-4">
          {t('title')}
        </h1>
        <p className="font-sans text-body-md text-on-surface-variant mb-8">
          {t('description')}
        </p>
        <button
          onClick={reset}
          className="
            inline-flex items-center gap-2
            bg-primary text-on-primary
            font-sans text-label-md uppercase tracking-widest
            px-6 py-3 rounded
            hover:bg-inverse-surface transition-colors
          "
        >
          {t('retry')}
        </button>
      </div>
    </div>
  );
}
