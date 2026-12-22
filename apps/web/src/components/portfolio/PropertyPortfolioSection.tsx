'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, ArrowUpRight, BedDouble, Users } from 'lucide-react';
import {
  PublicExploreListing,
  PublicListingDetailModal,
} from '../explore/PublicListingDetailModal';
import { Reveal } from './Reveal';

const CATEGORIES = ['All', 'Villa', 'House', 'Apartment', 'Cabin', 'Hotel', 'Farm'];

const CURATED_COLLECTIONS = [
  {
    title: 'Private Pool Villas',
    subtitle: 'Sunlit decks, infinity pools & private gardens',
    image: '/images/portfolio-pool-villa.jpg',
    href: '/short-term-stays',
    tint: 'bg-[#FFF5F6]',
  },
  {
    title: 'Heritage Havelis',
    subtitle: 'Carved sandstone courtyards & timeless hospitality',
    image: '/images/portfolio-heritage-arch.jpg',
    href: '/portfolio',
    tint: 'bg-[#FDF4EC]',
  },
  {
    title: 'Boutique Suites & Dining',
    subtitle: 'Warm interiors & curated morning experiences',
    image: '/images/portfolio-courtyard-dining.jpg',
    href: '/portfolio',
    tint: 'bg-[#F3F8F4]',
  },
];

export const PropertyPortfolioSection: React.FC = () => {
  const [listings, setListings] = useState<PublicExploreListing[]>([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [activeListing, setActiveListing] = useState<PublicExploreListing | null>(null);

  const loadPortfolio = useCallback(async (selectedCategory: string) => {
    setLoading(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const qs =
        selectedCategory !== 'All'
          ? `?category=${encodeURIComponent(selectedCategory)}`
          : '';
      const res = await fetch(`${apiUrl}/host-applications/public/explore${qs}`);
      const json = await res.json().catch(() => ({}));
      setListings(res.ok && Array.isArray(json.data) ? json.data.slice(0, 6) : []);
    } catch {
      setListings([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPortfolio(category);
  }, [category, loadPortfolio]);

  return (
    <section id="portfolio" className="py-20 sm:py-28 bg-[#FAF7F2] border-y border-[#EDE6DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] tracking-tight">
              An Editorial Collection of Spaces
            </h2>
          </Reveal>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#1A1A1A] text-white text-sm font-semibold hover:opacity-95 transition-opacity touch-target"
            >
              <span>Open Full Portfolio</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#DDD4C4] text-sm font-semibold text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors touch-target"
            >
              <span>Explore Live Stays</span>
            </Link>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors touch-target ${
                  active
                    ? 'bg-[#FF385C] text-white shadow-sm'
                    : 'bg-white text-neutral-700 border border-[#E6DEC8] hover:border-[#1A1A1A]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="animate-pulse space-y-3">
                <div className="aspect-[4/3] rounded-3xl bg-[#EAE2D6]" />
                <div className="h-4 w-2/3 bg-[#EAE2D6] rounded" />
              </div>
            ))}
          </div>
        ) : listings.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {listings.map((listing) => {
              const cover =
                listing.photos?.find((p) => p.isCover)?.url ||
                listing.photos?.[0]?.url ||
                '/images/portfolio-hero.jpg';
              return (
                <button
                  key={listing.id}
                  type="button"
                  onClick={() => setActiveListing(listing)}
                  className="group text-left rounded-3xl border border-[#E6DEC8] bg-white overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cover}
                      alt={listing.propertyTitle || 'Experience Stays property'}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-xs font-semibold text-[#1A1A1A] shadow-sm">
                      {listing.category}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-bold text-[#1A1A1A] line-clamp-1 group-hover:text-[#FF385C] transition-colors">
                        {listing.propertyTitle}
                      </h3>
                      <span className="text-sm font-bold text-[#1A1A1A] shrink-0">
                        &#8377;{listing.basePriceRupees?.toLocaleString('en-IN')}
                        <span className="text-xs font-normal text-[#717171]">/night</span>
                      </span>
                    </div>
                    <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#5E5E5E]">
                      <MapPin className="w-3.5 h-3.5 text-[#A94708] shrink-0" />
                      <span className="truncate">
                        {[listing.city, listing.state].filter(Boolean).join(', ')}
                      </span>
                    </p>
                    <div className="mt-4 pt-4 border-t border-neutral-100 flex items-center gap-4 text-xs text-[#717171]">
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        {listing.guestCapacity} guests
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <BedDouble className="w-3.5 h-3.5" />
                        {listing.bedrooms} bedrooms
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
            {CURATED_COLLECTIONS.map((col) => (
              <Link
                key={col.title}
                href={col.href}
                className={`group rounded-3xl overflow-hidden border border-[#E6DEC8] ${col.tint} hover:shadow-xl transition-all duration-300`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={col.image}
                    alt={col.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#1A1A1A] group-hover:text-[#FF385C] transition-colors">
                    {col.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#5E5E5E]">{col.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <PublicListingDetailModal
        listing={activeListing}
        onClose={() => setActiveListing(null)}
      />
    </section>
  );
};
