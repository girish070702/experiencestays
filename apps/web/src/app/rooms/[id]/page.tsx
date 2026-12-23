'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Heart, Share, ShieldCheck, Sparkles, X } from 'lucide-react';
import { Navbar } from '../../../components/common/Navbar';
import { Footer } from '../../../components/common/Footer';
import { PublicExploreListing } from '../../../components/explore/PublicListingDetailModal';
import { RoomPhotoTourGallery } from '../../../components/rooms/RoomPhotoTourGallery';
import { RoomSleepingAndAmenities } from '../../../components/rooms/RoomSleepingAndAmenities';
import { RoomBookingWidget } from '../../../components/rooms/RoomBookingWidget';
import { RoomAvailabilityCalendar } from '../../../components/rooms/RoomAvailabilityCalendar';
import { RoomThingsToKnow } from '../../../components/rooms/RoomThingsToKnow';
import { fetchWishlistIds, toggleWishlistItem } from '../../../lib/wishlist-api';

export default function RoomDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = typeof params?.id === 'string' ? params.id : '';
  const [listing, setListing] = useState<PublicExploreListing | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [checkIn, setCheckIn] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toISOString().slice(0, 10);
  });
  const [checkOut, setCheckOut] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 8);
    return d.toISOString().slice(0, 10);
  });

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
        const [res, wishIds] = await Promise.all([
          fetch(`${apiUrl}/host-applications/public/explore/${encodeURIComponent(id)}`),
          fetchWishlistIds(),
        ]);
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json?.data) {
          throw new Error(json?.message || 'Approved listing not found.');
        }
        if (!cancelled) {
          setListing(json.data);
          setIsSaved(wishIds.includes(json.data.id));
        }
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

  const handleToggleWishlist = async () => {
    if (!listing) return;
    try {
      const res = await toggleWishlistItem(listing.id);
      setIsSaved(res.saved);
    } catch (err: any) {
      if (err?.message === 'AUTH_REQUIRED') {
        router.push(`/login?redirect_url=${encodeURIComponent(`/rooms/${listing.id}`)}`);
      }
    }
  };

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const priceRupees = listing
    ? Math.round(listing.basePriceRupees || (listing.basePricePaise || 0) / 100)
    : 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFAF7] text-neutral-900">
      <Navbar />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-neutral-900 transition-colors mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Explore</span>
        </Link>

        {loading ? (
          <div className="space-y-6 animate-pulse">
            <div className="h-9 w-2/3 bg-neutral-200 rounded-xl" />
            <div className="aspect-[16/9] max-h-[440px] w-full bg-neutral-200 rounded-3xl" />
          </div>
        ) : errorMsg || !listing ? (
          <div className="rounded-3xl bg-neutral-50 border border-neutral-200 p-12 text-center max-w-lg mx-auto my-12">
            <Sparkles className="w-8 h-8 text-[#FF385C] mx-auto" />
            <h1 className="mt-4 text-2xl font-bold text-neutral-900">Listing Unavailable</h1>
            <p className="mt-2 text-sm text-neutral-500">{errorMsg || 'This stay could not be found.'}</p>
            <Link
              href="/explore"
              className="mt-6 inline-flex items-center px-6 py-3 rounded-full bg-[#FF385C] text-white text-sm font-semibold hover:bg-[#E00B41]"
            >
              Browse All Stays
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#E8DFCE] text-xs font-semibold text-[#9A420A] mb-2.5">
                  {listing.category}
                </span>
                <h1 className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
                  {listing.propertyTitle}
                </h1>
                <p className="text-sm text-neutral-500 mt-1.5">
                  {listing.city}, {listing.state}, {listing.country}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => void handleShare()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-neutral-200 bg-white hover:bg-neutral-50 shadow-xs text-xs font-semibold text-neutral-800 cursor-pointer transition-all"
                >
                  <Share className="w-3.5 h-3.5" />
                  <span>{shareCopied ? 'Copied!' : 'Share'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleToggleWishlist()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-neutral-200 bg-white hover:bg-neutral-50 shadow-xs text-xs font-semibold text-neutral-800 cursor-pointer transition-all"
                >
                  <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#FF385C] text-[#FF385C]' : ''}`} />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>
              </div>
            </div>

            <RoomPhotoTourGallery
              title={listing.propertyTitle}
              photos={Array.isArray(listing.photos) ? listing.photos : []}
              photoTour={listing.photoTour}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="pb-6 border-b border-neutral-200">
                  <h2 className="text-xl font-semibold text-neutral-900">
                    {listing.placeType.replace(/_/g, ' ').toLowerCase().replace(/^\w/, (c) => c.toUpperCase())} in {listing.city}
                  </h2>
                  <p className="text-sm text-neutral-600 mt-1">
                    {listing.guestCapacity} guests &middot; {listing.bedrooms} bedrooms &middot; {listing.beds} beds &middot; {listing.bathrooms} baths
                  </p>
                  <div className="mt-4 flex items-center gap-3 text-sm text-neutral-700">
                    <div className="w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold">
                      {(listing.host?.firstName || 'H').charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-900">
                        Hosted by {listing.host?.firstName || 'Experience Stays Host'}
                      </p>
                      {listing.host?.isIdentityVerified && (
                        <p className="text-xs text-emerald-700 flex items-center gap-1 font-medium">
                          <ShieldCheck className="w-3.5 h-3.5" /> Identity verified
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {Array.isArray(listing.highlights) && listing.highlights.length > 0 && (
                  <div className="flex flex-wrap gap-2 pb-6 border-b border-neutral-200">
                    {listing.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="px-3.5 py-1.5 rounded-full bg-neutral-100 text-xs font-semibold text-neutral-800"
                      >
                        {hl}
                      </span>
                    ))}
                  </div>
                )}

                {listing.propertyDescription && (
                  <div className="space-y-3">
                    <p className="text-sm sm:text-base text-neutral-700 leading-relaxed whitespace-pre-line">
                      {listing.propertyDescription}
                    </p>
                    {(listing.propertyDetailsText ||
                      listing.guestAccessText ||
                      listing.guestInteractionText ||
                      listing.otherDetailsText) && (
                      <button
                        type="button"
                        onClick={() => setShowFullDesc(true)}
                        className="text-sm font-semibold text-neutral-900 underline cursor-pointer"
                      >
                        Show more
                      </button>
                    )}
                  </div>
                )}

                <RoomSleepingAndAmenities
                  bedrooms={listing.bedrooms || 1}
                  photoTour={listing.photoTour}
                  sleepingArrangements={listing.sleepingArrangements}
                  amenityIds={Array.isArray(listing.amenityIds) ? listing.amenityIds : []}
                  accessibilityFeatures={Array.isArray(listing.accessibilityFeatures) ? listing.accessibilityFeatures : []}
                />

                <RoomAvailabilityCalendar
                  city={listing.city}
                  checkIn={checkIn}
                  checkOut={checkOut}
                  minNights={listing.minNights}
                  maxNights={listing.maxNights}
                  onDatesChange={(nextIn, nextOut) => {
                    setCheckIn(nextIn);
                    setCheckOut(nextOut);
                  }}
                />
              </div>

              <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
                <RoomBookingWidget
                  basePriceRupees={priceRupees}
                  hasWeekendSurcharge={listing.hasWeekendSurcharge}
                  weekendSurchargeRate={listing.weekendSurchargeRate}
                  discounts={listing.discounts}
                  guestCapacity={listing.guestCapacity || 1}
                  minNights={listing.minNights}
                  maxNights={listing.maxNights}
                  bookingType={listing.bookingType}
                  applicationNumber={listing.applicationNumber}
                  checkIn={checkIn}
                  checkOut={checkOut}
                  onDatesChange={(nextIn, nextOut) => {
                    setCheckIn(nextIn);
                    setCheckOut(nextOut);
                  }}
                />
              </div>
            </div>

            <RoomThingsToKnow
              formattedAddress={listing.formattedAddress}
              city={listing.city}
              state={listing.state}
              country={listing.country}
              isPreciseLocation={listing.isPreciseLocation}
              neighbourhoodDescription={listing.neighbourhoodDescription}
              gettingAroundText={listing.gettingAroundText}
              scenicViews={listing.scenicViews}
              totalFloors={listing.totalFloors}
              listingFloor={listing.listingFloor}
              yearBuilt={listing.yearBuilt}
              propertySize={listing.propertySize}
              sizeUnit={listing.sizeUnit}
              guestCapacity={listing.guestCapacity || 1}
              houseRules={listing.houseRules}
              safetyDisclosures={listing.safetyDisclosures}
              amenityIds={Array.isArray(listing.amenityIds) ? listing.amenityIds : []}
              host={listing.host}
            />
          </div>
        )}
      </main>

      {showFullDesc && listing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="About this space"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-xl">
            <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-neutral-900">About this space</h3>
              <button
                type="button"
                onClick={() => setShowFullDesc(false)}
                aria-label="Close description"
                className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-5 text-sm text-neutral-700 leading-relaxed">
              {listing.propertyDescription && <p className="whitespace-pre-line">{listing.propertyDescription}</p>}
              {listing.propertyDetailsText && (
                <div>
                  <h4 className="font-semibold text-neutral-900 mb-1">The space</h4>
                  <p className="whitespace-pre-line">{listing.propertyDetailsText}</p>
                </div>
              )}
              {listing.guestAccessText && (
                <div>
                  <h4 className="font-semibold text-neutral-900 mb-1">Guest access</h4>
                  <p className="whitespace-pre-line">{listing.guestAccessText}</p>
                </div>
              )}
              {listing.guestInteractionText && (
                <div>
                  <h4 className="font-semibold text-neutral-900 mb-1">Interaction with guests</h4>
                  <p className="whitespace-pre-line">{listing.guestInteractionText}</p>
                </div>
              )}
              {listing.otherDetailsText && (
                <div>
                  <h4 className="font-semibold text-neutral-900 mb-1">Other details to note</h4>
                  <p className="whitespace-pre-line">{listing.otherDetailsText}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
