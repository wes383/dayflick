import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { Hanken_Grotesk, Noto_Sans_SC } from 'next/font/google';
import {routing} from "@/i18n/routing";

import './globals.css';

import type { Locale } from '@/shared/types';

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-hanken',
  display: 'swap',
});

const notoSansSC = Noto_Sans_SC({
  preload: false,
  variable: '--font-noto-sans-sc',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Nav' });

  const title = 'DayFlick';
  const description =
    locale === 'zh'
      ? '每日一片策展 — 为影像爱好者精选。'
      : 'A daily curated film — for the intellectual explorer.';

  return {
    title: {
      default: title,
      template: `%s · ${title}`,
    },
    description,
    alternates: {
      languages: {
        zh: '/zh',
        en: '/en',
      },
    },
    openGraph: {
      title,
      description,
      type: 'website',
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <html lang={locale} className={`${hanken.variable} ${notoSansSC.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=block"
        />
      </head>
      <body className="bg-background text-on-background antialiased">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
