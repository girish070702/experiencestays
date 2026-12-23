import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import {
  fetchMobilePlatformControls,
  MobileHostEditorPayload,
  RemoteHostListing,
  updateMobileHostListingEditor,
} from '../../services/host-api';
import { MobilePhotoTourSection } from './MobilePhotoTourSection';
import { MobilePropertyTypeSection } from './MobilePropertyTypeSection';
import { MobileSleepingArrangementsSection, MobileSleepingRoom } from './MobileSleepingArrangementsSection';
import {
  computeHubSummaries,
  editorShellStyles as styles,
  PhotoTourSummaryCard,
  SimpleSummaryCard,
  SleepingSummaryCard,
  TitleSummaryCard,
} from './MobileEditorCards';
import { MobileBookingPanel, MobileDiscountsPanel, MobilePricingPanel } from './MobilePricingDiscountsBooking';

type EditorSection =
  | 'hub'
  | 'photo-tour'
  | 'property-type'
  | 'sleeping-arrangements'
  | 'pricing'
  | 'discounts'
  | 'booking-settings';

interface HostListingEditorModalProps {
  visible: boolean;
  listing: RemoteHostListing | null;
  onClose: () => void;
  onSaved: (updated: RemoteHostListing) => void;
}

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
  const [allPhotos, setAllPhotos] = useState<string[]>([]);
  const [photoTour, setPhotoTour] = useState<Record<string, string[]>>({});
  const [activeSpaces, setActiveSpaces] = useState<string[]>([
    'living-room',
    'kitchen',
    'bedroom',
    'bathroom',
    'balcony',
  ]);
  const [sleepingArrangements, setSleepingArrangements] = useState<
    Record<string, MobileSleepingRoom>
  >({});
  const [basePriceRupees, setBasePriceRupees] = useState('0');
  const [hasWeekendSurcharge, setHasWeekendSurcharge] = useState(false);
  const [weekendRate, setWeekendRate] = useState('15');
  const [bookingType, setBookingType] = useState('MANUAL_REVIEW');
  const [preBookingMessage, setPreBookingMessage] = useState('');
  const [weeklyDiscount, setWeeklyDiscount] = useState('0');
  const [monthlyDiscount, setMonthlyDiscount] = useState('0');
  const [newListingDiscount, setNewListingDiscount] = useState('0');
  const [lastMinuteDiscount, setLastMinuteDiscount] = useState('0');

  useEffect(() => {
    if (!listing) return;
    setActiveTab('space');
    setSection('hub');
    setIsEditingTitle(false);
    setSaveState('idle');
    setErrorMsg(null);
    void fetchMobilePlatformControls().then((c) => setInstantBookEnabled(c.instantBookEnabled));

    setTitle(listing.propertyTitle || '');
    setCategory(listing.category || 'House');
    setPlaceType(listing.placeType || 'ENTIRE_PLACE');
    const photoUrls = (listing.photos || [])
      .map((p: any) => (typeof p === 'string' ? p : p?.url))
      .filter((u): u is string => typeof u === 'string' && Boolean(u.trim()));
    setAllPhotos(photoUrls);

    const tour = listing.photoTour && typeof listing.photoTour === 'object' ? listing.photoTour : {};
    setPhotoTour(tour);
    const tourKeys = Object.keys(tour).filter((k) => k !== 'additional');
    setActiveSpaces(
      tourKeys.length > 0 ? tourKeys : ['living-room', 'kitchen', 'bedroom', 'bathroom', 'balcony'],
    );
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
    setNewListingDiscount(String(listing.discounts?.newListing ?? 0));
    setLastMinuteDiscount(String(listing.discounts?.lastMinute ?? 0));
  }, [listing]);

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
  const hasBedroomPhoto = (photoTour['bedroom'] || []).length > 0;
  const showSleepingCard = hasLivingPhoto && hasBedroomPhoto;
  const sleepingRooms: MobileSleepingRoom[] =
    Object.keys(sleepingArrangements).length > 0
      ? Object.values(sleepingArrangements)
      : [
          { roomId: 'living-room', label: 'Living room', beds: {} },
          { roomId: 'bedroom-1', label: 'Bedroom', beds: {} },
        ];

  const { pricingSubtitle, discountSubtitle, effectiveBooking, bookingSubtitle } = computeHubSummaries({
    basePriceRupees,
    hasWeekendSurcharge,
    weekendRate,
    weeklyDiscount,
    monthlyDiscount,
    newListingDiscount,
    lastMinuteDiscount,
    instantBookEnabled,
    bookingType,
  });

  const handleBack = () => {
    setErrorMsg(null);
    if (section !== 'hub') {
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
            {saveState === 'saved' && (
              <Text style={styles.savedText}>✓ Saved</Text>
            )}
            <TouchableOpacity style={styles.roundBtn} accessibilityLabel="Listing settings">
              <Ionicons name="settings-outline" size={18} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        {section === 'hub' && (
          <View style={styles.tabWrap}>
            <TouchableOpacity
              onPress={() => setActiveTab('space')}
              style={[styles.tabBtn, activeTab === 'space' && styles.tabBtnActive]}
            >
              <Text style={[styles.tabText, activeTab === 'space' && styles.tabTextActive]}>
                Your space
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setActiveTab('arrival')}
              style={[styles.tabBtn, activeTab === 'arrival' && styles.tabBtnActive]}
            >
              <Text style={[styles.tabText, activeTab === 'arrival' && styles.tabTextActive]}>
                Arrival guide
              </Text>
            </TouchableOpacity>
          </View>
        )}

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
              <PhotoTourSummaryCard
                bedrooms={listing.bedrooms || 1}
                beds={listing.beds || 1}
                bathrooms={listing.bathrooms || 1}
                allPhotos={allPhotos}
                onPress={() => setSection('photo-tour')}
              />
              <TitleSummaryCard
                title={title}
                isEditing={isEditingTitle}
                readOnly={isRejected}
                onChangeTitle={setTitle}
                onToggleEdit={() => setIsEditingTitle((p) => !p)}
                onSaveTitle={async () => {
                  const clean = title.trim();
                  if (!clean) return setErrorMsg('Listing title cannot be empty.');
                  if (await patchEditor({ title: clean })) setIsEditingTitle(false);
                }}
              />
              <SimpleSummaryCard title="Property type" subtitle={`${(placeType || '').replace('_', ' ')} · ${category}`} onPress={() => setSection('property-type')} />
              {showSleepingCard && (
                <SleepingSummaryCard rooms={sleepingRooms} photoTour={photoTour} onPress={() => setSection('sleeping-arrangements')} />
              )}
              <SimpleSummaryCard title="Pricing" subtitle={pricingSubtitle} onPress={() => setSection('pricing')} />
              <SimpleSummaryCard title="Discounts" subtitle={discountSubtitle} onPress={() => setSection('discounts')} />
              <SimpleSummaryCard title="Booking settings" subtitle={bookingSubtitle} onPress={() => setSection('booking-settings')} />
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
              <MobilePropertyTypeSection
                placeType={placeType}
                category={category}
                readOnly={isRejected}
                onChangePlaceType={setPlaceType}
                onChangeCategory={setCategory}
              />
              {!isRejected && (
                <TouchableOpacity
                  onPress={() => void patchEditor({ category, placeType }, true)}
                  style={styles.primaryBtn}
                >
                  <Text style={styles.primaryBtnText}>Save property type</Text>
                </TouchableOpacity>
              )}
            </View>
          ) : section === 'sleeping-arrangements' ? (
            <View style={{ gap: 12 }}>
              <MobileSleepingArrangementsSection
                arrangements={sleepingArrangements}
                readOnly={isRejected}
                onChange={setSleepingArrangements}
              />
              {!isRejected && (
                <TouchableOpacity
                  onPress={() => void patchEditor({ sleepingArrangements }, true)}
                  style={styles.primaryBtn}
                >
                  <Text style={styles.primaryBtnText}>Save sleeping arrangements</Text>
                </TouchableOpacity>
              )}
            </View>
          ) : section === 'pricing' ? (
            <MobilePricingPanel
              basePriceRupees={basePriceRupees}
              hasWeekendSurcharge={hasWeekendSurcharge}
              weekendRate={weekendRate}
              readOnly={isRejected}
              onChangeBase={setBasePriceRupees}
              onToggleWeekend={setHasWeekendSurcharge}
              onChangeWeekendRate={setWeekendRate}
              onSave={() =>
                void patchEditor(
                  {
                    basePricePaise: Math.round(Number(basePriceRupees || '0') * 100),
                    hasWeekendSurcharge,
                    weekendSurchargeRate: hasWeekendSurcharge ? Math.round(Number(weekendRate || '0')) : 0,
                  },
                  true,
                )
              }
            />
          ) : section === 'discounts' ? (
            <MobileDiscountsPanel
              weekly={weeklyDiscount}
              monthly={monthlyDiscount}
              newListing={newListingDiscount}
              lastMinute={lastMinuteDiscount}
              readOnly={isRejected}
              onChange={(k, v) => {
                if (k === 'weekly') setWeeklyDiscount(v);
                else if (k === 'monthly') setMonthlyDiscount(v);
                else if (k === 'newListing') setNewListingDiscount(v);
                else setLastMinuteDiscount(v);
              }}
              onSave={() =>
                void patchEditor(
                  {
                    discounts: {
                      weekly: Number(weeklyDiscount || '0'),
                      monthly: Number(monthlyDiscount || '0'),
                      newListing: Number(newListingDiscount || '0'),
                      lastMinute: Number(lastMinuteDiscount || '0'),
                    },
                  },
                  true,
                )
              }
            />
          ) : (
            <MobileBookingPanel
              effectiveBooking={effectiveBooking}
              instantBookEnabled={instantBookEnabled}
              preBookingMessage={preBookingMessage}
              readOnly={isRejected}
              onSelectBooking={setBookingType}
              onChangeMessage={setPreBookingMessage}
              onSave={() =>
                void patchEditor(
                  { bookingType: effectiveBooking, preBookingMessage: preBookingMessage.trim() },
                  true,
                )
              }
            />
          )}
        </ScrollView>
      </View>
    </Modal>
  );
};
