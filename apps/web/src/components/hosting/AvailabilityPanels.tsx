'use client';

import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, ChevronRight } from 'lucide-react';
import {
  ADVANCE_NOTICE_OPTIONS,
  AdvanceNoticeOption,
  AvailabilitySettings,
  CustomMinNightsByDayMap,
  SAME_DAY_CUTOFF_TIMES,
  validateAvailabilityRange,
  WEEKDAY_OPTIONS,
  WeekdayKey,
} from './availability-editor.types';

interface SwitchRowProps {
  title: string;
  description: string;
  checked: boolean;
  onToggle: () => void;
}

const SwitchRow: React.FC<SwitchRowProps> = ({ title, description, checked, onToggle }) => (
  <div className="rounded-2xl border border-neutral-200 bg-white p-4 flex items-center justify-between gap-4">
    <div>
      <p className="text-sm font-semibold text-neutral-900">{title}</p>
      <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed">{description}</p>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className="min-w-[44px] min-h-[44px] flex items-center justify-end cursor-pointer shrink-0"
    >
      <span
        className={`w-11 h-6 rounded-full transition-colors flex items-center px-0.5 ${
          checked ? 'bg-neutral-900' : 'bg-neutral-300'
        }`}
      >
        <span
          className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </span>
    </button>
  </div>
);

interface PanelFooterProps {
  canSave: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onSave: () => void;
}

const PanelFooter: React.FC<PanelFooterProps> = ({ canSave, isSaving, onCancel, onSave }) => (
  <div className="pt-4 mt-6 border-t border-neutral-200 flex items-center justify-between">
    <button
      type="button"
      onClick={onCancel}
      className="min-h-[44px] px-3 text-sm font-medium text-neutral-700 hover:text-neutral-900 cursor-pointer"
    >
      Cancel
    </button>
    <button
      type="button"
      disabled={!canSave || isSaving}
      onClick={onSave}
      className="min-h-[44px] px-5 rounded-lg bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 disabled:bg-neutral-200 disabled:text-neutral-400 cursor-pointer disabled:cursor-not-allowed transition-colors"
    >
      {isSaving ? 'Saving...' : 'Save'}
    </button>
  </div>
);

