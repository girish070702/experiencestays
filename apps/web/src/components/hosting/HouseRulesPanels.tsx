'use client';

import React, { useEffect, useState } from 'react';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import { HouseRulesState, QUIET_HOURS_SLOTS, SmokingPolicyValue } from './house-rules.types';

export const HouseRuleFooter: React.FC<{
  canSave: boolean;
  isSaving: boolean;
  showRemove?: boolean;
  onRemove?: () => void;
  onCancel?: () => void;
  onSave: () => void;
}> = ({ canSave, isSaving, showRemove, onRemove, onCancel, onSave }) => (
  <div className="pt-4 mt-8 border-t border-neutral-200 flex items-center justify-between">
    {showRemove && onRemove ? (
      <button
        type="button"
        onClick={onRemove}
        disabled={isSaving}
        className="min-h-[44px] px-3 text-sm font-medium text-neutral-700 hover:text-neutral-900 cursor-pointer"
      >
        Remove
      </button>
    ) : (
      <button
        type="button"
        onClick={onCancel}
        disabled={isSaving}
        className="min-h-[44px] px-3 text-sm font-medium text-neutral-700 hover:text-neutral-900 cursor-pointer"
      >
        Cancel
      </button>
    )}
    <button
      type="button"
      disabled={!canSave || isSaving}
      onClick={onSave}
      className="min-h-[44px] px-6 rounded-lg bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 disabled:bg-neutral-200 disabled:text-neutral-400 cursor-pointer disabled:cursor-not-allowed transition-colors"
    >
      {isSaving ? 'Saving...' : 'Save'}
    </button>
  </div>
);

