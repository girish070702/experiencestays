'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';
import { COUNTRIES, CountryOption, findCountry } from '@/lib/countries';

interface CountrySelectProps {
  value: string;
  onChange: (country: CountryOption) => void;
  label?: string;
  showCodeInLabel?: boolean;
  className?: string;
}

/**
 * Reusable searchable Country/region selector displaying country name, ISO code, and dial code.
 */
export const CountrySelect: React.FC<CountrySelectProps> = ({
  value,
  onChange,
  label = 'Country/region',
  showCodeInLabel = false,
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selected = useMemo(() => findCountry(value), [value]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.dialCode.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => searchInputRef.current?.focus(), 40);
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const displayValue = showCodeInLabel
    ? `${selected.name} - ${selected.code} (${selected.dialCode})`
    : `${selected.name} (${selected.dialCode})`;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => {
          setQuery('');
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="w-full text-left flex items-center justify-between cursor-pointer focus:outline-none"
      >
        <div className="flex flex-col text-left min-w-0 pr-2">
          <span className="text-xs text-neutral-500 font-normal">{label}</span>
          <span className="text-sm sm:text-base font-normal text-neutral-900 truncate">
            {displayValue}
          </span>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-neutral-600 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full mt-2 z-50 bg-white rounded-2xl border border-neutral-200 shadow-xl overflow-hidden"
        >
          <div className="p-2.5 border-b border-neutral-100 flex items-center gap-2 bg-neutral-50/60">
            <Search className="w-4 h-4 text-neutral-400 shrink-0" />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country or code (+91, US...)"
              className="w-full text-sm text-neutral-900 placeholder:text-neutral-400 bg-transparent focus:outline-none"
            />
          </div>
          <div className="max-h-64 overflow-y-auto divide-y divide-neutral-100">
            {filtered.length === 0 ? (
              <p className="px-4 py-6 text-center text-sm text-neutral-500">
                No matching countries found.
              </p>
            ) : (
              filtered.map((country) => {
                const isSelected = country.code === selected.code;
                return (
                  <button
                    key={country.code}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(country);
                      setOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 flex items-center justify-between text-left text-sm transition-colors cursor-pointer ${
                      isSelected ? 'bg-neutral-100 font-semibold text-neutral-900' : 'hover:bg-neutral-50 text-neutral-800'
                    }`}
                  >
                    <span className="truncate pr-3">
                      {country.name}{' '}
                      <span className="text-neutral-500 font-normal">
                        ({country.code})
                      </span>
                    </span>
                    <span className="flex items-center gap-2 shrink-0 text-neutral-600 font-medium">
                      {country.dialCode}
                      {isSelected && <Check className="w-4 h-4 text-neutral-900" />}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
