'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Search,
  Navigation,
  MapPin,
  Pencil,
  ArrowLeft,
  ChevronDown,
  Loader2,
  Home,
  AlertCircle,
} from 'lucide-react';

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

type ModalView = 'SEARCH' | 'CONFIRM';

interface AddressFormState {
  country: string;
  flatHouse: string;
  streetAddress: string;
  landmark: string;
  districtLocality: string;
  city: string;
  state: string;
  postalCode: string;
}

const initialFormState: AddressFormState = {
  country: 'India - IN',
  flatHouse: '',
  streetAddress: '',
  landmark: '',
  districtLocality: '',
  city: '',
  state: '',
  postalCode: '',
};

export const AddressModal: React.FC<AddressModalProps> = ({
  isOpen,
  onClose,
  onSelectAddress,
}) => {
  const [view, setView] = useState<ModalView>('SEARCH');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLocating, setIsLocating] = useState(false);
  const [showLocationError, setShowLocationError] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [form, setForm] = useState<AddressFormState>(initialFormState);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setView('SEARCH');
      setSearchQuery('');
      setIsLocating(false);
      setShowLocationError(false);
      setValidationError(null);
      setShowConfirmPopup(false);
      setForm(initialFormState);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Realistic mock suggestions matching reference Image 3 & 4
  const mockSuggestions = [
    {
      name: 'Sanganer',
      subtitle: 'Jaipur, Rajasthan, India',
      city: 'sanganer',
      state: 'rajasthan',
      postalCode: '302029',
      district: 'jaipur',
    },
    {
      name: 'Sanganeri Gate',
      subtitle: 'Pink City, Jaipur, Rajasthan, India',
      city: 'jaipur',
      state: 'rajasthan',
      postalCode: '302002',
      district: 'Pink City',
    },
    {
      name: 'Sanganer Thana Flyover',
      subtitle: 'Jagatpura, Jaipur, Rajasthan, India',
      city: 'jaipur',
      state: 'rajasthan',
      postalCode: '302017',
      district: 'Jagatpura',
    },
    {
      name: 'Sanganer thana',
      subtitle: 'Thana Sanganer, Jaipur, Rajasthan, India',
      city: 'sanganer',
      state: 'rajasthan',
      postalCode: '302029',
      district: 'jaipur',
    },
    {
      name: 'Sanganer Stadium',
      subtitle: 'State Highway 12, Asind Nagar, Sanganer, Pratap Nagar, Jaipur, Rajasthan...',
      city: 'jaipur',
      state: 'rajasthan',
      postalCode: '302033',
      district: 'Pratap Nagar',
    },
    {
      name: 'Civil Lines',
      subtitle: 'Jaipur, Rajasthan, India',
      city: 'jaipur',
      state: 'rajasthan',
      postalCode: '302006',
      district: 'Civil Lines',
    },
    {
      name: 'Vaishali Nagar',
      subtitle: 'Jaipur, Rajasthan, India',
      city: 'jaipur',
      state: 'rajasthan',
      postalCode: '302021',
      district: 'Vaishali Nagar',
    },
    {
      name: 'Malviya Nagar',
      subtitle: 'Jaipur, Rajasthan, India',
      city: 'jaipur',
      state: 'rajasthan',
      postalCode: '302017',
      district: 'Malviya Nagar',
    },
    {
      name: 'Sodala',
      subtitle: 'Jaipur, Rajasthan, India',
      city: 'jaipur',
      state: 'rajasthan',
      postalCode: '302019',
      district: 'Sodala',
    },
  ];

  const q = searchQuery.trim().toLowerCase();
  const matched = mockSuggestions.filter(
    (s) => s.name.toLowerCase().includes(q) || s.subtitle.toLowerCase().includes(q)
  );

  // Suggestions populated ONLY when matched localities exist; zero fake fallbacks (Image 2 Parity)
  const filteredSuggestions = q.length > 0 ? matched : [];

  const handleSelectSuggestion = (item: (typeof mockSuggestions)[0]) => {
    // Transition to Confirm Your Address view (Image 3 Parity) instead of immediately advancing
    setForm({
      country: 'India - IN',
      flatHouse: '',
      streetAddress: item.name,
      landmark: '',
      districtLocality: item.district || 'jaipur',
      city: item.city || 'sanganer',
      state: item.state || 'rajasthan',
      postalCode: item.postalCode || '302029',
    });
    setShowLocationError(false);
    setValidationError(null);
    setView('CONFIRM');
  };

  // Click on "Use my current location":
  // Live GPS permission & reverse geocoding to dynamically fetch user's real address
  const handleUseCurrentLocation = () => {
    setIsLocating(true);
    setValidationError(null);

    const fallbackToRoughDefaults = () => {
      setForm({
        country: 'India - IN',
        flatHouse: '',
        streetAddress: '',
        landmark: '',
        districtLocality: 'jaipur',
        city: 'sanganer',
        state: 'rajasthan',
        postalCode: '302029',
      });
      setShowLocationError(true);
      setView('CONFIRM');
      setIsLocating(false);
    };

    if (!navigator.geolocation) {
      fallbackToRoughDefaults();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          // Live OpenStreetMap Nominatim reverse geocoding with user permission
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`,
            {
              headers: {
                'Accept-Language': 'en',
              },
            }
          );

          if (res.ok) {
            const data = await res.json();
            const addr = data.address || {};

            const fetchedDistrict =
              addr.suburb ||
              addr.neighbourhood ||
              addr.subdistrict ||
              addr.quarter ||
              addr.city_district ||
              addr.county ||
              'jaipur';

            const fetchedCity =
              addr.city ||
              addr.town ||
              addr.village ||
              addr.municipality ||
              'sanganer';

            const fetchedState = addr.state || 'rajasthan';
            const fetchedPostal = addr.postcode || '302029';
            const fetchedRoad = addr.road || addr.street || addr.pedestrian || '';
            const fetchedHouse = addr.house_number || addr.building || '';

            setForm({
              country: addr.country
                ? `${addr.country} - ${addr.country_code?.toUpperCase() || 'IN'}`
                : 'India - IN',
              flatHouse: fetchedHouse,
              streetAddress: fetchedRoad,
              landmark: '',
              districtLocality: fetchedDistrict,
              city: fetchedCity,
              state: fetchedState,
              postalCode: fetchedPostal,
            });
            setShowLocationError(true);
            setView('CONFIRM');
            setIsLocating(false);
            return;
          }
        } catch {
          // If network / reverse geocoding fails, fallback gracefully
        }
        fallbackToRoughDefaults();
      },
      () => {
        // Geolocation denied or unavailable
        fallbackToRoughDefaults();
      },
      { timeout: 7000, enableHighAccuracy: true }
    );
  };

  // Click on "Enter address manually" (Image 4 Parity)
  const handleEnterManually = () => {
    setShowLocationError(false);
    setValidationError(null);
    setForm({
      country: 'India - IN',
      flatHouse: '',
      streetAddress: searchQuery.trim(),
      landmark: '',
      districtLocality: '',
      city: '',
      state: '',
      postalCode: '',
    });
    setView('CONFIRM');
  };

  const updateFormField = (key: keyof AddressFormState, val: string) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (validationError) {
      setValidationError(null);
    }
  };

  // Validate all mandatory fields before opening confirmation popup (Image 4 & 5 Parity)
  // Per rule: User must fill all fields (mandatory), but do NOT place asterisk (*) on labels
  const handleFormNext = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!form.streetAddress.trim()) {
      setValidationError('Please enter your street address to continue.');
      return;
    }
    if (!form.districtLocality.trim()) {
      setValidationError('Please enter your district/locality to continue.');
      return;
    }
    if (!form.city.trim()) {
      setValidationError('Please enter your city/town to continue.');
      return;
    }
    if (!form.state.trim()) {
      setValidationError('Please enter your state/union territory to continue.');
      return;
    }
    if (!form.postalCode.trim() || form.postalCode.trim().length < 6) {
      setValidationError('Please enter a valid 6-digit PIN code.');
      return;
    }

    // All mandatory fields filled -> open confirmation popup (Image 5 Parity)
    setShowConfirmPopup(true);
  };

  // Final confirmation from the popup (Image 5 Parity)
  const handleFinalConfirm = () => {
    const parts = [
      form.flatHouse.trim(),
      form.streetAddress.trim(),
      form.landmark.trim(),
      form.districtLocality.trim(),
      form.city.trim(),
      form.state.trim(),
      form.postalCode.trim(),
      'India',
    ].filter(Boolean);

    const formattedAddress = parts.join(', ');

    onSelectAddress({
      formattedAddress,
      city: form.city.trim(),
      state: form.state.trim(),
      postalCode: form.postalCode.trim(),
    });

    setShowConfirmPopup(false);
    onClose();
  };

  const compiledAddressSummary = [
    form.streetAddress.trim() || form.flatHouse.trim(),
    form.districtLocality.trim(),
    form.city.trim(),
    form.state.trim(),
    form.postalCode.trim(),
    'India',
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in">
      {/* Modal Canvas: Broad with optimized compact height */}
      <div className="bg-white rounded-[32px] max-w-2xl sm:max-w-[720px] w-full h-[510px] sm:h-[550px] p-5 sm:p-7 shadow-2xl border border-neutral-100 flex flex-col relative max-h-[88vh] overflow-hidden">

        {/* ================= VIEW 1: SEARCH (Image 2 Parity) ================= */}
        {view === 'SEARCH' && (
          <div className="flex flex-col flex-1 h-full min-h-0">
            {/* Header: Title in center, Close X on right */}
            <div className="relative flex items-center justify-center pb-6 shrink-0">
              <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 text-center">
                Enter your address
              </h3>
              <button
                type="button"
                onClick={onClose}
                className="absolute right-0 p-2 rounded-full hover:bg-neutral-100 text-neutral-700 hover:text-black transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search Input Field: Clean spacing, NO cross button inside */}
            <div className="relative w-full flex items-center shrink-0">
              <Search className="w-5 h-5 text-neutral-600 absolute left-7 pointer-events-none shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter your address"
                className="w-full pl-16 pr-6 py-4 rounded-full border border-neutral-800 text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-900 text-base"
                autoFocus
              />
            </div>

            {/* Use My Current Location: Entire solid gray block matching Image 3 (NOT a single underlined link) */}
            <div className="mt-4 w-full shrink-0">
              <button
                type="button"
                onClick={handleUseCurrentLocation}
                disabled={isLocating}
                className="w-full bg-[#EDEDED] hover:bg-[#E2E2E2] transition-colors rounded-2xl p-3.5 sm:p-4 flex items-center gap-4 cursor-pointer text-left group"
              >
                <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-xs">
                  {isLocating ? (
                    <Loader2 className="w-5 h-5 text-neutral-800 animate-spin" />
                  ) : (
                    <Navigation className="w-5 h-5 text-neutral-900" />
                  )}
                </div>
                <span className="text-base font-medium text-neutral-900">
                  {isLocating ? 'Detecting your live location...' : 'Use my current location'}
                </span>
              </button>
            </div>

            {/* Empty Spacer when query is empty to preserve large luxurious dimensions (Image 2 Parity) */}
            {searchQuery.trim().length === 0 && (
              <div className="flex-1 w-full" />
            )}

            {/* Case A: Locality matches found -> Show Suggestions List with 'Enter address manually' at bottom */}
            {searchQuery.trim().length > 0 && filteredSuggestions.length > 0 && (
              <div className="flex-1 overflow-y-auto mt-4 -mx-2 px-2 divide-y divide-neutral-100 animate-fade-in min-h-0">
                <div className="text-[11px] font-semibold tracking-wider text-neutral-400 uppercase pt-2 pb-1.5 px-2">
                  Suggested
                </div>
                {filteredSuggestions.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectSuggestion(item)}
                    className="w-full py-3.5 px-3 hover:bg-neutral-50 rounded-2xl transition-colors flex items-start gap-4 text-left group cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-neutral-100 text-neutral-600 group-hover:text-neutral-900 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-base font-semibold text-neutral-900 group-hover:text-[#222222] transition-colors">
                        {item.name}
                      </div>
                      <div className="text-sm text-neutral-500 truncate mt-0.5">
                        {item.subtitle}
                      </div>
                    </div>
                  </button>
                ))}

                {/* Enter Address Manually Row with Pencil Icon at bottom of suggestions */}
                <button
                  type="button"
                  onClick={handleEnterManually}
                  className="w-full py-3.5 px-3 hover:bg-neutral-50 rounded-2xl transition-colors flex items-center gap-4 text-left group cursor-pointer mt-1"
                >
                  <div className="w-10 h-10 rounded-xl bg-neutral-100 text-neutral-800 flex items-center justify-center shrink-0">
                    <Pencil className="w-5 h-5" />
                  </div>
                  <span className="text-base font-semibold text-neutral-900">
                    Enter address manually
                  </span>
                </button>
              </div>
            )}

            {/* Case B: No locality matches found (e.g. kijhuwjhueybw) -> Show 'Enter address manually' block directly below (Image 2 Parity) */}
            {searchQuery.trim().length > 0 && filteredSuggestions.length === 0 && (
              <div className="mt-3 w-full flex-1 flex flex-col">
                <button
                  type="button"
                  onClick={handleEnterManually}
                  className="w-full bg-[#EDEDED] hover:bg-[#E2E2E2] transition-colors rounded-2xl p-3.5 sm:p-4 flex items-center gap-4 cursor-pointer text-left group shrink-0"
                >
                  <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-xs">
                    <Pencil className="w-5 h-5 text-neutral-800" />
                  </div>
                  <span className="text-base font-medium text-neutral-900">
                    Enter address manually
                  </span>
                </button>
                {/* Empty space below keeping the modal broad and tall */}
                <div className="flex-1 w-full" />
              </div>
            )}
          </div>
        )}

        {/* ================= VIEW 2: CONFIRM YOUR ADDRESS (Image 1, 2, 4 & 5 Parity) ================= */}
        {view === 'CONFIRM' && (
          <form onSubmit={handleFormNext} className="flex flex-col flex-1 h-full min-h-0">
            {/* Header: Back Arrow on left, Title in center, Close X on right */}
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100 shrink-0">
              <button
                type="button"
                onClick={() => setView('SEARCH')}
                className="p-2 -ml-2 rounded-full hover:bg-neutral-100 text-neutral-700 hover:text-black transition-colors cursor-pointer"
                aria-label="Back to search"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 text-center">
                Confirm your address
              </h3>
              <button
                type="button"
                onClick={onClose}
                className="p-2 -mr-2 rounded-full hover:bg-neutral-100 text-neutral-700 hover:text-black transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <div className="flex-1 overflow-y-auto pt-3 pb-2 pr-1 min-h-0 space-y-3">
              {/* Stacked Input Group (Bordered Card with Internal Dividing Lines) */}
              <div className="border border-neutral-300 rounded-2xl overflow-hidden divide-y divide-neutral-200 bg-white shadow-2xs">

                {/* 1. Country / region */}
                <div className="px-4 py-2.5 bg-white">
                  <span className="block text-[11px] text-neutral-500 font-normal">
                    Country/region
                  </span>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-sm sm:text-base font-normal text-neutral-900">
                      {form.country}
                    </span>
                    <ChevronDown className="w-5 h-5 text-neutral-700" />
                  </div>
                </div>

                {/* 2. Flat, house, etc. (if applicable) */}
                <div className="px-4 py-2.5">
                  <input
                    type="text"
                    value={form.flatHouse}
                    onChange={(e) => updateFormField('flatHouse', e.target.value)}
                    placeholder="Flat, house, etc. (if applicable)"
                    className="w-full text-sm sm:text-base text-neutral-900 placeholder:text-neutral-500 focus:outline-none bg-transparent"
                  />
                </div>

                {/* 3. Street address */}
                <div className={`px-4 py-2.5 transition-colors ${!form.streetAddress.trim() && validationError ? 'bg-rose-50/40' : ''}`}>
                  <input
                    type="text"
                    value={form.streetAddress}
                    onChange={(e) => updateFormField('streetAddress', e.target.value)}
                    placeholder="Street address"
                    className="w-full text-sm sm:text-base text-neutral-900 placeholder:text-neutral-500 focus:outline-none bg-transparent"
                  />
                </div>

                {/* 4. Nearby landmark (if applicable) */}
                <div className="px-4 py-2.5">
                  <input
                    type="text"
                    value={form.landmark}
                    onChange={(e) => updateFormField('landmark', e.target.value)}
                    placeholder="Nearby landmark (if applicable)"
                    className="w-full text-sm sm:text-base text-neutral-900 placeholder:text-neutral-500 focus:outline-none bg-transparent"
                  />
                </div>

                {/* 5. District/locality (if applicable) */}
                <div className="px-4 py-2 bg-white">
                  <label className="block text-[11px] text-neutral-500 font-normal">
                    District/locality (if applicable)
                  </label>
                  <input
                    type="text"
                    value={form.districtLocality}
                    onChange={(e) => updateFormField('districtLocality', e.target.value)}
                    placeholder="District/locality"
                    className="w-full text-sm sm:text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none bg-transparent mt-0.5"
                  />
                </div>

                {/* 6. City/town */}
                <div className="px-4 py-2 bg-white">
                  <label className="block text-[11px] text-neutral-500 font-normal">
                    City/town
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => updateFormField('city', e.target.value)}
                    placeholder="City/town"
                    className="w-full text-sm sm:text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none bg-transparent mt-0.5"
                  />
                </div>

                {/* 7. State/union territory */}
                <div className="px-4 py-2 bg-white">
                  <label className="block text-[11px] text-neutral-500 font-normal">
                    State/union territory
                  </label>
                  <input
                    type="text"
                    value={form.state}
                    onChange={(e) => updateFormField('state', e.target.value)}
                    placeholder="State/union territory"
                    className="w-full text-sm sm:text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none bg-transparent mt-0.5"
                  />
                </div>

                {/* 8. PIN code */}
                <div className="px-4 py-2 bg-white">
                  <label className="block text-[11px] text-neutral-500 font-normal">
                    PIN code
                  </label>
                  <input
                    type="text"
                    value={form.postalCode}
                    onChange={(e) =>
                      updateFormField('postalCode', e.target.value.replace(/\D/g, '').slice(0, 6))
                    }
                    placeholder="PIN code"
                    maxLength={6}
                    className="w-full text-sm sm:text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none bg-transparent mt-0.5"
                  />
                </div>
              </div>

              {/* Validation Warning Alert (When required fields are missing) */}
              {validationError && (
                <div className="text-xs sm:text-sm font-medium text-[#E00B41] flex items-center gap-2 pt-1 animate-fade-in">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              {/* Red Warning Banner when exact location cannot be determined (Image 1 & 2 Parity) */}
              {showLocationError && (
                <div className="rounded-2xl bg-neutral-100 p-3.5 flex items-center gap-3.5 border border-neutral-200/50">
                  <div className="w-8 h-8 rounded-full bg-[#E00B41] flex items-center justify-center text-white shrink-0 font-bold text-base leading-none shadow-xs">
                    !
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-neutral-900 leading-snug">
                      We couldn’t find your exact location
                    </div>
                    <div className="text-xs text-neutral-600 mt-0.5">
                      Please enter your address instead.
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Action: Next Button */}
            <div className="pt-2.5 border-t border-neutral-100 shrink-0">
              <button
                type="submit"
                className="w-full bg-[#222222] hover:bg-black text-white font-semibold py-3 px-6 rounded-xl text-base transition-colors cursor-pointer"
              >
                Next
              </button>
            </div>
          </form>
        )}

      </div>

      {/* ================= CONFIRMATION POPUP MODAL (Compact & Well-Proportioned) ================= */}
      {showConfirmPopup && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-[28px] sm:rounded-[32px] max-w-md sm:max-w-[480px] w-full p-6 sm:p-7 shadow-2xl border border-neutral-100 flex flex-col items-center text-center relative animate-fade-in">
            {/* Top Close X */}
            <button
              type="button"
              onClick={() => setShowConfirmPopup(false)}
              className="absolute top-5 left-5 p-2 rounded-full hover:bg-neutral-100 text-neutral-700 hover:text-black transition-colors cursor-pointer"
              aria-label="Close confirmation"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Main content block */}
            <div className="flex flex-col items-center mt-2 w-full">
              {/* Pink House Circular Badge */}
              <div className="w-14 h-14 rounded-full bg-[#E00B41] flex items-center justify-center text-white shadow-md mb-3.5">
                <Home className="w-7 h-7" />
              </div>

              {/* Heading */}
              <h4 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                Is your address correct?
              </h4>

              {/* Address Summary */}
              <p className="text-sm sm:text-base font-medium text-neutral-600 mt-2 max-w-sm leading-relaxed px-2">
                {compiledAddressSummary}
              </p>
            </div>

            {/* Bottom Actions: Edit address (left) & Yes, it’s correct (right) */}
            <div className="flex items-center justify-between w-full pt-5 mt-6 border-t border-neutral-100">
              <button
                type="button"
                onClick={() => setShowConfirmPopup(false)}
                className="text-sm sm:text-base font-semibold text-neutral-900 hover:underline cursor-pointer"
              >
                Edit address
              </button>
              <button
                type="button"
                onClick={handleFinalConfirm}
                className="bg-[#222222] hover:bg-black text-white font-semibold py-3 px-6 rounded-xl text-sm sm:text-base transition-colors cursor-pointer shadow-sm"
              >
                Yes, it’s correct
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
