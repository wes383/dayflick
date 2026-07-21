'use client';

import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

import type { MovieDetail, Locale } from '@/shared/types';
import { formatDisplayDate } from '@/lib/utils/date';

export default function SaveImageButton({
  movie,
  locale,
}: {
  movie: MovieDetail;
  locale: Locale;
}) {
  const t = useTranslations('Share');
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleSave() {
    setSaving(true);
    setFailed(false);
    let objectUrl: string | null = null;
    try {
      const src = movie.backdropUrl ?? movie.posterUrl;
      if (!src) {
        setFailed(true);
        return;
      }

      const img = await loadImageForCanvas(src, (u) => {
        objectUrl = u;
      });

      const W = 1200;
      const H = 1200;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setFailed(true);
        return;
      }

      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, W, H);

      // Draw image with cover-fit (centered crop)
      const imgRatio = img.width / img.height;
      const targetRatio = W / H;
      let dw = W;
      let dh = H;
      let dx = 0;
      let dy = 0;
      if (imgRatio > targetRatio) {
        // image is wider — fit height, crop width
        dh = H;
        dw = H * imgRatio;
        dx = (W - dw) / 2;
      } else {
        dw = W;
        dh = W / imgRatio;
        dy = (H - dh) / 2;
      }
      ctx.drawImage(img, dx, dy, dw, dh);

      // Gradient overlays: dark at top + darker at bottom
      const topGrad = ctx.createLinearGradient(0, 0, 0, 320);
      topGrad.addColorStop(0, 'rgba(0,0,0,0.55)');
      topGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = topGrad;
      ctx.fillRect(0, 0, W, 320);

      const bottomGrad = ctx.createLinearGradient(0, H - 600, 0, H);
      bottomGrad.addColorStop(0, 'rgba(0,0,0,0)');
      bottomGrad.addColorStop(1, 'rgba(0,0,0,0.92)');
      ctx.fillStyle = bottomGrad;
      ctx.fillRect(0, H - 600, W, 600);

      // Top-left: DayFlick branding
      ctx.fillStyle = 'rgba(255,255,255,0.95)';
      ctx.font = '600 36px "Hanken Grotesk", "Noto Sans SC", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('DayFlick', 60, 60);

      // Top-right: recommendation date
      const dateLabel = movie.date ? formatDisplayDate(movie.date, locale) : '';
      if (dateLabel) {
        ctx.font = '400 28px "Hanken Grotesk", "Noto Sans SC", sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(dateLabel, W - 60, 68);
      }

      // Bottom-left block: title + tagline + meta (year · genres).
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';

      const title = movie.tmdb.title || movie.wesluma.title;
      const maxWidth = W - 120;

      // Measure each sub-block up front so we can compute the total height
      // and pin the block to the bottom of the canvas.
      const titleFont = '600 72px "Hanken Grotesk", "Noto Sans SC", sans-serif';
      const taglineFont =
        'italic 400 32px "Hanken Grotesk", "Noto Sans SC", sans-serif';
      const metaFont = '400 30px "Hanken Grotesk", "Noto Sans SC", sans-serif';
      const websiteFont =
        '400 24px "Hanken Grotesk", "Noto Sans SC", sans-serif';

      ctx.font = titleFont;
      const titleLines = wrapText(ctx, title, maxWidth);
      const titleLineHeight = 84;
      const titleHeight = titleLines.length * titleLineHeight;

      const taglineText = movie.tmdb.tagline?.trim() ?? '';
      ctx.font = taglineFont;
      const taglineLine = taglineText
        ? truncateText(ctx, taglineText, maxWidth)
        : '';
      const taglineGap = taglineLine ? 16 : 0;
      const taglineHeight = taglineLine ? 40 : 0;

      const metaGap = 24;
      const metaHeight = 36;

      const bottomPadding = 60;

      const blockHeight =
        titleHeight +
        taglineGap +
        taglineHeight +
        metaGap +
        metaHeight;

      let y = H - bottomPadding - blockHeight;

      // Title
      ctx.fillStyle = '#ffffff';
      ctx.font = titleFont;
      for (const line of titleLines) {
        ctx.fillText(line, 60, y);
        y += titleLineHeight;
      }

      // Tagline
      if (taglineLine) {
        y += taglineGap;
        ctx.font = taglineFont;
        ctx.fillStyle = 'rgba(255,255,255,0.78)';
        ctx.fillText(taglineLine, 60, y);
        y += taglineHeight;
      }

      // Meta line: year · genres
      const year = movie.releaseDate
        ? movie.releaseDate.slice(0, 4)
        : movie.wesluma.year
          ? String(movie.wesluma.year)
          : '';
      const genres = movie.topGenres.slice(0, 3).join(' · ');
      const meta = [year, genres].filter(Boolean).join('  ·  ');
      y += metaGap;
      ctx.font = metaFont;
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.fillText(meta, 60, y);

      // Website URL — pinned to bottom-right corner
      ctx.textAlign = 'right';
      ctx.textBaseline = 'alphabetic';
      ctx.font = websiteFont;
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.fillText('dayflick.wesluma.com', W - 60, H - 60);

      // Trigger download
      canvas.toBlob((blob) => {
        if (!blob) {
          setFailed(true);
          return;
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `DayFlick-${movie.wesluma.imdb_id || movie.tmdb.id}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 'image/png');
    } catch (err) {
      console.error('SaveImageButton: failed to generate image', err);
      setFailed(true);
    } finally {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      setSaving(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleSave}
      disabled={saving}
      className="
        group inline-flex items-center gap-1.5
        font-sans text-body-md text-on-surface-variant
        hover:text-secondary transition-colors
        disabled:opacity-50 disabled:cursor-default
        cursor-pointer
      "
      aria-label={t('saveImage')}
    >
      {saving ? (
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        <Download className="size-4" aria-hidden="true" />
      )}
      <span>{saving ? t('saving') : failed ? t('failed') : t('saveImage')}</span>
    </button>
  );
}

async function loadImageForCanvas(
  src: string,
  onObjectUrl: (url: string) => void,
): Promise<HTMLImageElement> {
  const proxyUrl = `/api/image?src=${encodeURIComponent(src)}`;
  try {
    return await loadImageElement(proxyUrl, false);
  } catch {
    // fall through
  }

  try {
    const response = await fetch(src, { mode: 'cors' });
    if (response.ok) {
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      try {
        const img = await loadImageElement(objectUrl, false);
        onObjectUrl(objectUrl);
        return img;
      } catch {
        URL.revokeObjectURL(objectUrl);
      }
    }
  } catch {
    // fall through
  }

  return loadImageElement(src, true);
}

function loadImageElement(
  src: string,
  withCors: boolean,
): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (withCors) img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('image load failed'));
    img.src = src;
  });
}

function truncateText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string {
  if (ctx.measureText(text).width <= maxWidth) {
    return text;
  }
  const ellipsis = '…';
  const ellipsisWidth = ctx.measureText(ellipsis).width;
  let lo = 0;
  let hi = text.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    const candidate = text.slice(0, mid);
    if (ctx.measureText(candidate).width + ellipsisWidth <= maxWidth) {
      lo = mid;
    } else {
      hi = mid - 1;
    }
  }
  return lo > 0 ? `${text.slice(0, lo)}${ellipsis}` : '';
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const hasCJK = /[\u4e00-\u9fff\u3400-\u4dbf]/.test(text);
  if (hasCJK) {
    const lines: string[] = [];
    let current = '';
    for (const ch of text) {
      const test = current + ch;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = ch;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines.length > 0 ? lines : [text];
  }
  // Latin / word-based wrapping
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [text];
}
