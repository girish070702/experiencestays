'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import { HouseIcon } from './category-icons';

interface SimilarListingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  basePrice: number;
  formattedAddress?: string;
  category?: string;
}

/**
 * Full-Screen Real Map Comparison Modal (Image 12 Parity)
 * Real interactive Google map with live price markers and floating comparison card.
 */
export const SimilarListingsModal: React.FC<SimilarListingsModalProps> = ({
  isOpen,
  onClose,
  basePrice,
  formattedAddress,
  category = 'home/flat',
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(14);

  if (!isOpen) return null;

  // Live nearby benchmark pins will be populated from the market-comparison API
  const benchmarkPins: Array<{ id: string | number; price: number; top: string; left: string }> = [];

  const currentYear = new Date().getFullYear();
  const nextYear = currentYear + 1;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 lg:p-8 bg-black/60 backdrop-blur-sm animate-fade-in">
      {/* Full-Screen Rounded Modal Shell (Image 12 Parity) */}
      <div className="relative w-full h-full max-w-[1440px] max-h-[94vh] rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-2xl bg-white border border-neutral-300 flex flex-col">
        {/* Top-Left Floating Close Button (Image 12 Parity) */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close similar listings map"
          className="absolute top-5 left-5 z-30 w-10 h-10 rounded-full bg-white shadow-md border border-neutral-200 flex items-center justify-center hover:bg-neutral-100 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4 text-neutral-800 stroke-[2.5]" />
        </button>

        {/* Real Interactive Google Map Embed */}
        <div className="absolute inset-0 w-full h-full bg-neutral-100 overflow-hidden">
          <iframe
            title="Similar Listings Real Map"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              formattedAddress || 'Civil Lines, Jaipur, Rajasthan, India'
            )}&t=m&z=${zoomLevel}&ie=UTF8&iwloc=&output=embed`}
            className="absolute inset-0 w-full h-full border-0 pointer-events-auto"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Map Overlay Markers Layer (Image 12 Parity) */}
          <div className="absolute inset-0 pointer-events-none z-20">
            {/* 1. Host's Listing Selected Marker (Pink/Red Pill with House Icon) */}
            <div
              style={{ top: '52%', left: '26%' }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto bg-[#E51D54] hover:bg-[#d61146] text-white px-3.5 py-1.5 rounded-full font-bold text-sm shadow-xl flex items-center gap-1.5 ring-2 ring-white select-none transition-transform hover:scale-105 cursor-pointer"
            >
              <HouseIcon className="w-4 h-4 text-white stroke-[2.2]" />
              <span>₹{(basePrice || 2034).toLocaleString('en-IN')}</span>
            </div>

            {/* 2. Surrounding Similar Listings Markers (White Rounded Pills with Black Text) */}
            {benchmarkPins.map((pin) => (
              <div
                key={pin.id}
                style={{ top: pin.top, left: pin.left }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto bg-white hover:bg-neutral-50 text-neutral-900 px-3 py-1 rounded-full font-bold text-xs sm:text-sm shadow-md border border-neutral-300 ring-1 ring-black/5 select-none transition-transform hover:scale-110 cursor-pointer"
              >
                ₹{pin.price.toLocaleString('en-IN')}
              </div>
            ))}
          </div>

          {/* Bottom-Left Zoom Controls (+ / -) */}
          <div className="absolute bottom-6 left-6 z-30 flex flex-col bg-white rounded-xl shadow-lg border border-neutral-200 overflow-hidden divide-y divide-neutral-200 select-none">
            <button
              type="button"
              onClick={() => setZoomLevel((prev) => Math.min(prev + 1, 18))}
              aria-label="Zoom in"
              className="w-9 h-9 flex items-center justify-center font-bold text-base text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel((prev) => Math.max(prev - 1, 10))}
              aria-label="Zoom out"
              className="w-9 h-9 flex items-center justify-center font-bold text-base text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              &minus;
            </button>
          </div>
        </div>

        {/* Floating Top-Right Comparison Card (Image 12 Parity) */}
        <div className="absolute top-6 right-6 z-30 max-w-sm sm:max-w-md w-full bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-neutral-100/90 pointer-events-auto flex flex-col">
          <h3 className="text-xl sm:text-2xl font-semibold text-neutral-900 tracking-tight">
            Compare similar listings
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 mt-1 font-normal">
            Entire {category.toLowerCase()} &middot; 1&ndash;2 bedrooms
          </p>
          <p className="text-xs sm:text-sm text-neutral-500 mt-0.5 font-normal">
            25 Nov {currentYear} &ndash; 25 Nov {nextYear}
          </p>

          <div className="mt-6 pt-5 border-t border-neutral-100">
            <h4 className="text-base sm:text-lg font-semibold text-neutral-900">Booked listings</h4>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed font-normal">
              {benchmarkPins.length > 0
                ? 'Comparison prices are based on verified local stays booked for similar dates.'
                : 'Live local booking comparison data is not available for this address yet.'}
            </p>
            <button
              type="button"
              onClick={() => {
                void showAppAlert({
                  variant: 'info',
                  title: 'Booked listings comparison',
                  message:
                    'Experience Stays benchmark pricing is computed from verified local booked stays when available.',
                });
              }}
              className="underline font-semibold text-neutral-900 text-xs sm:text-sm mt-3.5 inline-block cursor-pointer hover:text-black text-left"
            >
              Learn more
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
