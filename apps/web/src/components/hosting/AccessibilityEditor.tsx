'use client';

import React, { useEffect, useState } from 'react';
import {
  Accessibility,
  ArrowLeft,
  Car,
  Check,
  DoorOpen,
  Footprints,
  Lightbulb,
  Plus,
  Waves,
} from 'lucide-react';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import {
  ACCESSIBILITY_FEATURES,
  AccessibilityFeatureId,
} from './accessibility-editor.types';

interface AccessibilityEditorProps {
  savedFeatures: AccessibilityFeatureId[];
  selectedFeatureId: AccessibilityFeatureId | null;
  onSelectFeature: (id: AccessibilityFeatureId | null) => void;
  onSaveFeatures: (next: AccessibilityFeatureId[]) => Promise<boolean>;
}

function renderFeatureIcon(id: AccessibilityFeatureId, className = 'w-5 h-5') {
  switch (id) {
    case 'disabled_parking_spot':
      return <Car className={className} strokeWidth={1.75} />;
    case 'lit_path_to_entrance':
      return <Lightbulb className={className} strokeWidth={1.75} />;
    case 'step_free_access':
      return <Footprints className={className} strokeWidth={1.75} />;
    case 'wide_entrance_32in':
      return <DoorOpen className={className} strokeWidth={1.75} />;
    case 'pool_or_hot_tub_hoist':
      return <Waves className={className} strokeWidth={1.75} />;
    case 'ceiling_or_mobile_hoist':
      return <Accessibility className={className} strokeWidth={1.75} />;
  }
}

export const AccessibilityEditor: React.FC<AccessibilityEditorProps> = ({
  savedFeatures,
  selectedFeatureId,
  onSelectFeature,
  onSaveFeatures,
}) => {
  const [draftHasFeature, setDraftHasFeature] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState(false);

  const activeFeature = selectedFeatureId
    ? ACCESSIBILITY_FEATURES.find((f) => f.id === selectedFeatureId) ?? null
    : null;

  const savedHasActive = activeFeature ? savedFeatures.includes(activeFeature.id) : false;

  useEffect(() => {
    if (activeFeature) {
      setDraftHasFeature(savedFeatures.includes(activeFeature.id));
    }
  }, [activeFeature, savedFeatures]);

  const handleSave = async () => {
    if (!activeFeature || isSaving || draftHasFeature === savedHasActive) return;
    const next = draftHasFeature
      ? [...savedFeatures, activeFeature.id]
      : savedFeatures.filter((id) => id !== activeFeature.id);
    setIsSaving(true);
    try {
      const ok = await onSaveFeatures(next);
      if (ok) {
        onSelectFeature(null);
      }
    } finally {
      setIsSaving(false);
    }
  };

  if (!activeFeature) {
    return (
      <div className="max-w-2xl">
        <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
          Accessibility features
        </h2>

        <div className="mt-6 divide-y divide-neutral-100">
          {ACCESSIBILITY_FEATURES.map((feat) => {
            const isAdded = savedFeatures.includes(feat.id);
            return (
              <button
                key={feat.id}
                type="button"
                onClick={() => onSelectFeature(feat.id)}
                className="w-full py-5 flex items-center justify-between gap-4 text-left hover:bg-neutral-50/80 px-2 -mx-2 rounded-xl transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-4 min-w-0">
                  {renderFeatureIcon(feat.id, 'w-5 h-5 text-neutral-800 shrink-0')}
                  <span className="text-sm font-medium text-neutral-900">{feat.title}</span>
                </div>
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    isAdded
                      ? 'bg-neutral-900 text-white'
                      : 'bg-neutral-100 text-neutral-700'
                  }`}
                >
                  {isAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const isDirty = draftHasFeature !== savedHasActive;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[70vh]">
      <div className="lg:col-span-6 lg:border-r lg:border-neutral-200 lg:pr-8">
        <div className="flex items-center gap-3 mb-6">
          <button
            type="button"
            onClick={() => onSelectFeature(null)}
            aria-label="Back to accessibility features"
            className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-800 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h2 className="text-2xl font-semibold text-neutral-900">Accessibility features</h2>
        </div>

        <div className="space-y-1.5">
          {ACCESSIBILITY_FEATURES.map((feat) => {
            const isAdded = savedFeatures.includes(feat.id);
            const isSelected = feat.id === activeFeature.id;
            return (
              <button
                key={feat.id}
                type="button"
                onClick={() => onSelectFeature(feat.id)}
                className={`w-full p-4 rounded-2xl flex items-center justify-between gap-4 text-left cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-white border border-neutral-200 shadow-sm'
                    : 'hover:bg-neutral-50 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {renderFeatureIcon(feat.id, 'w-5 h-5 text-neutral-800 shrink-0')}
                  <span className="text-sm font-medium text-neutral-900">{feat.title}</span>
                </div>
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    isAdded ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-700'
                  }`}
                >
                  {isAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-6 flex flex-col justify-between">
        <div>
          <h3 className="text-2xl font-semibold text-neutral-900">{activeFeature.title}</h3>
          <p className="text-sm text-neutral-600 mt-3 leading-relaxed">
            {activeFeature.criteria}
          </p>

          <button
            type="button"
            onClick={() =>
              void showAppAlert({
                variant: 'info',
                title: 'Accessibility photo guidelines',
                message: activeFeature.photoGuideline,
              })
            }
            className="mt-4 text-xs font-semibold text-neutral-900 underline hover:text-neutral-700 cursor-pointer"
          >
            Review photo guidelines
          </button>

          <div className="mt-6 space-y-3">
            {[
              { value: false, label: "I don't have this feature" },
              { value: true, label: 'I have this feature' },
            ].map((opt) => {
              const checked = draftHasFeature === opt.value;
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  onClick={() => setDraftHasFeature(opt.value)}
                  className={`w-full min-h-[56px] rounded-2xl bg-white px-5 py-4 flex items-center justify-between text-left cursor-pointer transition-all ${
                    checked
                      ? 'border-2 border-neutral-900'
                      : 'border border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  <span className="text-sm font-medium text-neutral-900">{opt.label}</span>
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                      checked ? 'border-neutral-900' : 'border-neutral-400'
                    }`}
                  >
                    {checked && <span className="w-2.5 h-2.5 rounded-full bg-neutral-900" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 mt-8 border-t border-neutral-200 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              setDraftHasFeature(savedHasActive);
              onSelectFeature(null);
            }}
            disabled={isSaving}
            className="min-h-[44px] px-3 text-sm font-medium text-neutral-700 hover:text-neutral-900 cursor-pointer"
          >
            Cancel
          </button>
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
    </div>
  );
};
