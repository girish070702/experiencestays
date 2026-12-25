'use client';

import React from 'react';

interface DiscountsSummaryCardProps {
  lines: string[];
  isActive: boolean;
  onClick: () => void;
}

export const DiscountsSummaryCard: React.FC<DiscountsSummaryCardProps> = ({
  lines,
  isActive,
  onClick,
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
      className={`rounded-2xl bg-white p-4 cursor-pointer transition-all shrink-0 ${
        isActive
          ? 'border-2 border-neutral-900'
          : 'border border-neutral-200 hover:border-neutral-400'
      }`}
    >
      <p className="text-sm font-semibold text-neutral-900">Discounts</p>
      <div className="mt-1 space-y-0.5">
        {lines.map((line) => (
          <p
            key={line}
            className="text-sm text-neutral-500 tabular-nums leading-snug break-words"
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
};
