'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, Images, X } from 'lucide-react';
import {
  buildSpacePhotoSections,
  resolveWebMediaUrl,
  SafeImage,
} from '@/components/common/SafeImage';
import { LightboxPhotoItem, RoomPhotoLightbox } from './RoomPhotoLightbox';

interface RoomPhotoTourGalleryProps {
  title: string;
  photos: Array<{ url?: string; isCover?: boolean; orderIndex?: number } | string>;
  photoTour?: Record<string, string[]> | null;
}

export const RoomPhotoTourGallery: React.FC<RoomPhotoTourGalleryProps> = ({
  title,
  photos,
  photoTour,
}) => {
  const [showTourModal, setShowTourModal] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const normalizedPhotos = useMemo(
    () =>
      (Array.isArray(photos) ? photos : [])
        .map((p) => ({
          url: resolveWebMediaUrl(p),
          isCover: typeof p === 'object' && p !== null ? Boolean(p.isCover) : false,
        }))
        .filter((p) => Boolean(p.url)),
    [photos],
  );

  const sections = useMemo(
    () => buildSpacePhotoSections(photos, photoTour),
    [photos, photoTour],
  );

  const displayPhotos = useMemo(() => {
    if (normalizedPhotos.length > 0) return normalizedPhotos;
    return sections
      .flatMap((s) => s.urls)
      .map((url, idx) => ({ url, isCover: idx === 0 }));
  }, [normalizedPhotos, sections]);

  const lightboxItems: LightboxPhotoItem[] = useMemo(() => {
    if (sections.length > 0) {
      return sections.flatMap((s) =>
        s.urls.map((url) => ({ url, spaceLabel: s.label })),
      );
    }
    return displayPhotos.map((p) => ({ url: p.url }));
  }, [sections, displayPhotos]);

  const openLightboxForUrl = (url: string) => {
    const idx = lightboxItems.findIndex((item) => item.url === url);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const coverPhoto =
    displayPhotos.find((p) => p.isCover)?.url || displayPhotos[0]?.url;
  const secondaryPhotos = displayPhotos
    .filter((p) => p.url && p.url !== coverPhoto)
    .slice(0, 4);

  useEffect(() => {
    if (!showTourModal || lightboxIndex !== null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowTourModal(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showTourModal, lightboxIndex]);

  const scrollToSpace = (spaceId: string) => {
    sectionRefs.current[spaceId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <div className="relative grid grid-cols-1 md:grid-cols-12 gap-2.5 rounded-3xl overflow-hidden bg-neutral-100 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
        <button
          type="button"
          onClick={() => setShowTourModal(true)}
          className={`${secondaryPhotos.length > 0 ? 'md:col-span-6' : 'md:col-span-12'} relative aspect-[16/10] md:aspect-[4/3] bg-neutral-200 overflow-hidden cursor-pointer group`}
        >
          {coverPhoto ? (
            <SafeImage
              src={coverPhoto}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-[1.02] group-hover:brightness-95 transition-all duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-neutral-500 text-sm">
              No photo available
            </div>
          )}
        </button>

        {secondaryPhotos.length > 0 && (
          <div className="md:col-span-6 grid grid-cols-2 gap-2.5">
            {secondaryPhotos.map((p, idx) => (
              <button
                key={`${p.url}-${idx}`}
                type="button"
                onClick={() => setShowTourModal(true)}
                className="relative aspect-[4/3] bg-neutral-200 overflow-hidden cursor-pointer group"
              >
                <SafeImage
                  src={p.url}
                  alt={`${title} ${idx + 2}`}
                  className="w-full h-full object-cover group-hover:brightness-95 transition-all"
                />
              </button>
            ))}
          </div>
        )}

        {displayPhotos.length > 0 && (
          <button
            type="button"
            onClick={() => setShowTourModal(true)}
            className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 backdrop-blur-md hover:bg-white border border-neutral-200/80 text-xs font-semibold text-neutral-900 shadow-md cursor-pointer transition-all"
          >
            <Images className="w-4 h-4" />
            <span>Show all {displayPhotos.length} photos</span>
          </button>
        )}
      </div>

      {showTourModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo tour"
          className="fixed inset-0 z-50 bg-white overflow-y-auto"
        >
          <div className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-neutral-200 px-4 sm:px-8 py-3.5 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setShowTourModal(false)}
              aria-label="Back to listing"
              className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-800 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-base sm:text-lg font-semibold text-neutral-900">Photo tour</h2>
            <button
              type="button"
              onClick={() => setShowTourModal(false)}
              aria-label="Close photo tour"
              className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="max-w-5xl mx-auto px-4 sm:px-8 py-6 space-y-10">
            {sections.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-3 border-b border-neutral-200">
                {sections.map((sec) => (
                  <button
                    key={sec.spaceId}
                    type="button"
                    onClick={() => scrollToSpace(sec.spaceId)}
                    className="shrink-0 w-32 text-left group cursor-pointer"
                  >
                    <div className="w-32 h-24 rounded-xl overflow-hidden bg-neutral-100 border border-neutral-200">
                      <SafeImage
                        src={sec.urls[0]}
                        alt={sec.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-neutral-900 truncate">
                      {sec.label}
                    </p>
                  </button>
                ))}
              </div>
            )}

            {sections.map((sec) => (
              <section
                key={sec.spaceId}
                ref={(el) => {
                  sectionRefs.current[sec.spaceId] = el;
                }}
                className="space-y-4 scroll-mt-20"
              >
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-semibold text-neutral-900">{sec.label}</h3>
                  <span className="text-xs text-neutral-500">
                    {sec.urls.length} {sec.urls.length === 1 ? 'photo' : 'photos'}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {sec.urls.map((url, idx) => (
                    <button
                      key={`${url}-${idx}`}
                      type="button"
                      onClick={() => openLightboxForUrl(url)}
                      className={`aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-100 cursor-pointer group ${
                        sec.urls.length % 2 === 1 && idx === 0 ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <SafeImage
                        src={url}
                        alt={`${sec.label} ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:brightness-95 transition-all"
                      />
                    </button>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      <RoomPhotoLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        title={title}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </>
  );
};
