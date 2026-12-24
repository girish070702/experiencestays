'use client';

import React from 'react';
import { SafeImage } from '@/components/common/SafeImage';
import {
  formatRoomBedSummary,
  SleepingRoomArrangement,
} from './sleeping-arrangements.types';

interface SleepingArrangementsCardProps {
  rooms: SleepingRoomArrangement[];
  isActive: boolean;
  onClick: () => void;
  resolvePhotoUrl: (url: unknown) => string;
}

export const SleepingArrangementsCard: React.FC<SleepingArrangementsCardProps> = ({
  rooms,
  isActive,
  onClick,
  resolvePhotoUrl,
}) => {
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
      className={`rounded-2xl bg-white p-4 cursor-pointer transition-all ${
        isActive
          ? 'border-2 border-neutral-900'
          : 'border border-neutral-200 hover:border-neutral-400'
      }`}
    >
      <p className="text-sm font-semibold text-neutral-900">Sleeping arrangements</p>
      <div className="mt-3 space-y-3">
        {rooms.map((room) => (
          <div key={room.roomId} className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg overflow-hidden bg-neutral-100 shrink-0">
              {room.photoUrl ? (
                <SafeImage
                  src={resolvePhotoUrl(room.photoUrl)}
                  alt={room.label}
                  className="w-full h-full object-cover"
                  iconClassName="w-4 h-4"
                />
              ) : null}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-neutral-900 truncate">{room.label}</p>
              <p className="text-xs text-neutral-500 truncate">
                {formatRoomBedSummary(room.beds)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
