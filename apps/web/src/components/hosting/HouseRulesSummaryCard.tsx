'use client';

import React from 'react';
import { Camera, Cigarette, CigaretteOff, Clock, KeyRound, PawPrint, PartyPopper, Users } from 'lucide-react';
import {
  getHouseRuleSummaryItems,
  HouseRulePanelId,
  HouseRulesState,
} from './house-rules.types';

interface HouseRulesSummaryCardProps {
  rules: HouseRulesState;
  guestCapacity: number;
  isActive: boolean;
  onClick: () => void;
}

function renderRuleIcon(id: HouseRulePanelId, label: string) {
  const cls = 'w-4 h-4 text-neutral-700 shrink-0';
  if (id === 'guests') return <Users className={cls} />;
  if (id === 'pets') return <PawPrint className={cls} />;
  if (id === 'smoking') {
    return label === 'No smoking' ? <CigaretteOff className={cls} /> : <Cigarette className={cls} />;
  }
  if (id === 'quiet-hours') return <Clock className={cls} />;
  if (id === 'events') return <PartyPopper className={cls} />;
  if (id === 'commercial-photography') return <Camera className={cls} />;
  return <KeyRound className={cls} />;
}

export const HouseRulesSummaryCard: React.FC<HouseRulesSummaryCardProps> = ({
  rules,
  guestCapacity,
  isActive,
  onClick,
}) => {
  const items = getHouseRuleSummaryItems(rules, guestCapacity);
  const preview = items.slice(0, 3);
  const extra = Math.max(0, items.length - 3);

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
      <p className="text-sm font-semibold text-neutral-900">House rules</p>
      <div className="mt-2.5 space-y-2">
        {preview.map((item) => (
          <div key={item.id} className="flex items-center gap-2.5 text-sm text-neutral-700">
            {renderRuleIcon(item.id, item.label)}
            <span className="truncate">{item.label}</span>
          </div>
        ))}
        {extra > 0 && <p className="text-xs text-neutral-500 pt-0.5">+ {extra} more</p>}
      </div>
    </div>
  );
};
