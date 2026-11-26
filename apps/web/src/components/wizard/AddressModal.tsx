'use client';

import React, { useState } from 'react';
import { X, Search, Navigation, MapPin } from 'lucide-react';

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

export const AddressModal: React.FC<AddressModalProps> = ({
  isOpen,
  onClose,
  onSelectAddress,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const mockSuggestions = [
    {
      name: 'Sanganer',
      subtitle: 'Jaipur, Rajasthan, India',
      city: 'Jaipur',
      state: 'Rajasthan',
      postalCode: '302029',
    },
    {
      name: 'Sanganeri Gate',
      subtitle: 'Pink City, Jaipur, Rajasthan, India',
      city: 'Jaipur',
      state: 'Rajasthan',
      postalCode: '302002',
    },
    {
      name: 'Sanganer Thana Flyover',
      subtitle: 'Jagatpura, Jaipur, Rajasthan, India',
      city: 'Jaipur',
      state: 'Rajasthan',
      postalCode: '302017',
    },
    {
      name: 'Sanganer thana',
      subtitle: 'Thana Sanganer, Jaipur, Rajasthan, India',
      city: 'Jaipur',
      state: 'Rajasthan',
      postalCode: '302029',
    },
    {
      name: 'Sanganer Stadium',
      subtitle: 'State Highway 12, Asind Nagar, Sanganer, Pratap Nagar, Jaipur, Rajasthan, India',
      city: 'Jaipur',
      state: 'Rajasthan',
      postalCode: '302033',
    },
  ];

  const filteredSuggestions = searchQuery.trim()
    ? mockSuggestions.filter(
        (s) =>
          s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : mockSuggestions;

  const handleSelect = (item: typeof mockSuggestions[0]) => {
    onSelectAddress({
      formattedAddress: `${item.name}, ${item.subtitle}`,
      city: item.city,
      state: item.state,
      postalCode: item.postalCode,
    });
    onClose();
  };

  const handleUseCurrentLocation = () => {
    onSelectAddress({
      formattedAddress: 'Civil Lines, Jaipur, Rajasthan 302006, India',
      city: 'Jaipur',
      state: 'Rajasthan',
      postalCode: '302006',
    });
    onClose();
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
            placeholder="Enter your address"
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
          className="w-full p-3.5 rounded-2xl bg-neutral-100 hover:bg-neutral-200/80 transition-colors flex items-center gap-3 text-left text-sm font-semibold text-neutral-800 mb-4"
        >
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-neutral-700 shadow-xs">
            <Navigation className="w-4 h-4" />
          </div>
          <span>Use my current location</span>
        </button>

        {/* Suggestions List */}
        <div className="flex-1 overflow-y-auto -mx-2 px-2 divide-y divide-neutral-100">
          <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider py-2">
            Suggested
          </div>

          {filteredSuggestions.map((item, idx) => (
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
        </div>
      </div>
    </div>
  );
};
