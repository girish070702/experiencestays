'use client';

import React from 'react';
import { getAmenityLabel } from './amenities-catalog';
import { AmenityIcon } from './AmenitiesIcon';

interface AmenitiesSummaryCardProps {
  amenityIds: string[];
  isActive: boolean;
  onClick: () => void;
}

export const AmenitiesSummaryCard: React.FC<AmenitiesSummaryCardProps> = ({
  amenityIds,
  isActive,
  onClick,
}) => {
  const previewIds = amenityIds.slice(0, 3);
  const remainingCount = Math.max(0, amenityIds.length - 3);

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
      <p className="text-sm font-semibold text-neutral-900">Amenities</p>
      {previewIds.length === 0 ? (
        <p className="text-sm text-neutral-500 mt-1">Add amenities</p>
      ) : (
        <div className="mt-2.5 space-y-2">
          {previewIds.map((id) => (
            <div key={id} className="flex items-center gap-2.5 text-sm text-neutral-700">
              <AmenityIcon amenityId={id} className="w-4 h-4 text-neutral-700 shrink-0" />
              <span className="truncate">{getAmenityLabel(id)}</span>
            </div>
          ))}
          {remainingCount > 0 && (
            <p className="text-xs text-neutral-500 pt-0.5">+ {remainingCount} more</p>
          )}
        </div>
      )}
    </div>
  );
};
