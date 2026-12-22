'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { WizardHeader } from '../../../../components/wizard/WizardHeader';
import { WizardFooter } from '../../../../components/wizard/WizardFooter';
import { getValidAccessToken, refreshAccessToken } from '@/lib/auth-session';
import { WizardStepRenderer } from '../../../../components/wizard/WizardStepRenderer';
import { CelebrationModal } from '../../../../components/wizard/CelebrationModal';
import { SimilarListingsModal } from '../../../../components/wizard/SimilarListingsModal';
import { AddressModal } from '../../../../components/wizard/AddressModal';
import { ExperienceStaysLoader } from '../../../../components/common/ExperienceStaysLoader';
import { fetchPlatformControls } from '@/components/hosting/listing-editor.api';
import {
  WIZARD_STEPS,
  HostListingDraft,
  loadListingDraft,
  saveListingDraft,
  removeListingDraft,
} from '../../../../components/wizard/wizard-types';

export default function BecomeAHostDynamicStepPage({
  params,
}: {
  params: { listingId: string; step: string };
}) {
  const router = useRouter();
  const pathParams = useParams();

  const listingId = params?.listingId || (pathParams?.listingId as string);
  const stepSlug = params?.step || (pathParams?.step as string);

  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [instantBookEnabled, setInstantBookEnabled] = useState(true);
  const [draft, setDraft] = useState<HostListingDraft | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Modals
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [isSimilarModalOpen, setIsSimilarModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [celebrationData, setCelebrationData] = useState<{
    isOpen: boolean;
    applicationNumber: string;
  }>({
    isOpen: false,
    applicationNumber: '',
  });

  // Find step configuration
  const currentStepConfig = WIZARD_STEPS.find((s) => s.slug === stepSlug);
  const currentStepNumber = currentStepConfig ? currentStepConfig.stepNumber : 2;

  // 1. Authentication Guard (restores 7-day rolling cookie session seamlessly)
  useEffect(() => {
    let isCancelled = false;
    const verifySession = async () => {
      const token = await getValidAccessToken({ allowRefreshWithoutHint: true });
      if (isCancelled) return;
      const storedUser = localStorage.getItem('currentUser');
      if (!storedUser || !token) {
        router.replace(`/login?redirect_url=/become-a-host/${listingId}/${stepSlug}`);
        return;
      }
      setIsAuthChecking(false);
    };
    verifySession();
    return () => {
      isCancelled = true;
    };
  }, [router, listingId, stepSlug]);

  // 2. Draft Data Loader
  useEffect(() => {
    if (isAuthChecking) return;

    if (!listingId) {
      router.replace('/become-a-host/address');
      return;
    }

    const savedDraft = loadListingDraft(listingId);
    if (!savedDraft) {
      // If draft does not exist in storage, redirect to start
      router.replace('/become-a-host/address');
      return;
    }

    setDraft(savedDraft);
  }, [isAuthChecking, listingId, router]);

  useEffect(() => {
    fetchPlatformControls().then((controls) => {
      setInstantBookEnabled(controls.instantBookEnabled);
      if (!controls.instantBookEnabled) {
        setDraft((prev) => (prev && prev.bookingType === 'INSTANT' ? { ...prev, bookingType: 'REQUEST' } : prev));
      }
    });
  }, []);

  // 3. Step Validation Guard
  useEffect(() => {
    if (!currentStepConfig && listingId) {
      router.replace(`/become-a-host/${listingId}/about-your-place`);
    }
  }, [currentStepConfig, listingId, router]);

  if (isAuthChecking || !draft || !currentStepConfig) {
    return <ExperienceStaysLoader size="lg" fullScreen text="Loading listing draft..." />;
  }

  const updateDraft = (updates: Partial<HostListingDraft>) => {
    setDraft((prev) => {
      if (!prev) return null;
      const next = { ...prev, ...updates };
      saveListingDraft(listingId, next);
      return next;
    });
  };

  const isCurrentStepValid = (): boolean => {
    switch (currentStepNumber) {
      case 2:
        return true; // Intro screen: Tell us about your place (Image 1 Parity)
      case 3:
        return Boolean(draft.category); // Category Selection
      case 4:
        return Boolean(draft.placeType); // Place Type (Image 2 Parity)
      case 5:
        return Boolean(draft.address.formattedAddress); // Location Pin (Image 2 Parity)
      case 6:
        return true; // Location Visibility (Image 4 Parity)
      case 7:
        return draft.capacity.guests >= 1 && draft.capacity.beds >= 1; // Floor plan (Image 1 Parity)
      case 8:
        return true; // Make your place stand out (Phase 2 Video Intro - Image 2 Parity)
      case 9:
        return draft.amenities.length >= 1;
      case 10:
        return draft.photos.length >= 5;
      case 11:
        return draft.title.trim().length >= 5;
      case 12:
        return draft.highlights.length >= 1;
      case 13:
        return draft.description.trim().length >= 10 && (draft.seoKeywords || []).length >= 1;
      case 14:
        return true;
      case 15:
        return Boolean(draft.bookingType);
      case 16:
        return draft.basePrice > 0;
      case 17:
        return true;
      case 18:
        return true;
      case 19: {
        const resParts = draft.residentialAddress.split('; ').map((p) => p.trim());
        const hasStreet = Boolean(resParts[1]);
        const hasCity = Boolean(resParts[4]);
        const hasState = Boolean(resParts[5]);
        const hasPin = /^\d{6}$/.test(resParts[6] || '');
        return (
          hasStreet &&
          hasCity &&
          hasState &&
          hasPin &&
          Boolean(draft.applicant.name.trim()) &&
          Boolean(draft.applicant.email.trim()) &&
          draft.applicant.phone.length === 10 &&
          ((draft.applicant as any).alternatePhone || '').length === 10
        );
      }
      default:
        return true;
    }
  };

  const handleNext = () => {
    // Save draft state
    saveListingDraft(listingId, draft);

    if (currentStepNumber < WIZARD_STEPS.length) {
      const nextStepConfig = WIZARD_STEPS.find(
        (s) => s.stepNumber === currentStepNumber + 1
      );
      if (nextStepConfig) {
        router.push(`/become-a-host/${listingId}/${nextStepConfig.slug}`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      setIsConfirmModalOpen(true);
    }
  };

  const handleBack = () => {
    // Save draft state
    saveListingDraft(listingId, draft);

    if (currentStepNumber === 2) {
      // Step 2 goes back to Address step
      router.push('/become-a-host/address');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const prevStepConfig = WIZARD_STEPS.find(
      (s) => s.stepNumber === currentStepNumber - 1
    );
    if (prevStepConfig) {
      router.push(`/become-a-host/${listingId}/${prevStepConfig.slug}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    let parsedResidentialAddress: any = draft.residentialAddress;
    if (typeof draft.residentialAddress === 'string') {
      const parts = draft.residentialAddress.split('; ').map((p) => p.trim());
      const streetAddress = parts[1] || '';
      const city = parts[4] || '';
      const state = parts[5] || '';
      const pinCode = parts[6] || '';
      if (!streetAddress || !city || !state || !/^\d{6}$/.test(pinCode)) {
        setSubmitError(
          'Please complete your residential street address, city, state, and 6-digit PIN code.',
        );
        setIsSubmitting(false);
        return;
      }
      parsedResidentialAddress = {
        country: 'India',
        ...(parts[0] ? { flatHouse: parts[0] } : {}),
        streetAddress,
        ...(parts[2] ? { landmark: parts[2] } : {}),
        ...(parts[3] ? { districtLocality: parts[3] } : {}),
        city,
        state,
        pinCode,
      };
    }

    const payload = {
      category: draft.category,
      placeType: draft.placeType,
      propertyTitle: draft.title,
      propertyDescription: draft.description,
      highlights: draft.highlights,
      seoKeywords: draft.seoKeywords,
      formattedAddress: draft.address.formattedAddress,
      city: draft.address.city,
      state: draft.address.state,
      country: 'India',
      postalCode: draft.address.postalCode,
      isPreciseLocation: draft.isPreciseLocation,
      hasBedroomLock: draft.hasBedroomLock,
      guestCapacity: draft.capacity.guests,
      bedrooms: draft.capacity.bedrooms,
      beds: draft.capacity.beds,
      bathrooms: draft.capacity.bathrooms,
      amenityIds: draft.amenities,
      photos: draft.photos,
      bookingType: draft.bookingType,
      basePricePaise: Math.round(draft.basePrice * 100),
      hasWeekendSurcharge: draft.hasWeekendSurcharge,
      weekendSurchargeRate: 6,
      discounts: draft.discounts,
      safetyDisclosures: draft.safety,
      residentialAddress: parsedResidentialAddress,
      isBusinessEntity: draft.isBusinessEntity,
      applicantName: draft.applicant.name,
      applicantEmail: draft.applicant.email,
      applicantPhone: draft.applicant.phone,
      alternatePhone: ((draft.applicant as any).alternatePhone || '').trim() || undefined,
    };

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const token = await getValidAccessToken({ allowRefreshWithoutHint: true });
      if (!token) {
        throw new Error('Your session has expired. Please sign in again to submit your listing.');
      }

      const sendSubmit = (bearerToken: string) =>
        fetch(`${apiUrl}/host-applications/submit`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${bearerToken}`,
          },
          body: JSON.stringify(payload),
        });

      let res = await sendSubmit(token);
      if (res.status === 401) {
        const freshToken = await refreshAccessToken({ force: true });
        if (freshToken) {
          res = await sendSubmit(freshToken);
        } else {
          throw new Error('Your session expired. Please sign in again and retry.');
        }
      }

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Submission failed. Please verify your details.');
      }

      // Success: store created listing user-scoped and route to /hosting/listings (Image 12 Parity)
      removeListingDraft(listingId);
      if (typeof window !== 'undefined') {
        let userId = '';
        let userEmail = '';
        let userKey = 'anonymous';
        try {
          const u = localStorage.getItem('currentUser');
          if (u) {
            const parsedUser = JSON.parse(u);
            userId = parsedUser.id || '';
            userEmail = parsedUser.email || '';
            userKey = parsedUser.id || parsedUser.email || parsedUser.phone || 'anonymous';
          }
        } catch {}

        const createdListing = {
          id: data.data?.applicationNumber || `HOST-${listingId.slice(-6)}`,
          userId,
          userEmail,
          title: draft.title || 'yejsnsa nasb nas kjbfj',
          category: draft.category || 'Home',
          city: draft.address?.city || 'Jaipur',
          state: draft.address?.state || 'Rajasthan',
          photoUrl: draft.photos?.[0]?.url,
          basePrice: draft.basePrice || 2034,
          status: 'Action required',
          createdAt: new Date().toISOString(),
        };

        localStorage.setItem(
          `experience_stays_created_listing_${userKey}`,
          JSON.stringify(createdListing)
        );
        localStorage.setItem(
          'experience_stays_created_listing',
          JSON.stringify(createdListing)
        );
      }
      router.push('/hosting/listings');
    } catch (err: any) {
      setSubmitError(err?.message || 'Unable to submit listing. Please check your details and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 pb-40 sm:pb-48">
      <WizardHeader />

      <main
        className={`flex-1 w-full mx-auto flex flex-col items-center ${
          currentStepNumber === 2 || currentStepNumber === 8 || currentStepNumber === 14
            ? 'max-w-7xl xl:max-w-[1400px] px-4 sm:px-8 lg:px-12 justify-center py-4 sm:py-6'
            : 'max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10'
        }`}
      >
        {submitError && (
          <div className="w-full mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center justify-between">
            <span>{submitError}</span>
            <button
              type="button"
              onClick={() => setSubmitError(null)}
              className="text-xs font-bold underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        <WizardStepRenderer
          currentStep={currentStepNumber}
          draft={draft}
          instantBookEnabled={instantBookEnabled}
          updateDraft={updateDraft}
          onOpenAddressModal={() => setIsAddressModalOpen(true)}
          onOpenSimilarModal={() => setIsSimilarModalOpen(true)}
        />
      </main>

      {/* Footer Navigation: Real URL routing on each step */}
      <WizardFooter
        currentStep={currentStepNumber}
        totalSteps={WIZARD_STEPS.length}
        onBack={handleBack}
        onNext={handleNext}
        isNextDisabled={!isCurrentStepValid()}
        isSubmitting={isSubmitting}
      />

      {/* Modals */}
      <AddressModal
        isOpen={isAddressModalOpen}
        onClose={() => setIsAddressModalOpen(false)}
        onSelectAddress={(addr) => {
          updateDraft({ address: addr });
        }}
      />

      <SimilarListingsModal
        isOpen={isSimilarModalOpen}
        onClose={() => setIsSimilarModalOpen(false)}
        basePrice={draft.basePrice}
        formattedAddress={draft.address.formattedAddress}
        category={draft.category}
      />

      <CelebrationModal
        isOpen={celebrationData.isOpen}
        applicantName={draft.applicant.name || 'Valued Host'}
        applicationNumber={celebrationData.applicationNumber}
        propertyTitle={draft.title || 'Experience Stays Listing'}
        applicantEmail={draft.applicant.email || 'your-email@domain.com'}
      />
      {/* Confirmation Modal before Final Listing Submission */}
      {isConfirmModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-neutral-100">
            <h3 className="text-xl font-bold text-neutral-900">Confirm &amp; submit listing</h3>
            <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
              Please confirm that your property details, pricing, and both contact phone numbers are accurate. By agreeing, your listing will be submitted for review.
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsConfirmModalOpen(false)}
                disabled={isSubmitting}
                className="px-4 py-2.5 rounded-xl border border-neutral-300 text-sm font-semibold text-neutral-700 hover:bg-neutral-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsConfirmModalOpen(false);
                  handleSubmit();
                }}
                disabled={isSubmitting}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? 'Submitting...' : 'Agree & Submit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
