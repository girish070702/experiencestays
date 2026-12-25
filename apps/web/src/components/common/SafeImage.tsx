'use client';

import React, { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { getSpaceLabel } from '@/components/hosting/photo-tour-presets';

const API_ORIGIN = (
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'
).replace(/\/api\/v1\/?$/, '');

export function resolveWebMediaUrl(raw: unknown): string {
  const str =
    typeof raw === 'string'
      ? raw.trim()
      : typeof (raw as { url?: unknown } | null)?.url === 'string'
        ? String((raw as { url: string }).url).trim()
        : '';
  if (!str) return '';
  if (/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+):4000(\/|$)/i.test(str)) {
    return str.replace(/^https?:\/\/[^/]+/i, API_ORIGIN);
  }
  if (/^https?:\/\//i.test(str) || str.startsWith('/images/')) return str;
  return str.startsWith('/') ? `${API_ORIGIN}${str}` : `${API_ORIGIN}/${str}`;
}

export function resolveListingCoverUrl(
  photos: unknown[],
  photoTour?: Record<string, string[]> | null,
): string {
  const list = Array.isArray(photos) ? photos : [];
  const coverObj = list.find(
    (p): p is { url?: string; isCover?: boolean } =>
      typeof p === 'object' && p !== null && Boolean((p as { isCover?: boolean }).isCover),
  );
  const firstEntry = list[0];
  const raw =
    coverObj?.url ||
    (typeof firstEntry === 'string'
      ? firstEntry
      : (firstEntry as { url?: string } | undefined)?.url) ||
    Object.values(photoTour || {})
      .flat()
      .find((u) => typeof u === 'string' && u.trim()) ||
    '';
  return resolveWebMediaUrl(raw);
}

export interface SpacePhotoSection {
  spaceId: string;
  label: string;
  urls: string[];
}

export function buildSpacePhotoSections(
  photos: Array<{ url?: string; isCover?: boolean; orderIndex?: number } | string>,
  photoTour?: Record<string, string[]> | null,
): SpacePhotoSection[] {
  const sections: SpacePhotoSection[] = [];
  const seenInTour = new Set<string>();

  for (const [spaceId, rawUrls] of Object.entries(photoTour || {})) {
    if (!Array.isArray(rawUrls)) continue;
    const urls = Array.from(new Set(rawUrls.map((u) => resolveWebMediaUrl(u)).filter(Boolean)));
    if (urls.length === 0) continue;
    urls.forEach((u) => seenInTour.add(u));
    sections.push({ spaceId, label: getSpaceLabel(spaceId), urls });
  }

  const extraUrls = (Array.isArray(photos) ? photos : [])
    .map((p) => resolveWebMediaUrl(p))
    .filter((u) => Boolean(u) && !seenInTour.has(u));

  if (extraUrls.length > 0) {
    sections.push({
      spaceId: sections.length > 0 ? 'additional' : 'all-photos',
      label: sections.length > 0 ? 'Additional photos' : 'All photos',
      urls: Array.from(new Set(extraUrls)),
    });
  }

  return sections;
}

interface SafeImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  fallbackClassName?: string;
  iconClassName?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackClassName = 'w-full h-full flex items-center justify-center bg-neutral-100 text-neutral-400',
  iconClassName = 'w-7 h-7',
}) => {
  const resolved = resolveWebMediaUrl(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [resolved]);

  if (!resolved || failed) {
    return (
      <div className={fallbackClassName} role="img" aria-label={alt}>
        <ImageOff className={iconClassName} />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={resolved}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
};
