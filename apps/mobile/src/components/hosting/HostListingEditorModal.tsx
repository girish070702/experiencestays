import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import { fetchMobilePlatformControls, MobileHostEditorPayload, RemoteHostListing, updateMobileHostListingEditor } from '../../services/host-api';
import { getDefaultMobileSpaces, MobilePhotoTourSection } from './MobilePhotoTourSection';
import { MobilePropertyTypeSection } from './MobilePropertyTypeSection';
import { buildMobileSleepingRooms, MobileSleepingArrangementsSection, MobileSleepingRoom } from './MobileSleepingArrangementsSection';
import {
  computeHubSummaries,
  editorShellStyles as styles,
  LocationSummaryCard,
  PhotoTourSummaryCard,
  SimpleSummaryCard,
  SleepingSummaryCard,
  SquareSummaryCard,
  TitleSummaryCard,
} from './MobileEditorCards';
import { MobileBookingSettingsEditor, normalizeBookingMode } from './MobileBookingSettingsEditor';
import { MobileAvailabilityEditor } from './MobileAvailabilityEditor';
import { AvailabilitySettings, getAvailabilitySidebarSubtitle, normalizeAvailabilitySettings } from './mobile-availability.types';
import { MobileDiscountsEditor } from './MobileDiscountsEditor';
import { MobilePricingEditor } from './MobilePricingEditor';
import { MobileMaximumGuestsEditor } from './MobileMaximumGuestsEditor';
import { MobileDescriptionEditor } from './MobileDescriptionEditor';
import { DescriptionFields, normalizeDescriptionFields } from './mobile-description.types';
import { MobileAmenitiesEditor } from './MobileAmenitiesEditor';
import { getAmenityLabel, normalizeAmenityIds } from './mobile-amenities-catalog';
import { MobileAccessibilityEditor } from './MobileAccessibilityEditor';
import { AccessibilityFeatureId, getAccessibilityFeatureLabel, normalizeAccessibilityFeatures } from './mobile-accessibility.types';
import { MobileLocationEditor } from './MobileLocationEditor';
import { LocationEditorState, normalizeLocationEditorData } from './mobile-location.types';
import { MobileHouseRulesEditor } from './MobileHouseRulesEditor';
import { getHouseRuleSummaryItems, HouseRulesState, normalizeHouseRules } from './mobile-house-rules.types';
import { GuestSafetySummaryCard, MobileGuestSafetyEditor } from './MobileGuestSafetyEditor';
import { GuestSafetyState, normalizeGuestSafety } from './mobile-guest-safety.types';
import { CancellationPolicySummaryCard, MobileCancellationPolicyEditor } from './MobileCancellationPolicyEditor';
import { CancellationPolicyState, normalizeCancellationPolicy } from './mobile-cancellation-policy.types';

type EditorSection = 'hub' | 'photo-tour' | 'property-type' | 'sleeping-arrangements' | 'pricing' | 'discounts' | 'booking-settings' | 'availability' | 'max-guests' | 'description' | 'amenities' | 'accessibility' | 'location' | 'house-rules' | 'guest-safety' | 'cancellation-policy';

interface HostListingEditorModalProps { visible: boolean; listing: RemoteHostListing | null; onClose: () => void; onSaved: (updated: RemoteHostListing) => void; }

