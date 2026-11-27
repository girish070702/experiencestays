'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, Monitor, Smartphone, ChevronLeft, ChevronRight, MapPin, Clock, Home, ShieldCheck } from 'lucide-react';

interface ListingPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  listing: {
    title: string;
    category?: string;
    city?: string;
    state?: string;
    checkInTime?: string;
    checkOutTime?: string;
    directions?: string;
    houseRules?: string;
    photos?: { url: string }[];
  };
}

/**
 * Guest Preview Modal (Images 10 & 11 Parity)
 * Provides desktop split view and mobile device frame preview.
 */
export const ListingPreviewModal: React.FC<ListingPreviewModalProps> = ({
  isOpen,
  onClose,
  listing,
}) => {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState<number>(0);

  if (!isOpen) return null;

  const photos = listing.photos && listing.photos.length > 0 ? listing.photos : [];
  const city = listing.city || 'Jaipur';
  const state = listing.state || 'Rajasthan';
  const checkIn = listing.checkInTime || '3:00 pm';
  const checkOut = listing.checkOutTime || '11:00 am';

  const nextPhoto = () => {
    if (photos.length > 1) {
      setCurrentPhotoIdx((prev) => (prev + 1) % photos.length);
    }
  };

  const prevPhoto = () => {
    if (photos.length > 1) {
      setCurrentPhotoIdx((prev) => (prev - 1 + photos.length) % photos.length);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col animate-fade-in font-sans">
      {/* Top Bar with Close button & Center Device Switcher (Images 10 & 11 Parity) */}
      <header className="w-full border-b border-neutral-200 px-6 py-3.5 flex items-center justify-between bg-white shrink-0">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="p-2 rounded-full hover:bg-neutral-100 text-neutral-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[2.2]" />
        </button>

        {/* Center Device Switcher Pill */}
        <div className="flex items-center gap-1 bg-neutral-100 p-1 rounded-full border border-neutral-200">
          <button
            type="button"
            onClick={() => setDeviceMode('desktop')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              deviceMode === 'desktop'
                ? 'bg-white text-neutral-900 shadow-xs'
                : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            <Monitor className="w-4 h-4" />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setDeviceMode('mobile')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              deviceMode === 'mobile'
                ? 'bg-white text-neutral-900 shadow-xs'
                : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Mobile</span>
          </button>
        </div>

        <div className="w-9" />
      </header>

      {/* Main Body */}
      <div className="flex-1 bg-[#F7F7F7] overflow-y-auto flex items-center justify-center p-4 sm:p-8">
        {deviceMode === 'desktop' ? (
          /* ================= DESKTOP VIEW (Image 10 Parity) ================= */
          <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 my-auto">
            {/* Left Card: Stay Details */}
            <div className="bg-white rounded-3xl border border-neutral-200 shadow-xs p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-6">
                  Your stay in {city}
                </h2>

                {/* Photo Carousel or House Wave Illustration */}
                <div className="relative aspect-16/10 rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200 group mb-6">
                  {photos.length > 0 && photos[currentPhotoIdx] ? (
                    <Image
                      src={photos[currentPhotoIdx]!.url}
                      alt="Listing photo"
                      fill
                      className="object-cover"
                    />
                  ) : (
                    /* Minimal House Wave Illustration */
                    <div className="w-full h-full flex flex-col items-center justify-center bg-white p-6">
                      <svg viewBox="0 0 100 80" className="w-36 h-auto select-none" aria-hidden="true">
                        <path d="M10 50L50 15l40 35h-8L50 24 18 50z" fill="#B84B12" />
                        <path d="M72 32v-12h8v19z" fill="#B84B12" />
                        <rect x="34" y="38" width="9" height="9" rx="2" fill="#B84B12" />
                        <rect x="47" y="38" width="9" height="9" rx="2" fill="#B84B12" />
                        <rect x="34" y="50" width="9" height="9" rx="2" fill="#B84B12" />
                        <rect x="47" y="50" width="9" height="9" rx="2" fill="#B84B12" />
                        <path d="M10 65c15 0 20-8 35-8s20 8 35 8 15-4 15-4v10H10z" fill="#0B2545" />
                      </svg>
                    </div>
                  )}

                  {/* Carousel Left / Right Buttons */}
                  {photos.length > 1 && (
                    <div className="absolute inset-0 flex items-center justify-between px-3 pointer-events-none">
                      <button
                        type="button"
                        onClick={prevPhoto}
                        aria-label="Previous photo"
                        className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-neutral-800 shadow-md flex items-center justify-center transition-all cursor-pointer pointer-events-auto"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={nextPhoto}
                        aria-label="Next photo"
                        className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-neutral-800 shadow-md flex items-center justify-center transition-all cursor-pointer pointer-events-auto"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Times & Details List */}
                <div className="space-y-4 divide-y divide-neutral-100 text-left">
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-3 text-neutral-700">
                      <Clock className="w-4 h-4 text-neutral-500" />
                      <span className="text-sm font-medium">Check-in</span>
                    </div>
                    <span className="text-sm font-semibold text-neutral-900">{checkIn}</span>
                  </div>

                  <div className="flex items-center justify-between pt-3">
                    <div className="flex items-center gap-3 text-neutral-700">
                      <Clock className="w-4 h-4 text-neutral-500" />
                      <span className="text-sm font-medium">Checkout</span>
                    </div>
                    <span className="text-sm font-semibold text-neutral-900">{checkOut}</span>
                  </div>

                  <div className="pt-3">
                    <div className="flex items-center gap-3 text-neutral-700 mb-1">
                      <MapPin className="w-4 h-4 text-neutral-500" />
                      <span className="text-sm font-medium">Getting there</span>
                    </div>
                    <p className="text-xs text-neutral-500 pl-7">
                      {listing.directions || `${city}, ${state}, India`}
                    </p>
                  </div>

                  <div className="pt-3">
                    <div className="flex items-center gap-3 text-neutral-700 mb-1">
                      <ShieldCheck className="w-4 h-4 text-neutral-500" />
                      <span className="text-sm font-medium">House rules</span>
                    </div>
                    <p className="text-xs text-neutral-500 pl-7">
                      {listing.houseRules || 'Review these details for a smooth stay.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card: Full Interactive Google Map with Circular Pin (Image 10 Parity) */}
            <div className="rounded-3xl overflow-hidden border border-neutral-200 shadow-xs relative h-[420px] md:h-auto min-h-[460px] bg-[#EBECE7]">
              <iframe
                title="Guest Preview Map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  `${city}, ${state}, India`
                )}&t=m&z=15&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              {/* Circular House Marker Pin */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-12 h-12 rounded-full bg-neutral-900 text-white flex items-center justify-center shadow-xl border-2 border-white ring-4 ring-black/10">
                  <Home className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ================= MOBILE VIEW (Image 11 Parity) ================= */
          <div className="w-[360px] h-[720px] rounded-[52px] border-[12px] border-neutral-900 bg-neutral-900 shadow-2xl overflow-hidden flex flex-col relative select-none">
            {/* Phone Top Notch / Dynamic Island */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-neutral-900 rounded-b-xl z-30 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-neutral-800" />
            </div>

            {/* Phone Screen Container */}
            <div className="flex-1 bg-white overflow-y-auto pt-7 px-5 pb-8 flex flex-col text-left">
              {/* Status bar mockup */}
              <div className="flex items-center justify-between text-[11px] font-semibold text-neutral-800 mb-4 px-1">
                <span>9:41</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px]">5G</span>
                  <div className="w-5 h-2.5 rounded-sm border border-neutral-800 p-0.5 flex items-center">
                    <div className="w-full h-full bg-neutral-800 rounded-xs" />
                  </div>
                </div>
              </div>

              <h2 className="text-xl font-bold text-neutral-900 tracking-tight mb-4">
                Your stay in {city}
              </h2>

              {/* Photo Carousel or House Wave */}
              <div className="relative aspect-16/10 rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200 mb-5">
                {photos.length > 0 && photos[currentPhotoIdx] ? (
                  <Image
                    src={photos[currentPhotoIdx]!.url}
                    alt="Listing photo"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-white p-4">
                    <svg viewBox="0 0 100 80" className="w-28 h-auto" aria-hidden="true">
                      <path d="M10 50L50 15l40 35h-8L50 24 18 50z" fill="#B84B12" />
                      <path d="M72 32v-12h8v19z" fill="#B84B12" />
                      <rect x="34" y="38" width="9" height="9" rx="2" fill="#B84B12" />
                      <rect x="47" y="38" width="9" height="9" rx="2" fill="#B84B12" />
                      <rect x="34" y="50" width="9" height="9" rx="2" fill="#B84B12" />
                      <rect x="47" y="50" width="9" height="9" rx="2" fill="#B84B12" />
                      <path d="M10 65c15 0 20-8 35-8s20 8 35 8 15-4 15-4v10H10z" fill="#0B2545" />
                    </svg>
                  </div>
                )}
                {photos.length > 1 && (
                  <div className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
                    <button
                      type="button"
                      onClick={prevPhoto}
                      className="w-7 h-7 rounded-full bg-white/90 text-neutral-800 shadow flex items-center justify-center cursor-pointer pointer-events-auto"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextPhoto}
                      className="w-7 h-7 rounded-full bg-white/90 text-neutral-800 shadow flex items-center justify-center cursor-pointer pointer-events-auto"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Times & Details */}
              <div className="space-y-3 divide-y divide-neutral-100 text-xs">
                <div className="flex items-center justify-between pt-1">
                  <span className="text-neutral-600">Check-in</span>
                  <span className="font-semibold text-neutral-900">{checkIn}</span>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-neutral-600">Checkout</span>
                  <span className="font-semibold text-neutral-900">{checkOut}</span>
                </div>
                <div className="pt-2">
                  <span className="font-semibold text-neutral-900 block mb-0.5">Getting there</span>
                  <span className="text-neutral-500">
                    {listing.directions || `${city}, ${state}, India`}
                  </span>
                </div>
                <div className="pt-2">
                  <span className="font-semibold text-neutral-900 block mb-0.5">House rules</span>
                  <span className="text-neutral-500">
                    {listing.houseRules || 'Review these details for a smooth stay.'}
                  </span>
                </div>
              </div>

              {/* Location Snippet */}
              <div className="mt-5 rounded-xl overflow-hidden h-36 border border-neutral-200 relative">
                <iframe
                  title="Mobile Map"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    `${city}, ${state}, India`
                  )}&t=m&z=14&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
