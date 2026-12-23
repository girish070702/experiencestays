'use client';

import React, { useState } from 'react';
import { Accessibility, BedDouble, X } from 'lucide-react';
import { AmenityIcon } from '@/components/hosting/AmenitiesIcon';
import { getAmenityById, getAmenityLabel } from '@/components/hosting/amenities-catalog';
import { getAccessibilityFeatureLabel } from '@/components/hosting/accessibility-editor.types';
import {
  deriveSleepingRooms,
  formatRoomBedSummary,
  SleepingArrangementsMap,
} from '@/components/hosting/sleeping-arrangements.types';

const API_ORIGIN = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1').replace(/\/api\/v1\/?$/, '');
const resolveUrl = (u?: string | null) => {
  if (!u) return '';
  if (/^https?:\/\//i.test(u) || u.startsWith('/images/')) return u;
  return u.startsWith('/') ? `${API_ORIGIN}${u}` : `${API_ORIGIN}/${u}`;
};

interface RoomSleepingAndAmenitiesProps {
  bedrooms: number;
  photoTour?: Record<string, string[]> | null;
  sleepingArrangements?: SleepingArrangementsMap | null;
  amenityIds: string[];
  accessibilityFeatures: string[];
}

export const RoomSleepingAndAmenities: React.FC<RoomSleepingAndAmenitiesProps> = ({
  bedrooms,
  photoTour,
  sleepingArrangements,
  amenityIds,
  accessibilityFeatures,
}) => {
  const [showAllAmenities, setShowAllAmenities] = useState(false);

  const sleepingRooms = deriveSleepingRooms(
    photoTour || {},
    bedrooms || 1,
    sleepingArrangements || undefined,
  );

  const groupedAmenities = amenityIds.reduce<Record<string, string[]>>((acc, id) => {
    const cat = getAmenityById(id)?.category || 'General';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(id);
    return acc;
  }, {});

  return (
    <div className="space-y-8">
      {sleepingRooms.length > 0 && (
        <section className="pt-6 border-t border-neutral-200">
          <h2 className="text-xl font-semibold text-neutral-900 mb-4">Where you&apos;ll sleep</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {sleepingRooms.map((room) => (
              <div
                key={room.roomId}
                className="rounded-2xl border border-neutral-200/90 bg-white overflow-hidden shadow-xs hover:shadow-md transition-shadow"
              >
                {room.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={resolveUrl(room.photoUrl)}
                    alt={room.label}
                    className="w-full h-32 object-cover bg-neutral-100"
                  />
                ) : (
                  <div className="w-full h-24 bg-neutral-50 flex items-center justify-center">
                    <BedDouble className="w-6 h-6 text-neutral-400" />
                  </div>
                )}
                <div className="p-4">
                  <p className="text-sm font-semibold text-neutral-900">{room.label}</p>
                  <p className="text-xs text-neutral-500 mt-1">
                    {formatRoomBedSummary(room.beds)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {amenityIds.length > 0 && (
        <section className="pt-6 border-t border-neutral-200">
          <h2 className="text-xl font-semibold text-neutral-900 mb-4">What this place offers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {amenityIds.slice(0, 10).map((id) => (
              <div key={id} className="flex items-center gap-3.5 text-sm text-neutral-800">
                <AmenityIcon amenityId={id} className="w-5 h-5 text-neutral-700 shrink-0" />
                <span>{getAmenityLabel(id)}</span>
              </div>
            ))}
          </div>
          {amenityIds.length > 10 && (
            <button
              type="button"
              onClick={() => setShowAllAmenities(true)}
              className="mt-5 px-5 py-2.5 rounded-xl border border-neutral-900 text-sm font-semibold text-neutral-900 hover:bg-neutral-50 cursor-pointer transition-colors"
            >
              Show all {amenityIds.length} amenities
            </button>
          )}
        </section>
      )}

      {accessibilityFeatures.length > 0 && (
        <section className="pt-6 border-t border-neutral-200">
          <h2 className="text-xl font-semibold text-neutral-900 mb-4">Accessibility features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {accessibilityFeatures.map((fid) => (
              <div key={fid} className="flex items-center gap-3 text-sm text-neutral-800">
                <Accessibility className="w-5 h-5 text-neutral-700 shrink-0" />
                <span>{getAccessibilityFeatureLabel(fid)}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {showAllAmenities && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="All amenities"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-xl">
            <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-neutral-900">What this place offers</h3>
              <button
                type="button"
                onClick={() => setShowAllAmenities(false)}
                aria-label="Close amenities"
                className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-6">
              {Object.entries(groupedAmenities).map(([cat, ids]) => (
                <div key={cat} className="space-y-3">
                  <h4 className="text-sm font-semibold text-neutral-900">{cat}</h4>
                  <div className="divide-y divide-neutral-100">
                    {ids.map((id) => (
                      <div key={id} className="py-3 flex items-center gap-3.5 text-sm text-neutral-800">
                        <AmenityIcon amenityId={id} className="w-5 h-5 text-neutral-700 shrink-0" />
                        <span>{getAmenityLabel(id)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
