'use client';

import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SafeImage } from '@/components/common/SafeImage';

export interface LightboxPhotoItem {
  url: string;
  spaceLabel?: string;
}

interface RoomPhotoLightboxProps {
  items: LightboxPhotoItem[];
  activeIndex: number | null;
  title: string;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

export const RoomPhotoLightbox: React.FC<RoomPhotoLightboxProps> = ({
  items,
  activeIndex,
  title,
  onChangeIndex,
  onClose,
}) => {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [isOpen, activeIndex, items.length, onChangeIndex, onClose]);

  if (!isOpen || activeIndex === null) return null;

  const current = items[activeIndex];
  const canNavigate = items.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Fullscreen photo viewer"
      className="fixed inset-0 z-[60] bg-neutral-950/95 text-white flex flex-col"
    >
      <div className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-white/10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen photo"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full hover:bg-white/10 text-sm font-medium cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
          <span>Close</span>
        </button>

        <div className="text-center">
          <p className="text-sm font-semibold">
            {activeIndex + 1} / {items.length}
          </p>
          {current?.spaceLabel && (
            <p className="text-xs text-neutral-400">{current.spaceLabel}</p>
          )}
        </div>

        <div className="w-20" />
      </div>

      <div className="relative flex-1 flex items-center justify-center p-4 sm:p-10 min-h-0">
        {canNavigate && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <div className="w-full h-full max-w-5xl max-h-[82vh] flex items-center justify-center">
          <SafeImage
            src={current?.url}
            alt={current?.spaceLabel ? `${title} - ${current.spaceLabel}` : title}
            className="max-w-full max-h-[80vh] w-auto h-auto object-contain rounded-xl"
            fallbackClassName="w-full h-80 flex items-center justify-center bg-neutral-900 text-neutral-500 rounded-xl"
            iconClassName="w-10 h-10"
          />
        </div>

        {canNavigate && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>
    </div>
  );
};
