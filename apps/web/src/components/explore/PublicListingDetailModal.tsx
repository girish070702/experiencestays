'use client';

import React, { useEffect, useState } from 'react';
import { X, MapPin, Check, Shield, Sparkles, Zap, Clock, Heart } from 'lucide-react';
import { fetchWishlistIds, toggleWishlistItem } from '@/lib/wishlist-api';
import { RoomPhotoTourGallery } from '@/components/rooms/RoomPhotoTourGallery';
import { SleepingArrangementsMap } from '@/components/hosting/sleeping-arrangements.types';
import { getAmenityLabel } from '@/components/hosting/amenities-catalog';
import { getAccessibilityFeatureLabel } from '@/components/hosting/accessibility-editor.types';
import { getScenicViewLabel } from '@/components/hosting/location-editor.types';
import {
  getHouseRuleSummaryItems,
  normalizeHouseRules,
} from '@/components/hosting/house-rules.types';
import {
  normalizeGuestSafety,
  PROPERTY_INFO_ITEMS,
  SAFETY_CONSIDERATIONS_ITEMS,
  SAFETY_DEVICES_ITEMS,
} from '@/components/hosting/guest-safety.types';
import {
  getLongTermPolicyLabel,
  getShortTermPolicyLabel,
  normalizeCancellationPolicy,
} from '@/components/hosting/cancellation-policy.types';

export interface PublicExploreListing {
  id: string;
  applicationNumber: string;
  category: string;
  placeType: string;
  propertyTitle: string;
  propertyDescription?: string | null;
  propertyDetailsText?: string | null;
  guestAccessText?: string | null;
  guestInteractionText?: string | null;
  otherDetailsText?: string | null;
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
  accessibilityFeatures?: string[];
  neighbourhoodDescription?: string | null;
  gettingAroundText?: string | null;
  scenicViews?: string[];
  houseRules?: Record<string, unknown> | null;
  shortTermCancellationPolicy?: string;
  longTermCancellationPolicy?: string;
  nonRefundableOption?: boolean;
  photos: Array<{ url: string; isCover?: boolean; orderIndex?: number }>;
  photoTour?: Record<string, string[]> | null;
  sleepingArrangements?: SleepingArrangementsMap | null;
  bookingType: string;
  preBookingMessage?: string;
  minNights?: number;
  maxNights?: number;
  isPreciseLocation?: boolean;
  totalFloors?: number | null;
  listingFloor?: number | null;
  yearBuilt?: number | null;
  propertySize?: number | null;
  sizeUnit?: string | null;
  host?: {
    firstName: string;
    avatarUrl?: string | null;
    isIdentityVerified?: boolean;
    memberSince?: string;
  } | null;
  basePricePaise: number;
  basePriceRupees: number;
  hasWeekendSurcharge?: boolean;
  weekendSurchargeRate?: number;
  discounts?: Record<string, number>;
  safetyDisclosures?: Record<string, unknown>;
}

interface PublicListingDetailModalProps {
  listing: PublicExploreListing | null;
  onClose: () => void;
}

