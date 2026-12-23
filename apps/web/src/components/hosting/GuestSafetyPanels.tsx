'use client';

import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import {
  GuestSafetyBoolKey,
  GuestSafetyItemDef,
  GuestSafetyState,
  PROPERTY_INFO_ITEMS,
  SAFETY_CONSIDERATIONS_ITEMS,
  SAFETY_DEVICES_ITEMS,
} from './guest-safety.types';

const SafetyToggleRow: React.FC<{
  item: GuestSafetyItemDef;
  value: boolean | null;
  onChange: (next: boolean) => void;
  extraSlot?: React.ReactNode;
}> = ({ item, value, onChange, extraSlot }) => (
  <div className="py-5 border-b border-neutral-100 last:border-b-0">
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-neutral-900">{item.title}</p>
        <p className="text-xs text-neutral-500 mt-1 leading-relaxed">{item.description}</p>
        {item.note && (
          <p className="text-xs text-neutral-500 mt-2 leading-relaxed">{item.note}</p>
        )}
        {item.learnMoreText && (
          <button
            type="button"
            onClick={() =>
              void showAppAlert({
                variant: 'info',
                title: item.title,
                message: item.learnMoreText || item.description,
              })
            }
            className="mt-2 text-xs font-semibold text-neutral-900 underline hover:text-neutral-700 cursor-pointer"
          >
            {item.learnMoreLabel || 'Learn more'}
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => onChange(false)}
          aria-label={`No: ${item.title}`}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
        >
          <span
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
              value === false
                ? 'bg-neutral-900 text-white'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            <X className="w-4 h-4" />
          </span>
        </button>
        <button
          type="button"
          onClick={() => onChange(true)}
          aria-label={`Yes: ${item.title}`}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
        >
          <span
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
              value === true
                ? 'bg-neutral-900 text-white'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            <Check className="w-4 h-4" />
          </span>
        </button>
      </div>
    </div>
    {extraSlot}
  </div>
);

export const GuestSafetyCategoryPanel: React.FC<{
  title: string;
  category: 'considerations' | 'devices' | 'property-info';
  savedState: GuestSafetyState;
  isSaving: boolean;
  onCancel: () => void;
  onSave: (patch: Partial<GuestSafetyState>) => Promise<void>;
}> = ({ title, category, savedState, isSaving, onCancel, onSave }) => {
  const items =
    category === 'considerations'
      ? SAFETY_CONSIDERATIONS_ITEMS
      : category === 'devices'
        ? SAFETY_DEVICES_ITEMS
        : PROPERTY_INFO_ITEMS;

  const [draft, setDraft] = useState<GuestSafetyState>(savedState);
  const [editingCameraNote, setEditingCameraNote] = useState(false);

  useEffect(() => {
    setDraft(savedState);
    setEditingCameraNote(false);
  }, [savedState, category]);

  const isDirty =
    items.some((i) => draft[i.key] !== savedState[i.key]) ||
    (category === 'considerations' &&
      draft.specialConsiderations.trim() !== savedState.specialConsiderations.trim()) ||
    (category === 'devices' &&
      draft.exteriorCameraDetails.trim() !== savedState.exteriorCameraDetails.trim());

  const handleToggle = (key: GuestSafetyBoolKey, val: boolean) => {
    setDraft((prev) => ({ ...prev, [key]: val }));
  };

  const handleSaveClick = () => {
    const patch: Partial<GuestSafetyState> = {};
    for (const item of items) {
      (patch as Record<string, unknown>)[item.key] = draft[item.key];
    }
    if (category === 'considerations') {
      patch.specialConsiderations = draft.specialConsiderations;
    }
    if (category === 'devices') {
      patch.exteriorCameraDetails = draft.exteriorCameraDetails;
    }
    void onSave(patch);
  };

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <h3 className="text-2xl font-semibold text-neutral-900">{title}</h3>
        <div className="mt-4 max-h-[58vh] overflow-y-auto pr-2">
          {items.map((item) => (
            <SafetyToggleRow
              key={item.key}
              item={item}
              value={draft[item.key]}
              onChange={(val) => handleToggle(item.key, val)}
              extraSlot={
                category === 'devices' &&
                item.key === 'hasExteriorCameras' &&
                draft.hasExteriorCameras === true ? (
                  <div className="mt-3 rounded-2xl bg-neutral-50 border border-neutral-200 p-4">
                    {editingCameraNote ? (
                      <textarea
                        rows={3}
                        maxLength={500}
                        value={draft.exteriorCameraDetails}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            exteriorCameraDetails: e.target.value.slice(0, 500),
                          }))
                        }
                        placeholder="Describe where exterior cameras are located and what they cover."
                        className="w-full text-xs sm:text-sm text-neutral-800 bg-white border border-neutral-300 rounded-xl p-3 focus:outline-none focus:border-neutral-900"
                      />
                    ) : (
                      <div className="space-y-2">
                        <p className="text-xs text-neutral-600 leading-relaxed">
                          {draft.exteriorCameraDetails.trim()
                            ? `"${draft.exteriorCameraDetails.trim()}"`
                            : 'Add details about your exterior cameras and recording devices.'}
                        </p>
                        <button
                          type="button"
                          onClick={() => setEditingCameraNote(true)}
                          className="px-3 py-1 rounded-lg bg-white border border-neutral-200 text-xs font-medium text-neutral-900 hover:bg-neutral-100 cursor-pointer"
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </div>
                ) : null
              }
            />
          ))}

          {category === 'considerations' && (
            <div className="py-5">
              <p className="text-sm font-semibold text-neutral-900">Special considerations</p>
              <p className="text-xs text-neutral-500 mt-1">
                Let guests know if any property features could be unsafe and explain why.
              </p>
              <textarea
                rows={4}
                maxLength={500}
                value={draft.specialConsiderations}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    specialConsiderations: e.target.value.slice(0, 500),
                  }))
                }
                placeholder="Explain any special safety considerations..."
                className="mt-3 w-full text-sm text-neutral-800 border border-neutral-300 rounded-xl p-3 focus:outline-none focus:border-neutral-900"
              />
            </div>
          )}
        </div>
      </div>

      <div className="pt-4 mt-6 border-t border-neutral-200 flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            setDraft(savedState);
            onCancel();
          }}
          disabled={isSaving}
          className="min-h-[44px] px-3 text-sm font-medium text-neutral-700 hover:text-neutral-900 cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={!isDirty || isSaving}
          onClick={handleSaveClick}
          className="min-h-[44px] px-6 rounded-lg bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 disabled:bg-neutral-200 disabled:text-neutral-400 cursor-pointer disabled:cursor-not-allowed transition-colors"
        >
          {isSaving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  );
};
