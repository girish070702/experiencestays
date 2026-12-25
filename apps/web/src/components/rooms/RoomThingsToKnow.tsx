'use client';

import React, { useState } from 'react';
import { Home, MapPin, MessageSquare, ShieldCheck, Star } from 'lucide-react';
import { getScenicViewLabel } from '@/components/hosting/location-editor.types';
import { getHouseRuleSummaryItems, normalizeHouseRules } from '@/components/hosting/house-rules.types';

interface RoomThingsToKnowProps {
  formattedAddress: string;
  city: string;
  state: string;
  country: string;
  isPreciseLocation?: boolean;
  neighbourhoodDescription?: string | null;
  gettingAroundText?: string | null;
  scenicViews?: string[];
  totalFloors?: number | null;
  listingFloor?: number | null;
  yearBuilt?: number | null;
  propertySize?: number | null;
  sizeUnit?: string | null;
  guestCapacity: number;
  houseRules?: Record<string, unknown> | null;
  safetyDisclosures?: Record<string, unknown> | null;
  amenityIds: string[];
  host?: {
    firstName: string;
    avatarUrl?: string | null;
    isIdentityVerified?: boolean;
    memberSince?: string;
  } | null;
}

export const RoomThingsToKnow: React.FC<RoomThingsToKnowProps> = ({
  formattedAddress,
  city,
  state,
  country,
  isPreciseLocation,
  neighbourhoodDescription,
  gettingAroundText,
  scenicViews = [],
  totalFloors,
  listingFloor,
  yearBuilt,
  propertySize,
  sizeUnit,
  guestCapacity,
  houseRules,
  safetyDisclosures,
  amenityIds,
  host,
}) => {
  const [contactNotice, setContactNotice] = useState(false);
  const normalizedRules = normalizeHouseRules(houseRules);
  const ruleItems = getHouseRuleSummaryItems(normalizedRules, guestCapacity);
  const safety = (safetyDisclosures || {}) as Record<string, boolean>;

  return (
    <div className="space-y-10 pt-8 border-t border-neutral-200">
      {/* Property Details */}
      {(propertySize || yearBuilt || totalFloors) && (
        <section>
          <h2 className="text-xl font-semibold text-neutral-900 mb-3">Property details</h2>
          <div className="flex flex-wrap gap-3 text-sm text-neutral-700">
            {propertySize && (
              <span className="px-3.5 py-1.5 rounded-xl bg-neutral-100">
                Size: {propertySize} {sizeUnit || 'sq ft'}
              </span>
            )}
            {totalFloors && (
              <span className="px-3.5 py-1.5 rounded-xl bg-neutral-100">
                Floor {listingFloor || 1} of {totalFloors}
              </span>
            )}
            {yearBuilt && (
              <span className="px-3.5 py-1.5 rounded-xl bg-neutral-100">Built in {yearBuilt}</span>
            )}
          </div>
        </section>
      )}

      {/* Where you'll be */}
      <section className="pt-8 border-t border-neutral-200 space-y-4">
        <h2 className="text-xl font-semibold text-neutral-900">Where you&apos;ll be</h2>
        <p className="text-sm text-neutral-600">
          {isPreciseLocation ? formattedAddress : `${city}, ${state}, ${country}`}
        </p>

        <div className="h-56 rounded-2xl bg-neutral-100 border border-neutral-200 relative overflow-hidden flex items-center justify-center">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(to right, #e5e5e5 1px, transparent 1px), linear-gradient(to bottom, #e5e5e5 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          {isPreciseLocation ? (
            <div className="w-11 h-11 rounded-full bg-[#FF385C] text-white flex items-center justify-center shadow-lg relative z-10">
              <MapPin className="w-5 h-5" />
            </div>
          ) : (
            <div className="w-28 h-28 rounded-full bg-neutral-900/15 flex items-center justify-center relative z-10">
              <div className="w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center shadow-md">
                <Home className="w-4 h-4" />
              </div>
            </div>
          )}
        </div>

        {neighbourhoodDescription && (
          <div>
            <h3 className="text-sm font-semibold text-neutral-900">Neighbourhood</h3>
            <p className="text-sm text-neutral-600 mt-1 whitespace-pre-line">{neighbourhoodDescription}</p>
          </div>
        )}
        {gettingAroundText && (
          <div>
            <h3 className="text-sm font-semibold text-neutral-900">Getting around</h3>
            <p className="text-sm text-neutral-600 mt-1 whitespace-pre-line">{gettingAroundText}</p>
          </div>
        )}
        {scenicViews.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {scenicViews.map((v) => (
              <span key={v} className="px-3 py-1 rounded-full bg-neutral-100 text-xs font-medium text-neutral-800">
                {getScenicViewLabel(v)}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Reviews (Backend not available) */}
      <section className="pt-8 border-t border-neutral-200">
        <div className="flex items-center gap-2">
          <Star className="w-5 h-5 text-neutral-900" />
          <h2 className="text-xl font-semibold text-neutral-900">Reviews</h2>
        </div>
        <div className="mt-4 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-5 text-sm text-neutral-600">
          Reviews &amp; ratings backend not available yet. Guest ratings and category scores will appear here once wired.
        </div>
      </section>

      {/* Meet your Host */}
      <section className="pt-8 border-t border-neutral-200">
        <h2 className="text-xl font-semibold text-neutral-900 mb-4">Meet your host</h2>
        <div className="rounded-3xl border border-neutral-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-neutral-900 text-white flex items-center justify-center text-xl font-bold shrink-0">
              {(host?.firstName || 'H').charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-lg font-semibold text-neutral-900">
                Hosted by {host?.firstName || 'Experience Stays Host'}
              </p>
              <div className="flex items-center gap-2 text-xs text-neutral-500 mt-0.5">
                {host?.isIdentityVerified && (
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" /> Identity verified
                  </span>
                )}
                {host?.memberSince && (
                  <span>Joined {new Date(host.memberSince).getFullYear()}</span>
                )}
              </div>
            </div>
          </div>
          <div>
            <button
              type="button"
              onClick={() => setContactNotice(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-semibold cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" /> Contact host
            </button>
            {contactNotice && (
              <p className="text-xs text-amber-800 mt-2">
                Messaging backend not available yet.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Things to know */}
      <section className="pt-8 border-t border-neutral-200">
        <h2 className="text-xl font-semibold text-neutral-900 mb-5">Things to know</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div className="space-y-2">
            <h3 className="font-semibold text-neutral-900">House rules</h3>
            {ruleItems.map((r) => (
              <p key={r.id} className="text-neutral-600">{r.label}</p>
            ))}
            {normalizedRules.duringStay && <p className="text-neutral-600">{normalizedRules.duringStay}</p>}
            {normalizedRules.beforeCheckout && <p className="text-neutral-600">{normalizedRules.beforeCheckout}</p>}
            {normalizedRules.finesDetails && <p className="text-neutral-500 text-xs">{normalizedRules.finesDetails}</p>}
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-neutral-900">Safety &amp; property</h3>
            <p className="text-neutral-600">
              {amenityIds.includes('smoke_alarm') ? 'Smoke alarm installed' : 'No smoke alarm reported'}
            </p>
            <p className="text-neutral-600">
              {amenityIds.includes('carbon_monoxide_alarm')
                ? 'Carbon monoxide alarm installed'
                : 'No carbon monoxide alarm reported'}
            </p>
            {safety.hasExteriorCameras && <p className="text-neutral-600">Exterior security cameras present</p>}
            {safety.hasNoiseMonitors && <p className="text-neutral-600">Noise decibel monitors present</p>}
            {safety.hasWeaponsOnProperty && <p className="text-neutral-600">Weapons on property</p>}
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-neutral-900">Cancellation policy</h3>
            <p className="text-neutral-500">
              Cancellation policy backend not available yet. Refund rules will be displayed once wired.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