export const HostListingEditorModal: React.FC<HostListingEditorModalProps> = ({
  visible,
  listing,
  onClose,
  onSaved,
}) => {
  const [activeTab, setActiveTab] = useState<'space' | 'arrival'>('space');
  const [section, setSection] = useState<EditorSection>('hub');
  const [instantBookEnabled, setInstantBookEnabled] = useState(true);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [category, setCategory] = useState('House');
  const [placeType, setPlaceType] = useState('ENTIRE_PLACE');
  const [totalFloors, setTotalFloors] = useState(1);
  const [listingFloor, setListingFloor] = useState(1);
  const [yearBuilt, setYearBuilt] = useState('');
  const [propertySize, setPropertySize] = useState('');
  const [sizeUnit, setSizeUnit] = useState<'sq ft' | 'sq m'>('sq ft');
  const [allPhotos, setAllPhotos] = useState<string[]>([]);
  const [photoTour, setPhotoTour] = useState<Record<string, string[]>>({});
  const [activeSpaces, setActiveSpaces] = useState<string[]>(['living-room', 'kitchen', 'bedroom', 'bathroom', 'balcony']);
  const [sleepingArrangements, setSleepingArrangements] = useState<Record<string, MobileSleepingRoom>>({});
  const [basePriceRupees, setBasePriceRupees] = useState('0');
  const [hasWeekendSurcharge, setHasWeekendSurcharge] = useState(false);
  const [weekendRate, setWeekendRate] = useState('15');
  const [bookingType, setBookingType] = useState('MANUAL_REVIEW');
  const [preBookingMessage, setPreBookingMessage] = useState('');
  const [weeklyDiscount, setWeeklyDiscount] = useState('0');
  const [monthlyDiscount, setMonthlyDiscount] = useState('0');
  const [topRatedDiscount, setTopRatedDiscount] = useState('0');
  const [newListingDiscount, setNewListingDiscount] = useState('0');
  const [lastMinuteDiscount, setLastMinuteDiscount] = useState('0');
  const [availability, setAvailability] = useState<AvailabilitySettings>(normalizeAvailabilitySettings(null));
  const [guestCapacity, setGuestCapacity] = useState(1);
  const [descriptionFields, setDescriptionFields] = useState<DescriptionFields>(normalizeDescriptionFields(null));
  const [amenityIds, setAmenityIds] = useState<string[]>([]);
  const [accessibilityFeatures, setAccessibilityFeatures] = useState<AccessibilityFeatureId[]>([]);
  const [locationState, setLocationState] = useState<LocationEditorState>(normalizeLocationEditorData(null));
  const [houseRules, setHouseRules] = useState<HouseRulesState>(normalizeHouseRules(null));
  const [guestSafety, setGuestSafety] = useState<GuestSafetyState>(normalizeGuestSafety(null));
  const [cancellationPolicy, setCancellationPolicy] = useState<CancellationPolicyState>(normalizeCancellationPolicy(null));
  const lastListingIdRef = useRef<string | null>(null);
  const subBackRef = useRef<(() => boolean) | null>(null);

  useEffect(() => {
    if (!visible) { lastListingIdRef.current = null; subBackRef.current = null; return; }
    if (!listing) return;
    const isNewListing = lastListingIdRef.current !== listing.id;
    lastListingIdRef.current = listing.id;
    if (isNewListing) {
      setActiveTab('space');
      setSection('hub');
      setIsEditingTitle(false);
      setSaveState('idle');
      setErrorMsg(null);
      void fetchMobilePlatformControls().then((c) => setInstantBookEnabled(c.instantBookEnabled));
    }

    setTitle(listing.propertyTitle || '');
    setCategory(listing.category || 'House');
    setPlaceType(listing.placeType || 'ENTIRE_PLACE');
    setTotalFloors(listing.totalFloors ?? 1);
    setListingFloor(listing.listingFloor ?? 1);
    setYearBuilt(listing.yearBuilt ? String(listing.yearBuilt) : '');
    setPropertySize(listing.propertySize ? String(listing.propertySize) : '');
    setSizeUnit(listing.sizeUnit === 'sq m' ? 'sq m' : 'sq ft');
    const rawPhotos = (listing.photos || []) as any[];
    const coverEntry = rawPhotos.find((p) => typeof p === 'object' && p?.isCover && typeof p?.url === 'string');
    const photoUrls = rawPhotos
      .map((p) => (typeof p === 'string' ? p : p?.url))
      .filter((u): u is string => typeof u === 'string' && Boolean(u.trim()));
    const orderedPhotos = coverEntry?.url
      ? [coverEntry.url, ...photoUrls.filter((u) => u !== coverEntry.url)]
      : photoUrls;
    setAllPhotos(orderedPhotos);

    const rawTour = listing.photoTour && typeof listing.photoTour === 'object' ? listing.photoTour : {};
    const tour: Record<string, string[]> = { ...rawTour };
    const defaults = getDefaultMobileSpaces(listing.bedrooms || 1, listing.bathrooms || 1);
    if (defaults.includes('bedroom-1') && tour['bedroom']?.length && !(tour['bedroom-1']?.length)) {
      tour['bedroom-1'] = tour['bedroom'];
      delete tour['bedroom'];
    }
    if (defaults.includes('bathroom-1') && tour['bathroom']?.length && !(tour['bathroom-1']?.length)) {
      tour['bathroom-1'] = tour['bathroom'];
      delete tour['bathroom'];
    }
    setPhotoTour(tour);
    const tourKeys = Object.keys(tour).filter((k) => k !== 'additional');
    if (isNewListing) {
      const requiredRooms = defaults.filter((k) => /^bedroom(-\d+)?$|^bathroom(-\d+)?$/.test(k));
      const base = tourKeys.length > 0 ? Array.from(new Set([...tourKeys, ...requiredRooms])) : defaults;
      const merged = base.filter((k) => {
        if (k === 'bedroom' && defaults.includes('bedroom-1')) return false;
        if (k === 'bathroom' && defaults.includes('bathroom-1')) return false;
        return true;
      });
      setActiveSpaces(merged);
    } else if (tourKeys.length > 0) {
      setActiveSpaces((prev) => Array.from(new Set([...prev, ...tourKeys])));
    }
    setSleepingArrangements(
      listing.sleepingArrangements && typeof listing.sleepingArrangements === 'object'
        ? (listing.sleepingArrangements as Record<string, MobileSleepingRoom>)
        : {},
    );
    const price = Math.round(listing.basePriceRupees || (listing.basePricePaise || 0) / 100);
    setBasePriceRupees(String(price || 0));
    setHasWeekendSurcharge(Boolean(listing.hasWeekendSurcharge));
    setWeekendRate(String(listing.weekendSurchargeRate ?? 15));
    setBookingType(listing.bookingType || 'MANUAL_REVIEW');
    setPreBookingMessage(listing.preBookingMessage || '');
    setWeeklyDiscount(String(listing.discounts?.weekly ?? 0));
    setMonthlyDiscount(String(listing.discounts?.monthly ?? 0));
    setTopRatedDiscount(String(listing.discounts?.topRated ?? 0));
    setNewListingDiscount(String(listing.discounts?.newListing ?? 0));
    setLastMinuteDiscount(String(listing.discounts?.lastMinute ?? 0));
    setAvailability(normalizeAvailabilitySettings(listing));
    setGuestCapacity(Math.max(1, Math.min(50, listing.guestCapacity || 1)));
    setDescriptionFields(normalizeDescriptionFields(listing));
    setAmenityIds(normalizeAmenityIds(listing.amenityIds));
    setAccessibilityFeatures(normalizeAccessibilityFeatures(listing.accessibilityFeatures));
    setLocationState(normalizeLocationEditorData(listing));
    setHouseRules(normalizeHouseRules(listing.houseRules));
    setGuestSafety(normalizeGuestSafety(listing.safetyDisclosures));
    setCancellationPolicy(normalizeCancellationPolicy(listing));
  }, [listing, visible]);

  if (!listing) return null;

  const isRejected = listing.status === 'REJECTED';
  const isApproved = listing.status === 'APPROVED';
  const allowPhotoUpload = !isApproved && !isRejected;

  const patchEditor = async (payload: MobileHostEditorPayload, returnToHub = false) => {
    if (isRejected) return false;
    setErrorMsg(null);
    setSaveState('saving');
    try {
      const updated = await updateMobileHostListingEditor(listing.id, payload);
      setSaveState('saved');
      onSaved(updated);
      if (returnToHub) setSection('hub');
      return true;
    } catch (err: any) {
      setSaveState('idle');
      setErrorMsg(err?.message || 'Unable to save changes.');
      return false;
    }
  };

  const hasLivingPhoto = (photoTour['living-room'] || []).length > 0;
  const hasBedroomPhoto = Object.entries(photoTour).some(([k, v]) => (k === 'bedroom' || k.startsWith('bedroom-')) && Array.isArray(v) && v.length > 0);
  const showSleepingCard = hasLivingPhoto && hasBedroomPhoto;
  const sleepingRooms: MobileSleepingRoom[] = buildMobileSleepingRooms(sleepingArrangements, listing.bedrooms || 1);

  const { pricingSubtitle, discountSubtitle, effectiveBooking, bookingSubtitle } = computeHubSummaries({
    basePriceRupees, hasWeekendSurcharge, weekendRate, weeklyDiscount, monthlyDiscount,
    topRatedDiscount, newListingDiscount, lastMinuteDiscount, instantBookEnabled, bookingType,
  });

  const handleBack = () => {
    setErrorMsg(null);
    if (subBackRef.current?.()) return;
    if (section !== 'hub') {
      subBackRef.current = null;
      setSection('hub');
    } else {
      onClose();
    }
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={handleBack}>
      <View style={styles.root}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.roundBtn} accessibilityLabel="Back">
            <Ionicons name="arrow-back" size={18} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {section === 'hub' ? 'Listing editor' : section.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
          </Text>
          <View style={styles.headerRight}>
            {saveState === 'saving' && <ActivityIndicator size="small" color={COLORS.textPrimary} />}
            {saveState === 'saved' && <Text style={styles.savedText}>✓ Saved</Text>}
            <TouchableOpacity style={styles.roundBtn} accessibilityLabel="Listing settings">
              <Ionicons name="settings-outline" size={18} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        {section === 'hub' && (
          <View style={styles.tabWrap}>
            <TouchableOpacity onPress={() => setActiveTab('space')} style={[styles.tabBtn, activeTab === 'space' && styles.tabBtnActive]}>
              <Text style={[styles.tabText, activeTab === 'space' && styles.tabTextActive]}>Your space</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setActiveTab('arrival')} style={[styles.tabBtn, activeTab === 'arrival' && styles.tabBtnActive]}>
              <Text style={[styles.tabText, activeTab === 'arrival' && styles.tabTextActive]}>Arrival guide</Text>
            </TouchableOpacity>
          </View>
        )}

        {section === 'amenities' ? (
          <View style={{ flex: 1, paddingHorizontal: 16, paddingTop: 12 }}>
            {errorMsg && <View style={styles.errorBanner}><Text style={styles.errorText}>{errorMsg}</Text></View>}
            <MobileAmenitiesEditor savedAmenityIds={amenityIds} readOnly={isRejected} onRegisterBack={(fn) => { subBackRef.current = fn; }} onSaveAmenityIds={async (next) => { const ok = await patchEditor({ amenityIds: next }, false); if (ok) setAmenityIds(next); return ok; }} />
          </View>
        ) : section === 'guest-safety' ? (
          <View style={{ flex: 1 }}>
            {errorMsg && <View style={[styles.errorBanner, { marginHorizontal: 16 }]}><Text style={styles.errorText}>{errorMsg}</Text></View>}
            <MobileGuestSafetyEditor safety={guestSafety} readOnly={isRejected} onRegisterBack={(fn) => { subBackRef.current = fn; }} onSaveSafety={async (patch) => { const next = { ...guestSafety, ...patch }; const ok = await patchEditor({ safetyDisclosures: next }, false); if (ok) setGuestSafety(next); return ok; }} />
          </View>
        ) : section === 'cancellation-policy' ? (
          <View style={{ flex: 1 }}>
            {errorMsg && <View style={[styles.errorBanner, { marginHorizontal: 16 }]}><Text style={styles.errorText}>{errorMsg}</Text></View>}
            <MobileCancellationPolicyEditor policy={cancellationPolicy} readOnly={isRejected} onRegisterBack={(fn) => { subBackRef.current = fn; }} onSavePolicy={async (patch) => { const ok = await patchEditor(patch as MobileHostEditorPayload, false); if (ok) setCancellationPolicy((prev) => ({ ...prev, ...patch })); return ok; }} />
          </View>
        ) : (
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {isRejected && (
            <View style={styles.rejectedBanner}>
              <Text style={styles.rejectedText}>
                Rejected (read-only){listing.rejectionReason ? `: ${listing.rejectionReason}` : ''}
              </Text>
            </View>
          )}
          {errorMsg && (
            <View style={styles.errorBanner}>
              <Text style={styles.errorText}>{errorMsg}</Text>
            </View>
          )}

          {activeTab === 'arrival' && section === 'hub' ? (
            <View style={styles.arrivalCard}>
              <Text style={styles.arrivalTitle}>Arrival guide</Text>
              <Text style={styles.arrivalSub}>Check-in instructions and directions will appear here.</Text>
            </View>
          ) : section === 'hub' ? (
            <>
              <PhotoTourSummaryCard bedrooms={listing.bedrooms || 1} beds={listing.beds || 1} bathrooms={listing.bathrooms || 1} allPhotos={allPhotos} onPress={() => setSection('photo-tour')} />
              <TitleSummaryCard title={title} isEditing={isEditingTitle} readOnly={isRejected} onChangeTitle={setTitle} onToggleEdit={() => setIsEditingTitle((p) => !p)} onSaveTitle={async () => { const clean = title.trim(); if (!clean) return setErrorMsg('Listing title cannot be empty.'); if (await patchEditor({ title: clean })) setIsEditingTitle(false); }} />
              <SimpleSummaryCard title="Property type" subtitle={`${(placeType || '').replace('_', ' ')} · ${category}`} onPress={() => setSection('property-type')} />
              {showSleepingCard && (
                <SleepingSummaryCard rooms={sleepingRooms} photoTour={photoTour} onPress={() => setSection('sleeping-arrangements')} />
              )}
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <SquareSummaryCard title="Pricing" subtitle={pricingSubtitle} icon="pricetag-outline" onPress={() => setSection('pricing')} />
                <SquareSummaryCard title="Discounts" subtitle={discountSubtitle} icon="sparkles-outline" onPress={() => setSection('discounts')} />
              </View>
              <SimpleSummaryCard title="Booking settings" subtitle={bookingSubtitle} onPress={() => setSection('booking-settings')} />
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <SquareSummaryCard title="Availability" subtitle={getAvailabilitySidebarSubtitle(availability)} icon="calendar-outline" onPress={() => setSection('availability')} />
                <SquareSummaryCard title="Maximum overnight guests" subtitle={`${guestCapacity} ${guestCapacity === 1 ? 'guest' : 'guests'}`} icon="people-outline" onPress={() => setSection('max-guests')} />
              </View>
              <SimpleSummaryCard title="Description" subtitle={descriptionFields.propertyDescription.trim() || 'Add a description'} onPress={() => setSection('description')} />
              <SimpleSummaryCard title="Amenities" subtitle={amenityIds.length === 0 ? 'Add amenities' : amenityIds.slice(0, 3).map(getAmenityLabel).join(' · ') + (amenityIds.length > 3 ? ` + ${amenityIds.length - 3} more` : '')} onPress={() => setSection('amenities')} />
              <SimpleSummaryCard title="Accessibility features" subtitle={accessibilityFeatures.length === 0 ? 'Add details' : accessibilityFeatures.slice(0, 2).map(getAccessibilityFeatureLabel).join(' · ') + (accessibilityFeatures.length > 2 ? ` + ${accessibilityFeatures.length - 2} more` : '')} onPress={() => setSection('accessibility')} />
              <LocationSummaryCard formattedAddress={locationState.formattedAddress} city={locationState.city} state={locationState.state} isPreciseLocation={locationState.isPreciseLocation} onPress={() => setSection('location')} />
              <SimpleSummaryCard title="House rules" subtitle={getHouseRuleSummaryItems(houseRules, guestCapacity).slice(0, 3).map((i) => i.label).join(' · ')} onPress={() => setSection('house-rules')} />
              <GuestSafetySummaryCard safety={guestSafety} onPress={() => setSection('guest-safety')} />
              <CancellationPolicySummaryCard policy={cancellationPolicy} onPress={() => setSection('cancellation-policy')} />
            </>
          ) : section === 'photo-tour' ? (
            <>
              {!allowPhotoUpload && (
                <View style={styles.infoBanner}>
                  <Text style={styles.infoText}>
                    New photo uploads are locked on {listing.status.toLowerCase()} listings.
                  </Text>
                </View>
              )}
              <MobilePhotoTourSection
                allPhotos={allPhotos}
                photoTour={photoTour}
                activeSpaces={activeSpaces}
                readOnly={isRejected}
                allowUpload={allowPhotoUpload}
                onUpdate={(nextPhotos, nextTour, nextSpaces) => {
                  setAllPhotos(nextPhotos);
                  setPhotoTour(nextTour);
                  setActiveSpaces(nextSpaces);
                  void patchEditor({
                    photos: nextPhotos.map((url, idx) => ({ url, isCover: idx === 0, orderIndex: idx })),
                    photoTour: nextTour,
                  });
                }}
              />
            </>
          ) : section === 'property-type' ? (
            <View style={{ gap: 12 }}>
              <MobilePropertyTypeSection placeType={placeType} category={category} totalFloors={totalFloors} listingFloor={listingFloor} yearBuilt={yearBuilt} propertySize={propertySize} sizeUnit={sizeUnit} readOnly={isRejected} onChangePlaceType={setPlaceType} onChangeCategory={setCategory} onChangeTotalFloors={setTotalFloors} onChangeListingFloor={setListingFloor} onChangeYearBuilt={setYearBuilt} onChangePropertySize={setPropertySize} onChangeSizeUnit={setSizeUnit} />
              {!isRejected && <TouchableOpacity onPress={() => void patchEditor({ category, placeType, totalFloors, listingFloor, yearBuilt: yearBuilt.trim() ? Number(yearBuilt) : null, propertySize: propertySize.trim() ? Math.round(Number(propertySize)) : null, sizeUnit }, true)} style={styles.primaryBtn}><Text style={styles.primaryBtnText}>Save property type</Text></TouchableOpacity>}
            </View>
          ) : section === 'sleeping-arrangements' ? (
            <View style={{ gap: 12 }}>
              <MobileSleepingArrangementsSection arrangements={sleepingArrangements} bedroomCount={listing.bedrooms || 1} photoTour={photoTour} readOnly={isRejected} onChange={setSleepingArrangements} />
              {!isRejected && <TouchableOpacity onPress={() => void patchEditor({ sleepingArrangements }, true)} style={styles.primaryBtn}><Text style={styles.primaryBtnText}>Save sleeping arrangements</Text></TouchableOpacity>}
            </View>
          ) : section === 'pricing' ? (
            <MobilePricingEditor
              initialPricing={{
                basePriceRupees: Math.max(0, Math.round(Number(basePriceRupees) || 0)),
                hasWeekendSurcharge,
                weekendSurchargeRate: Math.max(0, Math.round(Number(weekendRate) || 0)),
              }}
              readOnly={isRejected}
              onSave={async (nextPricing) => {
                const ok = await patchEditor({ basePricePaise: Math.round(nextPricing.basePriceRupees * 100), hasWeekendSurcharge: nextPricing.hasWeekendSurcharge, weekendSurchargeRate: nextPricing.weekendSurchargeRate }, false);
                if (ok) { setBasePriceRupees(String(nextPricing.basePriceRupees)); setHasWeekendSurcharge(nextPricing.hasWeekendSurcharge); setWeekendRate(String(nextPricing.weekendSurchargeRate)); }
                return ok;
              }}
            />
          ) : section === 'discounts' ? (
            <MobileDiscountsEditor
              initialDiscounts={{ weekly: Number(weeklyDiscount || '0'), monthly: Number(monthlyDiscount || '0'), topRated: Number(topRatedDiscount || '0'), newListing: Number(newListingDiscount || '0'), lastMinute: Number(lastMinuteDiscount || '0') }}
              basePriceRupees={Math.max(0, Math.round(Number(basePriceRupees) || 0))}
              weekendPriceRupees={hasWeekendSurcharge && Number(weekendRate) > 0 ? Math.round((Number(basePriceRupees) || 0) * (1 + (Number(weekendRate) || 0) / 100)) : Math.max(0, Math.round(Number(basePriceRupees) || 0))}
              readOnly={isRejected}
              onSave={async (nextDiscounts) => {
                const ok = await patchEditor({ discounts: nextDiscounts }, false);
                if (ok) { setWeeklyDiscount(String(nextDiscounts.weekly)); setMonthlyDiscount(String(nextDiscounts.monthly)); setTopRatedDiscount(String(nextDiscounts.topRated)); setNewListingDiscount(String(nextDiscounts.newListing)); setLastMinuteDiscount(String(nextDiscounts.lastMinute)); }
                return ok;
              }}
            />
          ) : section === 'availability' ? (
            <MobileAvailabilityEditor settings={availability} readOnly={isRejected} onSaveAvailability={async (patch) => { const ok = await patchEditor(patch as MobileHostEditorPayload, false); if (ok) setAvailability((prev) => ({ ...prev, ...patch })); return ok; }} />
          ) : section === 'max-guests' ? (
            <MobileMaximumGuestsEditor savedGuestCapacity={guestCapacity} readOnly={isRejected} onSaveGuestCapacity={async (nextCap) => { const ok = await patchEditor({ guestCapacity: nextCap }, false); if (ok) setGuestCapacity(nextCap); return ok; }} />
          ) : section === 'description' ? (
            <MobileDescriptionEditor fields={descriptionFields} readOnly={isRejected} onRegisterBack={(fn) => { subBackRef.current = fn; }} onSaveDescription={async (patch) => { const ok = await patchEditor(patch, false); if (ok) setDescriptionFields((p) => ({ ...p, ...patch })); return ok; }} />
          ) : section === 'accessibility' ? (
            <MobileAccessibilityEditor savedFeatures={accessibilityFeatures} readOnly={isRejected} onRegisterBack={(fn) => { subBackRef.current = fn; }} onSaveFeatures={async (next) => { const ok = await patchEditor({ accessibilityFeatures: next }, false); if (ok) setAccessibilityFeatures(next); return ok; }} />
          ) : section === 'location' ? (
            <MobileLocationEditor location={locationState} amenityIds={amenityIds} readOnly={isRejected} onRegisterBack={(fn) => { subBackRef.current = fn; }} onSaveLocation={async (patch) => { const ok = await patchEditor(patch as MobileHostEditorPayload, false); if (ok) { if (Array.isArray(patch.amenityIds)) setAmenityIds(patch.amenityIds as string[]); setLocationState((prev) => normalizeLocationEditorData({ ...prev, ...patch })); } return ok; }} />
          ) : section === 'house-rules' ? (
            <MobileHouseRulesEditor rules={houseRules} guestCapacity={guestCapacity} readOnly={isRejected} onRegisterBack={(fn) => { subBackRef.current = fn; }} onSaveHouseRules={async (patch) => { const next = { ...houseRules, ...patch }; const ok = await patchEditor({ houseRules: next }, false); if (ok) setHouseRules(next); return ok; }} onSaveGuestCapacity={async (nextCap) => { const ok = await patchEditor({ guestCapacity: nextCap }, false); if (ok) setGuestCapacity(nextCap); return ok; }} />
          ) : (
            <MobileBookingSettingsEditor savedMode={normalizeBookingMode(effectiveBooking)} savedMessage={preBookingMessage} instantBookEnabled={instantBookEnabled} readOnly={isRejected} onSave={async (payload) => { const ok = await patchEditor(payload, false); if (ok) { if (payload.bookingType !== undefined) setBookingType(payload.bookingType); if (payload.preBookingMessage !== undefined) setPreBookingMessage(payload.preBookingMessage.trim()); } return ok; }} />
          )}
        </ScrollView>
        )}
      </View>
    </Modal>
  );
};
