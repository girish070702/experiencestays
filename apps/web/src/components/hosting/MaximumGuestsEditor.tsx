'use client';

import React, { useEffect, useState } from 'react';
import { Minus, Plus, Users } from 'lucide-react';

export const MIN_OVERNIGHT_GUESTS = 1;
export const MAX_OVERNIGHT_GUESTS = 50;

interface MaximumGuestsEditorProps {
  savedGuestCapacity: number;
  onSaveGuestCapacity: (nextCapacity: number) => Promise<boolean>;
}

export const MaximumGuestsEditor: React.FC<MaximumGuestsEditorProps> = ({
  savedGuestCapacity,
  onSaveGuestCapacity,
}) => {
  const normalizedSaved = Math.max(
    MIN_OVERNIGHT_GUESTS,
    Math.min(MAX_OVERNIGHT_GUESTS, savedGuestCapacity || 1),
  );
  const [draftCapacity, setDraftCapacity] = useState<number>(normalizedSaved);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setDraftCapacity(normalizedSaved);
  }, [normalizedSaved]);

  const isDirty = draftCapacity !== normalizedSaved;

  const handleStep = (delta: number) => {
    setDraftCapacity((prev) =>
      Math.max(MIN_OVERNIGHT_GUESTS, Math.min(MAX_OVERNIGHT_GUESTS, prev + delta)),
    );
  };

  const handleSave = async () => {
    if (!isDirty || isSaving) return;
    setIsSaving(true);
    try {
      await onSaveGuestCapacity(draftCapacity);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12 sm:py-16 flex flex-col items-center justify-center text-center">
      <div className="w-20 h-20 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-800 mb-6">
        <Users className="w-9 h-9 stroke-[1.5]" />
      </div>

      <h2 className="text-base sm:text-lg font-medium text-neutral-700">
        How many people can sleep in your home?
      </h2>

      <div className="mt-8 flex items-center justify-center gap-8 sm:gap-10">
        <button
          type="button"
          onClick={() => handleStep(-1)}
          disabled={draftCapacity <= MIN_OVERNIGHT_GUESTS || isSaving}
          aria-label="Decrease maximum overnight guests"
          className="w-11 h-11 rounded-full border border-neutral-300 hover:border-neutral-900 flex items-center justify-center text-neutral-800 disabled:opacity-30 disabled:hover:border-neutral-300 cursor-pointer disabled:cursor-not-allowed transition-colors"
        >
          <Minus className="w-4 h-4" />
        </button>

        <span
          data-testid="guest-capacity-value"
          className="text-6xl font-bold text-neutral-900 tabular-nums w-24 text-center select-none"
        >
          {draftCapacity}
        </span>

        <button
          type="button"
          onClick={() => handleStep(1)}
          disabled={draftCapacity >= MAX_OVERNIGHT_GUESTS || isSaving}
          aria-label="Increase maximum overnight guests"
          className="w-11 h-11 rounded-full border border-neutral-300 hover:border-neutral-900 flex items-center justify-center text-neutral-800 disabled:opacity-30 disabled:hover:border-neutral-300 cursor-pointer disabled:cursor-not-allowed transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-12 flex items-center justify-center gap-4">
        {isDirty && (
          <button
            type="button"
            onClick={() => setDraftCapacity(normalizedSaved)}
            disabled={isSaving}
            className="min-h-[44px] px-5 rounded-lg border border-neutral-300 text-sm font-medium text-neutral-700 hover:bg-neutral-50 cursor-pointer transition-colors"
          >
            Cancel
          </button>
        )}
        <button
          type="button"
          disabled={!isDirty || isSaving}
          onClick={() => void handleSave()}
          className="min-h-[44px] px-6 rounded-lg bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 disabled:bg-neutral-200 disabled:text-neutral-400 cursor-pointer disabled:cursor-not-allowed transition-colors"
        >
          {isSaving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  );
};
