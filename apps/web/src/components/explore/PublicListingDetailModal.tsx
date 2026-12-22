'use client';

import React from 'react';
import { X, MapPin, Check, Shield, Sparkles, Zap, Clock } from 'lucide-react';

export interface PublicExploreListing {
  id: string;
  applicationNumber: string;
  category: string;
  placeType: string;
  propertyTitle: string;
  propertyDescription?: string | null;
  highlights?: string[];
  formattedAddress: string;
  city: string;
  state: string;
  country: string;
  guestCapacity: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  hasBedroomLock?: boolean;
  amenityIds?: string[];
  photos: Array<{ url: string; isCover?: boolean; orderIndex?: number }>;
  bookingType: string;
  preBookingMessage?: string;
  basePricePaise: number;
  basePriceRupees: number;
  hasWeekendSurcharge?: boolean;
  weekendSurchargeRate?: number;
  discounts?: Record<string, number>;
  safetyDisclosures?: Record<string, boolean>;
}

interface PublicListingDetailModalProps {
  listing: PublicExploreListing | null;
  onClose: () => void;
}

export const PublicListingDetailModal: React.FC<PublicListingDetailModalProps> = ({
  listing,
  onClose,
}) => {
  if (!listing) return null;

  const photos = Array.isArray(listing.photos) ? listing.photos : [];
  const highlights = Array.isArray(listing.highlights) ? listing.highlights : [];
  const amenities = Array.isArray(listing.amenityIds) ? listing.amenityIds : [];
  const safety = listing.safetyDisclosures || {};
  const priceRupees = Math.round(listing.basePriceRupees || (listing.basePricePaise || 0) / 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-neutral-100">
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-xs px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-rose-600 uppercase tracking-wider">
              {listing.category} • {listing.placeType.replace('_', ' ')}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mt-0.5">
              {listing.propertyTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close listing details"
            className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {photos.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {photos.map((p, idx) => (
                <div
                  key={`${p.url}-${idx}`}
                  className={`relative rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200 ${
                    idx === 0 ? 'sm:col-span-2 aspect-video' : 'aspect-video'
                  }`}
                >
                  <img
                    src={p.url}
                    alt={`${listing.propertyTitle} photo ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-neutral-200">
            <div>
              <div className="flex items-center gap-1.5 text-sm text-neutral-600">
                <MapPin className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{listing.city}, {listing.state}, {listing.country}</span>
              </div>
              <p className="text-sm font-medium text-neutral-900 mt-1">
                {listing.guestCapacity} guests · {listing.bedrooms} bedrooms · {listing.beds} beds · {listing.bathrooms} baths
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-neutral-900">
                ₹{priceRupees.toLocaleString('en-IN')}{' '}
                <span className="text-sm font-normal text-neutral-500">/ night</span>
              </p>
              {listing.hasWeekendSurcharge && Number(listing.weekendSurchargeRate ?? 0) > 0 && (
                <p className="text-xs text-neutral-600 mt-0.5 tabular-nums">
                  Fri &amp; Sat: ₹
                  {Math.round(
                    priceRupees * (1 + Number(listing.weekendSurchargeRate ?? 0) / 100),
                  ).toLocaleString('en-IN')}{' '}
                  / night (+{listing.weekendSurchargeRate}%)
                </p>
              )}
              {(Number(listing.discounts?.weekly ?? 0) > 0 ||
                Number(listing.discounts?.monthly ?? 0) > 0) && (
                <p className="text-xs text-emerald-700 font-medium mt-0.5 tabular-nums">
                  {[
                    Number(listing.discounts?.weekly ?? 0) > 0
                      ? `${listing.discounts?.weekly}% weekly off`
                      : null,
                    Number(listing.discounts?.monthly ?? 0) > 0
                      ? `${listing.discounts?.monthly}% monthly off`
                      : null,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}
              <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 mt-0.5">
                {listing.bookingType === 'INSTANT_BOOK' || listing.bookingType === 'INSTANT' ? (
                  <>
                    <Zap className="w-3.5 h-3.5 text-amber-500" />
                    Instant Book
                  </>
                ) : listing.bookingType === 'INSTANT_TRACK_RECORD' ? (
                  <>
                    <Zap className="w-3.5 h-3.5 text-emerald-600" />
                    Instant Book (Good track record)
                  </>
                ) : (
                  <>
                    <Clock className="w-3.5 h-3.5 text-neutral-500" />
                    Approve or decline requests
                  </>
                )}
              </span>
            </div>
          </div>

          {highlights.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {highlights.map((h) => (
                <span key={h} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-100 text-xs font-semibold text-neutral-800">
                  <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                  {h}
                </span>
              ))}
            </div>
          )}

          <div>
            <h3 className="text-base font-bold text-neutral-900 mb-2">About this place</h3>
            <p className="text-sm text-neutral-600 leading-relaxed whitespace-pre-line">
              {listing.propertyDescription || 'Verified Experience Stays property.'}
            </p>
          </div>

          {listing.preBookingMessage && (
            <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 text-sm text-neutral-700">
              <p className="text-xs font-semibold text-neutral-900 mb-1">
                Message from host before booking
              </p>
              <p className="whitespace-pre-line">{listing.preBookingMessage}</p>
            </div>
          )}

          {amenities.length > 0 && (
            <div>
              <h3 className="text-base font-bold text-neutral-900 mb-3">What this place offers</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {amenities.map((am) => (
                  <div key={am} className="flex items-center gap-2 text-sm text-neutral-700 bg-neutral-50 px-3 py-2 rounded-xl border border-neutral-200/70">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="truncate">{am}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(safety.hasExteriorCameras || safety.hasNoiseMonitors || safety.hasWeaponsOnProperty) && (
            <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 text-xs text-neutral-700 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-neutral-900 mb-1">
                <Shield className="w-4 h-4" />
                <span>Safety disclosures</span>
              </div>
              {safety.hasExteriorCameras && <p>• Exterior security cameras on property</p>}
              {safety.hasNoiseMonitors && <p>• Noise decibel monitors on property</p>}
              {safety.hasWeaponsOnProperty && <p>• Weapons on property</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
