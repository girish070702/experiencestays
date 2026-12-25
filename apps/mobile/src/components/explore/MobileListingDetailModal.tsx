import React, { useEffect, useState } from 'react';
import {
  Alert,
  Modal,
  SafeAreaView,
  ScrollView,
  Share,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RemoteHostListing } from '../../services/host-api';
import { fetchMobileWishlistIds, toggleMobileWishlistItem } from '../../services/wishlist-api';
import { COLORS } from '../../theme/tokens';
import { SafePhoto } from '../hosting/MobilePhotoTourModals';
import {
  extractMobileListingPhotos,
  MobileGuestPhotoTourModal,
} from './MobileGuestPhotoTourModal';
import {
  formatMobileShortDate,
  MobileAvailabilityCalendar,
} from './MobileAvailabilityCalendar';
import { MobileBookingSummary } from './MobileBookingSummary';
import { MobileRoomDetailSections } from './MobileRoomDetailSections';

interface MobileListingDetailModalProps {
  listing: RemoteHostListing | null;
  onClose: () => void;
}

export const MobileListingDetailModal: React.FC<MobileListingDetailModalProps> = ({
  listing,
  onClose,
}) => {
  const { width } = useWindowDimensions();
  const [isSaved, setIsSaved] = useState(false);
  const [showPhotoTour, setShowPhotoTour] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [guests, setGuests] = useState(1);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');

  useEffect(() => {
    setShowPhotoTour(false);
    setActivePhotoIndex(0);
    setGuests(1);
    if (!listing?.id) return;
    const minNights = Math.max(1, listing.minNights || 1);
    const start = new Date();
    start.setDate(start.getDate() + 3);
    const end = new Date(start);
    end.setDate(end.getDate() + minNights);
    setCheckIn(start.toISOString().slice(0, 10));
    setCheckOut(end.toISOString().slice(0, 10));
    void fetchMobileWishlistIds().then((ids) => setIsSaved(ids.includes(listing.id)));
  }, [listing?.id, listing?.minNights]);

  if (!listing) return null;

  const photoUrls = extractMobileListingPhotos(listing);
  const highlights = Array.isArray(listing.highlights) ? listing.highlights : [];
  const priceRupees = Math.round(
    listing.basePriceRupees || (listing.basePricePaise || 0) / 100,
  );
  const isInstant = listing.bookingType === 'INSTANT_BOOK';

  const handleToggleWishlist = async () => {
    try {
      const res = await toggleMobileWishlistItem(listing.id);
      setIsSaved(res.saved);
    } catch (err: any) {
      Alert.alert('Wishlist', err?.message || 'Please sign in to save listings.');
    }
  };

  return (
    <Modal visible={Boolean(listing)} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 18,
            paddingVertical: 12,
            borderBottomWidth: 1,
            borderBottomColor: '#EBEBEB',
          }}
        >
          <TouchableOpacity
            onPress={onClose}
            style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5F5F5' }}
            accessibilityLabel="Close listing details"
          >
            <Ionicons name="close" size={22} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={{ fontSize: 15, fontWeight: '700', color: COLORS.textPrimary }}>
            {listing.category}
          </Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TouchableOpacity
              onPress={() => void Share.share({ message: `${listing.propertyTitle} in ${listing.city}` })}
              style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5F5F5' }}
              accessibilityLabel="Share listing"
            >
              <Ionicons name="share-outline" size={20} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => void handleToggleWishlist()}
              style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5F5F5' }}
              accessibilityLabel={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
            >
              <Ionicons name={isSaved ? 'heart' : 'heart-outline'} size={20} color={isSaved ? '#FF385C' : COLORS.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          {photoUrls.length > 0 ? (
            <View style={{ position: 'relative' }}>
              <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={(e) => {
                  const idx = Math.round(e.nativeEvent.contentOffset.x / Math.max(1, width));
                  setActivePhotoIndex(Math.max(0, Math.min(idx, photoUrls.length - 1)));
                }}
              >
                {photoUrls.map((url, idx) => (
                  <TouchableOpacity
                    key={`${url}-${idx}`}
                    activeOpacity={0.92}
                    onPress={() => setShowPhotoTour(true)}
                  >
                    <SafePhoto
                      uri={url}
                      style={{ width, height: 270, backgroundColor: '#F3F4F6' }}
                    />
                  </TouchableOpacity>
                ))}
              </ScrollView>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => setShowPhotoTour(true)}
                style={{
                  position: 'absolute',
                  bottom: 12,
                  right: 14,
                  backgroundColor: 'rgba(17,24,39,0.78)',
                  paddingHorizontal: 11,
                  paddingVertical: 5,
                  borderRadius: 999,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <Ionicons name="images-outline" size={13} color="#FFFFFF" />
                <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: '700' }}>
                  {activePhotoIndex + 1} / {photoUrls.length}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={{ width, height: 220, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="image-outline" size={34} color="#9CA3AF" />
              <Text style={{ marginTop: 6, fontSize: 12, color: '#6B7280' }}>No photos available</Text>
            </View>
          )}

          <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 22, fontWeight: '700', color: COLORS.textPrimary }}>
              {listing.propertyTitle}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 }}>
              <Ionicons name="location-outline" size={16} color="#717171" />
              <Text style={{ fontSize: 14, color: '#717171', flex: 1 }}>
                {listing.city}, {listing.state}, {listing.country}
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: 8,
                marginTop: 14,
                paddingVertical: 14,
                borderTopWidth: 1,
                borderBottomWidth: 1,
                borderColor: '#EBEBEB',
              }}
            >
              <Text style={{ fontSize: 14, color: COLORS.textPrimary, fontWeight: '600' }}>
                {listing.guestCapacity} guests · {listing.bedrooms} bedrooms · {listing.beds} beds · {listing.bathrooms} baths
              </Text>
            </View>

            {highlights.length > 0 && (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
                {highlights.map((h) => (
                  <View key={h} style={{ paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, backgroundColor: '#FAF7F2', borderWidth: 1, borderColor: '#E8DFCE' }}>
                    <Text style={{ fontSize: 12, fontWeight: '600', color: '#9A420A' }}>{h}</Text>
                  </View>
                ))}
              </View>
            )}

            <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.textPrimary, marginTop: 20, marginBottom: 6 }}>
              About this place
            </Text>
            <Text style={{ fontSize: 14, color: '#4B5563', lineHeight: 21 }}>
              {listing.propertyDescription || 'A verified Experience Stays property.'}
            </Text>

            <MobileRoomDetailSections
              listing={listing}
              calendarAndBookingNode={
                <>
                  <MobileAvailabilityCalendar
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

                  <MobileBookingSummary
                    basePriceRupees={priceRupees}
                    hasWeekendSurcharge={listing.hasWeekendSurcharge}
                    weekendSurchargeRate={listing.weekendSurchargeRate}
                    discounts={listing.discounts}
                    guestCapacity={listing.guestCapacity || 1}
                    minNights={listing.minNights}
                    maxNights={listing.maxNights}
                    applicationNumber={listing.applicationNumber}
                    checkIn={checkIn}
                    checkOut={checkOut}
                    guests={guests}
                    onGuestsChange={setGuests}
                  />
                </>
              }
            />
          </View>
        </ScrollView>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 20,
            paddingVertical: 14,
            borderTopWidth: 1,
            borderTopColor: '#EBEBEB',
            backgroundColor: '#FFFFFF',
          }}
        >
          <View>
            <Text style={{ fontSize: 18, fontWeight: '700', color: COLORS.textPrimary }}>
              ₹{priceRupees.toLocaleString('en-IN')}{' '}
              <Text style={{ fontSize: 13, fontWeight: '400', color: '#717171' }}>night</Text>
            </Text>
            <Text style={{ fontSize: 12, color: '#717171' }}>
              {checkIn && checkOut
                ? `${formatMobileShortDate(checkIn)} – ${formatMobileShortDate(checkOut)}`
                : isInstant
                  ? 'Instant Book available'
                  : 'Host approval booking'}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() =>
              Alert.alert(
                isInstant ? 'Reserve' : 'Request to book',
                'Booking & checkout backend not available yet.',
              )
            }
            style={{ backgroundColor: '#E51D53', paddingHorizontal: 22, paddingVertical: 12, borderRadius: 12 }}
          >
            <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '700' }}>
              {isInstant ? 'Reserve' : 'Request to book'}
            </Text>
          </TouchableOpacity>
        </View>
        <MobileGuestPhotoTourModal
          visible={showPhotoTour}
          listing={listing}
          onClose={() => setShowPhotoTour(false)}
        />
      </SafeAreaView>
    </Modal>
  );
};
