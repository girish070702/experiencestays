'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Info } from 'lucide-react';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import {
  CancellationPanelId,
  CancellationPolicyState,
  getLongTermPolicyLabel,
  getShortTermPolicyLabel,
  LONG_TERM_POLICY_OPTIONS,
  LongTermCancellationPolicy,
  SHORT_TERM_POLICY_OPTIONS,
  ShortTermCancellationPolicy,
} from './cancellation-policy.types';

interface CancellationPolicyEditorProps {
  policy: CancellationPolicyState;
  selectedPanel: CancellationPanelId | null;
  onSelectPanel: (panel: CancellationPanelId | null) => void;
  onSavePolicy: (patch: Partial<CancellationPolicyState>) => Promise<boolean>;
}

export const CancellationPolicyEditor: React.FC<CancellationPolicyEditorProps> = ({
  policy,
  selectedPanel,
  onSelectPanel,
  onSavePolicy,
}) => {
  const [draftShort, setDraftShort] = useState<ShortTermCancellationPolicy>(
    policy.shortTermCancellationPolicy,
  );
  const [draftLong, setDraftLong] = useState<LongTermCancellationPolicy>(
    policy.longTermCancellationPolicy,
  );
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setDraftShort(policy.shortTermCancellationPolicy);
    setDraftLong(policy.longTermCancellationPolicy);
  }, [policy.shortTermCancellationPolicy, policy.longTermCancellationPolicy]);

  const handleSavePatch = async (patch: Partial<CancellationPolicyState>, closePanel = true) => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      const ok = await onSavePolicy(patch);
      if (ok && closePanel) onSelectPanel(null);
    } finally {
      setIsSaving(false);
    }
  };

  const renderOverviewCards = () => (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => onSelectPanel('short-term')}
        className={`w-full rounded-2xl bg-white p-5 text-left cursor-pointer transition-all ${
          selectedPanel === 'short-term'
            ? 'border-2 border-neutral-900'
            : 'border border-neutral-200 hover:border-neutral-400'
        }`}
      >
        <p className="text-xs font-medium text-neutral-600">Short-term stays</p>
        <p className="text-xs text-neutral-400 mt-0.5">For less than 28 nights</p>
        <p className="text-base font-semibold text-neutral-900 mt-2">
          {getShortTermPolicyLabel(policy.shortTermCancellationPolicy)}
        </p>
      </button>

      <button
        type="button"
        onClick={() => onSelectPanel('long-term')}
        className={`w-full rounded-2xl bg-white p-5 text-left cursor-pointer transition-all ${
          selectedPanel === 'long-term'
            ? 'border-2 border-neutral-900'
            : 'border border-neutral-200 hover:border-neutral-400'
        }`}
      >
        <p className="text-xs font-medium text-neutral-600">Long-term stays</p>
        <p className="text-xs text-neutral-400 mt-0.5">For 28 nights or more</p>
        <p className="text-base font-semibold text-neutral-900 mt-2">
          {getLongTermPolicyLabel(policy.longTermCancellationPolicy)}
        </p>
      </button>

      <div className="rounded-2xl bg-white border border-neutral-200 p-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-neutral-900">Non-refundable option</p>
          <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
            For short-term stays, guests pay 10% less for you to keep your full payout if they
            cancel.{' '}
            <button
              type="button"
              onClick={() =>
                void showAppAlert({
                  variant: 'info',
                  title: 'Non-refundable option',
                  message:
                    'When enabled, guests can choose a non-refundable rate at a 10% discount on short-term stays, and you keep your full payout even if they cancel.',
                })
              }
              className="underline font-medium text-neutral-800 cursor-pointer"
            >
              Learn more
            </button>
          </p>
        </div>
        <button
          type="button"
          role="switch"
          disabled={isSaving}
          aria-checked={policy.nonRefundableOption}
          onClick={() =>
            void handleSavePatch({ nonRefundableOption: !policy.nonRefundableOption }, false)
          }
          className="min-w-[44px] min-h-[44px] flex items-center justify-end cursor-pointer shrink-0"
        >
          <span
            className={`w-11 h-6 rounded-full transition-colors flex items-center px-0.5 ${
              policy.nonRefundableOption ? 'bg-neutral-900' : 'bg-neutral-300'
            }`}
          >
            <span
              className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                policy.nonRefundableOption ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </span>
        </button>
      </div>

      <p className="text-xs text-neutral-500 text-center pt-2">
        All standard stay policies include a 24-hour free cancellation period. Review the full
        policies in the{' '}
        <Link href="/help" className="underline font-medium text-neutral-800">
          Help Centre
        </Link>
        .
      </p>
    </div>
  );

  if (!selectedPanel) {
    return (
      <div className="max-w-2xl">
        <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight mb-6">
          Cancellation policy
        </h2>
        {renderOverviewCards()}
      </div>
    );
  }

  const isShort = selectedPanel === 'short-term';
  const isDirty = isShort
    ? draftShort !== policy.shortTermCancellationPolicy
    : draftLong !== policy.longTermCancellationPolicy;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[75vh]">
      <div className="lg:col-span-6 lg:border-r lg:border-neutral-200 lg:pr-8">
        <div className="flex items-center gap-3 mb-6">
          <button
            type="button"
            onClick={() => onSelectPanel(null)}
            aria-label="Back to cancellation policy"
            className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-800 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h2 className="text-2xl font-semibold text-neutral-900">Cancellation policy</h2>
        </div>
        {renderOverviewCards()}
      </div>

      <div className="lg:col-span-6 flex flex-col justify-between">
        <div>
          <div className="text-center mb-6">
            <h3 className="text-base font-semibold text-neutral-900">
              {isShort ? 'Short-term stays' : 'Long-term stays'}
            </h3>
            <p className="text-xs text-neutral-500 mt-0.5">
              {isShort ? 'For less than 28 nights' : 'For 28 nights or more'}
            </p>
          </div>

          {isShort ? (
            <div className="space-y-3">
              {SHORT_TERM_POLICY_OPTIONS.map((opt) => {
                const active = draftShort === opt.value;
                return (
                  <div
                    key={opt.value}
                    role="radio"
                    aria-checked={active}
                    tabIndex={0}
                    onClick={() => setDraftShort(opt.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setDraftShort(opt.value);
                      }
                    }}
                    className={`rounded-2xl bg-white p-5 cursor-pointer transition-all ${
                      active
                        ? 'border-2 border-neutral-900'
                        : 'border border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-neutral-900">{opt.label}</p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          void showAppAlert({
                            variant: 'info',
                            title: `${opt.label} policy`,
                            message: opt.infoText,
                          });
                        }}
                        aria-label={`More info about ${opt.label}`}
                        className="p-1 text-neutral-500 hover:text-neutral-900 cursor-pointer"
                      >
                        <Info className="w-4 h-4" />
                      </button>
                    </div>
                    <ul className="mt-2 space-y-1 text-xs text-neutral-500">
                      <li>• {opt.bullets[0]}</li>
                      <li>• {opt.bullets[1]}</li>
                    </ul>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3">
              {LONG_TERM_POLICY_OPTIONS.map((opt) => {
                const active = draftLong === opt.value;
                return (
                  <div
                    key={opt.value}
                    role="radio"
                    aria-checked={active}
                    tabIndex={0}
                    onClick={() => setDraftLong(opt.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setDraftLong(opt.value);
                      }
                    }}
                    className={`rounded-2xl bg-white p-5 cursor-pointer transition-all ${
                      active
                        ? 'border-2 border-neutral-900'
                        : 'border border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    <p className="text-sm font-semibold text-neutral-900">{opt.label}</p>
                    <ul className="mt-2 space-y-1 text-xs text-neutral-500">
                      <li>• {opt.bullets[0]}</li>
                      <li>• {opt.bullets[1]}</li>
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="pt-4 mt-8 border-t border-neutral-200 space-y-2.5">
          <button
            type="button"
            disabled={!isDirty || isSaving}
            onClick={() =>
              void handleSavePatch(
                isShort
                  ? { shortTermCancellationPolicy: draftShort }
                  : { longTermCancellationPolicy: draftLong },
              )
            }
            className="w-full min-h-[44px] rounded-xl bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 disabled:bg-neutral-200 disabled:text-neutral-400 cursor-pointer disabled:cursor-not-allowed transition-colors"
          >
            {isSaving ? 'Saving...' : 'Save'}
          </button>
          <button
            type="button"
            disabled={isSaving}
            onClick={() => {
              setDraftShort(policy.shortTermCancellationPolicy);
              setDraftLong(policy.longTermCancellationPolicy);
              onSelectPanel(null);
            }}
            className="w-full min-h-[44px] rounded-xl border border-neutral-900 bg-white text-neutral-900 text-sm font-medium hover:bg-neutral-50 cursor-pointer transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
