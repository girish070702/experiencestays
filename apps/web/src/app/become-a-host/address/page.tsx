'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { WizardHeader } from '../../../components/wizard/WizardHeader';
import { AddressModal } from '../../../components/wizard/AddressModal';
import { ExperienceStaysLoader } from '../../../components/common/ExperienceStaysLoader';
import { BecomeAHostHeroShowcase } from '../../../components/host/BecomeAHostHeroShowcase';
import { getValidAccessToken, refreshAccessToken } from '@/lib/auth-session';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import { Search } from 'lucide-react';
import {
  generateListingId,
  getDraftStorageKey,
  saveListingDraft,
  initialDraftState,
} from '../../../components/wizard/wizard-types';

export default function BecomeAHostAddressPage() {
  const router = useRouter();
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState('');

  // Authentication & Existing Host Guard
  useEffect(() => {
    let isCurrent = true;
    const checkHostStatus = async () => {
      let token = await getValidAccessToken({ allowRefreshWithoutHint: true });
      const storedUser = localStorage.getItem('currentUser');
      if (!storedUser || !token) {
        router.replace('/login?redirect_url=/become-a-host/address');
        return;
      }

      const isAddingNew =
        typeof window !== 'undefined' &&
        new URLSearchParams(window.location.search).get('new') === '1';

      if (!isAddingNew) {
        try {
          const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
          let res = await fetch(`${apiUrl}/host-applications/my-listings`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (res.status === 401) {
            const freshToken = await refreshAccessToken({ force: true });
            if (freshToken) {
              token = freshToken;
              res = await fetch(`${apiUrl}/host-applications/my-listings`, {
                headers: { Authorization: `Bearer ${freshToken}` },
              });
            }
          }
          if (res.ok) {
            const json = await res.json().catch(() => ({}));
            if (Array.isArray(json?.data) && json.data.length > 0) {
              router.replace('/hosting/listings');
              return;
            }
          }
        } catch {
          // Proceed to wizard if check fails
        }
      }

      if (isCurrent) {
        setIsAuthChecking(false);
      }
    };

    checkHostStatus();
    return () => {
      isCurrent = false;
    };
  }, [router]);

  if (isAuthChecking) {
    return <ExperienceStaysLoader size="lg" fullScreen text="Verifying session..." />;
  }

  const handleSelectAddress = (addr: {
    formattedAddress: string;
    city: string;
    state: string;
    postalCode: string;
  }) => {
    setSelectedAddress(addr.formattedAddress);

    // 1. Generate 19-digit Listing ID matching Airbnb format (e.g. 1828119971637431223)
    const newListingId = generateListingId();

    // 2. Persist new Draft in localStorage with address details
    saveListingDraft(newListingId, {
      ...initialDraftState,
      listingId: newListingId,
      address: addr,
    });

    // Verify draft was persisted before navigating
    try {
      const persisted = localStorage.getItem(getDraftStorageKey(newListingId));
      if (!persisted) {
        void showAppAlert({
          variant: 'error',
          title: 'Storage unavailable',
          message: 'Unable to save your listing draft. Please enable browser storage and try again.',
        });
        return;
      }
    } catch {
      void showAppAlert({
        variant: 'error',
        title: 'Storage unavailable',
        message: 'Unable to save your listing draft. Please enable browser storage and try again.',
      });
      return;
    }

    // 3. Seamlessly transition to Step 2 with the dynamic listing route (Image 2 Parity)
    router.push(`/become-a-host/${newListingId}/about-your-place`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 pb-12">
      <WizardHeader />

      <main className="flex-1 w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col items-center max-w-6xl xl:max-w-7xl">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center animate-fade-in">
          <div className="max-w-xl">
            <h1 className="text-4xl sm:text-5xl md:text-[54px] font-bold text-[#222222] tracking-tight leading-[1.12]">
              Set up your <br />
              Experience Stays listing
            </h1>
            <p className="mt-3.5 text-[#717171] text-base sm:text-lg font-normal leading-relaxed max-w-md">
              It&apos;s easy to create a great listing &ndash; let&apos;s start with your address.
            </p>

            {/* Address Search Pill */}
            <div className="mt-8 max-w-md w-full">
              <button
                type="button"
                onClick={() => setIsAddressModalOpen(true)}
                className="w-full px-5 py-3.5 rounded-full border border-neutral-300 hover:border-neutral-800 bg-white shadow-xs flex items-center gap-3 transition-colors text-left group cursor-pointer"
              >
                <Search className="w-4 h-4 text-neutral-500 shrink-0" strokeWidth={2.2} />
                <span
                  className={`text-[15px] sm:text-base font-normal truncate ${
                    selectedAddress ? 'text-neutral-900 font-medium' : 'text-neutral-500'
                  }`}
                >
                  {selectedAddress || 'Enter your address'}
                </span>
              </button>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-[#717171]">
              Not listing a home? Host an{' '}
              <span className="underline underline-offset-2 font-medium cursor-pointer text-neutral-800 hover:text-black">
                experience or service
              </span>
              .
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl border border-neutral-100 relative bg-neutral-100 w-full h-[480px] sm:h-[520px] md:h-[550px] lg:h-[570px]">
            <BecomeAHostHeroShowcase />
          </div>
        </div>
      </main>

      {/* Address Search & Confirmation Modal */}
      <AddressModal
        isOpen={isAddressModalOpen}
        onClose={() => setIsAddressModalOpen(false)}
        onSelectAddress={handleSelectAddress}
      />
    </div>
  );
}
