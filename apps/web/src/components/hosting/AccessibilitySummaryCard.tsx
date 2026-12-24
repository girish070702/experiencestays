'use client';

import React from 'react';
import {
  AccessibilityFeatureId,
  getAccessibilityFeatureLabel,
} from './accessibility-editor.types';

interface AccessibilitySummaryCardProps {
  features: AccessibilityFeatureId[];
  isActive: boolean;
  onClick: () => void;
}

export const AccessibilitySummaryCard: React.FC<AccessibilitySummaryCardProps> = ({
  features,
  isActive,
  onClick,
}) => {
  const preview = features.slice(0, 2).map((id) => getAccessibilityFeatureLabel(id));
  const extra = Math.max(0, features.length - 2);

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
      <p className="text-sm font-semibold text-neutral-900">Accessibility features</p>
      {features.length === 0 ? (
        <p className="text-sm text-neutral-500 mt-1">Add details</p>
      ) : (
        <div className="mt-1 space-y-0.5">
          {preview.map((label) => (
            <p key={label} className="text-sm text-neutral-600 truncate">
              {label}
            </p>
          ))}
          {extra > 0 && <p className="text-xs text-neutral-500">+ {extra} more</p>}
        </div>
      )}
    </div>
  );
};
