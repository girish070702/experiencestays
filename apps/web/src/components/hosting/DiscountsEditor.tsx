'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import {
  computeDiscountStayPreview,
  DISCOUNT_ITEMS,
  DiscountKey,
  HostDiscountsMap,
  MAX_DISCOUNT_PERCENT,
} from './discounts-editor.types';
import { ComputedPricingSummary } from './pricing-editor.types';

interface DiscountsEditorProps {
  initialDiscounts: HostDiscountsMap;
  pricingSummary: ComputedPricingSummary;
  selectedKey: DiscountKey | null;
  onSelectKey: (key: DiscountKey | null) => void;
  onSave: (nextDiscounts: HostDiscountsMap) => Promise<boolean>;
}

export const DiscountsEditor: React.FC<DiscountsEditorProps> = ({
  initialDiscounts,
  pricingSummary,
  selectedKey,
  onSelectKey,
  onSave,
}) => {
  const [draft, setDraft] = useState<HostDiscountsMap>(initialDiscounts);
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setDraft(initialDiscounts);
  }, [initialDiscounts]);

  useEffect(() => {
    setIsBreakdownOpen(false);
  }, [selectedKey]);

  const activeItem = useMemo(
    () => DISCOUNT_ITEMS.find((item) => item.key === selectedKey) ?? null,
    [selectedKey],
  );

  const isDirty = DISCOUNT_ITEMS.some(
    (item) => (draft[item.key] ?? 0) !== (initialDiscounts[item.key] ?? 0),
  );

  const handleSave = async () => {
    if (!isDirty || isSaving) return;
    setIsSaving(true);
    try {
      const ok = await onSave(draft);
      if (ok) {
        onSelectKey(null);
      }
    } finally {
      setIsSaving(false);
    }
  };

  // Mode A — Discounts Overview (Image 1 Parity + Promotional Section)
  if (!activeItem) {
    const lengthItems = DISCOUNT_ITEMS.filter((i) => i.group === 'length');
    const promoItems = DISCOUNT_ITEMS.filter((i) => i.group === 'promo');

    const renderOverviewCard = (item: (typeof DISCOUNT_ITEMS)[number]) => {
      const pct = initialDiscounts[item.key] ?? 0;
      const preview = computeDiscountStayPreview(item.key, pct, pricingSummary);
      return (
        <button
          key={item.key}
          type="button"
          onClick={() => onSelectKey(item.key)}
          className="w-full text-left rounded-2xl border border-neutral-200 hover:border-neutral-400 bg-white p-5 transition-colors cursor-pointer min-h-[92px]"
        >
          <p className="text-xs font-medium text-neutral-500">
            {item.shortTitle} · {item.conditionLabel}
          </p>
          <div className="mt-1.5 flex items-baseline justify-between gap-4 flex-wrap">
            <p className="text-2xl sm:text-3xl font-bold text-neutral-900 tabular-nums tracking-tight">
              {pct}%
            </p>
            <span className="text-sm text-neutral-600 tabular-nums">
              {preview.overviewCaption}
            </span>
          </div>
        </button>
      );
    };

    return (
      <div className="max-w-2xl space-y-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
            Discounts
          </h2>
          <p className="text-sm text-neutral-500 mt-1.5">
            Adjust your length-of-stay and promotional discounts. Saved changes update your listing everywhere.
          </p>
        </div>

        <div className="space-y-3.5">{lengthItems.map(renderOverviewCard)}</div>

        <div className="pt-2 space-y-3.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Promotional discounts
          </p>
          {promoItems.map(renderOverviewCard)}
        </div>
      </div>
    );
  }

  // Mode B — Split Discount Editor (Image 2 Parity)
  const activePct = draft[activeItem.key] ?? 0;
  const activePreview = computeDiscountStayPreview(activeItem.key, activePct, pricingSummary);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 min-h-[calc(100vh-5rem)]">
      {/* Left Column: Back Arrow + Discount Cards */}
      <div className="lg:col-span-5 flex flex-col">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => {
              setDraft(initialDiscounts);
              onSelectKey(null);
            }}
            aria-label="Back to discounts overview"
            className="w-11 h-11 rounded-full border border-neutral-200 hover:bg-neutral-100 flex items-center justify-center text-neutral-800 shrink-0 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h2 className="text-2xl font-semibold text-neutral-900 tracking-tight">Discounts</h2>
        </div>

        <div className="mt-7 space-y-3">
          {DISCOUNT_ITEMS.map((item) => {
            const selected = item.key === activeItem.key;
            const pct = draft[item.key] ?? 0;
            const preview = computeDiscountStayPreview(item.key, pct, pricingSummary);
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onSelectKey(item.key)}
                className={`w-full text-left rounded-2xl bg-white p-4 transition-all cursor-pointer min-h-[82px] ${
                  selected
                    ? 'border-2 border-neutral-900'
                    : 'border border-neutral-200 hover:border-neutral-400'
                }`}
              >
                <p className="text-xs font-medium text-neutral-500">
                  {item.shortTitle} · {item.conditionLabel}
                </p>
                <div className="mt-1.5 flex items-baseline justify-between gap-3 flex-wrap">
                  <span className="text-xl font-bold text-neutral-900 tabular-nums">{pct}%</span>
                  <span className="text-xs text-neutral-500 tabular-nums">
                    {preview.overviewCaption}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Column: Live Discount Preview, You Earn Breakdown & Percentage Slider */}
      <div className="lg:col-span-7 lg:border-l lg:border-neutral-200 lg:pl-10 flex flex-col">
        <div className="flex-1 flex flex-col">
          <div>
            <h3 className="text-2xl font-semibold text-neutral-900">{activeItem.heading}</h3>
            <p className="text-sm text-neutral-500 mt-1">{activeItem.conditionLabel}</p>
          </div>

          <div className="my-10 flex flex-col items-center text-center">
            <p className="text-4xl sm:text-5xl font-bold text-neutral-900 tabular-nums tracking-tight">
              ₹{activePreview.discountedGuestTotalRupees.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-neutral-500 mt-1">{activePreview.stayLabel}</p>

            <button
              type="button"
              onClick={() => setIsBreakdownOpen((prev) => !prev)}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-neutral-800 hover:text-black cursor-pointer min-h-[44px] px-3"
            >
              <span className="tabular-nums">
                You earn ₹{activePreview.hostEarnRupees.toLocaleString('en-IN')}
              </span>
              {isBreakdownOpen ? (
                <ChevronUp className="w-4 h-4 text-neutral-600" />
              ) : (
                <ChevronDown className="w-4 h-4 text-neutral-600" />
              )}
            </button>

            {isBreakdownOpen && (
              <div className="mt-3 w-full max-w-md rounded-2xl border border-neutral-200 bg-neutral-50 p-4 text-left space-y-2.5">
                <div className="flex justify-between text-sm text-neutral-700">
                  <span>Guest price ({activePct}% off)</span>
                  <span className="font-medium tabular-nums">
                    ₹{activePreview.discountedGuestTotalRupees.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-neutral-700">
                  <span>Platform commission (10%)</span>
                  <span className="font-medium tabular-nums">
                    -₹{activePreview.platformFeeRupees.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="pt-2 border-t border-neutral-200 flex justify-between text-sm font-semibold text-neutral-900">
                  <span>You earn</span>
                  <span className="tabular-nums">
                    ₹{activePreview.hostEarnRupees.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-neutral-900">Set a discount</p>
                <p className="text-xs text-neutral-500 mt-0.5">{activeItem.tipText}</p>
                <button
                  type="button"
                  onClick={() =>
                    void showAppAlert({
                      variant: 'info',
                      title: activeItem.heading,
                      message: activeItem.infoMessage,
                    })
                  }
                  className="text-xs font-medium text-neutral-900 underline mt-1 cursor-pointer"
                >
                  Learn more
                </button>
              </div>

              <div className="inline-flex items-center rounded-xl border border-neutral-300 focus-within:border-neutral-900 px-3 py-2 bg-white shrink-0">
                <input
                  type="number"
                  min={0}
                  max={MAX_DISCOUNT_PERCENT}
                  aria-label={`${activeItem.heading} percentage`}
                  value={activePct}
                  onChange={(e) => {
                    const parsed = parseInt(e.target.value, 10);
                    const nextPct = Number.isNaN(parsed)
                      ? 0
                      : Math.max(0, Math.min(MAX_DISCOUNT_PERCENT, parsed));
                    setDraft((prev) => ({ ...prev, [activeItem.key]: nextPct }));
                  }}
                  className="w-11 text-right text-base font-bold text-neutral-900 focus:outline-none tabular-nums"
                />
                <span className="text-base font-bold text-neutral-900 ml-0.5">%</span>
              </div>
            </div>

            <div>
              <input
                type="range"
                min={0}
                max={MAX_DISCOUNT_PERCENT}
                step={1}
                aria-label={`${activeItem.heading} slider`}
                value={activePct}
                onChange={(e) => {
                  const nextPct = Math.max(
                    0,
                    Math.min(MAX_DISCOUNT_PERCENT, parseInt(e.target.value, 10) || 0),
                  );
                  setDraft((prev) => ({ ...prev, [activeItem.key]: nextPct }));
                }}
                className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-neutral-900"
              />
              <div className="flex justify-between text-xs text-neutral-500 mt-1.5 tabular-nums">
                <span>0%</span>
                <span>{MAX_DISCOUNT_PERCENT}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Footer (Cancel / Save) */}
        <div className="sticky bottom-0 bg-white border-t border-neutral-200 pt-4 pb-2 mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              setDraft(initialDiscounts);
              onSelectKey(null);
            }}
            className="min-h-[44px] px-3 text-sm font-semibold text-neutral-900 hover:underline cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!isDirty || isSaving}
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
