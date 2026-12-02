import React from 'react';
import {
  Image,
  Modal,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RemoteHostListing } from '../../services/host-api';
import { COLORS } from '../../theme/tokens';

interface MobileListingDetailModalProps {
  listing: RemoteHostListing | null;
  onClose: () => void;
}

export const MobileListingDetailModal: React.FC<MobileListingDetailModalProps> = ({
  listing,
  onClose,
}) => {
  if (!listing) return null;

  const photos = Array.isArray(listing.photos) ? listing.photos : [];
  const highlights = Array.isArray(listing.highlights) ? listing.highlights : [];
  const amenities = Array.isArray(listing.amenityIds) ? listing.amenityIds : [];
  const safety = listing.safetyDisclosures || {};
  const priceRupees = Math.round(
    listing.basePriceRupees || (listing.basePricePaise || 0) / 100,
  );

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
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          {photos.length > 0 && (
            <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
              {photos.map((p, idx) => (
                <Image
                  key={`${p.url}-${idx}`}
                  source={{ uri: p.url }}
                  style={{ width: 380, height: 260, backgroundColor: '#F3F4F6' }}
                  resizeMode="cover"
                />
              ))}
            </ScrollView>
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
                  <View key={h} style={{ paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, backgroundColor: '#F5F5F5' }}>
                    <Text style={{ fontSize: 12, fontWeight: '600', color: COLORS.textPrimary }}>{h}</Text>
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

            {amenities.length > 0 && (
              <View style={{ marginTop: 20 }}>
                <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 10 }}>
                  What this place offers
                </Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {amenities.map((am) => (
                    <View key={am} style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB' }}>
                      <Text style={{ fontSize: 13, color: COLORS.textPrimary }}>{am}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {(safety.hasExteriorCameras || safety.hasNoiseMonitors || safety.hasWeaponsOnProperty) && (
              <View style={{ marginTop: 20, padding: 14, borderRadius: 14, backgroundColor: '#FAFAFA', borderWidth: 1, borderColor: '#E5E7EB' }}>
                <Text style={{ fontSize: 14, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 }}>
                  Safety &amp; property notes
                </Text>
                {safety.hasExteriorCameras && <Text style={{ fontSize: 13, color: '#525252' }}>• Exterior security cameras</Text>}
                {safety.hasNoiseMonitors && <Text style={{ fontSize: 13, color: '#525252' }}>• Noise decibel monitors</Text>}
                {safety.hasWeaponsOnProperty && <Text style={{ fontSize: 13, color: '#525252' }}>• Weapons on property</Text>}
              </View>
            )}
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
              {listing.bookingType === 'INSTANT_BOOK' ? 'Instant Book available' : 'Host approval booking'}
            </Text>
          </View>
          <TouchableOpacity
            onPress={onClose}
            style={{ backgroundColor: '#E51D53', paddingHorizontal: 22, paddingVertical: 12, borderRadius: 12 }}
          >
            <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '700' }}>Got it</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
};
