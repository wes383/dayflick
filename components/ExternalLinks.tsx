import { useTranslations } from 'next-intl';
import { ExternalLink as ExternalLinkIcon } from 'lucide-react';

import type { MovieDetail } from '@/shared/types';

export default function ExternalLinks({ movie }: { movie: MovieDetail }) {
  const t = useTranslations('ExternalLinks');

  const imdbId = movie.wesluma.imdb_id || movie.tmdb.imdb_id;
  const tmdbId = movie.tmdb.id;

  const links: { label: string; href: string }[] = [];
  if (imdbId) {
    links.push({
      label: t('imdb'),
      href: `https://www.imdb.com/title/${encodeURIComponent(imdbId)}/`,
    });
  }
  if (tmdbId) {
    links.push({
      label: t('letterboxd'),
      href: `https://letterboxd.com/tmdb/${encodeURIComponent(String(tmdbId))}`,
    });
    links.push({
      label: t('kino'),
      href: `https://kino.wesluma.com/movie/${encodeURIComponent(String(tmdbId))}`,
    });
  }

  if (links.length === 0) return null;

  return (
    <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group inline-flex items-center gap-1
              font-sans text-body-md text-on-surface-variant
              hover:text-secondary transition-colors
            "
          >
            <span>{link.label}</span>
            <ExternalLinkIcon
              className="size-3.5 group-hover:text-secondary transition-colors"
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