export const PublicListingDetailModal: React.FC<PublicListingDetailModalProps> = ({
  listing,
  onClose,
}) => {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (!listing?.id) return;
    void fetchWishlistIds().then((ids) => setIsSaved(ids.includes(listing.id)));
  }, [listing?.id]);

  if (!listing) return null;

  const handleToggleWishlist = async () => {
    try {
      const res = await toggleWishlistItem(listing.id);
      setIsSaved(res.saved);
    } catch {
      window.location.href = `/login?redirect_url=${encodeURIComponent(`/rooms/${listing.id}`)}`;
    }
  };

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
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void handleToggleWishlist()}
              aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
              className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-700 cursor-pointer"
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-[#FF385C] text-[#FF385C]' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close listing details"
              className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {(photos.length > 0 || Object.keys(listing.photoTour || {}).length > 0) && (
            <RoomPhotoTourGallery
              title={listing.propertyTitle}
              photos={photos}
              photoTour={listing.photoTour}
            />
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
            {(listing.propertyDetailsText ||
              listing.guestAccessText ||
              listing.guestInteractionText ||
              listing.otherDetailsText) && (
              <div className="mt-4 space-y-3 pt-3 border-t border-neutral-100">
                {listing.propertyDetailsText && (
                  <div>
                    <p className="text-xs font-semibold text-neutral-900">The space</p>
                    <p className="text-sm text-neutral-600 mt-0.5 whitespace-pre-line">
                      {listing.propertyDetailsText}
                    </p>
                  </div>
                )}
                {listing.guestAccessText && (
                  <div>
                    <p className="text-xs font-semibold text-neutral-900">Guest access</p>
                    <p className="text-sm text-neutral-600 mt-0.5 whitespace-pre-line">
                      {listing.guestAccessText}
                    </p>
                  </div>
                )}
                {listing.guestInteractionText && (
                  <div>
                    <p className="text-xs font-semibold text-neutral-900">Interaction with guests</p>
                    <p className="text-sm text-neutral-600 mt-0.5 whitespace-pre-line">
                      {listing.guestInteractionText}
                    </p>
                  </div>
                )}
                {listing.otherDetailsText && (
                  <div>
                    <p className="text-xs font-semibold text-neutral-900">Other details to note</p>
                    <p className="text-sm text-neutral-600 mt-0.5 whitespace-pre-line">
                      {listing.otherDetailsText}
                    </p>
                  </div>
                )}
              </div>
            )}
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
                    <span className="truncate">{getAmenityLabel(am)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {Array.isArray(listing.accessibilityFeatures) && listing.accessibilityFeatures.length > 0 && (
            <div>
              <h3 className="text-base font-bold text-neutral-900 mb-3">Accessibility features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {listing.accessibilityFeatures.map((fid) => (
                  <div key={fid} className="flex items-center gap-2 text-sm text-neutral-700 bg-neutral-50 px-3 py-2 rounded-xl border border-neutral-200/70">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{getAccessibilityFeatureLabel(fid)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {Array.isArray(listing.scenicViews) && listing.scenicViews.length > 0 && (
            <div>
              <h3 className="text-base font-bold text-neutral-900 mb-3">Scenic views</h3>
              <div className="flex flex-wrap gap-2">
                {listing.scenicViews.map((vid) => (
                  <span
                    key={vid}
                    className="px-3 py-1.5 rounded-full bg-neutral-100 text-xs font-semibold text-neutral-800"
                  >
                    {getScenicViewLabel(vid)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(listing.neighbourhoodDescription || listing.gettingAroundText) && (
            <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-3">
              <h3 className="text-base font-bold text-neutral-900">Neighbourhood &amp; getting around</h3>
              {listing.neighbourhoodDescription && (
                <div>
                  <p className="text-xs font-semibold text-neutral-900">The neighbourhood</p>
                  <p className="text-sm text-neutral-600 mt-0.5 whitespace-pre-line">
                    {listing.neighbourhoodDescription}
                  </p>
                </div>
              )}
              {listing.gettingAroundText && (
                <div>
                  <p className="text-xs font-semibold text-neutral-900">Getting around</p>
                  <p className="text-sm text-neutral-600 mt-0.5 whitespace-pre-line">
                    {listing.gettingAroundText}
                  </p>
                </div>
              )}
            </div>
          )}

          {listing.houseRules && Object.keys(listing.houseRules).length > 0 && (() => {
            const parsedRules = normalizeHouseRules(listing.houseRules);
            const items = getHouseRuleSummaryItems(parsedRules, listing.guestCapacity);
            return (
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2">
                <h3 className="text-base font-bold text-neutral-900">House rules</h3>
                <ul className="text-sm text-neutral-700 space-y-1">
                  {items.map((item) => (
                    <li key={item.id}>• {item.label}</li>
                  ))}
                </ul>
                {parsedRules.duringStay && (
                  <p className="text-xs text-neutral-600 pt-1 whitespace-pre-line">
                    <span className="font-semibold text-neutral-900">During the stay: </span>
                    {parsedRules.duringStay}
                  </p>
                )}
                {parsedRules.beforeCheckout && (
                  <p className="text-xs text-neutral-600 whitespace-pre-line">
                    <span className="font-semibold text-neutral-900">Before checkout: </span>
                    {parsedRules.beforeCheckout}
                  </p>
                )}
                {parsedRules.finesDetails && (
                  <p className="text-xs text-neutral-600 whitespace-pre-line">
                    <span className="font-semibold text-neutral-900">Fines &amp; HOA: </span>
                    {parsedRules.finesDetails}
                  </p>
                )}
              </div>
            );
          })()}

          {(() => {
            const cp = normalizeCancellationPolicy(listing);
            return (
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 text-xs text-neutral-700 space-y-1">
                <p className="text-sm font-bold text-neutral-900">Cancellation policy</p>
                <p>
                  • Short-term stays (&lt;28 nights):{' '}
                  <span className="font-semibold text-neutral-900">
                    {getShortTermPolicyLabel(cp.shortTermCancellationPolicy)}
                  </span>
                </p>
                <p>
                  • Long-term stays (28+ nights):{' '}
                  <span className="font-semibold text-neutral-900">
                    {getLongTermPolicyLabel(cp.longTermCancellationPolicy)}
                  </span>
                </p>
                {cp.nonRefundableOption && (
                  <p className="text-emerald-700 font-medium">
                    • Non-refundable option available (10% discount)
                  </p>
                )}
              </div>
            );
          })()}

          {(() => {
            const gs = normalizeGuestSafety(listing.safetyDisclosures);
            const activeItems = [
              ...SAFETY_CONSIDERATIONS_ITEMS,
              ...SAFETY_DEVICES_ITEMS,
              ...PROPERTY_INFO_ITEMS,
            ].filter((item) => gs[item.key] === true);
            if (activeItems.length === 0 && !gs.specialConsiderations) return null;
            return (
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 text-xs text-neutral-700 space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-neutral-900 mb-1">
                  <Shield className="w-4 h-4" />
                  <span>Guest safety &amp; disclosures</span>
                </div>
                {activeItems.map((item) => (
                  <p key={item.key}>• {item.title}</p>
                ))}
                {gs.hasExteriorCameras && gs.exteriorCameraDetails && (
                  <p className="text-neutral-600 pt-1 italic">
                    Camera details: &ldquo;{gs.exteriorCameraDetails}&rdquo;
                  </p>
                )}
                {gs.specialConsiderations && (
                  <p className="text-neutral-600 pt-1">
                    <span className="font-semibold text-neutral-900">Special considerations: </span>
                    {gs.specialConsiderations}
                  </p>
                )}
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
};
