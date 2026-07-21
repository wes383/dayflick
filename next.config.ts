import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const isDev = process.env.NODE_ENV === 'development';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'image.tmdb.org',
        pathname: '/t/p/**',
      },
      {
        protocol: 'https',
        hostname: 'www.themoviedb.org',
        pathname: '/assets/**',
      },
    ],
    // In dev (e.g. when running behind a corporate VPN that resolves
    // image.tmdb.org to a private IP range), disable the optimizer so TMDB's
    // pre-sized images load directly. In production on Vercel the optimizer
    // works as expected.
    unoptimized: isDev,
  },
};

export default withNextIntl(nextConfig);
