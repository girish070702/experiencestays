'use client';

import React, { useEffect, useState } from 'react';
import { X, Search, Navigation, MapPin, Loader2 } from 'lucide-react';

interface AddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAddress: (address: {
    formattedAddress: string;
    city: string;
    state: string;
    postalCode: string;
  }) => void;
}

interface AddressSuggestion {
  name: string;
  subtitle: string;
  formattedAddress: string;
  city: string;
  state: string;
  postalCode: string;
}

function parseNominatimPlace(item: any): AddressSuggestion {
  const addr = item?.address || {};
  const city =
    addr.city ||
    addr.town ||
    addr.village ||
    addr.county ||
    addr.state_district ||
    '';
  const state = addr.state || '';
  const postalCode = addr.postcode || '';
  const displayName: string = item?.display_name || '';
  const parts = displayName.split(',').map((p: string) => p.trim()).filter(Boolean);
  const name = parts[0] || city || displayName;
  const subtitle = parts.slice(1).join(', ') || [city, state, addr.country].filter(Boolean).join(', ');

  return {
    name,
    subtitle,
    formattedAddress: displayName || [name, city, state, postalCode].filter(Boolean).join(', '),
    city,
    state,
    postalCode,
  };
}

export const AddressModal: React.FC<AddressModalProps> = ({
  isOpen,
  onClose,
  onSelectAddress,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const trimmed = searchQuery.trim();
    if (trimmed.length < 3) {
      setSuggestions([]);
      setIsSearching(false);
      setErrorMsg(null);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsSearching(true);
      setErrorMsg(null);
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=6&q=${encodeURIComponent(trimmed)}`,
          {
            signal: controller.signal,
            headers: { Accept: 'application/json' },
          },
        );
        if (!res.ok) {
          throw new Error('Address lookup failed');
        }
        const data = await res.json();
        const mapped = Array.isArray(data) ? data.map(parseNominatimPlace) : [];
        setSuggestions(mapped);
      } catch (err: any) {
        if (err?.name !== 'AbortError') {
          setErrorMsg('Unable to fetch address suggestions right now. You can use your typed address below.');
          setSuggestions([]);
        }
      } finally {
        setIsSearching(false);
      }
    }, 350);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery, isOpen]);

  if (!isOpen) return null;

  const handleSelect = (item: AddressSuggestion) => {
    onSelectAddress({
      formattedAddress: item.formattedAddress,
      city: item.city,
      state: item.state,
      postalCode: item.postalCode,
    });
    onClose();
  };

  const handleUseTypedAddress = () => {
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    const parts = trimmed.split(',').map((p) => p.trim()).filter(Boolean);
    onSelectAddress({
      formattedAddress: trimmed,
      city: (parts.length >= 2 ? parts[parts.length - 2] : parts[0]) ?? '',
      state: (parts.length >= 3 ? parts[parts.length - 1] : '') ?? '',
      postalCode: '',
    });
    onClose();
  };

  const handleUseCurrentLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setErrorMsg('Geolocation is not supported by your browser. Please search for your address.');
      return;
    }

    setIsLocating(true);
    setErrorMsg(null);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&addressdetails=1&lat=${latitude}&lon=${longitude}`,
            { headers: { Accept: 'application/json' } },
          );
          if (!res.ok) {
            throw new Error('Reverse geocoding failed');
          }
          const data = await res.json();
          const parsed = parseNominatimPlace(data);
          onSelectAddress({
            formattedAddress: parsed.formattedAddress,
            city: parsed.city,
            state: parsed.state,
            postalCode: parsed.postalCode,
          });
          onClose();
        } catch {
          setErrorMsg('Could not resolve your current location address. Please search manually.');
        } finally {
          setIsLocating(false);
        }
      },
      () => {
        setIsLocating(false);
        setErrorMsg('Location access was denied. Please search for your address.');
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-neutral-100 flex flex-col relative max-h-[85vh] overflow-hidden">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-neutral-100 text-neutral-500 hover:text-neutral-900 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-bold text-neutral-900 text-center mb-6">
          Enter your address
        </h3>

        {/* Search Input Field */}
        <div className="relative mb-4">
          <Search className="w-5 h-5 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search street, locality, city, or PIN code"
            className="w-full pl-12 pr-10 py-3.5 rounded-full border border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-neutral-900 text-sm shadow-sm"
            autoFocus
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-neutral-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Use My Current Location */}
        <button
          type="button"
          onClick={handleUseCurrentLocation}
          disabled={isLocating}
          className="w-full p-3.5 rounded-2xl bg-neutral-100 hover:bg-neutral-200/80 disabled:opacity-60 transition-colors flex items-center gap-3 text-left text-sm font-semibold text-neutral-800 mb-4"
        >
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-neutral-700 shadow-xs">
            {isLocating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Navigation className="w-4 h-4" />}
          </div>
          <span>{isLocating ? 'Detecting your location...' : 'Use my current location'}</span>
        </button>

        {errorMsg && (
          <div className="mb-3 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
            {errorMsg}
          </div>
        )}

        {/* Suggestions List */}
        <div className="flex-1 overflow-y-auto -mx-2 px-2 divide-y divide-neutral-100">
          <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider py-2">
            {isSearching ? 'Searching...' : 'Suggestions'}
          </div>

          {!isSearching && searchQuery.trim().length < 3 && (
            <div className="py-6 text-center text-xs text-neutral-500">
              Type at least 3 characters to search any address, or use your current location.
            </div>
          )}

          {suggestions.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelect(item)}
              className="w-full py-3.5 px-2 hover:bg-neutral-50 rounded-xl transition-colors flex items-start gap-3.5 text-left group"
            >
              <div className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral-500 group-hover:text-neutral-900 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-neutral-900 group-hover:text-rose-600 transition-colors">
                  {item.name}
                </div>
                <div className="text-xs text-neutral-500 truncate mt-0.5">
                  {item.subtitle}
                </div>
              </div>
            </button>
          ))}

          {!isSearching && searchQuery.trim().length >= 3 && (
            <button
              type="button"
              onClick={handleUseTypedAddress}
              className="w-full py-3.5 px-2 hover:bg-neutral-50 rounded-xl transition-colors flex items-start gap-3.5 text-left group"
            >
              <div className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral-500 group-hover:text-neutral-900 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-neutral-900 group-hover:text-rose-600 transition-colors">
                  Use &ldquo;{searchQuery.trim()}&rdquo;
                </div>
                <div className="text-xs text-neutral-500 mt-0.5">
                  Enter this address directly
                </div>
              </div>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
