import { useTranslations } from 'next-intl';

export default function Loading() {
  const t = useTranslations('Loading');
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div
          className="
            h-8 w-8 rounded-full border-2 border-outline-variant border-t-primary
            animate-spin
          "
        />
        <p className="font-sans text-label-md uppercase tracking-widest text-outline">
          {t('loading')}
        </p>
      </div>
    </div>
  );
}
