'use client';

import React from 'react';
import { X, MapPin, IndianRupee, Star } from 'lucide-react';

interface SimilarListingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  basePrice: number;
}

export const SimilarListingsModal: React.FC<SimilarListingsModalProps> = ({
  isOpen,
  onClose,
  basePrice,
}) => {
  if (!isOpen) return null;

  const mockSimilarListings = [
    {
      title: 'Heritage Haveli Suite with Garden Pool',
      type: 'Entire villa',
      rating: 4.95,
      reviews: 42,
      price: 2450,
      distance: '1.2 km away',
    },
    {
      title: 'Minimalist Boutique Flat near City Center',
      type: 'Entire flat',
      rating: 4.88,
      reviews: 19,
      price: 1850,
      distance: '2.5 km away',
    },
    {
      title: 'Serene Courtyard House & Terrace',
      type: 'Entire house',
      rating: 4.92,
      reviews: 67,
      price: 2900,
      distance: '0.8 km away',
    },
  ];

  const prices = mockSimilarListings.map((item) => item.price);
  const minNearbyPrice = Math.min(...prices);
  const maxNearbyPrice = Math.max(...prices);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-neutral-100 flex flex-col relative max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
          <div>
            <h3 className="text-xl font-bold text-neutral-900">Similar Listings Nearby</h3>
            <p className="text-xs text-neutral-500 mt-0.5">
              Compare base nightly prices for similar accommodation in your vicinity.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-neutral-100 text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Price Range Banner */}
        <div className="my-5 p-4 rounded-2xl bg-neutral-50 border border-neutral-200 flex items-center justify-between">
          <div>
            <span className="text-xs text-neutral-500 block">Nearby Price Range</span>
            <span className="text-lg font-bold text-neutral-900">
              ₹{minNearbyPrice.toLocaleString('en-IN')} &ndash; ₹
              {maxNearbyPrice.toLocaleString('en-IN')} / night
            </span>
          </div>
          <div className="text-right">
            <span className="text-xs text-neutral-500 block">Your Price</span>
            <span className="text-lg font-extrabold text-rose-600">₹{basePrice.toLocaleString('en-IN')} / night</span>
          </div>
        </div>

        {/* Simulated Map & Listing Cards */}
        <div className="space-y-3">
          {mockSimilarListings.map((item, index) => (
            <div
              key={index}
              className="p-4 rounded-xl border border-neutral-200 hover:border-neutral-400 transition-all flex items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-neutral-100 text-neutral-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-neutral-900">{item.title}</h4>
                  <div className="flex items-center gap-2 text-xs text-neutral-500 mt-1">
                    <span>{item.type}</span>
                    <span>&bull;</span>
                    <span>{item.distance}</span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-0.5 text-amber-600 font-medium">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      {item.rating} ({item.reviews})
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="font-extrabold text-base text-neutral-900">
                  ₹{item.price.toLocaleString('en-IN')}
                </div>
                <div className="text-[10px] text-neutral-400">per night</div>
              </div>
            </div>
          ))}
        </div>

        {/* Close Button */}
        <div className="mt-6 pt-4 border-t border-neutral-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-neutral-900 text-white font-semibold text-sm hover:bg-black transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
