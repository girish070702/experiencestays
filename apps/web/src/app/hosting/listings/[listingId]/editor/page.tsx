'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ExperienceStaysLoader } from '@/components/common/ExperienceStaysLoader';
import { PhotoTourEditor } from '@/components/hosting/PhotoTourEditor';
import { PropertyTypeEditor } from '@/components/hosting/PropertyTypeEditor';
import { getDefaultSpacesForPropertyType } from '@/components/hosting/photo-tour-presets';
import {
  EditorSection,
  ListingEditorSidebar,
} from '@/components/hosting/ListingEditorSidebar';
import { SleepingArrangementsEditor } from '@/components/hosting/SleepingArrangementsEditor';
import {
  deriveSleepingRooms,
  isSleepingArrangementsVisible,
  SleepingArrangementsMap,
} from '@/components/hosting/sleeping-arrangements.types';
import { PricingEditor } from '@/components/hosting/PricingEditor';
import {
  computePricingSummary,
  paiseToWholeRupees,
  PricingConfigInput,
  PricingPanelId,
  syncCachedListingPrice,
} from '@/components/hosting/pricing-editor.types';
import { DiscountsEditor } from '@/components/hosting/DiscountsEditor';
import {
  DiscountKey,
  getDiscountSidebarLines,
  HostDiscountsMap,
  normalizeDiscounts,
} from '@/components/hosting/discounts-editor.types';
import { BookingSettingsEditor } from '@/components/hosting/BookingSettingsEditor';
import { normalizeBookingMode } from '@/components/hosting/booking-settings.types';
import { AvailabilityEditor } from '@/components/hosting/AvailabilityEditor';
import {
  AvailabilityPanelId,
  normalizeAvailabilitySettings,
} from '@/components/hosting/availability-editor.types';
import { MaximumGuestsEditor } from '@/components/hosting/MaximumGuestsEditor';
import { DescriptionEditor } from '@/components/hosting/DescriptionEditor';
import {
  DescriptionSectionKey,
  normalizeDescriptionFields,
} from '@/components/hosting/description-editor.types';
import { AmenitiesEditor } from '@/components/hosting/AmenitiesEditor';
import { normalizeAmenityIds } from '@/components/hosting/amenities-catalog';
import { AccessibilityEditor } from '@/components/hosting/AccessibilityEditor';
import {
  AccessibilityFeatureId,
  normalizeAccessibilityFeatures,
} from '@/components/hosting/accessibility-editor.types';
import { LocationEditor } from '@/components/hosting/LocationEditor';
import {
  LocationPanelId,
  normalizeLocationEditorData,
} from '@/components/hosting/location-editor.types';
import { HouseRulesEditor } from '@/components/hosting/HouseRulesEditor';
import {
  HouseRulePanelId,
  normalizeHouseRules,
} from '@/components/hosting/house-rules.types';
import { GuestSafetyEditor } from '@/components/hosting/GuestSafetyEditor';
import {
  GuestSafetyCategoryId,
  normalizeGuestSafety,
} from '@/components/hosting/guest-safety.types';
import { CancellationPolicyEditor } from '@/components/hosting/CancellationPolicyEditor';
import {
  CancellationPanelId,
  normalizeCancellationPolicy,
} from '@/components/hosting/cancellation-policy.types';
import {
  fetchEditorListingById,
  fetchPlatformControls,
  HostListingData,
  normalizeEditorPhotos,
  patchListingEditorFields,
  resolveEditorPhotoUrl,
} from '@/components/hosting/listing-editor.api';
import { showAppAlert } from '@/components/common/AppDialogProvider';

const resolvePhotoUrl = resolveEditorPhotoUrl;

