'use client';

import React, { useEffect, useState } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import {
  DESCRIPTION_SECTIONS,
  DescriptionFields,
  DescriptionSectionKey,
} from './description-editor.types';

interface DescriptionEditorProps {
  fields: DescriptionFields;
  selectedKey: DescriptionSectionKey | null;
  onSelectKey: (key: DescriptionSectionKey | null) => void;
  onSaveDescription: (patch: Partial<DescriptionFields>) => Promise<boolean>;
}

export const DescriptionEditor: React.FC<DescriptionEditorProps> = ({
  fields,
  selectedKey,
  onSelectKey,
  onSaveDescription,
}) => {
  const [draftValue, setDraftValue] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const activeSection = selectedKey
    ? DESCRIPTION_SECTIONS.find((s) => s.key === selectedKey) ?? null
    : null;

  useEffect(() => {
    if (selectedKey) {
      setDraftValue(fields[selectedKey] ?? '');
    }
  }, [selectedKey, fields]);

  const savedValue = selectedKey ? fields[selectedKey] ?? '' : '';
  const isDirty = selectedKey !== null && draftValue.trim() !== savedValue.trim();

  const handleSave = async () => {
    if (!selectedKey || !isDirty || isSaving) return;
    setIsSaving(true);
    try {
      await onSaveDescription({ [selectedKey]: draftValue });
    } finally {
      setIsSaving(false);
    }
  };

  if (!activeSection) {
    return (
      <div className="max-w-2xl">
        <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
          Description
        </h2>

        <div className="mt-6 divide-y divide-neutral-100">
          {DESCRIPTION_SECTIONS.map((sec) => {
            const val = fields[sec.key]?.trim();
            return (
              <button
                key={sec.key}
                type="button"
                onClick={() => onSelectKey(sec.key)}
                className="w-full py-5 flex items-center justify-between gap-4 text-left hover:bg-neutral-50/80 px-2 -mx-2 rounded-xl transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-neutral-900">{sec.title}</p>
                  <p className="text-xs sm:text-sm text-neutral-500 mt-1 line-clamp-2 break-words">
                    {val || 'Add details'}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-500 shrink-0" />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const remaining = Math.max(0, activeSection.maxLength - draftValue.length);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[70vh]">
      <div className="lg:col-span-5 lg:border-r lg:border-neutral-200 lg:pr-8">
        <div className="flex items-center gap-3 mb-6">
          <button
            type="button"
            onClick={() => onSelectKey(null)}
            aria-label="Back to description overview"
            className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-800 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h2 className="text-2xl font-semibold text-neutral-900">Description</h2>
        </div>

        <div className="space-y-1.5">
          {DESCRIPTION_SECTIONS.map((sec) => {
            const val = fields[sec.key]?.trim();
            const isSelected = sec.key === activeSection.key;
            return (
              <button
                key={sec.key}
                type="button"
                onClick={() => onSelectKey(sec.key)}
                className={`w-full p-4 rounded-2xl flex items-center justify-between gap-4 text-left cursor-pointer transition-colors ${
                  isSelected ? 'bg-neutral-100' : 'hover:bg-neutral-50'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-neutral-900">{sec.title}</p>
                  <p className="text-xs text-neutral-500 mt-1 line-clamp-2 break-words">
                    {val || 'Add details'}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-500 shrink-0" />
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-7 flex flex-col justify-between">
        <div>
          <h3 className="text-2xl font-semibold text-neutral-900">{activeSection.title}</h3>
          {activeSection.showCounter && (
            <p className="text-xs font-medium text-neutral-500 mt-3">
              {remaining}/{activeSection.maxLength} available
            </p>
          )}
          <textarea
            rows={10}
            maxLength={activeSection.maxLength}
            value={draftValue}
            onChange={(e) => setDraftValue(e.target.value.slice(0, activeSection.maxLength))}
            placeholder={activeSection.placeholder}
            aria-label={activeSection.title}
            className="mt-4 w-full text-sm sm:text-base text-neutral-800 placeholder:text-neutral-400 leading-relaxed resize-y border border-transparent focus:border-neutral-200 rounded-xl p-2 -ml-2 focus:outline-none"
          />
        </div>

        <div className="pt-4 mt-6 border-t border-neutral-200 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              setDraftValue(savedValue);
              onSelectKey(null);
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
