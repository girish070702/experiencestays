'use client';

import React from 'react';
import { BookingSettingMode, getBookingSettingSidebarText } from './booking-settings.types';

interface BookingSettingsSummaryCardProps {
  mode: BookingSettingMode;
  hasCustomMessage: boolean;
  isActive: boolean;
  onClick: () => void;
}

export const BookingSettingsSummaryCard: React.FC<BookingSettingsSummaryCardProps> = ({
  mode,
  hasCustomMessage,
  isActive,
  onClick,
}) => {
  const summaryText = getBookingSettingSidebarText(mode);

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
      <p className="text-sm font-semibold text-neutral-900">Booking settings</p>
      <p className="text-sm text-neutral-500 mt-1 leading-snug break-words">{summaryText}</p>
      {hasCustomMessage && (
        <p className="text-xs text-neutral-400 mt-1">Pre-booking message added</p>
      )}
    </div>
  );
};
