'use client';

import React from 'react';

interface MaximumGuestsSummaryCardProps {
  guestCapacity: number;
  isActive: boolean;
  onClick: () => void;
}

export const MaximumGuestsSummaryCard: React.FC<MaximumGuestsSummaryCardProps> = ({
  guestCapacity,
  isActive,
  onClick,
}) => {
  const safeCount = Math.max(1, guestCapacity);
  const label = `${safeCount} ${safeCount === 1 ? 'guest' : 'guests'}`;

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
      <p className="text-sm font-semibold text-neutral-900">Maximum overnight guests</p>
      <p className="text-sm text-neutral-500 mt-1 leading-snug">{label}</p>
    </div>
  );
};