export default function HostListingEditorPage() {
  const params = useParams();
  const router = useRouter();
  const listingId = params?.listingId as string;

  const [listing, setListing] = useState<HostListingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'space' | 'arrival'>('space');
  const [activeSection, setActiveSection] = useState<EditorSection>('photo-tour');
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [selectedPricingPanel, setSelectedPricingPanel] = useState<PricingPanelId | null>(null);
  const [selectedDiscountKey, setSelectedDiscountKey] = useState<DiscountKey | null>(null);
  const [selectedAvailabilityPanel, setSelectedAvailabilityPanel] =
    useState<AvailabilityPanelId | null>(null);
  const [selectedDescriptionKey, setSelectedDescriptionKey] =
    useState<DescriptionSectionKey | null>(null);
  const [isAddingAmenities, setIsAddingAmenities] = useState(false);
  const [selectedAccessibilityId, setSelectedAccessibilityId] =
    useState<AccessibilityFeatureId | null>(null);
  const [selectedLocationPanel, setSelectedLocationPanel] =
    useState<LocationPanelId | null>(null);
  const [selectedHouseRulePanel, setSelectedHouseRulePanel] =
    useState<HouseRulePanelId | null>(null);
  const [selectedGuestSafetyCategory, setSelectedGuestSafetyCategory] =
    useState<GuestSafetyCategoryId | null>(null);
  const [selectedCancellationPanel, setSelectedCancellationPanel] =
    useState<CancellationPanelId | null>(null);
  const [isEditingPreBookingMessage, setIsEditingPreBookingMessage] = useState(false);
  const [instantBookEnabled, setInstantBookEnabled] = useState(true);
  const [allPhotos, setAllPhotos] = useState<string[]>([]);
  const [photoTour, setPhotoTour] = useState<Record<string, string[]>>({});
  const [sleepingArrangements, setSleepingArrangements] = useState<SleepingArrangementsMap>({});
  const [activeSpaces, setActiveSpaces] = useState<string[]>([]);
  const [title, setTitle] = useState('');
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const [{ listing: found, authFailed }, controls] = await Promise.all([
          fetchEditorListingById<HostListingData>(listingId),
          fetchPlatformControls(),
        ]);
        setInstantBookEnabled(controls.instantBookEnabled);
        if (authFailed) {
          router.replace(`/login?redirect_url=${encodeURIComponent(`/hosting/listings/${listingId}/editor`)}`);
          return;
        }
        if (!found) {
          router.replace('/hosting/listings');
          return;
        }
        setListing(found);
        setTitle(found.propertyTitle || found.title || '');
        setAllPhotos(normalizeEditorPhotos(found.photos));

        const rawTour = found.photoTour || found.payload?.photoTour || {};
        const savedTour: Record<string, string[]> = { ...rawTour };
        const defaultSpaces = getDefaultSpacesForPropertyType(
          found.placeType || found.propertyType || found.category,
          found.bedroomCount ?? found.bedrooms ?? found.payload?.capacity?.bedrooms ?? 1,
          found.bathroomCount ?? found.bathrooms ?? found.payload?.capacity?.bathrooms ?? 1,
        );
        if (defaultSpaces.includes('bedroom-1') && savedTour['bedroom']?.length && !(savedTour['bedroom-1']?.length)) {
          savedTour['bedroom-1'] = savedTour['bedroom'];
          delete savedTour['bedroom'];
        }
        if (defaultSpaces.includes('bathroom-1') && savedTour['bathroom']?.length && !(savedTour['bathroom-1']?.length)) {
          savedTour['bathroom-1'] = savedTour['bathroom'];
          delete savedTour['bathroom'];
        }
        setPhotoTour(savedTour);
        setSleepingArrangements(found.sleepingArrangements || {});
        const savedKeys = Object.keys(savedTour).filter((k) => k !== 'additional');
        const requiredRooms = defaultSpaces.filter((k) => /^bedroom(-\d+)?$|^bathroom(-\d+)?$/.test(k));
        const baseSpaces = savedKeys.length > 0 ? Array.from(new Set([...savedKeys, ...requiredRooms])) : defaultSpaces;
        const mergedSpaces = baseSpaces.filter((k) => {
          if (k === 'bedroom' && defaultSpaces.includes('bedroom-1')) return false;
          if (k === 'bathroom' && defaultSpaces.includes('bathroom-1')) return false;
          return true;
        });
        setActiveSpaces(mergedSpaces);
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, [listingId, router]);

  const bedrooms = listing?.bedroomCount ?? listing?.bedrooms ?? listing?.payload?.capacity?.bedrooms ?? 1;
  const guestCapacity = listing?.guestCapacity ?? 1;
  const beds = listing?.bedCount ?? listing?.beds ?? listing?.payload?.capacity?.beds ?? 1;
  const bathrooms = listing?.bathroomCount ?? listing?.bathrooms ?? listing?.payload?.capacity?.bathrooms ?? 1;

  const showSleepingCard = useMemo(() => isSleepingArrangementsVisible(photoTour), [photoTour]);
  const sleepingRooms = useMemo(
    () => deriveSleepingRooms(photoTour, bedrooms, sleepingArrangements),
    [photoTour, bedrooms, sleepingArrangements],
  );
  const pricingConfig = useMemo<PricingConfigInput>(
    () => ({
      basePriceRupees: paiseToWholeRupees(listing?.basePricePaise, listing?.basePriceRupees),
      hasWeekendSurcharge: Boolean(listing?.hasWeekendSurcharge),
      weekendSurchargeRate: Number(listing?.weekendSurchargeRate ?? 6),
    }),
    [listing?.basePricePaise, listing?.basePriceRupees, listing?.hasWeekendSurcharge, listing?.weekendSurchargeRate],
  );
  const pricingSummary = useMemo(() => computePricingSummary(pricingConfig), [pricingConfig]);
  const discountsMap = useMemo(() => normalizeDiscounts(listing?.discounts), [listing?.discounts]);
  const discountLines = useMemo(() => getDiscountSidebarLines(discountsMap), [discountsMap]);
  const bookingMode = useMemo(() => normalizeBookingMode(listing?.bookingType), [listing?.bookingType]);
  const savedPreBookingMessage = listing?.preBookingMessage || '';
  const availabilitySettings = useMemo(
    () => normalizeAvailabilitySettings(listing),
    [listing],
  );
  const descriptionFields = useMemo(
    () => normalizeDescriptionFields(listing),
    [listing],
  );
  const amenityIds = useMemo(
    () => normalizeAmenityIds(listing?.amenityIds),
    [listing?.amenityIds],
  );
  const accessibilityFeatures = useMemo(
    () => normalizeAccessibilityFeatures(listing?.accessibilityFeatures),
    [listing?.accessibilityFeatures],
  );
  const locationState = useMemo(
    () => normalizeLocationEditorData(listing),
    [listing],
  );
  const houseRules = useMemo(
    () => normalizeHouseRules(listing?.houseRules),
    [listing?.houseRules],
  );
  const guestSafety = useMemo(
    () => normalizeGuestSafety(listing?.safetyDisclosures),
    [listing?.safetyDisclosures],
  );
  const cancellationPolicy = useMemo(
    () => normalizeCancellationPolicy(listing),
    [listing],
  );

  useEffect(() => {
    if (!showSleepingCard && activeSection === 'sleeping-arrangements') {
      setSelectedRoomId(null);
      setActiveSection('photo-tour');
    }
  }, [showSleepingCard, activeSection]);

  const patchEditor = async (payload: Record<string, unknown>): Promise<boolean> => {
    if (!listing) return false;
    setSaveState('saving');
    try {
      const ok = await patchListingEditorFields(listing.id, payload);
      if (!ok) {
        setSaveState('idle');
        return false;
      }
      setSaveState('saved');
      setTimeout(() => setSaveState('idle'), 2000);
      return true;
    } catch {
      setSaveState('idle');
      await showAppAlert({
        variant: 'error',
        message: 'Network error while saving changes. Please try again.',
      });
      return false;
    }
  };

  const handlePhotoTourUpdate = async (
    nextPhotos: string[],
    nextTour: Record<string, string[]>,
    nextSpaces: string[],
  ) => {
    const prevPhotos = allPhotos;
    const prevTour = photoTour;
    const prevSpaces = activeSpaces;

    setAllPhotos(nextPhotos);
    setPhotoTour(nextTour);
    setActiveSpaces(nextSpaces);

    const ok = await patchEditor({ title, photos: nextPhotos, photoTour: nextTour });
    if (!ok) {
      setAllPhotos(prevPhotos);
      setPhotoTour(prevTour);
      setActiveSpaces(prevSpaces);
    }
  };

  const handleTitleSave = () => {
    setIsEditingTitle(false);
    void patchEditor({ title, photos: allPhotos, photoTour });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <ExperienceStaysLoader />
      </div>
    );
  }

  if (!listing) return null;

  const isFocusedSleepingRoomSplit =
    activeTab === 'space' && activeSection === 'sleeping-arrangements' && selectedRoomId !== null;
  const isFocusedPricingSplit =
    activeTab === 'space' && activeSection === 'pricing' && selectedPricingPanel !== null;
  const isFocusedDiscountsSplit =
    activeTab === 'space' && activeSection === 'discounts' && selectedDiscountKey !== null;
  const isFocusedBookingSplit =
    activeTab === 'space' && activeSection === 'booking-settings' && isEditingPreBookingMessage;
  const isFocusedDescriptionSplit =
    activeTab === 'space' && activeSection === 'description' && selectedDescriptionKey !== null;
  const isFocusedAmenitiesSplit =
    activeTab === 'space' && activeSection === 'amenities' && isAddingAmenities;
  const isFocusedAccessibilitySplit =
    activeTab === 'space' &&
    activeSection === 'accessibility' &&
    selectedAccessibilityId !== null;
  const isFocusedLocationSplit =
    activeTab === 'space' && activeSection === 'location' && selectedLocationPanel !== null;
  const isFocusedHouseRulesSplit =
    activeTab === 'space' && activeSection === 'house-rules' && selectedHouseRulePanel !== null;
  const isFocusedGuestSafetySplit =
    activeTab === 'space' &&
    activeSection === 'guest-safety' &&
    selectedGuestSafetyCategory !== null;
  const isFocusedCancellationSplit =
    activeTab === 'space' &&
    activeSection === 'cancellation-policy' &&
    selectedCancellationPanel !== null;
  const isFocusedSplitView =
    isFocusedSleepingRoomSplit ||
    isFocusedPricingSplit ||
    isFocusedDiscountsSplit ||
    isFocusedBookingSplit ||
    isFocusedDescriptionSplit ||
    isFocusedAmenitiesSplit ||
    isFocusedAccessibilitySplit ||
    isFocusedLocationSplit ||
    isFocusedHouseRulesSplit ||
    isFocusedGuestSafetySplit ||
    isFocusedCancellationSplit;

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-white flex flex-col lg:flex-row">
      {!isFocusedSplitView && (
        <ListingEditorSidebar
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab);
            setSelectedRoomId(null);
            setSelectedPricingPanel(null);
            setSelectedDiscountKey(null);
            setSelectedAvailabilityPanel(null);
            setSelectedDescriptionKey(null);
            setIsAddingAmenities(false);
            setSelectedAccessibilityId(null);
            setSelectedLocationPanel(null);
            setSelectedHouseRulePanel(null);
            setSelectedGuestSafetyCategory(null);
            setSelectedCancellationPanel(null);
            setIsEditingPreBookingMessage(false);
          }}
          activeSection={activeSection}
          onSelectSection={(sec) => {
            setActiveSection(sec);
            setSelectedRoomId(null);
            setSelectedPricingPanel(null);
            setSelectedDiscountKey(null);
            setSelectedAvailabilityPanel(null);
            setSelectedDescriptionKey(null);
            setIsAddingAmenities(false);
            setSelectedAccessibilityId(null);
            setSelectedLocationPanel(null);
            setSelectedHouseRulePanel(null);
            setSelectedGuestSafetyCategory(null);
            setSelectedCancellationPanel(null);
            setIsEditingPreBookingMessage(false);
          }}
          saveState={saveState}
          bedrooms={bedrooms}
          beds={beds}
          bathrooms={bathrooms}
          allPhotos={allPhotos}
          title={title}
          onTitleChange={setTitle}
          isEditingTitle={isEditingTitle}
          onToggleEditTitle={() => setIsEditingTitle((prev) => !prev)}
          onSaveTitle={handleTitleSave}
          placeType={listing.placeType || listing.stayCategory}
          category={listing.category || listing.propertyType}
          showSleepingCard={showSleepingCard}
          sleepingRooms={sleepingRooms}
          pricingSubtitle={pricingSummary.sidebarSubtitle}
          discountLines={discountLines}
          bookingMode={instantBookEnabled ? bookingMode : 'MANUAL_REVIEW'}
          hasPreBookingMessage={Boolean(savedPreBookingMessage.trim())}
          availabilitySettings={availabilitySettings}
          guestCapacity={guestCapacity}
          propertyDescription={descriptionFields.propertyDescription}
          amenityIds={amenityIds}
          accessibilityFeatures={accessibilityFeatures}
          locationState={locationState}
          houseRules={houseRules}
          guestSafety={guestSafety}
          cancellationPolicy={cancellationPolicy}
          resolvePhotoUrl={resolvePhotoUrl}
        />
      )}

      <main className={`flex-1 lg:h-full lg:overflow-y-auto p-6 sm:p-10 lg:p-12 ${isFocusedSplitView ? 'max-w-7xl mx-auto w-full' : 'max-w-5xl'}`}>
        {activeTab === 'space' ? (
          activeSection === 'cancellation-policy' ? (
            <CancellationPolicyEditor
              policy={cancellationPolicy}
              selectedPanel={selectedCancellationPanel}
              onSelectPanel={setSelectedCancellationPanel}
              onSavePolicy={async (patch) => {
                const ok = await patchEditor(patch as Record<string, unknown>);
                if (ok) {
                  setListing((prev) => (prev ? { ...prev, ...patch } : prev));
                }
                return ok;
              }}
            />
          ) : activeSection === 'guest-safety' ? (
            <GuestSafetyEditor
              safety={guestSafety}
              selectedCategory={selectedGuestSafetyCategory}
              onSelectCategory={setSelectedGuestSafetyCategory}
              onSaveSafety={async (patch) => {
                const next = { ...guestSafety, ...patch };
                const ok = await patchEditor({ safetyDisclosures: next });
                if (ok) {
                  setListing((prev) => (prev ? { ...prev, safetyDisclosures: next } : prev));
                }
                return ok;
              }}
            />
          ) : activeSection === 'house-rules' ? (
            <HouseRulesEditor
              rules={houseRules}
              guestCapacity={guestCapacity}
              selectedPanel={selectedHouseRulePanel}
              onSelectPanel={setSelectedHouseRulePanel}
              onSaveHouseRules={async (patch) => {
                const next = { ...houseRules, ...patch };
                const ok = await patchEditor({ houseRules: next });
                if (ok) {
                  setListing((prev) => (prev ? { ...prev, houseRules: next } : prev));
                }
                return ok;
              }}
              onSaveGuestCapacity={async (nextCapacity) => {
                const ok = await patchEditor({ guestCapacity: nextCapacity });
                if (ok) {
                  setListing((prev) => (prev ? { ...prev, guestCapacity: nextCapacity } : prev));
                }
                return ok;
              }}
            />
          ) : activeSection === 'location' ? (
            <LocationEditor
              location={locationState}
              amenityIds={amenityIds}
              selectedPanel={selectedLocationPanel}
              onSelectPanel={setSelectedLocationPanel}
              onSaveLocation={async (patch) => {
                const ok = await patchEditor(patch);
                if (ok) {
                  setListing((prev) => (prev ? { ...prev, ...patch } : prev));
                }
                return ok;
              }}
            />
          ) : activeSection === 'accessibility' ? (
            <AccessibilityEditor
              savedFeatures={accessibilityFeatures}
              selectedFeatureId={selectedAccessibilityId}
              onSelectFeature={setSelectedAccessibilityId}
              onSaveFeatures={async (nextFeatures) => {
                const ok = await patchEditor({ accessibilityFeatures: nextFeatures });
                if (ok) {
                  setListing((prev) =>
                    prev ? { ...prev, accessibilityFeatures: nextFeatures } : prev,
                  );
                }
                return ok;
              }}
            />
          ) : activeSection === 'amenities' ? (
            <AmenitiesEditor
              savedAmenityIds={amenityIds}
              isAddingMode={isAddingAmenities}
              onToggleAddingMode={setIsAddingAmenities}
              onSaveAmenityIds={async (nextIds) => {
                const ok = await patchEditor({ amenityIds: nextIds });
                if (ok) {
                  setListing((prev) => (prev ? { ...prev, amenityIds: nextIds } : prev));
                }
                return ok;
              }}
            />
          ) : activeSection === 'description' ? (
            <DescriptionEditor
              fields={descriptionFields}
              selectedKey={selectedDescriptionKey}
              onSelectKey={setSelectedDescriptionKey}
              onSaveDescription={async (patch) => {
                const ok = await patchEditor(patch as Record<string, unknown>);
                if (ok) {
                  setListing((prev) => (prev ? { ...prev, ...patch } : prev));
                }
                return ok;
              }}
            />
          ) : activeSection === 'max-guests' ? (
            <MaximumGuestsEditor
              savedGuestCapacity={guestCapacity}
              onSaveGuestCapacity={async (nextCapacity) => {
                const ok = await patchEditor({ guestCapacity: nextCapacity });
                if (ok) {
                  setListing((prev) => (prev ? { ...prev, guestCapacity: nextCapacity } : prev));
                }
                return ok;
              }}
            />
          ) : activeSection === 'availability' ? (
            <AvailabilityEditor
              settings={availabilitySettings}
              selectedPanel={selectedAvailabilityPanel}
              onSelectPanel={setSelectedAvailabilityPanel}
              onSaveAvailability={async (patch) => {
                const ok = await patchEditor(patch as Record<string, unknown>);
                if (ok) {
                  setListing((prev) => (prev ? { ...prev, ...patch } : prev));
                }
                return ok;
              }}
            />
          ) : activeSection === 'booking-settings' ? (
            <BookingSettingsEditor
              savedMode={bookingMode}
              savedPreBookingMessage={savedPreBookingMessage}
              instantBookEnabled={instantBookEnabled}
              isEditingMessage={isEditingPreBookingMessage}
              onToggleEditMessage={setIsEditingPreBookingMessage}
              onSaveBookingSettings={async (payload) => {
                const ok = await patchEditor(payload);
                if (ok) {
                  setListing((prev) =>
                    prev
                      ? {
                          ...prev,
                          ...(payload.bookingType !== undefined ? { bookingType: payload.bookingType } : {}),
                          ...(payload.preBookingMessage !== undefined
                            ? { preBookingMessage: payload.preBookingMessage.trim() }
                            : {}),
                        }
                      : prev,
                  );
                }
                return ok;
              }}
            />
          ) : activeSection === 'discounts' ? (
            <DiscountsEditor
              initialDiscounts={discountsMap}
              pricingSummary={pricingSummary}
              selectedKey={selectedDiscountKey}
              onSelectKey={setSelectedDiscountKey}
              onSave={async (nextDiscounts) => {
                const ok = await patchEditor({ discounts: nextDiscounts });
                if (ok) {
                  setListing((prev) => (prev ? { ...prev, discounts: nextDiscounts } : prev));
                }
                return ok;
              }}
            />
          ) : activeSection === 'pricing' ? (
            <PricingEditor
              initialPricing={pricingConfig}
              selectedPanel={selectedPricingPanel}
              onSelectPanel={setSelectedPricingPanel}
              onSave={async (nextPricing) => {
                const nextPaise = Math.round(nextPricing.basePriceRupees) * 100;
                const ok = await patchEditor({
                  basePricePaise: nextPaise,
                  hasWeekendSurcharge: nextPricing.hasWeekendSurcharge,
                  weekendSurchargeRate: nextPricing.weekendSurchargeRate,
                });
                if (ok) {
                  setListing((prev) =>
                    prev
                      ? {
                          ...prev,
                          basePricePaise: nextPaise,
                          basePriceRupees: nextPricing.basePriceRupees,
                          hasWeekendSurcharge: nextPricing.hasWeekendSurcharge,
                          weekendSurchargeRate: nextPricing.weekendSurchargeRate,
                        }
                      : prev,
                  );
                  syncCachedListingPrice(listing.id, nextPricing.basePriceRupees);
                }
                return ok;
              }}
            />
          ) : activeSection === 'sleeping-arrangements' && showSleepingCard ? (
            <SleepingArrangementsEditor
              rooms={sleepingRooms}
              photoTour={photoTour}
              selectedRoomId={selectedRoomId}
              onSelectRoom={setSelectedRoomId}
              onNavigateToPhotoTour={() => {
                setSelectedRoomId(null);
                setActiveSection('photo-tour');
              }}
              onSave={async (nextArrangements) => {
                const ok = await patchEditor({ sleepingArrangements: nextArrangements });
                if (ok) {
                  setSleepingArrangements(nextArrangements);
                }
              }}
              resolvePhotoUrl={resolvePhotoUrl}
            />
          ) : activeSection === 'property-type' ? (
            <PropertyTypeEditor
              initialCategory={listing.category || listing.propertyType}
              initialPlaceType={listing.placeType || listing.stayCategory}
              initialTotalFloors={listing.totalFloors ?? null}
              initialListingFloor={listing.listingFloor ?? null}
              initialYearBuilt={listing.yearBuilt ?? null}
              initialPropertySize={listing.propertySize ?? null}
              initialSizeUnit={listing.sizeUnit ?? 'sq ft'}
              onSave={async (data) => {
                const ok = await patchEditor(data);
                if (ok) {
                  setListing((prev) => (prev ? { ...prev, ...data } : prev));
                }
              }}
            />
          ) : (
            <PhotoTourEditor
              allPhotos={allPhotos}
              photoTour={photoTour}
              activeSpaces={activeSpaces}
              allowUpload={
                String(listing.status || '').toUpperCase() !== 'APPROVED' &&
                String(listing.status || '').toUpperCase() !== 'REJECTED'
              }
              listingStatus={String(listing.status || '')}
              onUpdate={handlePhotoTourUpdate}
            />
          )
        ) : (
          <div className="rounded-2xl border border-neutral-200 p-8 text-center text-neutral-500">
            <h2 className="text-lg font-semibold text-neutral-900 mb-1">Arrival guide</h2>
            <p className="text-sm">Check-in instructions and directions will appear here.</p>
          </div>
        )}
      </main>
    </div>
  );
}
