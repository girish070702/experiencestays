'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Plus, Search, Trash2, X } from 'lucide-react';
import {
  AMENITIES_CATALOG,
  AMENITY_CATEGORIES,
  AmenityCategory,
  getAmenityById,
  getAmenityLabel,
} from './amenities-catalog';
import { AmenityIcon } from './AmenitiesIcon';

interface AmenitiesEditorProps {
  savedAmenityIds: string[];
  isAddingMode: boolean;
  onToggleAddingMode: (adding: boolean) => void;
  onSaveAmenityIds: (nextIds: string[]) => Promise<boolean>;
}

export const AmenitiesEditor: React.FC<AmenitiesEditorProps> = ({
  savedAmenityIds,
  isAddingMode,
  onToggleAddingMode,
  onSaveAmenityIds,
}) => {
  const [draftIds, setDraftIds] = useState<string[]>(savedAmenityIds);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<AmenityCategory>('All');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setDraftIds(savedAmenityIds);
  }, [savedAmenityIds]);

  const draftSet = useMemo(() => new Set(draftIds), [draftIds]);

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return AMENITIES_CATALOG.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (q && !item.label.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [selectedCategory, searchQuery]);

  const sortedAddedItems = useMemo(
    () =>
      draftIds
        .map((id) => ({
          id,
          label: getAmenityLabel(id),
          description: getAmenityById(id)?.description,
        }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    [draftIds],
  );

  const toggleAmenity = (id: string) => {
    setDraftIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleRemoveInEdit = async (id: string) => {
    if (isSaving) return;
    const next = draftIds.filter((item) => item !== id);
    setDraftIds(next);
    setIsSaving(true);
    try {
      const ok = await onSaveAmenityIds(next);
      if (!ok) setDraftIds(savedAmenityIds);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDone = async () => {
    if (isSaving) return;
    const changed =
      draftIds.length !== savedAmenityIds.length ||
      draftIds.some((id, idx) => id !== savedAmenityIds[idx]);
    if (!changed) {
      onToggleAddingMode(false);
      return;
    }
    setIsSaving(true);
    try {
      const ok = await onSaveAmenityIds(draftIds);
      if (ok) {
        onToggleAddingMode(false);
      }
    } finally {
      setIsSaving(false);
    }
  };

  if (!isAddingMode) {
    return (
      <div className="max-w-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
              Amenities
            </h2>
            <p className="text-sm text-neutral-500 mt-1.5">
              You&apos;ve added these to your listing so far.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsEditMode((prev) => !prev)}
              className={`min-h-[40px] px-4 rounded-full text-sm font-medium cursor-pointer transition-colors ${
                isEditMode
                  ? 'bg-neutral-900 text-white'
                  : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-900'
              }`}
            >
              {isEditMode ? 'Done' : 'Edit'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsEditMode(false);
                onToggleAddingMode(true);
              }}
              aria-label="Add amenities"
              className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-900 cursor-pointer transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {sortedAddedItems.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-neutral-300 p-8 text-center">
            <p className="text-sm font-medium text-neutral-700">No amenities added yet.</p>
            <button
              type="button"
              onClick={() => onToggleAddingMode(true)}
              className="mt-3 min-h-[44px] px-5 rounded-lg bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 cursor-pointer"
            >
              Add amenities
            </button>
          </div>
        ) : (
          <div className="mt-6 divide-y divide-neutral-100">
            {sortedAddedItems.map((item) => (
              <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  <AmenityIcon
                    amenityId={item.id}
                    className="w-6 h-6 text-neutral-800 shrink-0 mt-0.5"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-neutral-900">{item.label}</p>
                    {item.description && (
                      <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
                {isEditMode && (
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => void handleRemoveInEdit(item.id)}
                    aria-label={`Remove ${item.label}`}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-neutral-500 hover:text-red-600 hover:bg-red-50 cursor-pointer transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[75vh]">
      <div className="lg:col-span-6 lg:border-r lg:border-neutral-200 lg:pr-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setDraftIds(savedAmenityIds);
              onToggleAddingMode(false);
            }}
            aria-label="Back to amenities overview"
            className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-800 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h2 className="text-2xl font-semibold text-neutral-900">Amenities</h2>
        </div>
        <p className="text-sm text-neutral-500 mt-3">
          You&apos;ve added these to your listing so far.
        </p>

        <div className="mt-5 divide-y divide-neutral-100 max-h-[60vh] overflow-y-auto pr-2">
          {sortedAddedItems.length === 0 ? (
            <p className="text-sm text-neutral-400 py-6">Select amenities from the list on the right.</p>
          ) : (
            sortedAddedItems.map((item) => (
              <div key={item.id} className="py-3.5 flex items-start gap-4">
                <AmenityIcon amenityId={item.id} className="w-6 h-6 text-neutral-800 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-neutral-900">{item.label}</p>
                  {item.description && (
                    <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="lg:col-span-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-2xl font-semibold text-neutral-900">Add amenities</h3>
            <button
              type="button"
              onClick={() => {
                setIsSearchOpen((prev) => !prev);
                if (isSearchOpen) setSearchQuery('');
              }}
              aria-label="Search amenities"
              className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-800 cursor-pointer transition-colors"
            >
              {isSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>
          </div>

          {isSearchOpen && (
            <div className="mt-3">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 140+ amenities (e.g. Wifi, Pool, EV charger)..."
                aria-label="Search amenities by name"
                className="w-full px-4 py-2.5 text-sm border border-neutral-300 rounded-xl focus:outline-none focus:border-neutral-900"
              />
            </div>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            {AMENITY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                    active
                      ? 'border-neutral-900 bg-neutral-900 text-white'
                      : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="mt-5 max-h-[46vh] overflow-y-auto divide-y divide-neutral-100 pr-1">
            {filteredCatalog.length === 0 ? (
              <p className="text-sm text-neutral-500 py-8 text-center">
                No amenities match &ldquo;{searchQuery}&rdquo;.
              </p>
            ) : (
              filteredCatalog.map((item) => {
                const isAdded = draftSet.has(item.id);
                return (
                  <div
                    key={item.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <AmenityIcon
                        amenityId={item.id}
                        className="w-6 h-6 text-neutral-800 shrink-0"
                      />
                      <span className="text-sm text-neutral-900 truncate">{item.label}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleAmenity(item.id)}
                      aria-label={isAdded ? `Remove ${item.label}` : `Add ${item.label}`}
                      className="min-w-[44px] min-h-[44px] flex items-center justify-end cursor-pointer shrink-0"
                    >
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                          isAdded
                            ? 'bg-neutral-900 text-white'
                            : 'border border-neutral-300 text-neutral-700 hover:border-neutral-900'
                        }`}
                      >
                        {isAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="pt-4 mt-4 border-t border-neutral-200 flex items-center justify-end">
          <button
            type="button"
            disabled={isSaving}
            onClick={() => void handleDone()}
            className="min-h-[44px] px-6 rounded-lg bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 disabled:bg-neutral-300 cursor-pointer transition-colors"
          >
            {isSaving ? 'Saving...' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
};
