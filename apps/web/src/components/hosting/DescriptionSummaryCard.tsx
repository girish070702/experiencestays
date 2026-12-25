'use client';

import React from 'react';

interface DescriptionSummaryCardProps {
  propertyDescription: string;
  isActive: boolean;
  onClick: () => void;
}

export const DescriptionSummaryCard: React.FC<DescriptionSummaryCardProps> = ({
  propertyDescription,
  isActive,
  onClick,
}) => {
  const preview = propertyDescription.trim();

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
      <p className="text-sm font-semibold text-neutral-900">Description</p>
      <p className="text-sm text-neutral-500 mt-1 leading-snug line-clamp-2 break-words">
        {preview || 'Add a description'}
      </p>
    </div>
  );
};
