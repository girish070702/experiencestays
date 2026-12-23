'use client';

import React from 'react';
import { Bell, BellOff, Video } from 'lucide-react';
import { GuestSafetyState } from './guest-safety.types';

interface GuestSafetySummaryCardProps {
  safety: GuestSafetyState;
  isActive: boolean;
  onClick: () => void;
}

export const GuestSafetySummaryCard: React.FC<GuestSafetySummaryCardProps> = ({
  safety,
  isActive,
  onClick,
}) => {
  const coLabel =
    safety.hasCarbonMonoxideAlarm === true
      ? 'Carbon monoxide alarm'
      : safety.hasCarbonMonoxideAlarm === false
        ? 'No carbon monoxide alarm'
        : 'Carbon monoxide alarm not reported';

  const smokeLabel =
    safety.hasSmokeAlarm === true
      ? 'Smoke alarm'
      : safety.hasSmokeAlarm === false
        ? 'No smoke alarm'
        : 'Smoke alarm not reported';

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
      <p className="text-sm font-semibold text-neutral-900">Guest safety</p>
      <div className="mt-2.5 space-y-2 text-sm text-neutral-700">
        <div className="flex items-center gap-2.5">
          {safety.hasCarbonMonoxideAlarm === true ? (
            <Bell className="w-4 h-4 text-neutral-700 shrink-0" />
          ) : (
            <BellOff className="w-4 h-4 text-neutral-700 shrink-0" />
          )}
          <span className="truncate">{coLabel}</span>
        </div>
        <div className="flex items-center gap-2.5">
          {safety.hasSmokeAlarm === true ? (
            <Bell className="w-4 h-4 text-neutral-700 shrink-0" />
          ) : (
            <BellOff className="w-4 h-4 text-neutral-700 shrink-0" />
          )}
          <span className="truncate">{smokeLabel}</span>
        </div>
        {safety.hasExteriorCameras === true && (
          <div className="flex items-center gap-2.5">
            <Video className="w-4 h-4 text-neutral-700 shrink-0" />
            <span className="truncate">Exterior security camera present</span>
          </div>
        )}
      </div>
    </div>
  );
};
