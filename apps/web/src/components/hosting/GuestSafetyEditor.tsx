'use client';

import React, { useState } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import {
  getCategorySummary,
  GuestSafetyCategoryId,
  GuestSafetyState,
  PROPERTY_INFO_ITEMS,
  SAFETY_CONSIDERATIONS_ITEMS,
  SAFETY_DEVICES_ITEMS,
} from './guest-safety.types';
import { GuestSafetyCategoryPanel } from './GuestSafetyPanels';

interface GuestSafetyEditorProps {
  safety: GuestSafetyState;
  selectedCategory: GuestSafetyCategoryId | null;
  onSelectCategory: (cat: GuestSafetyCategoryId | null) => void;
  onSaveSafety: (patch: Partial<GuestSafetyState>) => Promise<boolean>;
}

export const GuestSafetyEditor: React.FC<GuestSafetyEditorProps> = ({
  safety,
  selectedCategory,
  onSelectCategory,
  onSaveSafety,
}) => {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (patch: Partial<GuestSafetyState>) => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      const ok = await onSaveSafety(patch);
      if (ok) onSelectCategory(null);
    } finally {
      setIsSaving(false);
    }
  };

  const categories: Array<{
    id: GuestSafetyCategoryId;
    title: string;
    subtitle: string;
  }> = [
    {
      id: 'considerations',
      title: 'Safety considerations',
      subtitle: getCategorySummary(SAFETY_CONSIDERATIONS_ITEMS, safety),
    },
    {
      id: 'devices',
      title: 'Safety devices',
      subtitle: getCategorySummary(SAFETY_DEVICES_ITEMS, safety),
    },
    {
      id: 'property-info',
      title: 'Property info',
      subtitle: getCategorySummary(PROPERTY_INFO_ITEMS, safety),
    },
  ];

  const renderCategoryList = (isCompact: boolean) => (
    <div className={isCompact ? 'space-y-1.5' : 'divide-y divide-neutral-100'}>
      {categories.map((cat) => {
        const active = selectedCategory === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(cat.id)}
            className={`w-full flex items-center justify-between gap-4 text-left cursor-pointer transition-colors ${
              isCompact
                ? `p-4 rounded-2xl ${active ? 'bg-neutral-100' : 'hover:bg-neutral-50'}`
                : 'py-5 px-2 -mx-2 rounded-xl hover:bg-neutral-50/80'
            }`}
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold text-neutral-900">{cat.title}</p>
              <p className="text-xs text-neutral-500 mt-1 line-clamp-2 break-words">
                {cat.subtitle}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-neutral-500 shrink-0" />
          </button>
        );
      })}
    </div>
  );

  if (!selectedCategory) {
    return (
      <div className="max-w-2xl">
        <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
          Guest safety
        </h2>
        <p className="text-sm text-neutral-500 mt-1.5 mb-6">
          The safety details you share will appear on your listing, along with information like your
          House Rules.
        </p>
        {renderCategoryList(false)}
      </div>
    );
  }

  const activeTitle =
    categories.find((c) => c.id === selectedCategory)?.title ?? 'Guest safety';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[75vh]">
      <div className="lg:col-span-5 lg:border-r lg:border-neutral-200 lg:pr-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            aria-label="Back to guest safety"
            className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-800 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h2 className="text-2xl font-semibold text-neutral-900">Guest safety</h2>
        </div>
        <p className="text-xs text-neutral-500 mt-3 mb-5">
          The safety details you share will appear on your listing, along with information like your
          House Rules.
        </p>
        {renderCategoryList(true)}
      </div>

      <div className="lg:col-span-7">
        <GuestSafetyCategoryPanel
          title={activeTitle}
          category={selectedCategory}
          savedState={safety}
          isSaving={isSaving}
          onCancel={() => onSelectCategory(null)}
          onSave={handleSave}
        />
      </div>
    </div>
  );
};
