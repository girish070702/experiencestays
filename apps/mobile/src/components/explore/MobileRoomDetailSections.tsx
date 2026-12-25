import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RemoteHostListing, resolveMobileMediaUrl } from '../../services/host-api';
import { COLORS } from '../../theme/tokens';
import { MobileAmenityIcon } from '../hosting/MobileAmenityIcon';
import { getAmenityLabel } from '../hosting/mobile-amenities-catalog';
import { getAccessibilityFeatureLabel } from '../hosting/mobile-accessibility.types';
import { getScenicViewLabel } from '../hosting/mobile-location.types';
import { buildMobileSleepingRooms, MobileSleepingRoom } from '../hosting/MobileSleepingArrangementsSection';
import { getHouseRuleSummaryItems, normalizeHouseRules } from '../hosting/mobile-house-rules.types';
import { SafePhoto } from '../hosting/MobilePhotoTourModals';

export const MobileRoomDetailSections: React.FC<{
  listing: RemoteHostListing;
  calendarAndBookingNode?: React.ReactNode;
}> = ({ listing, calendarAndBookingNode }) => {
  const [showAllAmenities, setShowAllAmenities] = useState(false);

  const amenityIds = Array.isArray(listing.amenityIds) ? listing.amenityIds : [];
  const accessibility = Array.isArray(listing.accessibilityFeatures) ? listing.accessibilityFeatures : [];
  const scenicViews = Array.isArray(listing.scenicViews) ? listing.scenicViews : [];
  const sleepingRooms = buildMobileSleepingRooms(
    (listing.sleepingArrangements || {}) as Record<string, MobileSleepingRoom>,
    listing.bedrooms || 1,
  );
  const rules = normalizeHouseRules(listing.houseRules);
  const ruleItems = getHouseRuleSummaryItems(rules, listing.guestCapacity || 1);
  const safety = (listing.safetyDisclosures || {}) as Record<string, boolean>;

  return (
    <View style={styles.sectionsWrap}>
      {(listing.propertySize || listing.yearBuilt || listing.totalFloors) && (
        <View style={styles.block}>
          <Text style={styles.heading}>Property details</Text>
          <View style={styles.chipsRow}>
            {!!listing.propertySize && (
              <View style={styles.chip}>
                <Text style={styles.chipText}>
                  Size: {listing.propertySize} {listing.sizeUnit || 'sq ft'}
                </Text>
              </View>
            )}
            {!!listing.totalFloors && (
              <View style={styles.chip}>
                <Text style={styles.chipText}>
                  Floor {listing.listingFloor || 1} of {listing.totalFloors}
                </Text>
              </View>
            )}
            {!!listing.yearBuilt && (
              <View style={styles.chip}>
                <Text style={styles.chipText}>Built in {listing.yearBuilt}</Text>
              </View>
            )}
          </View>
        </View>
      )}

      {(listing.propertyDetailsText || listing.guestAccessText || listing.guestInteractionText || listing.otherDetailsText) && (
        <View style={styles.block}>
          {!!listing.propertyDetailsText && (
            <View style={styles.subBlock}>
              <Text style={styles.subHeading}>The space</Text>
              <Text style={styles.bodyText}>{listing.propertyDetailsText}</Text>
            </View>
          )}
          {!!listing.guestAccessText && (
            <View style={styles.subBlock}>
              <Text style={styles.subHeading}>Guest access</Text>
              <Text style={styles.bodyText}>{listing.guestAccessText}</Text>
            </View>
          )}
          {!!listing.guestInteractionText && (
            <View style={styles.subBlock}>
              <Text style={styles.subHeading}>Interaction with guests</Text>
              <Text style={styles.bodyText}>{listing.guestInteractionText}</Text>
            </View>
          )}
          {!!listing.otherDetailsText && (
            <View style={styles.subBlock}>
              <Text style={styles.subHeading}>Other details to note</Text>
              <Text style={styles.bodyText}>{listing.otherDetailsText}</Text>
            </View>
          )}
        </View>
      )}

      {sleepingRooms.length > 0 && (
        <View style={styles.block}>
          <Text style={styles.heading}>Where you&apos;ll sleep</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sleepRow}>
            {sleepingRooms.map((room) => {
              const thumb = room.roomId === 'living-room' ? listing.photoTour?.['living-room']?.[0] : listing.photoTour?.[room.roomId]?.[0] || listing.photoTour?.['bedroom']?.[0];
              const bedsList = Object.entries(room.beds || {}).filter(([, c]) => c > 0).map(([k, c]) => `${c} ${k.replace(/_/g, ' ')}`).join(', ');
              return (
                <View key={room.roomId} style={styles.sleepCard}>
                  <SafePhoto uri={resolveMobileMediaUrl(thumb)} style={styles.sleepImg} iconSize={20} />
                  <Text style={styles.sleepTitle}>{room.label}</Text>
                  <Text style={styles.sleepSub}>{bedsList || 'Standard bedding'}</Text>
                </View>
              );
            })}
          </ScrollView>
        </View>
      )}

      {amenityIds.length > 0 && (
        <View style={styles.block}>
          <Text style={styles.heading}>What this place offers</Text>
          <View style={styles.amenityList}>
            {(showAllAmenities ? amenityIds : amenityIds.slice(0, 6)).map((id) => (
              <View key={id} style={styles.amenityRow}>
                <MobileAmenityIcon amenityId={id} size={20} color={COLORS.textPrimary} />
                <Text style={styles.amenityLabel}>{getAmenityLabel(id)}</Text>
              </View>
            ))}
          </View>
          {amenityIds.length > 6 && (
            <TouchableOpacity onPress={() => setShowAllAmenities((p) => !p)} style={styles.outlineBtn}>
              <Text style={styles.outlineBtnText}>
                {showAllAmenities ? 'Show fewer amenities' : `Show all ${amenityIds.length} amenities`}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {accessibility.length > 0 && (
        <View style={styles.block}>
          <Text style={styles.heading}>Accessibility features</Text>
          {accessibility.map((fid) => (
            <Text key={fid} style={styles.bulletText}>• {getAccessibilityFeatureLabel(fid)}</Text>
          ))}
        </View>
      )}

      {calendarAndBookingNode}

      {listing.host && (
        <View style={styles.hostCard}>
          <View style={styles.hostAvatar}>
            <Text style={styles.hostInitial}>
              {listing.host.firstName?.charAt(0).toUpperCase() || 'H'}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.subHeading}>Hosted by {listing.host.firstName}</Text>
            <Text style={styles.mutedSmall}>
              {listing.host.isIdentityVerified ? 'Identity verified · ' : ''}
              {listing.host.memberSince
                ? `Member since ${new Date(listing.host.memberSince).getFullYear()}`
                : 'Verified host'}
            </Text>
          </View>
        </View>
      )}

      <View style={styles.block}>
        <Text style={styles.heading}>Where you&apos;ll be</Text>
        <Text style={styles.bodyText}>
          {listing.isPreciseLocation ? listing.formattedAddress : `${listing.city}, ${listing.state}, ${listing.country}`}
        </Text>
        {!!listing.neighbourhoodDescription && <Text style={styles.bodyText}>{listing.neighbourhoodDescription}</Text>}
        {!!listing.gettingAroundText && <Text style={styles.bodyText}>{listing.gettingAroundText}</Text>}
        {scenicViews.length > 0 && (
          <Text style={styles.mutedSmall}>Views: {scenicViews.map(getScenicViewLabel).join(', ')}</Text>
        )}
      </View>

      <View style={styles.block}>
        <Text style={styles.heading}>Reviews</Text>
        <View style={styles.noticeBox}>
          <Text style={styles.noticeText}>Reviews backend not available yet.</Text>
        </View>
      </View>

      <View style={styles.block}>
        <Text style={styles.heading}>Things to know</Text>
        <Text style={styles.subHeading}>House rules</Text>
        {ruleItems.map((r) => (
          <Text key={r.id} style={styles.bulletText}>• {r.label}</Text>
        ))}
        <Text style={[styles.subHeading, { marginTop: 10 }]}>Safety &amp; property</Text>
        <Text style={styles.bulletText}>• {amenityIds.includes('smoke_alarm') ? 'Smoke alarm installed' : 'No smoke alarm reported'}</Text>
        <Text style={styles.bulletText}>• {amenityIds.includes('carbon_monoxide_alarm') ? 'Carbon monoxide alarm installed' : 'No CO alarm reported'}</Text>
        {safety.hasExteriorCameras && <Text style={styles.bulletText}>• Exterior security cameras present</Text>}
        {safety.hasNoiseMonitors && <Text style={styles.bulletText}>• Noise decibel monitors present</Text>}
        {safety.hasWeaponsOnProperty && <Text style={styles.bulletText}>• Weapons on property</Text>}
        <Text style={[styles.subHeading, { marginTop: 10 }]}>Cancellation policy</Text>
        <Text style={styles.mutedSmall}>
          {listing.shortTermCancellationPolicy
            ? `Short-term: ${listing.shortTermCancellationPolicy.replace(/_/g, ' ')}${listing.nonRefundableOption ? ' (Non-refundable discount option enabled)' : ''}`
            : 'Standard host cancellation terms apply.'}
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => Alert.alert('Contact host', 'Messaging backend not available yet.')}
        style={styles.outlineBtn}
      >
        <View style={styles.contactRow}>
          <Ionicons name="chatbubble-outline" size={16} color={COLORS.textPrimary} />
          <Text style={styles.outlineBtnText}>Contact host</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  sectionsWrap: { gap: 20, marginTop: 18 },
  block: { paddingTop: 16, borderTopWidth: 1, borderTopColor: '#EBEBEB', gap: 8 },
  subBlock: { gap: 4 },
  heading: { fontSize: 17, fontWeight: '700', color: COLORS.textPrimary },
  subHeading: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  bodyText: { fontSize: 14, color: '#4B5563', lineHeight: 20 },
  mutedSmall: { fontSize: 12, color: COLORS.textMuted },
  bulletText: { fontSize: 13, color: '#4B5563', lineHeight: 19 },
  sleepRow: { gap: 12, paddingVertical: 4 },
  sleepCard: { width: 156, borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB', overflow: 'hidden', paddingBottom: 12, backgroundColor: '#FFFFFF', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 },
  sleepImg: { width: '100%', height: 90, backgroundColor: '#F3F4F6' },
  sleepTitle: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary, paddingHorizontal: 10, marginTop: 8 },
  sleepSub: { fontSize: 11, color: COLORS.textMuted, paddingHorizontal: 10, marginTop: 2 },
  amenityList: { gap: 10 },
  amenityRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  amenityLabel: { fontSize: 14, color: COLORS.textPrimary },
  outlineBtn: { marginTop: 6, borderWidth: 1, borderColor: COLORS.textPrimary, borderRadius: 12, paddingVertical: 11, alignItems: 'center' },
  outlineBtnText: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary },
  noticeBox: { borderRadius: 12, borderWidth: 1, borderStyle: 'dashed', borderColor: '#D1D5DB', padding: 14, backgroundColor: '#F9FAFB' },
  noticeText: { fontSize: 13, color: COLORS.textMuted },
  contactRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  hostCard: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#EBEBEB' },
  hostAvatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center' },
  hostInitial: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, backgroundColor: '#F3F4F6' },
  chipText: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary },
});
