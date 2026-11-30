'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Settings,
  Eye,
  Plus,
  ChevronRight,
  Bed,
  MapPin,
  Clock,
  Sparkles,
  Home,
  Check,
  Menu,
} from 'lucide-react';
import { ListingPreviewModal } from '@/components/hosting/ListingPreviewModal';
import { StepsToPublishDrawer } from '@/components/hosting/StepsToPublishDrawer';
import { PhoneConfirmationModal } from '@/components/hosting/PhoneConfirmationModal';
import { IdentityVerificationModal } from '@/components/hosting/IdentityVerificationModal';
import { ExperienceStaysLoader } from '@/components/common/ExperienceStaysLoader';

interface ListingDetails {
  id: string;
  title: string;
  category: string;
  city: string;
  state: string;
  basePrice: number;
  weekendPrice?: number;
  discountWeekly?: number;
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  description: string;
  amenities: string[];
  photos: { url: string }[];
  checkInTime: string;
  checkOutTime: string;
}

export default function ListingEditorPage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<'space' | 'arrival'>('space');
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const [isStepsDrawerOpen, setIsStepsDrawerOpen] = useState<boolean>(false);
  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState<boolean>(false);
  const [isIdentityModalOpen, setIsIdentityModalOpen] = useState<boolean>(false);
  const [isPhoneConfirmed, setIsPhoneConfirmed] = useState<boolean>(false);
  const [isIdentityVerified, setIsIdentityVerified] = useState<boolean>(false);
  const [isSwitchingToTravelling, setIsSwitchingToTravelling] = useState<boolean>(false);

  const handleSwitchToTravelling = () => {
    setIsSwitchingToTravelling(true);
    setTimeout(() => {
      router.push('/explore');
    }, 1200);
  };

  const [listing, setListing] = useState<ListingDetails>({
    id: 'EXP-101',
    title: 'yejsnsa nasb nas kjbfj',
    category: 'Entire place · Unique space',
    city: 'Jaipur',
    state: 'Rajasthan',
    basePrice: 2034,
    weekendPrice: 2237,
    discountWeekly: 10,
    guests: 4,
    bedrooms: 1,
    beds: 1,
    bathrooms: 1,
    description: 'Reconnect with nature at this unforgettable escape.',
    amenities: ['Beach access', 'Hangers', 'Indoor fireplace', 'Wifi'],
    photos: [],
    checkInTime: '3:00 pm',
    checkOutTime: '11:00 am',
  });

  useEffect(() => {
    // 1. Strict Auth Gate: user must be logged in
    let user: any = null;
    try {
      const storedUser = localStorage.getItem('currentUser');
      const token = localStorage.getItem('accessToken');
      if (storedUser && token) {
        user = JSON.parse(storedUser);
        setCurrentUser(user);
      } else {
        router.push('/login?redirect_url=/hosting/listings/editor');
        return;
      }
    } catch {
      router.push('/login?redirect_url=/hosting/listings/editor');
      return;
    }

    const userKey = user?.id || user?.email || user?.phone;

    try {
      const phoneKey = userKey
        ? `experience_stays_host_phone_confirmed_${userKey}`
        : 'experience_stays_host_phone_confirmed';
      const idKey = userKey
        ? `experience_stays_host_identity_verified_${userKey}`
        : 'experience_stays_host_identity_verified';
      const phoneSaved = localStorage.getItem(phoneKey);
      if (Boolean(user?.isPhoneVerified) || phoneSaved === 'true') setIsPhoneConfirmed(true);
      const idSaved = localStorage.getItem(idKey);
      if (idSaved === 'true') setIsIdentityVerified(true);
    } catch {}

    // 2. Load user-scoped listing only
    try {
      const userListingKey = userKey ? `experience_stays_created_listing_${userKey}` : null;
      let userListingJson = userListingKey ? localStorage.getItem(userListingKey) : null;

      let foundListing: any = null;
      if (userListingJson) {
        foundListing = JSON.parse(userListingJson);
      } else {
        const globalStored = localStorage.getItem('experience_stays_created_listing');
        if (globalStored) {
          try {
            const parsed = JSON.parse(globalStored);
            if (
              (parsed.userId && user?.id && parsed.userId === user.id) ||
              (parsed.userEmail && user?.email && parsed.userEmail === user.email)
            ) {
              foundListing = parsed;
            }
          } catch {}
        }
      }

      if (foundListing) {
        setListing((prev) => ({
          ...prev,
          title: foundListing.title || prev.title,
          category: foundListing.category ? `Entire place · ${foundListing.category}` : prev.category,
          city: foundListing.city || prev.city,
          state: foundListing.state || prev.state,
          basePrice: foundListing.basePrice || prev.basePrice,
          photos: foundListing.photos || (foundListing.photoUrl ? [{ url: foundListing.photoUrl }] : []),
        }));
      } else {
        // User has no listing -> redirect to become a host
        router.push('/become-a-host');
        return;
      }
    } catch {
      router.push('/become-a-host');
      return;
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col font-sans relative">
      {/* Switching to Travelling Mode Loading Overlay */}
      {isSwitchingToTravelling && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white animate-fade-in">
          <ExperienceStaysLoader size="md" text="Switching to travelling..." />
        </div>
      )}

      {/* ================= LAYER 1: MAIN PLATFORM NAVBAR (Image 6 Parity) ================= */}
      <header className="w-full border-b border-neutral-200 bg-white sticky top-0 z-40 px-6 sm:px-12 py-3 flex items-center justify-between">
        {/* Left Brand Logo (Our Official Brand Logo - Image 1 Parity) */}
        <Link href="/" className="flex items-center group">
          <Image
            src="/images/full-logo.png"
            alt="Experience Stays"
            width={180}
            height={44}
            className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
            priority
          />
        </Link>

        {/* Center Tabs with Active Indicator (Image 6 Parity) */}
        <nav className="hidden md:flex items-center gap-8 h-full">
          <Link
            href="/hosting/listings"
            className="text-sm font-medium text-neutral-600 hover:text-black py-2 cursor-pointer transition-colors"
          >
            Today
          </Link>
          <Link
            href="/hosting/listings"
            className="text-sm font-medium text-neutral-600 hover:text-black py-2 cursor-pointer transition-colors"
          >
            Calendar
          </Link>
          <Link
            href="/hosting/listings"
            className="text-sm font-semibold text-neutral-900 relative py-2 cursor-pointer"
          >
            <span>Listings</span>
            <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-neutral-900 rounded-full" />
          </Link>
          <Link
            href="/hosting/listings"
            className="text-sm font-medium text-neutral-600 hover:text-black py-2 cursor-pointer transition-colors"
          >
            Messages
          </Link>
        </nav>

        {/* Right Header Navigation - 3 Separate Items (Image 3 Parity) */}
        <div className="flex items-center gap-2.5">
          {/* 1. "Switch to travelling" Button */}
          <button
            type="button"
            onClick={handleSwitchToTravelling}
            className="px-4 py-2 text-sm font-semibold text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 rounded-full transition-all cursor-pointer"
          >
            Switch to travelling
          </button>

          {/* 2. Standalone Profile Avatar Circle */}
          <Link
            href="/users/profile"
            className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 font-bold text-sm flex items-center justify-center transition-all hover:scale-105 active:scale-95 uppercase select-none shadow-xs"
            title="Profile"
          >
            {currentUser?.firstName
              ? currentUser.firstName.charAt(0).toUpperCase()
              : currentUser?.email
              ? currentUser.email.charAt(0).toUpperCase()
              : 'G'}
          </Link>

          {/* 3. Standalone Hamburger Menu Circle */}
          <button
            type="button"
            className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-800 transition-all hover:scale-105 active:scale-95 focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* ================= LAYER 2: SUB-HEADER (Listing editor bar - Image 6 Parity) ================= */}
      <div className="w-full bg-white border-b border-neutral-100 px-6 sm:px-12 py-3 flex items-center justify-between sticky top-[61px] z-30">
        <div className="flex items-center gap-3">
          <Link
            href="/hosting/listings"
            aria-label="Back to listings"
            className="p-1.5 rounded-full hover:bg-neutral-100 text-neutral-700 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
          </Link>
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
            Listing editor
          </h2>
        </div>

        <button
          type="button"
          aria-label="Editor settings"
          className="p-2 rounded-full hover:bg-neutral-100 text-neutral-700 transition-colors cursor-pointer"
        >
          <Settings className="w-5 h-5 stroke-[2]" />
        </button>
      </div>

      {/* ================= MAIN TWO-COLUMN LAYOUT ================= */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-0 bg-white">
        {/* ================= LEFT SIDEBAR (SETTINGS COLUMN) ================= */}
        <aside className="lg:col-span-5 xl:col-span-4 bg-white border-r border-neutral-200 flex flex-col h-full relative">
          {/* Segmented Pill Switcher (Your space vs Arrival guide) */}
          <div className="p-4 sm:p-5 border-b border-neutral-100 sticky top-[117px] bg-white z-20">
            <div className="bg-neutral-100 p-1 rounded-full flex items-center gap-1 border border-neutral-200 max-w-xs mx-auto">
              <button
                type="button"
                onClick={() => setActiveTab('space')}
                className={`flex-1 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer text-center ${
                  activeTab === 'space'
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                Your space
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('arrival')}
                className={`flex-1 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer text-center ${
                  activeTab === 'arrival'
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                Arrival guide
              </button>
            </div>
          </div>

          {/* Scrollable Settings Cards Container */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 pb-24 space-y-3.5">
            {activeTab === 'space' ? (
              /* ================= "YOUR SPACE" CARDS (Image 6 Parity) ================= */
              <>
                {/* 1. Complete steps to publish Card (Image 6 Parity) */}
                <div
                  onClick={() => setIsStepsDrawerOpen(true)}
                  className="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-400 transition-all cursor-pointer shadow-2xs flex items-center justify-between"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="relative w-9 h-9 flex items-center justify-center shrink-0">
                      <div className="w-8 h-8 rounded-xl bg-neutral-100 border border-neutral-200 flex items-center justify-center shadow-2xs">
                        <div className="w-5 h-5 rounded-full bg-[#E31C5F] text-white flex items-center justify-center shadow-xs">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      </div>
                      <div className="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-neutral-900 text-white font-bold text-[9px] flex items-center justify-center shadow">
                        2
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-neutral-900">
                        Complete steps to publish
                      </h4>
                      <p className="text-xs text-neutral-500">Required to publish</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                </div>

                {/* 2. Photo tour Card with Tasks & Room details (Image 6 Parity) */}
                <div className="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-400 transition-all cursor-pointer shadow-2xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-neutral-900">Photo tour</span>
                  </div>
                  <p className="text-xs text-neutral-500 mb-3">
                    {listing.bedrooms || 1} bedroom · {listing.beds || 1} bed · {listing.bathrooms || 1} bath
                  </p>

                  {/* Thumbnail snippet */}
                  <div className="relative aspect-16/9 rounded-xl overflow-hidden bg-neutral-50 border border-neutral-200 flex items-center justify-center mb-3">
                    {listing.photos && listing.photos.length > 0 ? (
                      <img
                        src={listing.photos[0]!.url}
                        alt="Photo tour cover"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-white p-3">
                        <svg viewBox="0 0 100 80" className="w-24 h-auto" aria-hidden="true">
                          <path d="M10 50L50 15l40 35h-8L50 24 18 50z" fill="#B84B12" />
                          <path d="M72 32v-12h8v19z" fill="#B84B12" />
                          <rect x="34" y="38" width="9" height="9" rx="2" fill="#B84B12" />
                          <rect x="47" y="38" width="9" height="9" rx="2" fill="#B84B12" />
                          <rect x="34" y="50" width="9" height="9" rx="2" fill="#B84B12" />
                          <rect x="47" y="50" width="9" height="9" rx="2" fill="#B84B12" />
                          <path d="M10 65c15 0 20-8 35-8s20 8 35 8 15-4 15-4v10H10z" fill="#0B2545" />
                        </svg>
                      </div>
                    )}
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-white/95 text-[10px] font-bold text-neutral-800 shadow-xs">
                      {listing.photos && listing.photos.length > 0 ? `${listing.photos.length} photos` : '5 photos'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-800">
                    <div className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                    <span>You have 2 tasks</span>
                  </div>
                </div>

                {/* 3. Title Card */}
                <div className="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 transition-all cursor-pointer group shadow-2xs">
                  <span className="text-xs font-semibold text-neutral-500 block mb-0.5">Title</span>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-neutral-900 truncate">
                      {listing.title}
                    </span>
                    <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 shrink-0" />
                  </div>
                </div>

                {/* 4. Property Type Card */}
                <div className="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 transition-all cursor-pointer group shadow-2xs">
                  <span className="text-xs font-semibold text-neutral-500 block mb-0.5">Property type</span>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-neutral-900">
                      {listing.category}
                    </span>
                    <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 shrink-0" />
                  </div>
                </div>

                {/* 5. Sleeping Arrangements */}
                <div className="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 transition-all cursor-pointer group shadow-2xs">
                  <span className="text-xs font-semibold text-neutral-500 block mb-0.5">
                    Sleeping arrangements
                  </span>
                  <div className="flex items-center justify-between mt-1">
                    <div className="flex items-center gap-2 text-sm text-neutral-800">
                      <Bed className="w-4 h-4 text-neutral-500" />
                      <span>Add sleeping arrangements</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 shrink-0" />
                  </div>
                </div>

                {/* 6. Pricing Card */}
                <div className="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 transition-all cursor-pointer group shadow-2xs">
                  <span className="text-xs font-semibold text-neutral-500 block mb-0.5">Pricing</span>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-neutral-900">
                      ₹{listing.basePrice.toLocaleString('en-IN')} - ₹{(listing.weekendPrice || 2237).toLocaleString('en-IN')} per night
                    </span>
                    <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 shrink-0" />
                  </div>
                </div>

                {/* 7. Discounts Card */}
                <div className="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 transition-all cursor-pointer group shadow-2xs">
                  <span className="text-xs font-semibold text-neutral-500 block mb-0.5">Discounts</span>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-neutral-900">
                      {listing.discountWeekly || 10}% weekly discount
                    </span>
                    <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 shrink-0" />
                  </div>
                </div>

                {/* 8. Booking Settings */}
                <div className="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 transition-all cursor-pointer group shadow-2xs">
                  <span className="text-xs font-semibold text-neutral-500 block mb-0.5">Booking settings</span>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-neutral-900">
                      Your first 5 bookings require approval.
                    </span>
                    <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 shrink-0" />
                  </div>
                  <div className="bg-[#FAF7F0] border border-[#EBE3D5] rounded-xl p-2.5 text-xs text-neutral-700 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Instant Book listings often get booked quicker.</span>
                  </div>
                </div>

                {/* 9. Availability */}
                <div className="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 transition-all cursor-pointer group shadow-2xs">
                  <span className="text-xs font-semibold text-neutral-500 block mb-0.5">Availability</span>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col text-sm font-semibold text-neutral-900">
                      <span>1–365 night stays</span>
                      <span className="text-xs text-neutral-500 font-normal">Same-day advance notice</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 shrink-0" />
                  </div>
                </div>

                {/* 10. Maximum Overnight Guests */}
                <div className="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 transition-all cursor-pointer group shadow-2xs">
                  <span className="text-xs font-semibold text-neutral-500 block mb-0.5">
                    Maximum overnight guests
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-neutral-900">
                      {listing.guests} guests
                    </span>
                    <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 shrink-0" />
                  </div>
                </div>

                {/* 11. Description */}
                <div className="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 transition-all cursor-pointer group shadow-2xs">
                  <span className="text-xs font-semibold text-neutral-500 block mb-0.5">Description</span>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-800 line-clamp-2">
                      {listing.description}
                    </span>
                    <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 shrink-0" />
                  </div>
                </div>

                {/* 12. Amenities */}
                <div className="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 transition-all cursor-pointer group shadow-2xs">
                  <span className="text-xs font-semibold text-neutral-500 block mb-0.5">Amenities</span>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-800 truncate">
                      {listing.amenities.slice(0, 3).join(', ')}
                      {listing.amenities.length > 3 && ` + ${listing.amenities.length - 3} more`}
                    </span>
                    <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 shrink-0" />
                  </div>
                </div>

                {/* 13. Location with Map */}
                <div className="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 transition-all cursor-pointer group shadow-2xs">
                  <span className="text-xs font-semibold text-neutral-500 block mb-0.5">Location</span>
                  <div className="h-28 w-full rounded-xl overflow-hidden relative border border-neutral-200 mb-2">
                    <iframe
                      title="Editor mini map"
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(
                        `${listing.city}, ${listing.state}, India`
                      )}&t=m&z=14&ie=UTF8&iwloc=&output=embed`}
                      className="w-full h-full border-0 pointer-events-none"
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-7 h-7 rounded-full bg-neutral-900 text-white flex items-center justify-center shadow">
                        <Home className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-neutral-800 truncate">
                      Sodala, {listing.city}, {listing.state}, India
                    </span>
                    <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 shrink-0" />
                  </div>
                </div>
              </>
            ) : (
              /* ================= "ARRIVAL GUIDE" CARDS ================= */
              <>
                <div className="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 transition-all cursor-pointer group shadow-2xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-neutral-500">Check-in</span>
                    <span className="text-sm font-semibold text-neutral-900">{listing.checkInTime}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                    <span className="text-xs font-semibold text-neutral-500">Checkout</span>
                    <span className="text-sm font-semibold text-neutral-900">{listing.checkOutTime}</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 transition-all cursor-pointer group shadow-2xs">
                  <span className="text-xs font-semibold text-neutral-500 block mb-1">Directions</span>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-600">Add details</span>
                    <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 shrink-0" />
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 transition-all cursor-pointer group shadow-2xs">
                  <span className="text-xs font-semibold text-neutral-500 block mb-1">Wifi details</span>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-600">Add details</span>
                    <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 shrink-0" />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Floating "👁 View" Pill Button (Pinned to Bottom of Left Column) */}
          <div className="absolute bottom-5 left-0 right-0 flex justify-center pointer-events-none z-20">
            <button
              type="button"
              onClick={() => setIsPreviewOpen(true)}
              className="px-5 py-2.5 rounded-full bg-neutral-900 text-white font-semibold text-xs sm:text-sm shadow-xl flex items-center gap-2 hover:bg-black transition-all cursor-pointer pointer-events-auto hover:scale-103"
            >
              <Eye className="w-4 h-4" />
              <span>View</span>
            </button>
          </div>
        </aside>

        {/* ================= RIGHT PANEL (CONTENT COLUMN - Image 6 Parity) ================= */}
        <main className="lg:col-span-7 xl:col-span-8 p-6 sm:p-10 lg:p-12 overflow-y-auto">
          {activeTab === 'space' ? (
            /* ================= PHOTO TOUR VIEW (Image 6 Parity) ================= */
            <div className="max-w-4xl mx-auto flex flex-col text-left">
              {/* Top Bar with All photos & + button */}
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
                  Photo tour
                </h2>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    className="px-4 py-2 rounded-full border border-neutral-300 font-semibold text-xs sm:text-sm text-neutral-800 hover:border-neutral-900 transition-colors cursor-pointer"
                  >
                    All photos
                  </button>
                  <button
                    type="button"
                    aria-label="Add photos"
                    className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-800 transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-sm text-neutral-500 font-normal leading-relaxed mb-6">
                Manage photos and add details. Guests will only see your tour if every room has a photo.
              </p>

              {/* Notification Banner: View your tasks */}
              <div className="mb-8 p-4 rounded-2xl bg-[#FAF9F5] border border-[#EBE7DC] shadow-2xs flex items-center justify-between cursor-pointer hover:border-neutral-400 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
                  <span className="text-sm font-semibold text-neutral-900">View your tasks</span>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              </div>

              {/* 3 Room Cards in a clean 3-column row (Image 6 Parity) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* 1. Bedroom Card (with colorful 3D isometric bed illustration) */}
                <div className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-2xs flex flex-col justify-between min-h-[220px] text-left">
                  <h4 className="text-sm font-bold text-neutral-900">Bedroom</h4>

                  {/* 3D Isometric Bed Illustration (Image 6 Parity) */}
                  <div className="my-auto py-3 flex items-center justify-center">
                    <svg viewBox="0 0 120 90" className="w-28 h-auto select-none" aria-hidden="true">
                      {/* Bed shadow */}
                      <ellipse cx="60" cy="65" rx="45" ry="15" fill="#000000" opacity="0.06" />
                      {/* Wooden Bed Frame */}
                      <path d="M25 45 L60 25 L95 45 L60 65 Z" fill="#D49B6A" />
                      <path d="M25 45 L25 55 L60 75 L60 65 Z" fill="#A76E43" />
                      <path d="M60 65 L60 75 L95 55 L95 45 Z" fill="#8C5832" />
                      {/* Headboard */}
                      <path d="M55 22 L65 16 L98 35 L98 47 L65 28 Z" fill="#B87D4D" />
                      {/* Mattress */}
                      <path d="M28 43 L60 25 L92 43 L60 61 Z" fill="#FFFFFF" />
                      <path d="M28 43 L28 49 L60 67 L60 61 Z" fill="#E8E8E8" />
                      <path d="M60 61 L60 67 L92 49 L92 43 Z" fill="#D6D6D6" />
                      {/* Blue Pillow & Orange Pillow */}
                      <path d="M60 28 L72 21 L82 27 L70 34 Z" fill="#3A86C8" />
                      <path d="M48 35 L60 28 L70 34 L58 41 Z" fill="#FF7043" />
                      {/* Folded Orange Quilt / Blanket */}
                      <path d="M35 48 L60 34 L85 48 L60 63 Z" fill="#FFA726" />
                      <path d="M35 48 L35 52 L60 67 L60 63 Z" fill="#FB8C00" />
                    </svg>
                  </div>

                  <button
                    type="button"
                    className="text-xs font-semibold text-neutral-900 underline hover:text-black cursor-pointer text-left"
                  >
                    Add photos
                  </button>
                </div>

                {/* 2. Full Bathroom Card (with colorful 3D isometric bathtub illustration) */}
                <div className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-2xs flex flex-col justify-between min-h-[220px] text-left">
                  <h4 className="text-sm font-bold text-neutral-900">Full bathroom</h4>

                  {/* 3D Isometric Bathtub Illustration (Image 6 Parity) */}
                  <div className="my-auto py-3 flex items-center justify-center">
                    <svg viewBox="0 0 120 90" className="w-28 h-auto select-none" aria-hidden="true">
                      {/* Green Bath Mat */}
                      <path d="M30 65 L55 50 L75 62 L50 77 Z" fill="#388E3C" />
                      <path d="M32 66 L55 52 L73 63 L50 75 Z" fill="#4CAF50" />
                      {/* Tub Shadow */}
                      <ellipse cx="65" cy="55" rx="35" ry="14" fill="#000000" opacity="0.06" />
                      {/* White Oval Tub Outer */}
                      <path d="M40 40 C40 32 55 25 75 30 C95 35 100 48 90 58 C80 68 50 68 40 55 Z" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="1.5" />
                      {/* Water inside tub */}
                      <path d="M46 41 C46 35 58 30 74 34 C88 38 92 48 84 54 C76 60 54 60 46 51 Z" fill="#4DD0E1" />
                      {/* Chrome Shower Fixture & Faucet */}
                      <path d="M88 22 L88 45" stroke="#78909C" strokeWidth="2.5" strokeLinecap="round" />
                      <path d="M88 22 C88 18 80 18 80 23" fill="none" stroke="#78909C" strokeWidth="2.5" strokeLinecap="round" />
                      <circle cx="80" cy="24" r="2.5" fill="#B0BEC5" />
                    </svg>
                  </div>

                  <button
                    type="button"
                    className="text-xs font-semibold text-neutral-900 underline hover:text-black cursor-pointer text-left"
                  >
                    Add photos
                  </button>
                </div>

                {/* 3. Additional Photos Card (with House Wave illustration - Image 6 Parity) */}
                <div className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-2xs flex flex-col justify-between min-h-[220px] text-left">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-neutral-900">Additional photos</h4>
                    <span className="text-[11px] font-semibold text-neutral-500">
                      {listing.photos && listing.photos.length > 0 ? `${listing.photos.length} photos` : '5 photos'}
                    </span>
                  </div>

                  {/* House Wave Illustration */}
                  <div className="my-auto py-2 flex items-center justify-center">
                    <svg viewBox="0 0 100 80" className="w-24 h-auto select-none" aria-hidden="true">
                      <path d="M10 50L50 15l40 35h-8L50 24 18 50z" fill="#B84B12" />
                      <path d="M72 32v-12h8v19z" fill="#B84B12" />
                      <rect x="34" y="38" width="9" height="9" rx="2" fill="#B84B12" />
                      <rect x="47" y="38" width="9" height="9" rx="2" fill="#B84B12" />
                      <rect x="34" y="50" width="9" height="9" rx="2" fill="#B84B12" />
                      <rect x="47" y="50" width="9" height="9" rx="2" fill="#B84B12" />
                      <path d="M10 65c15 0 20-8 35-8s20 8 35 8 15-4 15-4v10H10z" fill="#0B2545" />
                    </svg>
                  </div>

                  <button
                    type="button"
                    className="text-xs font-semibold text-neutral-900 underline hover:text-black cursor-pointer text-left"
                  >
                    Add photos
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* ================= ARRIVAL GUIDE VIEW ================= */
            <div className="max-w-2xl mx-auto flex flex-col text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-8">
                Check-in & checkout
              </h2>

              <div className="mb-8">
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">Check-in window</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-neutral-600 block mb-1.5">
                      Start time
                    </label>
                    <select
                      value={listing.checkInTime}
                      onChange={(e) => setListing({ ...listing, checkInTime: e.target.value })}
                      className="w-full p-3.5 rounded-2xl border border-neutral-300 bg-white font-medium text-sm text-neutral-900 focus:outline-none focus:border-neutral-900 cursor-pointer"
                    >
                      <option value="2:00 pm">2:00 pm</option>
                      <option value="3:00 pm">3:00 pm</option>
                      <option value="4:00 pm">4:00 pm</option>
                      <option value="5:00 pm">5:00 pm</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-neutral-600 block mb-1.5">
                      End time
                    </label>
                    <select className="w-full p-3.5 rounded-2xl border border-neutral-300 bg-white font-medium text-sm text-neutral-900 focus:outline-none focus:border-neutral-900 cursor-pointer">
                      <option value="Flexible">Flexible</option>
                      <option value="8:00 pm">8:00 pm</option>
                      <option value="10:00 pm">10:00 pm</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="mb-10">
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">Checkout</h3>
                <div className="max-w-xs">
                  <label className="text-xs font-semibold text-neutral-600 block mb-1.5">
                    Time
                  </label>
                  <select
                    value={listing.checkOutTime}
                    onChange={(e) => setListing({ ...listing, checkOutTime: e.target.value })}
                    className="w-full p-3.5 rounded-2xl border border-neutral-300 bg-white font-medium text-sm text-neutral-900 focus:outline-none focus:border-neutral-900 cursor-pointer"
                  >
                    <option value="10:00 am">10:00 am</option>
                    <option value="11:00 am">11:00 am</option>
                    <option value="12:00 pm">12:00 pm (Noon)</option>
                  </select>
                </div>
              </div>

              <div className="pt-6 border-t border-neutral-200 flex justify-end">
                <button
                  type="button"
                  onClick={() => alert('Arrival guide settings saved successfully!')}
                  className="px-7 py-3 rounded-xl bg-neutral-900 text-white font-semibold text-sm hover:bg-black transition-colors cursor-pointer"
                >
                  Save
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Steps to Publish Drawer (Clicking "Complete steps to publish" opens this) */}
      <StepsToPublishDrawer
        isOpen={isStepsDrawerOpen}
        onClose={() => setIsStepsDrawerOpen(false)}
        listingTitle={listing.title}
        isPhoneConfirmed={isPhoneConfirmed}
        isIdentityVerified={isIdentityVerified}
        onStartPhoneConfirmation={() => setIsPhoneModalOpen(true)}
        onStartIdentityVerification={() => setIsIdentityModalOpen(true)}
      />

      {/* Phone Confirmation Modal */}
      <PhoneConfirmationModal
        isOpen={isPhoneModalOpen}
        onClose={() => setIsPhoneModalOpen(false)}
        onSuccess={(phone) => {
          setIsPhoneConfirmed(true);
          try {
            const userKey = currentUser?.id || currentUser?.email || currentUser?.phone;
            const phoneKey = userKey
              ? `experience_stays_host_phone_confirmed_${userKey}`
              : 'experience_stays_host_phone_confirmed';
            const phoneNumKey = userKey
              ? `experience_stays_host_phone_number_${userKey}`
              : 'experience_stays_host_phone_number';
            localStorage.setItem(phoneKey, 'true');
            localStorage.setItem(phoneNumKey, phone);
          } catch {}
        }}
      />

      {/* Identity Verification Modal */}
      <IdentityVerificationModal
        isOpen={isIdentityModalOpen}
        onClose={() => setIsIdentityModalOpen(false)}
        onSuccess={() => {
          setIsIdentityVerified(true);
          try {
            const userKey = currentUser?.id || currentUser?.email || currentUser?.phone;
            const idKey = userKey
              ? `experience_stays_host_identity_verified_${userKey}`
              : 'experience_stays_host_identity_verified';
            localStorage.setItem(idKey, 'true');
          } catch {}
        }}
      />

      {/* Guest Preview Modal */}
      <ListingPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        listing={{
          title: listing.title,
          category: listing.category,
          city: listing.city,
          state: listing.state,
          checkInTime: listing.checkInTime,
          checkOutTime: listing.checkOutTime,
          photos: listing.photos,
        }}
      />
    </div>
  );
}
