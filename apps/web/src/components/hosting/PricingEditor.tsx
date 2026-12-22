'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Minus, Plus } from 'lucide-react';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import {
  computePricingSummary,
  MAX_NIGHTLY_PRICE_RUPEES,
  MAX_WEEKEND_SURCHARGE_RATE,
  MIN_NIGHTLY_PRICE_RUPEES,
  PricingConfigInput,
  PricingPanelId,
  validateNightlyPriceRupees,
} from './pricing-editor.types';
import { PricingWeekendPanel } from './PricingWeekendPanel';

interface PricingEditorProps {
  initialPricing: PricingConfigInput;
  selectedPanel: PricingPanelId | null;
  onSelectPanel: (panel: PricingPanelId | null) => void;
  onSave: (nextPricing: PricingConfigInput) => Promise<boolean>;
}

const BASE_QUICK_STEPS = [-500, -100, 100, 500];

export const PricingEditor: React.FC<PricingEditorProps> = ({
  initialPricing,
  selectedPanel,
  onSelectPanel,
  onSave,
}) => {
  const [draftBaseRupees, setDraftBaseRupees] = useState<number>(initialPricing.basePriceRupees);
  const [draftSurchargeEnabled, setDraftSurchargeEnabled] = useState<boolean>(
    initialPricing.hasWeekendSurcharge,
  );
  const [draftWeekendRate, setDraftWeekendRate] = useState<number>(
    initialPricing.weekendSurchargeRate,
  );
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setDraftBaseRupees(initialPricing.basePriceRupees);
    setDraftSurchargeEnabled(initialPricing.hasWeekendSurcharge);
    setDraftWeekendRate(initialPricing.weekendSurchargeRate);
  }, [
    initialPricing.basePriceRupees,
    initialPricing.hasWeekendSurcharge,
    initialPricing.weekendSurchargeRate,
  ]);

  const savedSummary = useMemo(() => computePricingSummary(initialPricing), [initialPricing]);
  const draftSummary = useMemo(
    () =>
      computePricingSummary({
        basePriceRupees: draftBaseRupees,
        hasWeekendSurcharge: draftSurchargeEnabled,
        weekendSurchargeRate: draftWeekendRate,
      }),
    [draftBaseRupees, draftSurchargeEnabled, draftWeekendRate],
  );

  const priceValidationError = validateNightlyPriceRupees(draftBaseRupees);

  const isDirty =
    draftBaseRupees !== initialPricing.basePriceRupees ||
    draftSurchargeEnabled !== initialPricing.hasWeekendSurcharge ||
    draftWeekendRate !== initialPricing.weekendSurchargeRate;

  const resetDraftToSaved = () => {
    setDraftBaseRupees(initialPricing.basePriceRupees);
    setDraftSurchargeEnabled(initialPricing.hasWeekendSurcharge);
    setDraftWeekendRate(initialPricing.weekendSurchargeRate);
  };

  const handleSave = async () => {
    if (priceValidationError || isSaving || !isDirty) return;
    setIsSaving(true);
    try {
      const ok = await onSave({
        basePriceRupees: draftBaseRupees,
        hasWeekendSurcharge: draftSurchargeEnabled,
        weekendSurchargeRate: Math.max(0, Math.min(MAX_WEEKEND_SURCHARGE_RATE, draftWeekendRate)),
      });
      if (ok) {
        onSelectPanel(null);
      }
    } finally {
      setIsSaving(false);
    }
  };

  // Mode A — Overview Cards (Image 1 Parity)
  if (!selectedPanel) {
    return (
      <div className="max-w-2xl">
        <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
          Pricing
        </h2>
        <p className="text-sm text-neutral-500 mt-1.5">
          These settings apply to all nights, unless you customise them by date.{' '}
          <button
            type="button"
            onClick={() =>
              void showAppAlert({
                variant: 'info',
                title: 'About listing pricing',
                message:
                  'Your nightly base price is stored in PostgreSQL and updates everywhere guests see your stay, including Explore and listing details. Experience Stays retains a 10% platform commission.',
              })
            }
            className="text-neutral-900 underline font-medium hover:text-black cursor-pointer"
          >
            Learn more
          </button>
        </p>

        <div className="mt-8 space-y-3.5">
          <button
            type="button"
            onClick={() => onSelectPanel('base')}
            className="w-full text-left rounded-2xl border border-neutral-200 hover:border-neutral-400 bg-white p-5 transition-colors cursor-pointer min-h-[96px]"
          >
            <p className="text-xs font-medium text-neutral-500">Nightly base price</p>
            <div className="mt-1.5 flex items-baseline justify-between gap-4 flex-wrap">
              <p className="text-2xl sm:text-3xl font-bold text-neutral-900 tabular-nums tracking-tight">
                ₹{savedSummary.basePriceRupees.toLocaleString('en-IN')}
                <span className="text-sm font-normal text-neutral-500"> / night</span>
              </p>
              <span className="text-sm font-medium text-neutral-600 tabular-nums">
                You earn ₹{savedSummary.hostEarnRupees.toLocaleString('en-IN')}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectPanel('weekend')}
            className="w-full text-left rounded-2xl border border-neutral-200 hover:border-neutral-400 bg-white p-5 transition-colors cursor-pointer min-h-[96px]"
          >
            <p className="text-xs font-medium text-neutral-500">Weekend price (Fri &amp; Sat)</p>
            <div className="mt-1.5 flex items-baseline justify-between gap-4 flex-wrap">
              <p className="text-xl sm:text-2xl font-bold text-neutral-900 tabular-nums tracking-tight">
                {savedSummary.hasWeekendSurcharge && savedSummary.weekendSurchargeRate > 0
                  ? `₹${savedSummary.weekendPriceRupees.toLocaleString('en-IN')}`
                  : 'Off'}
              </p>
              <span className="text-sm font-medium text-neutral-600 tabular-nums">
                {savedSummary.hasWeekendSurcharge && savedSummary.weekendSurchargeRate > 0
                  ? `+${savedSummary.weekendSurchargeRate}% weekend adjustment`
                  : 'Same as nightly base price'}
              </span>
            </div>
          </button>
        </div>
      </div>
    );
  }

  // Mode B — Split Editor View (Image 2 Layout Without Fake Graph)
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 min-h-[calc(100vh-5rem)]">
      {/* Left Column: Back Arrow + Setting Selector Cards */}
      <div className="lg:col-span-5 flex flex-col">
        <div className="flex items-start gap-4">
          <button
            type="button"
            onClick={() => {
              resetDraftToSaved();
              onSelectPanel(null);
            }}
            aria-label="Back to pricing overview"
            className="w-11 h-11 rounded-full border border-neutral-200 hover:bg-neutral-100 flex items-center justify-center text-neutral-800 shrink-0 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-2xl font-semibold text-neutral-900 tracking-tight">Pricing</h2>
            <p className="text-sm text-neutral-500 mt-1">
              These settings apply to all nights, unless you customise them by date.
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-3">
          <button
            type="button"
            onClick={() => onSelectPanel('base')}
            className={`w-full text-left rounded-2xl bg-white p-4 transition-all cursor-pointer min-h-[82px] ${
              selectedPanel === 'base'
                ? 'border-2 border-neutral-900'
                : 'border border-neutral-200 hover:border-neutral-400'
            }`}
          >
            <p className="text-xs font-medium text-neutral-500">Nightly base price</p>
            <p className="text-xl font-bold text-neutral-900 mt-1 tabular-nums">
              ₹{draftSummary.basePriceRupees.toLocaleString('en-IN')}
              <span className="text-xs font-normal text-neutral-500"> / night</span>
            </p>
          </button>

          <button
            type="button"
            onClick={() => onSelectPanel('weekend')}
            className={`w-full text-left rounded-2xl bg-white p-4 transition-all cursor-pointer min-h-[82px] ${
              selectedPanel === 'weekend'
                ? 'border-2 border-neutral-900'
                : 'border border-neutral-200 hover:border-neutral-400'
            }`}
          >
            <p className="text-xs font-medium text-neutral-500">Weekend price (Fri &amp; Sat)</p>
            <p className="text-xl font-bold text-neutral-900 mt-1 tabular-nums">
              {draftSummary.hasWeekendSurcharge && draftSummary.weekendSurchargeRate > 0
                ? `+${draftSummary.weekendSurchargeRate}% · ₹${draftSummary.weekendPriceRupees.toLocaleString('en-IN')}`
                : 'Off'}
            </p>
          </button>
        </div>
      </div>

      {/* Right Column: Interactive Experience Stays Pricing Controls + Real Payout Breakdown */}
      <div className="lg:col-span-7 lg:border-l lg:border-neutral-200 lg:pl-10 flex flex-col">
        <div className="flex-1">
          {selectedPanel === 'base' ? (
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold text-neutral-900">Nightly base price</h3>
                <p className="text-sm text-neutral-500 mt-1">
                  Adjust your standard per-night rate. Saving updates your listing everywhere immediately.
                </p>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-6 flex flex-col items-center">
                <div className="flex items-center justify-center gap-4 w-full">
                  <button
                    type="button"
                    disabled={draftBaseRupees <= MIN_NIGHTLY_PRICE_RUPEES}
                    onClick={() =>
                      setDraftBaseRupees((prev) => Math.max(MIN_NIGHTLY_PRICE_RUPEES, prev - 100))
                    }
                    aria-label="Decrease nightly price by 100 rupees"
                    className="w-11 h-11 rounded-full border border-neutral-300 hover:border-neutral-900 flex items-center justify-center text-neutral-800 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer shrink-0"
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  <div className="flex items-baseline justify-center gap-1 border-b-2 border-neutral-900 pb-1 px-2">
                    <span className="text-3xl sm:text-4xl font-bold text-neutral-900 select-none">
                      ₹
                    </span>
                    <input
                      type="number"
                      aria-label="Nightly base price in rupees"
                      min={MIN_NIGHTLY_PRICE_RUPEES}
                      max={MAX_NIGHTLY_PRICE_RUPEES}
                      value={draftBaseRupees || ''}
                      onChange={(e) => {
                        const raw = parseInt(e.target.value, 10);
                        const next = Number.isNaN(raw)
                          ? 0
                          : Math.max(0, Math.min(MAX_NIGHTLY_PRICE_RUPEES, raw));
                        setDraftBaseRupees(next);
                      }}
                      className="w-32 sm:w-40 text-center text-3xl sm:text-4xl font-bold text-neutral-900 bg-transparent focus:outline-none tabular-nums"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={draftBaseRupees >= MAX_NIGHTLY_PRICE_RUPEES}
                    onClick={() =>
                      setDraftBaseRupees((prev) => Math.min(MAX_NIGHTLY_PRICE_RUPEES, prev + 100))
                    }
                    aria-label="Increase nightly price by 100 rupees"
                    className="w-11 h-11 rounded-full border border-neutral-400 hover:border-neutral-900 flex items-center justify-center text-neutral-800 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {priceValidationError && (
                  <p className="mt-3 text-xs font-medium text-rose-600">{priceValidationError}</p>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                  {BASE_QUICK_STEPS.map((delta) => (
                    <button
                      key={delta}
                      type="button"
                      onClick={() =>
                        setDraftBaseRupees((prev) =>
                          Math.max(
                            MIN_NIGHTLY_PRICE_RUPEES,
                            Math.min(MAX_NIGHTLY_PRICE_RUPEES, prev + delta),
                          ),
                        )
                      }
                      className="min-h-[44px] px-3.5 rounded-full border border-neutral-200 hover:border-neutral-900 text-xs font-semibold text-neutral-800 tabular-nums cursor-pointer transition-colors"
                    >
                      {delta > 0 ? `+₹${delta}` : `-₹${Math.abs(delta)}`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Authoritative Guest Paid vs. Host You Earn Card */}
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 space-y-3">
                <p className="text-sm font-semibold text-neutral-900">Your earnings breakdown</p>
                <div className="flex items-center justify-between text-sm text-neutral-700">
                  <span>Guest nightly price (before taxes)</span>
                  <span className="font-medium tabular-nums">
                    ₹{draftSummary.basePriceRupees.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-neutral-700">
                  <span>Platform commission (10%)</span>
                  <span className="font-medium tabular-nums">
                    -₹{draftSummary.platformFeeRupees.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="pt-3 border-t border-neutral-200 flex items-center justify-between text-base font-semibold text-neutral-900">
                  <span>You earn per night</span>
                  <span className="tabular-nums">
                    ₹{draftSummary.hostEarnRupees.toLocaleString('en-IN')}
                  </span>
                </div>
                {draftSummary.hasWeekendSurcharge && draftSummary.weekendSurchargeRate > 0 && (
                  <div className="pt-2 flex items-center justify-between text-xs text-neutral-600">
                    <span>Weekend rate (Fri &amp; Sat, +{draftSummary.weekendSurchargeRate}%)</span>
                    <span className="font-semibold tabular-nums">
                      ₹{draftSummary.weekendPriceRupees.toLocaleString('en-IN')} (You earn ₹
                      {draftSummary.weekendHostEarnRupees.toLocaleString('en-IN')})
                    </span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <PricingWeekendPanel
              draftSurchargeEnabled={draftSurchargeEnabled}
              onToggleSurcharge={() => setDraftSurchargeEnabled((prev) => !prev)}
              draftWeekendRate={draftWeekendRate}
              onChangeWeekendRate={setDraftWeekendRate}
              draftSummary={draftSummary}
            />
          )}
        </div>

        {/* Sticky Bottom Footer (Cancel / Save) */}
        <div className="sticky bottom-0 bg-white border-t border-neutral-200 pt-4 pb-2 mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              resetDraftToSaved();
              onSelectPanel(null);
            }}
            className="min-h-[44px] px-3 text-sm font-semibold text-neutral-900 hover:underline cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!isDirty || isSaving || Boolean(priceValidationError)}
            onClick={handleSave}
            className="min-h-[44px] px-6 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold disabled:bg-neutral-200 disabled:text-neutral-400 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            {isSaving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
};
