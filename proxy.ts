import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Match all paths except for API routes, RSS feed routes, Next internals,
  // and files with extensions.
  matcher: ['/((?!api|feed|_next|_vercel|.*\\..*).*)'],
};
