'use client';

import React from 'react';
import {
  AvailabilitySettings,
  getAvailabilitySidebarLines,
} from './availability-editor.types';

interface AvailabilitySummaryCardProps {
  settings: AvailabilitySettings;
  isActive: boolean;
  onClick: () => void;
}

export const AvailabilitySummaryCard: React.FC<AvailabilitySummaryCardProps> = ({
  settings,
  isActive,
  onClick,
}) => {
  const [nightsLine, noticeLine] = getAvailabilitySidebarLines(settings);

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
      <p className="text-sm font-semibold text-neutral-900">Availability</p>
      <p className="text-sm text-neutral-500 mt-1 leading-snug break-words">{nightsLine}</p>
      <p className="text-sm text-neutral-500 mt-0.5 leading-snug break-words">{noticeLine}</p>
    </div>
  );
};
