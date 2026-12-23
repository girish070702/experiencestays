'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  BedDouble,
  Bath,
  Users,
  MapPin,
  Shield,
  Sparkles,
  Zap,
  Clock,
  Check,
} from 'lucide-react';
import { Navbar } from '../../../components/common/Navbar';
import { Footer } from '../../../components/common/Footer';
import { PublicExploreListing } from '../../../components/explore/PublicListingDetailModal';

export default function RoomDetailPage() {
  const params = useParams();
  const id = typeof params?.id === 'string' ? params.id : '';
  const [listing, setListing] = useState<PublicExploreListing | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setErrorMsg('Listing ID is missing.');
      setLoading(false);
      return;
    }

    let cancelled = false;
    const loadListing = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
        const res = await fetch(`${apiUrl}/host-applications/public/explore/${encodeURIComponent(id)}`);
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json?.data) {
          throw new Error(json?.message || 'Approved listing not found.');
        }
        if (!cancelled) setListing(json.data);
      } catch (err: any) {
        if (!cancelled) setErrorMsg(err?.message || 'Unable to load listing details.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void loadListing();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const photos = Array.isArray(listing?.photos) ? listing.photos : [];
  const coverPhoto = photos.find((p) => p.isCover)?.url || photos[0]?.url;
  const secondaryPhotos = photos.filter((p) => p.url && p.url !== coverPhoto).slice(0, 4);
  const priceRupees = listing
    ? Math.round(listing.basePriceRupees || (listing.basePricePaise || 0) / 100)
    : 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1A1A1A]">
      <Navbar />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#484848] hover:text-[#1A1A1A] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Explore</span>
        </Link>

        {loading ? (
          <div className="space-y-6 animate-pulse">
            <div className="h-9 w-2/3 bg-[#E6DEC8] rounded-xl" />
            <div className="aspect-[16/9] max-h-[460px] w-full bg-[#E6DEC8] rounded-3xl" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 h-48 bg-[#E6DEC8] rounded-3xl" />
              <div className="h-48 bg-[#E6DEC8] rounded-3xl" />
            </div>
          </div>
        ) : errorMsg || !listing ? (
          <div className="rounded-3xl bg-white border border-[#E6DEC8] p-12 text-center max-w-lg mx-auto my-12">
            <Sparkles className="w-8 h-8 text-[#A94708] mx-auto" />
            <h1 className="mt-4 text-2xl font-bold text-[#1A1A1A]">Listing Unavailable</h1>
            <p className="mt-2 text-sm text-[#5E5E5E]">{errorMsg || 'This stay could not be found.'}</p>
            <Link
              href="/explore"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF385C] text-white text-sm font-semibold hover:bg-[#E00B41] transition-colors"
            >
              <span>Browse All Stays</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Title & Badges */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-white border border-[#E6DEC8] text-xs font-semibold text-[#1A1A1A]">
                    {listing.category}
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFF5F6] border border-[#FECDD3] text-xs font-semibold text-[#E00B41]">
                    {listing.bookingType === 'INSTANT_BOOK' ? (
                      <>
                        <Zap className="w-3.5 h-3.5" />
                        <span>Instant Book</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-3.5 h-3.5" />
                        <span>Host Review</span>
                      </>
                    )}
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] tracking-tight">
                  {listing.propertyTitle}
                </h1>
                <p className="mt-2 flex items-center gap-1.5 text-sm sm:text-base text-[#5E5E5E]">
                  <MapPin className="w-4 h-4 text-[#A94708] shrink-0" />
                  <span>{listing.formattedAddress || `${listing.city}, ${listing.state}, ${listing.country}`}</span>
                </p>
              </div>
            </div>

            {/* Photo Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 rounded-3xl overflow-hidden">
              <div className={`${secondaryPhotos.length > 0 ? 'md:col-span-7' : 'md:col-span-12'} relative aspect-[16/10] bg-neutral-200`}>
                {coverPhoto ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={coverPhoto}
                    alt={listing.propertyTitle}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-neutral-500 text-sm">
                    No photo available
                  </div>
                )}
              </div>
              {secondaryPhotos.length > 0 && (
                <div className="md:col-span-5 grid grid-cols-2 gap-3">
                  {secondaryPhotos.map((p, idx) => (
                    <div key={idx} className="relative aspect-[4/3] md:aspect-auto bg-neutral-200 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.url} alt={`${listing.propertyTitle} ${idx + 2}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Details & Pricing Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-6 rounded-3xl bg-white border border-[#E6DEC8] p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-6 pb-6 border-b border-neutral-100 text-sm font-medium text-[#484848]">
                  <span className="inline-flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#A94708]" />
                    {listing.guestCapacity} guests
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <BedDouble className="w-4 h-4 text-[#A94708]" />
                    {listing.bedrooms} bedrooms &bull; {listing.beds} beds
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Bath className="w-4 h-4 text-[#A94708]" />
                    {listing.bathrooms} bathrooms
                  </span>
                </div>

                {listing.propertyDescription && (
                  <div>
                    <h2 className="text-xl font-bold text-[#1A1A1A]">About this stay</h2>
                    <p className="mt-3 text-sm sm:text-base text-[#484848] leading-relaxed whitespace-pre-line">
                      {listing.propertyDescription}
                    </p>
                  </div>
                )}

                {Array.isArray(listing.highlights) && listing.highlights.length > 0 && (
                  <div>
                    <h3 className="text-base font-bold text-[#1A1A1A] mb-3">Highlights</h3>
                    <div className="flex flex-wrap gap-2">
                      {listing.highlights.map((hl) => (
                        <span
                          key={hl}
                          className="px-3.5 py-1.5 rounded-full bg-[#FAF7F2] border border-[#E6DEC8] text-xs font-semibold text-[#1A1A1A]"
                        >
                          {hl}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {Array.isArray(listing.amenityIds) && listing.amenityIds.length > 0 && (
                  <div>
                    <h3 className="text-base font-bold text-[#1A1A1A] mb-3">Amenities</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {listing.amenityIds.map((am) => (
                        <div key={am} className="flex items-center gap-2 text-sm text-[#484848] capitalize">
                          <Check className="w-4 h-4 text-[#008A05] shrink-0" />
                          <span>{am.replace(/_/g, ' ')}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Price & Action Card */}
              <aside className="lg:col-span-4 rounded-3xl bg-white border border-[#E6DEC8] p-6 sm:p-7 shadow-sm space-y-5">
                <div className="flex items-baseline justify-between border-b border-neutral-100 pb-4">
                  <div>
                    <span className="text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
                      &#8377;{priceRupees.toLocaleString('en-IN')}
                    </span>
                    <span className="text-sm text-[#5E5E5E]"> / night</span>
                  </div>
                  <span className="text-xs font-semibold text-[#008A05] bg-[#F3F8F4] px-2.5 py-1 rounded-full">
                    Verified Stay
                  </span>
                </div>

                {listing.hasWeekendSurcharge && (
                  <p className="text-xs text-[#5E5E5E]">
                    Weekend surcharge: +{listing.weekendSurchargeRate ?? 0}% on Fri–Sun nights.
                  </p>
                )}

                <div className="flex items-start gap-2.5 text-xs text-[#5E5E5E] bg-[#FAF7F2] p-3.5 rounded-2xl">
                  <Shield className="w-4 h-4 text-[#A94708] shrink-0 mt-0.5" />
                  <span>
                    Application #{listing.applicationNumber} &mdash; Screened and approved by Experience Stays.
                  </span>
                </div>

                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#FF385C] text-white text-sm font-semibold hover:bg-[#E00B41] transition-colors touch-target"
                >
                  Enquire About This Stay
                </Link>
              </aside>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
