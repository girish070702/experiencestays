'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Minus, Plus, ChevronDown, Check } from 'lucide-react';
import {
  PLACE_CATEGORY_GROUPS,
  LISTING_TYPES,
  findCategoryGroupForProperty,
} from './property-type-catalog';

interface SelectOption {
  value: string;
  label: string;
}

const CustomSelect: React.FC<{
  label?: string;
  value: string;
  options: SelectOption[];
  onChange: (val: string) => void;
  compact?: boolean;
}> = ({ label, value, options, onChange, compact }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const selectedLabel = options.find((o) => o.value === value)?.label || value;

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={
          compact
            ? 'w-full flex items-center justify-between bg-transparent text-sm text-neutral-900 py-3 focus:outline-none cursor-pointer'
            : `w-full flex items-center justify-between text-left rounded-xl border bg-white px-4 pt-2.5 pb-2 transition-colors cursor-pointer ${
                open ? 'border-neutral-900 ring-1 ring-neutral-900' : 'border-neutral-300 hover:border-neutral-400'
              }`
        }
      >
        <div className="min-w-0 flex-1">
          {label && <span className="block text-[11px] font-medium text-neutral-500">{label}</span>}
          <span className="block text-sm font-medium text-neutral-900 truncate">{selectedLabel}</span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-neutral-600 shrink-0 ml-2 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 mt-1.5 bg-white rounded-2xl border border-neutral-200 shadow-xl py-1.5 z-50 max-h-64 overflow-y-auto">
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-neutral-100 font-semibold text-neutral-900'
                    : 'text-neutral-700 hover:bg-neutral-50'
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && <Check className="w-4 h-4 text-neutral-900 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

interface PropertyTypeEditorProps {
  initialCategory?: string;
  initialPlaceType?: string;
  initialTotalFloors?: number | null;
  initialListingFloor?: number | null;
  initialYearBuilt?: number | null;
  initialPropertySize?: number | null;
  initialSizeUnit?: string | null;
  onSave: (data: {
    category: string;
    placeType: string;
    totalFloors?: number | null;
    listingFloor?: number | null;
    yearBuilt?: number | null;
    propertySize?: number | null;
    sizeUnit?: 'sq ft' | 'sq m';
  }) => Promise<void> | void;
}

export const PropertyTypeEditor: React.FC<PropertyTypeEditorProps> = ({
  initialCategory,
  initialPlaceType,
  initialTotalFloors,
  initialListingFloor,
  initialYearBuilt,
  initialPropertySize,
  initialSizeUnit,
  onSave,
}) => {
  const initialGroup = findCategoryGroupForProperty(initialCategory);
  const matchedSubtype = initialGroup.types.find(
    (t) => t.value.toLowerCase() === (initialCategory || '').toLowerCase().trim(),
  );
  const [groupId, setGroupId] = useState<string>(initialGroup.id);
  const [propertyType, setPropertyType] = useState<string>(
    matchedSubtype?.value || initialGroup.types[0]?.value || 'Rental unit',
  );
  const [listingType, setListingType] = useState<string>(
    initialPlaceType || 'ENTIRE_PLACE',
  );
  const [totalFloors, setTotalFloors] = useState<number>(initialTotalFloors ?? 1);
  const [listingFloor, setListingFloor] = useState<number>(initialListingFloor ?? 1);
  const [yearBuilt, setYearBuilt] = useState<string>(initialYearBuilt ? String(initialYearBuilt) : '');
  const [propertySize, setPropertySize] = useState<string>(initialPropertySize ? String(initialPropertySize) : '');
  const [sizeUnit, setSizeUnit] = useState<'sq ft' | 'sq m'>(initialSizeUnit === 'sq m' ? 'sq m' : 'sq ft');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setTotalFloors(initialTotalFloors ?? 1);
    setListingFloor(initialListingFloor ?? 1);
    setYearBuilt(initialYearBuilt ? String(initialYearBuilt) : '');
    setPropertySize(initialPropertySize ? String(initialPropertySize) : '');
    setSizeUnit(initialSizeUnit === 'sq m' ? 'sq m' : 'sq ft');
  }, [initialTotalFloors, initialListingFloor, initialYearBuilt, initialPropertySize, initialSizeUnit]);

  const currentGroup =
    PLACE_CATEGORY_GROUPS.find((g) => g.id === groupId) || PLACE_CATEGORY_GROUPS[0]!;
  const currentTypeOption =
    currentGroup.types.find((t) => t.value === propertyType) || currentGroup.types[0];
  const currentListingOption =
    LISTING_TYPES.find((l) => l.value === listingType) || LISTING_TYPES[0];

  const showsFloors = currentTypeOption?.showsFloors ?? true;

  const handleGroupChange = (nextGroupId: string) => {
    setGroupId(nextGroupId);
    const nextGroup = PLACE_CATEGORY_GROUPS.find((g) => g.id === nextGroupId);
    if (nextGroup && nextGroup.types[0]) {
      setPropertyType(nextGroup.types[0].value);
    }
  };

  const handleSaveClick = async () => {
    setIsSaving(true);
    try {
      const parsedYear = yearBuilt.trim() ? Math.round(Number(yearBuilt.trim())) : null;
      const parsedSize = propertySize.trim() ? Math.round(Number(propertySize.trim())) : null;
      await onSave({
        category: propertyType,
        placeType: listingType,
        totalFloors: showsFloors ? totalFloors : null,
        listingFloor: showsFloors ? listingFloor : null,
        yearBuilt: parsedYear && !Number.isNaN(parsedYear) ? parsedYear : null,
        propertySize: parsedSize && !Number.isNaN(parsedSize) ? parsedSize : null,
        sizeUnit,
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-xl space-y-6">
      <h1 className="text-2xl font-semibold text-neutral-900">Property type</h1>

      {/* 1. Which is most like your place? */}
      <CustomSelect
        label="Which is most like your place?"
        value={groupId}
        options={PLACE_CATEGORY_GROUPS.map((g) => ({ value: g.id, label: g.label }))}
        onChange={handleGroupChange}
      />

      {/* 2. Property type */}
      <div>
        <CustomSelect
          label="Property type"
          value={propertyType}
          options={currentGroup.types.map((t) => ({ value: t.value, label: t.label }))}
          onChange={setPropertyType}
        />
        <p className="text-xs text-neutral-500 mt-1.5">{currentTypeOption?.description}</p>
      </div>

      {/* 3. Listing type */}
      <div>
        <CustomSelect
          label="Listing type"
          value={listingType}
          options={LISTING_TYPES.map((l) => ({ value: l.value, label: l.label }))}
          onChange={setListingType}
        />
        <p className="text-xs text-neutral-500 mt-1.5">{currentListingOption?.description}</p>
      </div>

      {/* 4. Conditional Floor Questions */}
      {showsFloors && (
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-neutral-900">How many floors in the building?</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const next = Math.max(1, totalFloors - 1);
                  setTotalFloors(next);
                  if (listingFloor > next) setListingFloor(next);
                }}
                disabled={totalFloors <= 1}
                className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 disabled:opacity-30 cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center text-sm font-medium text-neutral-900">
                {totalFloors}
              </span>
              <button
                type="button"
                onClick={() => setTotalFloors((f) => Math.min(100, f + 1))}
                className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-neutral-900">Which floor is the listing on?</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setListingFloor((f) => Math.max(1, f - 1))}
                disabled={listingFloor <= 1}
                className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 disabled:opacity-30 cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center text-sm font-medium text-neutral-900">
                {listingFloor}
              </span>
              <button
                type="button"
                onClick={() => setListingFloor((f) => Math.min(totalFloors, f + 1))}
                disabled={listingFloor >= totalFloors}
                className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 disabled:opacity-30 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Year built */}
      <input
        type="number"
        placeholder="Year built"
        value={yearBuilt}
        onChange={(e) => setYearBuilt(e.target.value.slice(0, 4))}
        className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:border-neutral-900"
      />

      {/* 6. Property size + Unit */}
      <div>
        <div className="flex rounded-xl border border-neutral-300 focus-within:border-neutral-900">
          <input
            type="number"
            placeholder="Property size"
            value={propertySize}
            onChange={(e) => setPropertySize(e.target.value)}
            className="w-2/3 px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none rounded-l-xl"
          />
          <div className="w-1/3 border-l border-neutral-300 px-3">
            <CustomSelect
              compact
              value={sizeUnit}
              options={[
                { value: 'sq ft', label: 'sq ft' },
                { value: 'sq m', label: 'sq m' },
              ]}
              onChange={(val) => setSizeUnit(val as 'sq ft' | 'sq m')}
            />
          </div>
        </div>
        <p className="text-xs text-neutral-500 mt-1.5">
          The amount of indoor space that&apos;s available to guests.
        </p>
      </div>

      {/* Save button */}
      <div className="pt-4 border-t border-neutral-200 flex justify-end">
        <button
          type="button"
          disabled={isSaving}
          onClick={handleSaveClick}
          className="px-6 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
        >
          {isSaving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  );
};