export const MinimumNightsPanel: React.FC<{
  settings: AvailabilitySettings;
  isSaving: boolean;
  onCancel: () => void;
  onSave: (patch: Partial<AvailabilitySettings>) => Promise<void>;
}> = ({ settings, isSaving, onCancel, onSave }) => {
  const [minNights, setMinNights] = useState<number>(settings.minNights);
  const [customDays, setCustomDays] = useState<CustomMinNightsByDayMap>(
    settings.customMinNightsByDay,
  );
  const [showCustomByDay, setShowCustomByDay] = useState(false);

  useEffect(() => {
    setMinNights(settings.minNights);
    setCustomDays(settings.customMinNightsByDay);
  }, [settings.minNights, settings.customMinNightsByDay]);

  const rangeError = validateAvailabilityRange(minNights, settings.maxNights);
  const isDirty =
    minNights !== settings.minNights ||
    JSON.stringify(customDays) !== JSON.stringify(settings.customMinNightsByDay);

  const handleDayChange = (day: WeekdayKey, raw: string) => {
    if (!raw.trim()) {
      const next = { ...customDays };
      delete next[day];
      setCustomDays(next);
      return;
    }
    const parsed = parseInt(raw, 10);
    if (!Number.isNaN(parsed)) {
      setCustomDays({ ...customDays, [day]: Math.max(1, Math.min(settings.maxNights, parsed)) });
    }
  };

  if (showCustomByDay) {
    return (
      <div className="rounded-2xl border border-neutral-200 bg-white p-6">
        <button
          type="button"
          onClick={() => setShowCustomByDay(false)}
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-700 hover:text-neutral-900 mb-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to minimum nights
        </button>
        <h3 className="text-xl font-semibold text-neutral-900">Customise by check-in day</h3>
        <p className="text-xs text-neutral-500 mt-1">
          Set a specific minimum stay depending on the day your guest checks in. Leave blank to use
          your default ({minNights} {minNights === 1 ? 'night' : 'nights'}).
        </p>
        <div className="mt-4 divide-y divide-neutral-100">
          {WEEKDAY_OPTIONS.map(({ key, label }) => (
            <div key={key} className="py-3 flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-neutral-900">{label}</span>
              <input
                type="number"
                min={1}
                max={settings.maxNights}
                placeholder={String(minNights)}
                value={customDays[key] ?? ''}
                onChange={(e) => handleDayChange(key, e.target.value)}
                aria-label={`Minimum nights for ${label}`}
                className="w-24 px-3 py-2 text-sm text-right border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900"
              />
            </div>
          ))}
        </div>
        <PanelFooter
          canSave={!rangeError && isDirty}
          isSaving={isSaving}
          onCancel={onCancel}
          onSave={() => void onSave({ minNights, customMinNightsByDay: customDays })}
        />
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-6">
      <h3 className="text-xl font-semibold text-neutral-900">Minimum nights</h3>
      <p className="text-xs text-neutral-500 mt-0.5">Per stay</p>

      <div className="py-10 flex flex-col items-center justify-center">
        <input
          type="number"
          min={1}
          max={settings.maxNights}
          value={minNights}
          onChange={(e) => {
            const val = parseInt(e.target.value, 10);
            setMinNights(Number.isNaN(val) ? 1 : val);
          }}
          aria-label="Minimum nights"
          className="w-40 text-center text-5xl font-bold text-neutral-900 border-b border-transparent focus:border-neutral-300 focus:outline-none"
        />
        {rangeError && <p className="text-xs text-red-600 mt-2">{rangeError}</p>}
      </div>

      <button
        type="button"
        onClick={() => setShowCustomByDay(true)}
        className="w-full min-h-[48px] rounded-2xl border border-neutral-200 hover:border-neutral-400 px-4 py-3 flex items-center justify-between text-sm font-medium text-neutral-900 cursor-pointer transition-colors"
      >
        <span>Customise by check-in day</span>
        <ChevronRight className="w-4 h-4 text-neutral-500" />
      </button>

      <PanelFooter
        canSave={!rangeError && isDirty}
        isSaving={isSaving}
        onCancel={onCancel}
        onSave={() => void onSave({ minNights, customMinNightsByDay: customDays })}
      />
    </div>
  );
};

export const MaximumNightsPanel: React.FC<{
  settings: AvailabilitySettings;
  isSaving: boolean;
  onCancel: () => void;
  onSave: (patch: Partial<AvailabilitySettings>) => Promise<void>;
}> = ({ settings, isSaving, onCancel, onSave }) => {
  const [maxNights, setMaxNights] = useState<number>(settings.maxNights);
  const [allowLongerStays, setAllowLongerStays] = useState<boolean>(settings.allowLongerStays);

  useEffect(() => {
    setMaxNights(settings.maxNights);
    setAllowLongerStays(settings.allowLongerStays);
  }, [settings.maxNights, settings.allowLongerStays]);

  const rangeError = validateAvailabilityRange(settings.minNights, maxNights);
  const isDirty =
    maxNights !== settings.maxNights || allowLongerStays !== settings.allowLongerStays;

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-6">
      <h3 className="text-xl font-semibold text-neutral-900">Maximum nights</h3>

      <div className="py-10 flex flex-col items-center justify-center">
        <input
          type="number"
          min={settings.minNights}
          max={365}
          value={maxNights}
          onChange={(e) => {
            const val = parseInt(e.target.value, 10);
            setMaxNights(Number.isNaN(val) ? settings.minNights : val);
          }}
          aria-label="Maximum nights"
          className="w-40 text-center text-5xl font-bold text-neutral-900 border-b border-transparent focus:border-neutral-300 focus:outline-none"
        />
        {rangeError && <p className="text-xs text-red-600 mt-2">{rangeError}</p>}
      </div>

      <SwitchRow
        title="Allow requests for longer stays"
        description="You'll be able to review requests for stays longer than your maximum nights."
        checked={allowLongerStays}
        onToggle={() => setAllowLongerStays((prev) => !prev)}
      />

      <PanelFooter
        canSave={!rangeError && isDirty}
        isSaving={isSaving}
        onCancel={onCancel}
        onSave={() => void onSave({ maxNights, allowLongerStays })}
      />
    </div>
  );
};

