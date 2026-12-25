'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Phone, Plus, LayoutGrid, Menu, ArrowRight, Check } from 'lucide-react';
import { StepsToPublishDrawer } from '@/components/hosting/StepsToPublishDrawer';
import { PhoneConfirmationModal } from '@/components/hosting/PhoneConfirmationModal';
import { IdentityVerificationModal } from '@/components/hosting/IdentityVerificationModal';
import {
  getValidAccessToken,
  logoutSession,
  refreshAccessToken,
} from '@/lib/auth-session';
import { ExperienceStaysLoader } from '@/components/common/ExperienceStaysLoader';

interface SavedListing {
  id: string;
  title: string;
  category: string;
  city: string;
  state: string;
  photoUrl?: string;
  basePrice?: number;
  status: string;
  rejectionReason?: string | null;
  createdAt: string;
}

/**
 * Host Listings Dashboard Page (Image 12 Parity)
 * Rendered after listing creation, providing management view of host properties.
 */
export default function HostListingsPage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [listing, setListing] = useState<SavedListing | null>(null);
  const [listings, setListings] = useState<SavedListing[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState<boolean>(false);
  const [isIdentityModalOpen, setIsIdentityModalOpen] = useState<boolean>(false);
  const [isPhoneConfirmed, setIsPhoneConfirmed] = useState<boolean>(false);
  const [isIdentityVerified, setIsIdentityVerified] = useState<boolean>(false);
  const [isSwitchingToTravelling, setIsSwitchingToTravelling] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setIsMenuOpen(false);
    await logoutSession();
    router.push('/explore');
  };

  const handleSwitchToTravelling = () => {
    setIsSwitchingToTravelling(true);
    setTimeout(() => {
      router.push('/explore');
    }, 1200);
  };

  useEffect(() => {
    let isCancelled = false;

    const bootstrapHostListings = async () => {
      // 1. Restore 7-day rolling session silently before redirecting to login
      let token = await getValidAccessToken({ allowRefreshWithoutHint: true });
      if (isCancelled) return;

      let user: any = null;
      try {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser && token) {
          user = JSON.parse(storedUser);
          setCurrentUser(user);
        } else {
          router.push('/login?redirect_url=/hosting/listings');
          return;
        }
      } catch {
        router.push('/login?redirect_url=/hosting/listings');
        return;
      }

      const userKey = user?.id || user?.email || user?.phone;

      // Check user-scoped verification status from storage (never leak across accounts)
      try {
        const phoneKey = userKey
          ? `experience_stays_host_phone_confirmed_${userKey}`
          : 'experience_stays_host_phone_confirmed';

        const phoneSaved = localStorage.getItem(phoneKey);
        if (Boolean(user?.isPhoneVerified) || phoneSaved === 'true') {
          setIsPhoneConfirmed(true);
        }
        if (Boolean((user as { isIdentityVerified?: boolean } | null)?.isIdentityVerified)) {
          setIsIdentityVerified(true);
        }
      } catch {
        // Ignore storage errors
      }

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

      // Sync live verification status from backend DB (/api/v1/auth/me)
      fetch(`${apiUrl}/auth/me`, {
        credentials: 'include',
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((json) => {
          const liveUser = json?.data;
          if (liveUser?.isPhoneVerified) setIsPhoneConfirmed(true);
          if (liveUser?.isIdentityVerified) setIsIdentityVerified(true);
        })
        .catch(() => {
          // Ignore network errors
        });

      // 2. Strict User-Scoped Listing Isolation: Load all cached listings for this user
      try {
        const userListingsKey = userKey ? `experience_stays_created_listings_${userKey}` : null;
        const userListingKey = userKey ? `experience_stays_created_listing_${userKey}` : null;
        const cachedListJson = userListingsKey ? localStorage.getItem(userListingsKey) : null;
        const userListingJson = userListingKey ? localStorage.getItem(userListingKey) : null;

        if (cachedListJson) {
          const parsedList = JSON.parse(cachedListJson);
          if (Array.isArray(parsedList) && parsedList.length > 0) {
            setListings(parsedList);
            setListing(parsedList[0]);
          }
        } else {
          let foundListing: SavedListing | null = null;
          if (userListingJson) {
            foundListing = JSON.parse(userListingJson);
          } else {
            // Fallback: check global storage ONLY if it belongs to this exact user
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
            setListing(foundListing);
            setListings([foundListing]);
          }
        }
      } catch {
        // Ignore local fallback errors
      }

      // 3. Hydrate live listings & approval statuses from Backend API
      try {
        const doFetch = (bearer: string | null) =>
          fetch(`${apiUrl}/host-applications/my-listings`, {
            credentials: 'include',
            headers: bearer ? { Authorization: `Bearer ${bearer}` } : {},
          });

        let res = await doFetch(token);
        if (res.status === 401) {
          token = await refreshAccessToken({ force: true });
          if (token) {
            res = await doFetch(token);
          }
        }
        const json = res.ok ? await res.json().catch(() => null) : null;
        const rows = Array.isArray(json?.data) ? json.data : [];
        if (rows.length > 0) {
          const mapped: SavedListing[] = rows.map((r: any) => ({
            id: r.id,
            title: r.propertyTitle,
            category: r.category,
            city: r.city,
            state: r.state,
            photoUrl: (() => {
              const raw =
                r.photos?.find((p: any) => p?.isCover)?.url ||
                (typeof r.photos?.[0] === 'string' ? r.photos[0] : r.photos?.[0]?.url);
              if (!raw) return undefined;
              const apiOrigin = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1').replace(/\/api\/v1\/?$/, '');
              return raw.startsWith('/') ? `${apiOrigin}${raw}` : raw;
            })(),
            basePrice: Math.round(r.basePriceRupees || (Number(r.basePricePaise) || 0) / 100),
            status: r.status,
            rejectionReason: r.rejectionReason,
            createdAt: r.createdAt,
          }));
          setListings(mapped);
          setListing(mapped[0] ?? null);
          if (userKey) {
            localStorage.setItem(`experience_stays_created_listings_${userKey}`, JSON.stringify(mapped));
            localStorage.setItem(`experience_stays_created_listing_${userKey}`, JSON.stringify(mapped[0]));
          }
        } else if (
          !localStorage.getItem(userKey ? `experience_stays_created_listing_${userKey}` : 'experience_stays_created_listing') &&
          !localStorage.getItem('experience_stays_created_listing')
        ) {
          router.push('/become-a-host');
        }
      } catch {
        // Ignore network errors and keep local fallback
      }
    };

    bootstrapHostListings();
    return () => {
      isCancelled = true;
    };
  }, [router]);

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col font-sans relative">
      {/* Switching to Travelling Mode Loading Overlay */}
      {isSwitchingToTravelling && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white animate-fade-in">
          <ExperienceStaysLoader size="md" text="Switching to travelling..." />
        </div>
      )}

      {/* Top Navigation Bar (Image 12 Parity) */}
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

        {/* Center Tabs with Active Indicator (Image 12 Parity) */}
        <nav className="hidden md:flex items-center gap-8 h-full">
          <button
            type="button"
            className="text-sm font-medium text-neutral-600 hover:text-black py-2 cursor-pointer transition-colors"
          >
            Today
          </button>
          <button
            type="button"
            className="text-sm font-medium text-neutral-600 hover:text-black py-2 cursor-pointer transition-colors"
          >
            Calendar
          </button>
          <button
            type="button"
            className="text-sm font-semibold text-neutral-900 relative py-2 cursor-pointer"
          >
            <span>Listings</span>
            <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-neutral-900 rounded-full" />
          </button>
          <button
            type="button"
            className="text-sm font-medium text-neutral-600 hover:text-black py-2 cursor-pointer transition-colors"
          >
            Messages
          </button>
        </nav>

        {/* Right Header Navigation - 3 Separate Items (Image 3 Parity) */}
        <div className="flex items-center gap-2.5">
          {/* 1. "Switch to travelling" Link */}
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
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-800 transition-all hover:scale-105 active:scale-95 focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <Menu className="w-4 h-4" />
            </button>

            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl border border-neutral-200 shadow-lg py-2 z-50">
                <Link
                  href="/hosting/listings"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2.5 text-sm font-medium text-neutral-900 hover:bg-neutral-50 transition-colors"
                >
                  Listings
                </Link>
                <Link
                  href="/become-a-host"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2.5 text-sm font-medium text-neutral-900 hover:bg-neutral-50 transition-colors"
                >
                  Create a new listing
                </Link>
                <Link
                  href="/users/profile"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2.5 text-sm font-medium text-neutral-900 hover:bg-neutral-50 transition-colors"
                >
                  Account
                </Link>
                <div className="my-1.5 border-t border-neutral-100" />
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    handleSwitchToTravelling();
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  Switch to travelling
                </button>
                <Link
                  href="/help"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2.5 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors"
                >
                  Help Centre
                </Link>
                <div className="my-1.5 border-t border-neutral-100" />
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 sm:px-12 py-8 flex flex-col">
        {/* Top Notification Banner: Matching Image 7 & 9 Parity */}
        {currentUser && !isIdentityVerified && (
          <div
            onClick={() => setIsDrawerOpen(true)}
            className="w-fit mx-auto mb-10 px-4 py-2.5 rounded-2xl bg-white border border-neutral-200 shadow-2xs hover:shadow-sm flex items-center gap-3.5 transition-all cursor-pointer select-none"
          >
            {!isPhoneConfirmed ? (
              /* Phone number confirmation banner (Image 7 & 9 Parity) */
              <>
                <div className="w-10 h-10 rounded-2xl bg-[#ECE7DC] text-[#484848] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#484848] stroke-[2.2]" />
                </div>
                <div className="flex flex-col text-left">
                  <h4 className="text-[13px] sm:text-sm font-bold text-neutral-900 leading-tight">
                    Confirm your phone number
                  </h4>
                  <p className="text-[11px] text-neutral-500 font-normal mt-0.5">
                    Required to publish
                  </p>
                </div>
              </>
            ) : (
              /* Image 2 Parity: Verify your identity banner */
              <>
                <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
                  <div className="w-9 h-9 rounded-xl bg-neutral-100 border border-neutral-200 flex items-center justify-center shadow-2xs">
                    <div className="w-5 h-5 rounded-full bg-[#E31C5F] text-white flex items-center justify-center shadow-xs">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  </div>
                  {/* Black notification circle badge "2" */}
                  <div className="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-neutral-900 text-white font-bold text-[9px] flex items-center justify-center shadow">
                    2
                  </div>
                </div>
                <div className="flex flex-col text-left">
                  <h4 className="text-[13px] sm:text-sm font-bold text-neutral-900 leading-tight">
                    Verify your identity
                  </h4>
                  <p className="text-[11px] text-neutral-500 font-normal mt-0.5">
                    Required to publish
                  </p>
                </div>
              </>
            )}
          </div>
        )}

        {/* Section Heading & Action Icons (Image 7 Parity) */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl sm:text-[28px] font-bold text-neutral-900 tracking-tight">
            {listings.length > 1 ? 'Your listings' : 'Your listing'}
          </h1>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode((prev) => (prev === 'grid' ? 'list' : 'grid'))}
              aria-label={viewMode === 'grid' ? 'Switch to list layout' : 'Switch to grid layout'}
              className="w-9 h-9 rounded-full border border-neutral-300 hover:border-neutral-900 flex items-center justify-center text-neutral-700 transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4 text-neutral-700">
                <rect x="2" y="3" width="12" height="4" rx="1" />
                <rect x="2" y="9" width="12" height="4" rx="1" />
              </svg>
            </button>
            <Link
              href="/become-a-host/address?new=1"
              aria-label="Create new listing"
              className="w-9 h-9 rounded-full border border-neutral-300 hover:border-neutral-900 flex items-center justify-center text-neutral-700 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Listing Cards Grid */}
        <div className={`grid gap-6 ${viewMode === 'list' ? 'grid-cols-1 max-w-2xl' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
          {listings.map((item) => {
            const isApproved = item.status === 'APPROVED';
            const isRejected = item.status === 'REJECTED';
            const dotClass = isApproved ? 'bg-emerald-500' : isRejected ? 'bg-rose-600' : 'bg-amber-500';
            const badgeText = isApproved
              ? 'Approved • Live'
              : isRejected
                ? 'Rejected'
                : 'Pending review';
            return (
              <Link
                key={item.id}
                href={`/hosting/listings/${item.id}/editor`}
                className="block w-full rounded-3xl overflow-hidden group cursor-pointer text-left"
              >
                <div className="relative aspect-[4/3] w-full min-h-[220px] rounded-3xl overflow-hidden bg-white border border-neutral-200 flex items-center justify-center">
                  {item.photoUrl ? (
                    <img
                      src={item.photoUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-white p-6 sm:p-8">
                      <svg viewBox="0 0 100 80" className="w-44 h-auto select-none" aria-hidden="true">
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

                  <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm text-xs font-semibold text-neutral-900 select-none">
                    <div className={`w-2 h-2 rounded-full ${dotClass}`} />
                    <span>{badgeText}</span>
                  </div>
                </div>

                <div className="mt-3">
                  <h3 className="text-sm font-semibold text-neutral-900 group-hover:underline">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    {item.category || 'Home'} in {item.city || 'Jaipur'}, India
                    {item.basePrice ? ` • ₹${item.basePrice.toLocaleString('en-IN')}/night` : ''}
                  </p>
                  {isRejected && item.rejectionReason && (
                    <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-2.5 py-1.5 mt-2">
                      {item.rejectionReason.includes('AI-generated')
                        ? 'Rejected By System Due to Ai Generation Detected'
                        : `Reason: ${item.rejectionReason}`}
                    </p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      {/* Steps to Publish Sliding Drawer (Images 1 & 3 Parity) */}
      <StepsToPublishDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        listingTitle={listing?.title || 'yejsnsa nasb nas kjbfj'}
        isPhoneConfirmed={isPhoneConfirmed}
        isIdentityVerified={isIdentityVerified}
        onStartPhoneConfirmation={() => setIsPhoneModalOpen(true)}
        onStartIdentityVerification={() => setIsIdentityModalOpen(true)}
      />

      {/* Phone Number Confirmation Modal (Image 2 + OTP Parity) */}
      <PhoneConfirmationModal
        isOpen={isPhoneModalOpen}
        onClose={() => setIsPhoneModalOpen(false)}
        onSuccess={async (phone, otp) => {
          const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
          const token = await getValidAccessToken({ allowRefreshWithoutHint: true });
          if (!token) {
            throw new Error('Please sign in again to verify your phone number.');
          }
          const res = await fetch(`${apiUrl}/users/profile/verify-phone`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            credentials: 'include',
            body: JSON.stringify({ phone, otp }),
          });
          if (!res.ok) {
            const json = await res.json().catch(() => null);
            throw new Error(json?.message || 'Invalid or expired verification code.');
          }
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
          } catch {
            // Ignore
          }
        }}
      />

      {/* Identity Verification Modal (Images 5-12 Parity) */}
      <IdentityVerificationModal
        isOpen={isIdentityModalOpen}
        onClose={() => setIsIdentityModalOpen(false)}
        onSuccess={() => {
          setIsIdentityModalOpen(false);
        }}
      />
    </div>
  );
}
