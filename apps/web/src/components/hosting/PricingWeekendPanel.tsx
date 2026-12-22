'use client';

import React from 'react';
import { Info, Minus, Plus } from 'lucide-react';
import {
  ComputedPricingSummary,
  MAX_WEEKEND_SURCHARGE_RATE,
} from './pricing-editor.types';

interface PricingWeekendPanelProps {
  draftSurchargeEnabled: boolean;
  onToggleSurcharge: () => void;
  draftWeekendRate: number;
  onChangeWeekendRate: (nextRate: number) => void;
  draftSummary: ComputedPricingSummary;
}

export const PricingWeekendPanel: React.FC<PricingWeekendPanelProps> = ({
  draftSurchargeEnabled,
  onToggleSurcharge,
  draftWeekendRate,
  onChangeWeekendRate,
  draftSummary,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-semibold text-neutral-900">Weekend price</h3>
        <p className="text-sm text-neutral-500 mt-1">
          Apply a percentage increase automatically for Friday and Saturday nights.
        </p>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white p-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-neutral-900">Enable weekend adjustment</p>
          <p className="text-xs text-neutral-500 mt-0.5">
            Applies on Friday &amp; Saturday check-in nights.
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={draftSurchargeEnabled}
          aria-label="Enable weekend adjustment"
          onClick={onToggleSurcharge}
          className={`min-w-[52px] min-h-[32px] p-1 rounded-full transition-colors cursor-pointer flex items-center ${
            draftSurchargeEnabled ? 'bg-neutral-900 justify-end' : 'bg-neutral-300 justify-start'
          }`}
        >
          <span className="w-6 h-6 rounded-full bg-white shadow-xs block" />
        </button>
      </div>

      {draftSurchargeEnabled ? (
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-5">
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              disabled={draftWeekendRate <= 0}
              onClick={() => onChangeWeekendRate(Math.max(0, draftWeekendRate - 1))}
              aria-label="Decrease weekend percentage"
              className="w-11 h-11 rounded-full border border-neutral-300 hover:border-neutral-900 flex items-center justify-center text-neutral-800 disabled:opacity-35 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <p className="text-4xl font-bold text-neutral-900 tabular-nums min-w-[110px] text-center">
              +{draftWeekendRate}%
            </p>
            <button
              type="button"
              disabled={draftWeekendRate >= MAX_WEEKEND_SURCHARGE_RATE}
              onClick={() =>
                onChangeWeekendRate(Math.min(MAX_WEEKEND_SURCHARGE_RATE, draftWeekendRate + 1))
              }
              aria-label="Increase weekend percentage"
              className="w-11 h-11 rounded-full border border-neutral-400 hover:border-neutral-900 flex items-center justify-center text-neutral-800 disabled:opacity-35 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div>
            <input
              type="range"
              min={0}
              max={50}
              step={1}
              aria-label="Weekend surcharge percentage slider"
              value={Math.min(50, draftWeekendRate)}
              onChange={(e) => onChangeWeekendRate(parseInt(e.target.value, 10) || 0)}
              className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-neutral-900"
            />
            <div className="flex justify-between text-xs text-neutral-500 mt-1.5 tabular-nums">
              <span>0%</span>
              <span>+25%</span>
              <span>+50%</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 flex items-start gap-3 text-sm text-neutral-600">
          <Info className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
          <span>
            Weekend adjustment is off. Guests pay your standard nightly base price of ₹
            {draftSummary.basePriceRupees.toLocaleString('en-IN')} on Fridays and Saturdays.
          </span>
        </div>
      )}

      <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 space-y-3">
        <p className="text-sm font-semibold text-neutral-900">Weekend earnings preview</p>
        <div className="flex items-center justify-between text-sm text-neutral-700">
          <span>Guest Fri &amp; Sat nightly price</span>
          <span className="font-medium tabular-nums">
            ₹{draftSummary.weekendPriceRupees.toLocaleString('en-IN')}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm text-neutral-700">
          <span>Platform commission (10%)</span>
          <span className="font-medium tabular-nums">
            -₹{draftSummary.weekendPlatformFeeRupees.toLocaleString('en-IN')}
          </span>
        </div>
        <div className="pt-3 border-t border-neutral-200 flex items-center justify-between text-base font-semibold text-neutral-900">
          <span>You earn on weekends</span>
          <span className="tabular-nums">
            ₹{draftSummary.weekendHostEarnRupees.toLocaleString('en-IN')}
          </span>
        </div>
      </div>
    </div>
  );
};
