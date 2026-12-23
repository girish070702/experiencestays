'use client';

import React from 'react';
import {
  CancellationPolicyState,
  getLongTermPolicyLabel,
  getShortTermPolicyLabel,
} from './cancellation-policy.types';

interface CancellationPolicySummaryCardProps {
  policy: CancellationPolicyState;
  isActive: boolean;
  onClick: () => void;
}

export const CancellationPolicySummaryCard: React.FC<CancellationPolicySummaryCardProps> = ({
  policy,
  isActive,
  onClick,
}) => {
  const shortLabel = getShortTermPolicyLabel(policy.shortTermCancellationPolicy);
  const longLabel = getLongTermPolicyLabel(policy.longTermCancellationPolicy);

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
      <p className="text-sm font-semibold text-neutral-900">Cancellation policy</p>
      <p className="text-sm text-neutral-500 mt-1 leading-snug">
        {shortLabel} for short-term stays
      </p>
      <p className="text-sm text-neutral-500 mt-0.5 leading-snug">
        {longLabel} for long-term stays
      </p>
    </div>
  );
};