export const AdvanceNoticePanel: React.FC<{
  settings: AvailabilitySettings;
  isSaving: boolean;
  onCancel: () => void;
  onSave: (patch: Partial<AvailabilitySettings>) => Promise<void>;
}> = ({ settings, isSaving, onCancel, onSave }) => {
  const [advanceNotice, setAdvanceNotice] = useState<AdvanceNoticeOption>(settings.advanceNotice);
  const [allowSameDayRequests, setAllowSameDayRequests] = useState<boolean>(
    settings.allowSameDayRequests,
  );

  useEffect(() => {
    setAdvanceNotice(settings.advanceNotice);
    setAllowSameDayRequests(settings.allowSameDayRequests);
  }, [settings.advanceNotice, settings.allowSameDayRequests]);

  const isDirty =
    advanceNotice !== settings.advanceNotice ||
    allowSameDayRequests !== settings.allowSameDayRequests;

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-6">
      <h3 className="text-base font-semibold text-neutral-900">Advance notice</h3>
      <p className="text-xs text-neutral-500 mt-1">
        How much notice do you need between a guest&apos;s booking and their arrival?
      </p>

      <div className="mt-4 max-h-56 overflow-y-auto divide-y divide-neutral-100 border-y border-neutral-100">
        {ADVANCE_NOTICE_OPTIONS.map((opt) => {
          const selected = advanceNotice === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setAdvanceNotice(opt.value)}
              className={`w-full min-h-[44px] px-3 py-2.5 flex items-center justify-between text-sm text-left cursor-pointer transition-colors ${
                selected ? 'bg-neutral-50 font-semibold text-neutral-900' : 'text-neutral-700 hover:bg-neutral-50'
              }`}
            >
              <span>{opt.label}</span>
              {selected && <Check className="w-4 h-4 text-neutral-900" />}
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        <SwitchRow
          title="Allow requests for the same day"
          description="You'll review and approve each reservation request."
          checked={allowSameDayRequests}
          onToggle={() => setAllowSameDayRequests((prev) => !prev)}
        />
      </div>

      <PanelFooter
        canSave={isDirty}
        isSaving={isSaving}
        onCancel={onCancel}
        onSave={() => void onSave({ advanceNotice, allowSameDayRequests })}
      />
    </div>
  );
};

export const SameDayCutoffPanel: React.FC<{
  settings: AvailabilitySettings;
  isSaving: boolean;
  onCancel: () => void;
  onSave: (patch: Partial<AvailabilitySettings>) => Promise<void>;
}> = ({ settings, isSaving, onCancel, onSave }) => {
  const [cutoffTime, setCutoffTime] = useState<string>(settings.sameDayCutoffTime);

  useEffect(() => {
    setCutoffTime(settings.sameDayCutoffTime);
  }, [settings.sameDayCutoffTime]);

  const isDirty = cutoffTime !== settings.sameDayCutoffTime;

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-6">
      <h3 className="text-base font-semibold text-neutral-900">Same-day advance notice</h3>
      <p className="text-xs text-neutral-500 mt-1">
        Guests can book on the same day as check-in until this time.
      </p>

      <div className="mt-4 max-h-60 overflow-y-auto divide-y divide-neutral-100 border-y border-neutral-100">
        {SAME_DAY_CUTOFF_TIMES.map((slot) => {
          const selected = cutoffTime === slot;
          return (
            <button
              key={slot}
              type="button"
              onClick={() => setCutoffTime(slot)}
              className={`w-full min-h-[44px] px-3 py-2.5 flex items-center justify-between text-sm text-left cursor-pointer transition-colors ${
                selected ? 'bg-neutral-50 font-semibold text-neutral-900' : 'text-neutral-700 hover:bg-neutral-50'
              }`}
            >
              <span>{slot}</span>
              {selected && <Check className="w-4 h-4 text-neutral-900" />}
            </button>
          );
        })}
      </div>

      <PanelFooter
        canSave={isDirty}
        isSaving={isSaving}
        onCancel={onCancel}
        onSave={() => void onSave({ sameDayCutoffTime: cutoffTime })}
      />
    </div>
  );
};
