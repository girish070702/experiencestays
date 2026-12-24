'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, MapPin, Sparkles, RefreshCw } from 'lucide-react';
import { PublicExploreListing, PublicListingDetailModal } from './PublicListingDetailModal';

const API_ORIGIN = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1').replace(/\/api\/v1\/?$/, '');
function resolveCover(photos: any[], photoTour?: Record<string, string[]> | null): string {
  const list = Array.isArray(photos) ? photos : [];
  const raw =
    list.find((p) => typeof p === 'object' && p?.isCover)?.url ||
    (typeof list[0] === 'string' ? list[0] : list[0]?.url) ||
    Object.values(photoTour || {}).flat().find((u) => typeof u === 'string' && u.trim()) ||
    '';
  const s = typeof raw === 'string' ? raw.trim() : '';
  if (!s) return '';
  if (/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+):4000(\/|$)/i.test(s)) {
    return s.replace(/^https?:\/\/[^/]+/i, API_ORIGIN);
  }
  if (/^https?:\/\//i.test(s) || s.startsWith('/images/')) return s;
  return s.startsWith('/') ? `${API_ORIGIN}${s}` : `${API_ORIGIN}/${s}`;
}

const CATEGORIES = ['All', 'House', 'Apartment', 'Villa', 'Cabin', 'Hotel', 'Tent', 'Farm'];

export const ExploreStaysSection: React.FC = () => {
  const [listings, setListings] = useState<PublicExploreListing[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeListing, setActiveListing] = useState<PublicExploreListing | null>(null);

  const fetchListings = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const params = new URLSearchParams();
      if (selectedCategory !== 'All') params.append('category', selectedCategory);
      if (searchQuery.trim()) params.append('search', searchQuery.trim());
      const qs = params.toString();

      const res = await fetch(`${apiUrl}/host-applications/public/explore${qs ? `?${qs}` : ''}`);
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json.message || 'Unable to load approved stays.');
      }
      setListings(Array.isArray(json.data) ? json.data : []);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load stays.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    const t = setTimeout(() => {
      fetchListings();
    }, 180);
    return () => clearTimeout(t);
  }, [fetchListings]);

  return (
    <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8">
      {/* Search & Category Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-neutral-200">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-neutral-900 text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80 shrink-0">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search city, title, or stay..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-neutral-300 text-sm bg-white focus:outline-none focus:border-neutral-900"
          />
        </div>
      </div>

      {/* Content States */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-8">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="space-y-3 animate-pulse">
              <div className="aspect-[4/3] rounded-2xl bg-neutral-200" />
              <div className="h-4 bg-neutral-200 rounded w-3/4" />
              <div className="h-3.5 bg-neutral-100 rounded w-1/2" />
              <div className="h-4 bg-neutral-200 rounded w-1/3" />
            </div>
          ))}
        </div>
      ) : errorMsg ? (
        <div className="py-20 text-center space-y-3">
          <p className="text-base font-semibold text-neutral-800">{errorMsg}</p>
          <button
            type="button"
            onClick={fetchListings}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-900 text-white text-sm font-semibold hover:bg-black cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Retry
          </button>
        </div>
      ) : listings.length === 0 ? (
        <div className="py-24 text-center max-w-md mx-auto space-y-3">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-neutral-100 text-neutral-500">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-semibold text-neutral-900">No approved stays found</h2>
          <p className="text-sm text-neutral-500">
            Approved properties from hosts will appear here immediately after admin approval.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-8">
          {listings.map((item) => {
            const cover = resolveCover(item.photos, item.photoTour);
            const priceRupees = Math.round(item.basePriceRupees || (item.basePricePaise || 0) / 100);
            return (
              <Link
                key={item.id}
                href={`/rooms/${item.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-2xl block"
              >
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200/80">
                  {cover ? (
                    <img
                      src={cover}
                      alt={item.propertyTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-neutral-400 text-xs">
                      No photo
                    </div>
                  )}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[11px] font-bold text-neutral-900 shadow-xs">
                    {item.category}
                  </span>
                </div>

                <div className="pt-3 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-neutral-900 text-[15px] truncate flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                      {item.city}, {item.state}
                    </h3>
                    <span className="text-xs text-neutral-500 shrink-0">
                      {item.guestCapacity} guests
                    </span>
                  </div>
                  <p className="text-sm text-neutral-500 truncate">{item.propertyTitle}</p>
                  <p className="text-[15px] font-bold text-neutral-900 pt-0.5">
                    ₹{priceRupees.toLocaleString('en-IN')}{' '}
                    <span className="font-normal text-neutral-500 text-sm">night</span>
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      <PublicListingDetailModal listing={activeListing} onClose={() => setActiveListing(null)} />
    </section>
  );
};