export const RadioChoicePanel: React.FC<{
  title: string;
  subtitle?: string;
  learnMoreText?: string;
  options: Array<{ value: string; label: string }>;
  savedValue: string | null;
  isSaving: boolean;
  onRemove: () => void;
  onSave: (value: string) => void;
}> = ({ title, subtitle, learnMoreText, options, savedValue, isSaving, onRemove, onSave }) => {
  const [draft, setDraft] = useState<string | null>(savedValue);
  useEffect(() => setDraft(savedValue), [savedValue]);

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <h3 className="text-2xl font-semibold text-neutral-900">{title}</h3>
        {subtitle && (
          <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
            {subtitle}{' '}
            {learnMoreText && (
              <button
                type="button"
                onClick={() =>
                  void showAppAlert({ variant: 'info', title, message: learnMoreText })
                }
                className="underline font-medium text-neutral-800 cursor-pointer"
              >
                Learn more
              </button>
            )}
          </p>
        )}
        <div className="mt-6 space-y-3">
          {options.map((opt) => {
            const active = draft === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setDraft(opt.value)}
                className={`w-full min-h-[56px] rounded-2xl bg-white px-5 py-4 flex items-center text-left cursor-pointer transition-all ${
                  active
                    ? 'border-2 border-neutral-900 bg-neutral-50/50'
                    : 'border border-neutral-200 hover:border-neutral-400'
                }`}
              >
                <span className="text-sm font-medium text-neutral-900">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <HouseRuleFooter
        canSave={draft !== null && draft !== savedValue}
        isSaving={isSaving}
        showRemove={savedValue !== null}
        onRemove={onRemove}
        onCancel={() => setDraft(savedValue)}
        onSave={() => draft !== null && onSave(draft)}
      />
    </div>
  );
};

export const QuietHoursPanel: React.FC<{
  start: string | null;
  end: string | null;
  isSaving: boolean;
  onRemove: () => void;
  onSave: (start: string, end: string) => void;
}> = ({ start, end, isSaving, onRemove, onSave }) => {
  const [draftStart, setDraftStart] = useState(start || '8:00 pm');
  const [draftEnd, setDraftEnd] = useState(end || '7:00 am');

  useEffect(() => {
    setDraftStart(start || '8:00 pm');
    setDraftEnd(end || '7:00 am');
  }, [start, end]);

  const isDirty = draftStart !== start || draftEnd !== end;

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <h3 className="text-2xl font-semibold text-neutral-900">Quiet hours</h3>
        <div className="mt-6 flex items-center gap-4">
          <label className="flex-1 rounded-xl border border-neutral-300 px-3.5 py-2">
            <span className="block text-[11px] font-medium text-neutral-500">Start time</span>
            <select
              value={draftStart}
              onChange={(e) => setDraftStart(e.target.value)}
              className="w-full text-sm text-neutral-900 bg-transparent focus:outline-none mt-0.5"
            >
              {QUIET_HOURS_SLOTS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <span className="text-neutral-500">–</span>
          <label className="flex-1 rounded-xl border border-neutral-300 px-3.5 py-2">
            <span className="block text-[11px] font-medium text-neutral-500">End time</span>
            <select
              value={draftEnd}
              onChange={(e) => setDraftEnd(e.target.value)}
              className="w-full text-sm text-neutral-900 bg-transparent focus:outline-none mt-0.5"
            >
              {QUIET_HOURS_SLOTS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <HouseRuleFooter
        canSave={isDirty}
        isSaving={isSaving}
        showRemove={start !== null && end !== null}
        onRemove={onRemove}
        onCancel={() => {
          setDraftStart(start || '8:00 pm');
          setDraftEnd(end || '7:00 am');
        }}
        onSave={() => onSave(draftStart, draftEnd)}
      />
    </div>
  );
};

export const LockUpPanel: React.FC<{
  rules: HouseRulesState;
  isSaving: boolean;
  onRemove: () => void;
  onSave: (required: boolean, instructions: string) => void;
}> = ({ rules, isSaving, onRemove, onSave }) => {
  const [required, setRequired] = useState<boolean>(Boolean(rules.lockUpRequired));
  const [instructions, setInstructions] = useState<string>(rules.lockUpInstructions);
  const [isEditingNote, setIsEditingNote] = useState(false);

  useEffect(() => {
    setRequired(Boolean(rules.lockUpRequired));
    setInstructions(rules.lockUpInstructions);
  }, [rules.lockUpRequired, rules.lockUpInstructions]);

  const isDirty =
    required !== rules.lockUpRequired || instructions.trim() !== rules.lockUpInstructions.trim();

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <h3 className="text-2xl font-semibold text-neutral-900">Lock up at checkout</h3>
        <div className="mt-6 space-y-3">
          {[
            { val: false, label: 'Not required' },
            { val: true, label: 'Required' },
          ].map((opt) => {
            const active = required === opt.val;
            return (
              <button
                key={String(opt.val)}
                type="button"
                onClick={() => setRequired(opt.val)}
                className={`w-full min-h-[56px] rounded-2xl bg-white px-5 py-4 flex items-center text-left cursor-pointer transition-all ${
                  active
                    ? 'border-2 border-neutral-900'
                    : 'border border-neutral-200 hover:border-neutral-400'
                }`}
              >
                <span className="text-sm font-medium text-neutral-900">{opt.label}</span>
              </button>
            );
          })}
        </div>

        {required && (
          <div className="mt-4 rounded-2xl bg-neutral-50 border border-neutral-200 p-4">
            {isEditingNote ? (
              <textarea
                rows={4}
                maxLength={500}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value.slice(0, 500))}
                placeholder="e.g. Lock the main door gate properly. Place the keys back inside the lockbox."
                className="w-full text-sm text-neutral-800 bg-white border border-neutral-300 rounded-xl p-3 focus:outline-none focus:border-neutral-900"
              />
            ) : (
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {instructions.trim() || 'Add checkout lock-up instructions for guests.'}
                </p>
                <button
                  type="button"
                  onClick={() => setIsEditingNote(true)}
                  className="px-3 py-1 rounded-lg bg-white border border-neutral-200 text-xs font-medium text-neutral-900 hover:bg-neutral-100 shrink-0 cursor-pointer"
                >
                  Edit
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <HouseRuleFooter
        canSave={isDirty}
        isSaving={isSaving}
        showRemove={rules.lockUpRequired !== null}
        onRemove={onRemove}
        onCancel={() => {
          setRequired(Boolean(rules.lockUpRequired));
          setInstructions(rules.lockUpInstructions);
          setIsEditingNote(false);
        }}
        onSave={() => onSave(required, instructions)}
      />
    </div>
  );
};

export const AdditionalRuleTextPanel: React.FC<{
  title: string;
  placeholder: string;
  tipsMessage: string;
  savedValue: string;
  isSaving: boolean;
  onCancel: () => void;
  onSave: (val: string) => void;
}> = ({ title, placeholder, tipsMessage, savedValue, isSaving, onCancel, onSave }) => {
  const [draft, setDraft] = useState(savedValue);
  useEffect(() => setDraft(savedValue), [savedValue]);

  const remaining = Math.max(0, 500 - draft.length);
  const isDirty = draft.trim() !== savedValue.trim();

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <h3 className="text-2xl font-semibold text-neutral-900">{title}</h3>
        <textarea
          rows={10}
          maxLength={500}
          value={draft}
          onChange={(e) => setDraft(e.target.value.slice(0, 500))}
          placeholder={placeholder}
          aria-label={title}
          className="mt-4 w-full text-sm sm:text-base text-neutral-800 placeholder:text-neutral-400 leading-relaxed resize-y border border-transparent focus:border-neutral-200 rounded-xl p-2 -ml-2 focus:outline-none"
        />
        <p className="text-xs text-neutral-500 mt-2">
          {remaining} {remaining === 1 ? 'character' : 'characters'} available
        </p>
      </div>

      <div className="pt-4 mt-6 border-t border-neutral-200 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => void showAppAlert({ variant: 'info', title: `${title} tips`, message: tipsMessage })}
            className="min-h-[44px] px-2 text-sm font-medium text-neutral-900 hover:underline cursor-pointer"
          >
            Get tips
          </button>
          <button
            type="button"
            onClick={onCancel}
            disabled={isSaving}
            className="min-h-[44px] px-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 cursor-pointer"
          >
            Cancel
          </button>
        </div>
        <button
          type="button"
          disabled={!isDirty || isSaving}
          onClick={() => onSave(draft)}
          className="min-h-[44px] px-6 rounded-lg bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 disabled:bg-neutral-200 disabled:text-neutral-400 cursor-pointer disabled:cursor-not-allowed transition-colors"
        >
          {isSaving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  );
};

export type { SmokingPolicyValue };
