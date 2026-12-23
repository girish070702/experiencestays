'use client';

import React from 'react';
import { Home, MapPin } from 'lucide-react';

interface LocationSummaryCardProps {
  formattedAddress: string;
  city: string;
  state: string;
  isPreciseLocation: boolean;
  isActive: boolean;
  onClick: () => void;
}

export const LocationSummaryCard: React.FC<LocationSummaryCardProps> = ({
  formattedAddress,
  city,
  state,
  isPreciseLocation,
  isActive,
  onClick,
}) => {
  const displayAddress = formattedAddress || [city, state].filter(Boolean).join(', ') || 'Add location';

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      className={`rounded-2xl bg-white p-4 cursor-pointer transition-all shrink-0 ${
        isActive
          ? 'border-2 border-neutral-900'
          : 'border border-neutral-200 hover:border-neutral-400'
      }`}
    >
      <p className="text-sm font-semibold text-neutral-900">Location</p>

      <div className="mt-3 h-28 rounded-xl bg-neutral-100 border border-neutral-200 relative overflow-hidden flex items-center justify-center">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, #e5e5e5 1px, transparent 1px), linear-gradient(to bottom, #e5e5e5 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
        {!isPreciseLocation && (
          <div className="w-16 h-16 rounded-full bg-neutral-900/15 flex items-center justify-center relative z-10">
            <div className="w-8 h-8 rounded-full bg-neutral-900 text-white flex items-center justify-center shadow-sm">
              <Home className="w-4 h-4" />
            </div>
          </div>
        )}
        {isPreciseLocation && (
          <div className="w-9 h-9 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-md relative z-10">
            <MapPin className="w-4 h-4" />
          </div>
        )}
      </div>

      <p className="text-xs text-neutral-500 mt-2.5 line-clamp-2 leading-relaxed">
        {displayAddress}
      </p>
    </div>
  );
};
