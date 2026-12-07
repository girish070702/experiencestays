'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  MapPin,
  Users,
  BedDouble,
  Bath,
  Share2,
  Heart,
  Check,
  Sparkles,
  Grid,
  X,
  ArrowLeft,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PublicExploreListing } from '@/components/explore/PublicListingDetailModal';
import { ExperienceStaysLoader } from '@/components/common/ExperienceStaysLoader';

export default function RoomDetailPage() {
  const params = useParams();
  const id = typeof params?.id === 'string' ? params.id : '';

  const [listing, setListing] = useState<PublicExploreListing | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [nights, setNights] = useState(2);
  const [guests, setGuests] = useState(1);

  useEffect(() => {
    if (!id) return;
    let isCurrent = true;
    const controller = new AbortController();

    const loadListing = async () => {
      setIsLoading(true);
      setErrorMsg(null);
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
        const res = await fetch(`${apiUrl}/host-applications/public/explore/${id}`, {
          signal: controller.signal,
        });
        const json = await res.json();
        if (!res.ok || !json?.data) {
          throw new Error(json?.message || 'Property not found.');
        }
        if (isCurrent) {
          setListing(json.data);
        }
      } catch (err: any) {
        if (err?.name === 'AbortError' || !isCurrent) return;
        setErrorMsg(err?.message || 'Unable to load property details.');
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    };

    loadListing();
    return () => {
      isCurrent = false;
      controller.abort();
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <ExperienceStaysLoader size="lg" />
      </div>
    );
  }

  if (errorMsg || !listing) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-2xl font-bold text-neutral-900 mb-2">Stay not found</h1>
        <p className="text-sm text-neutral-500 mb-6">{errorMsg || 'This listing may no longer be available.'}</p>
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 text-white text-sm font-semibold hover:bg-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Explore</span>
        </Link>
      </div>
    );
  }

  const photos = listing.photos?.length ? listing.photos : [];
  const priceRupees = Math.round(listing.basePriceRupees || (listing.basePricePaise || 0) / 100);
  const subtotal = priceRupees * nights;

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert('Listing link copied to clipboard!');
    } catch {
      alert(window.location.href);
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans">
      {/* Top Navbar */}
      <header className="border-b border-neutral-200 bg-white sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <Link href="/explore" className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-800 hover:text-black">
            <ArrowLeft className="w-4 h-4" />
            <span>Experience Stays</span>
          </Link>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
            <button
              type="button"
              onClick={() => setIsSaved((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-8">
        {/* Title & Subtitle */}
        <div className="mb-5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600">
            {listing.category} • {listing.placeType.replace('_', ' ')}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mt-1">
            {listing.propertyTitle}
          </h1>
          <div className="flex items-center gap-1.5 text-sm text-neutral-600 mt-1.5">
            <MapPin className="w-4 h-4 text-neutral-500" />
            <span>
              {listing.city}, {listing.state}, {listing.country}
            </span>
          </div>
        </div>

        {/* Airbnb-style 5-Photo Bento Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-2.5 h-[300px] sm:h-[420px] rounded-2xl overflow-hidden bg-neutral-100">
          <div className="md:col-span-2 md:row-span-2 relative h-full">
            {photos[0] ? (
              <img
                src={photos[0].url}
                alt={listing.propertyTitle}
                onClick={() => setActivePhotoIndex(0)}
                className="w-full h-full object-cover hover:brightness-95 transition cursor-pointer"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-neutral-400 text-sm">
                No photos available
              </div>
            )}
          </div>
          {[1, 2, 3, 4].map((idx) => (
            <div key={idx} className="hidden md:block relative h-full bg-neutral-100">
              {photos[idx] && (
                <img
                  src={photos[idx].url}
                  alt={`${listing.propertyTitle} ${idx + 1}`}
                  onClick={() => setActivePhotoIndex(idx)}
                  className="w-full h-full object-cover hover:brightness-95 transition cursor-pointer"
                />
              )}
            </div>
          ))}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={() => setShowAllPhotos(true)}
              className="absolute bottom-4 right-4 bg-white/95 hover:bg-white text-neutral-900 px-3.5 py-2 rounded-xl text-xs font-semibold shadow-md border border-neutral-200 flex items-center gap-1.5 cursor-pointer"
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Show all photos</span>
            </button>
          )}
        </div>

        {/* Two-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-8">
          {/* Left Details Column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="pb-6 border-b border-neutral-200 flex flex-wrap items-center gap-4 text-sm text-neutral-700">
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-4 h-4 text-neutral-500" />
                {listing.guestCapacity} guests
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="w-4 h-4 text-neutral-500" />
                {listing.bedrooms} bedrooms · {listing.beds} beds
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5">
                <Bath className="w-4 h-4 text-neutral-500" />
                {listing.bathrooms} baths
              </span>
            </div>

            {listing.highlights && listing.highlights.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {listing.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 text-xs font-semibold"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {h}
                  </span>
                ))}
              </div>
            )}

            {listing.propertyDescription && (
              <div className="pb-6 border-b border-neutral-200">
                <h2 className="text-lg font-bold text-neutral-900 mb-2">About this place</h2>
                <p className="text-sm text-neutral-600 leading-relaxed whitespace-pre-line">
                  {listing.propertyDescription}
                </p>
              </div>
            )}

            {listing.amenityIds && listing.amenityIds.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-neutral-900 mb-3">What this place offers</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {listing.amenityIds.map((am) => (
                    <div
                      key={am}
                      className="flex items-center gap-2 text-sm text-neutral-700 bg-neutral-50 px-3 py-2.5 rounded-xl border border-neutral-100"
                    >
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="capitalize truncate">{am.replace(/_/g, ' ')}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-neutral-200 shadow-lg p-6 bg-white">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <span className="text-2xl font-bold text-neutral-900">
                    ₹{priceRupees.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm text-neutral-500"> / night</span>
                </div>
                <span className="text-xs font-medium text-neutral-500">
                  {listing.bookingType === 'INSTANT_BOOK' ? 'Instant Book' : 'Request to Book'}
                </span>
              </div>

              <div className="rounded-xl border border-neutral-300 divide-y divide-neutral-300 mb-4 overflow-hidden">
                <div className="p-3 flex items-center justify-between">
                  <label htmlFor="nights-input" className="text-xs font-bold uppercase text-neutral-600">
                    Nights
                  </label>
                  <input
                    id="nights-input"
                    type="number"
                    min={1}
                    max={30}
                    value={nights}
                    onChange={(e) => setNights(Math.max(1, Math.min(30, Number(e.target.value) || 1)))}
                    className="w-16 text-right text-sm font-semibold focus:outline-none"
                  />
                </div>
                <div className="p-3 flex items-center justify-between">
                  <label htmlFor="guests-input" className="text-xs font-bold uppercase text-neutral-600">
                    Guests
                  </label>
                  <input
                    id="guests-input"
                    type="number"
                    min={1}
                    max={listing.guestCapacity || 10}
                    value={guests}
                    onChange={(e) =>
                      setGuests(Math.max(1, Math.min(listing.guestCapacity || 10, Number(e.target.value) || 1)))
                    }
                    className="w-16 text-right text-sm font-semibold focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => alert('Booking checkout flow will be enabled in the next phase.')}
                className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                {listing.bookingType === 'INSTANT_BOOK' ? 'Reserve' : 'Request to book'}
              </button>

              <div className="mt-4 pt-4 border-t border-neutral-200 flex items-center justify-between text-sm">
                <span className="text-neutral-600 underline">
                  ₹{priceRupees.toLocaleString('en-IN')} × {nights} nights
                </span>
                <span className="font-semibold text-neutral-900">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-neutral-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Verified listing on Experience Stays</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* All Photos Modal */}
      {showAllPhotos && (
        <div className="fixed inset-0 z-50 bg-white overflow-y-auto p-4 sm:p-8">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-6 sticky top-0 bg-white py-3">
              <h3 className="text-lg font-bold text-neutral-900">All photos ({photos.length})</h3>
              <button
                type="button"
                onClick={() => setShowAllPhotos(false)}
                className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center cursor-pointer"
                aria-label="Close photos"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {photos.map((photo, idx) => (
                <img
                  key={idx}
                  src={photo.url}
                  alt={`${listing.propertyTitle} ${idx + 1}`}
                  onClick={() => setActivePhotoIndex(idx)}
                  className="w-full h-72 object-cover rounded-2xl bg-neutral-100 cursor-pointer hover:brightness-95 transition"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 1-by-1 Fullscreen Photo Lightbox */}
      {activePhotoIndex !== null && photos[activePhotoIndex] && (
        <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setActivePhotoIndex(null)}
            aria-label="Close photo viewer"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute top-6 left-6 text-white/80 text-sm font-semibold">
            {activePhotoIndex + 1} / {photos.length}
          </div>

          {photos.length > 1 && (
            <button
              type="button"
              onClick={() =>
                setActivePhotoIndex((prev) =>
                  prev !== null ? (prev - 1 + photos.length) % photos.length : 0
                )
              }
              aria-label="Previous photo"
              className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <img
            src={photos[activePhotoIndex].url}
            alt={`${listing.propertyTitle} ${activePhotoIndex + 1}`}
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl select-none"
          />

          {photos.length > 1 && (
            <button
              type="button"
              onClick={() =>
                setActivePhotoIndex((prev) =>
                  prev !== null ? (prev + 1) % photos.length : 0
                )
              }
              aria-label="Next photo"
              className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
