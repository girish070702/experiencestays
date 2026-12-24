import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import { resolveMobileMediaUrl } from '../../services/host-api';
import { MobileSleepingRoom } from './MobileSleepingArrangementsSection';

const SafeThumb: React.FC<{ uri?: string; style: any; iconSize?: number }> = ({
  uri,
  style,
  iconSize = 18,
}) => {
  const [failed, setFailed] = useState(false);
  useEffect(() => { setFailed(false); }, [uri]);
  if (!uri || failed) {
    return (
      <View style={[style, styles.thumbFallback]}>
        <Ionicons name="image-outline" size={iconSize} color="#9CA3AF" />
      </View>
    );
  }
  return <Image source={{ uri }} style={style} resizeMode="cover" onError={() => setFailed(true)} />;
};

export const PhotoTourSummaryCard: React.FC<{
  bedrooms: number;
  beds: number;
  bathrooms: number;
  allPhotos: string[];
  onPress: () => void;
}> = ({ bedrooms, beds, bathrooms, allPhotos, onPress }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.activeCard}>
    <Text style={styles.cardTitle}>Photo tour</Text>
    <Text style={styles.cardSub}>
      {bedrooms} {bedrooms === 1 ? 'bedroom' : 'bedrooms'} · {beds} {beds === 1 ? 'bed' : 'beds'} ·{' '}
      {bathrooms} {bathrooms === 1 ? 'bath' : 'baths'}
    </Text>
    <View style={styles.fanRow}>
      {allPhotos.slice(0, 3).map((url, idx) => (
        <View
          key={`${url}-${idx}`}
          style={[
            styles.fanBox,
            idx === 0 && { transform: [{ rotate: '-6deg' }, { translateX: 10 }], zIndex: 1 },
            idx === 1 && { transform: [{ scale: 1.08 }], zIndex: 10 },
            idx === 2 && { transform: [{ rotate: '6deg' }, { translateX: -10 }], zIndex: 1 },
          ]}
        >
          <SafeThumb uri={resolveMobileMediaUrl(url)} style={styles.fanImg} iconSize={20} />
        </View>
      ))}
      <View style={styles.photoCountPill}>
        <Text style={styles.photoCountText}>{allPhotos.length} photos</Text>
      </View>
    </View>
  </TouchableOpacity>
);

export const TitleSummaryCard: React.FC<{
  title: string;
  isEditing: boolean;
  readOnly?: boolean;
  onChangeTitle: (val: string) => void;
  onToggleEdit: () => void;
  onSaveTitle: () => void;
}> = ({ title, isEditing, readOnly, onChangeTitle, onToggleEdit, onSaveTitle }) => (
  <View style={styles.card}>
    <View style={styles.rowBetween}>
      <Text style={styles.cardTitle}>Title</Text>
      {!readOnly && (
        <TouchableOpacity onPress={onToggleEdit} style={{ padding: 4 }} accessibilityLabel="Edit title">
          <Ionicons name="pencil-outline" size={15} color="#6B7280" />
        </TouchableOpacity>
      )}
    </View>
    {isEditing ? (
      <View style={{ marginTop: 8, gap: 8 }}>
        <TextInput
          value={title}
          onChangeText={(t) => onChangeTitle(t.slice(0, 100))}
          maxLength={100}
          style={styles.input}
          placeholder="Property title"
        />
        <View style={styles.rowBetween}>
          <TouchableOpacity onPress={onSaveTitle} style={styles.smallSaveBtn}>
            <Text style={styles.smallSaveText}>Save title</Text>
          </TouchableOpacity>
          <Text style={styles.cardSub}>{title.length}/100</Text>
        </View>
      </View>
    ) : (
      <Text style={styles.cardValue} numberOfLines={2}>
        {title}
      </Text>
    )}
  </View>
);

export const SleepingSummaryCard: React.FC<{
  rooms: MobileSleepingRoom[];
  photoTour: Record<string, string[]>;
  onPress: () => void;
}> = ({ rooms, photoTour, onPress }) => {
  const summarize = (beds: Record<string, number> = {}) => {
    const entries = Object.entries(beds).filter(([, c]) => c > 0);
    if (entries.length === 0) return 'Add beds';
    return entries.map(([k, c]) => `${c} ${k.replace(/_/g, ' ')}`).join(', ');
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.card}>
      <Text style={styles.cardTitle}>Sleeping arrangements</Text>
      <View style={{ gap: 10, marginTop: 10 }}>
        {rooms.map((room) => {
          const thumbUrl =
            room.roomId === 'living-room'
              ? photoTour['living-room']?.[0]
              : photoTour[room.roomId]?.[0] || photoTour['bedroom']?.[0];
          return (
            <View key={room.roomId} style={styles.sleepRow}>
              <SafeThumb uri={resolveMobileMediaUrl(thumbUrl)} style={styles.sleepThumb} />
              <View style={{ flex: 1 }}>
                <Text style={styles.sleepLabel}>{room.label}</Text>
                <Text style={styles.sleepSub}>{summarize(room.beds)}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </TouchableOpacity>
  );
};

export const SimpleSummaryCard: React.FC<{
  title: string;
  subtitle: string;
  onPress: () => void;
}> = ({ title, subtitle, onPress }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.card}>
    <Text style={styles.cardTitle}>{title}</Text>
    <Text style={styles.cardSub}>{subtitle}</Text>
  </TouchableOpacity>
);

export const SquareSummaryCard: React.FC<{
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}> = ({ title, subtitle, icon, onPress }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.squareCard}>
    <View style={styles.rowBetween}>
      <Text style={styles.squareTitle} numberOfLines={2}>{title}</Text>
      <Ionicons name={icon} size={18} color={COLORS.textMuted} />
    </View>
    <Text style={styles.squareSub} numberOfLines={3}>{subtitle}</Text>
  </TouchableOpacity>
);

export const LocationSummaryCard: React.FC<{
  formattedAddress: string;
  city: string;
  state: string;
  isPreciseLocation: boolean;
  onPress: () => void;
}> = ({ formattedAddress, city, state, isPreciseLocation, onPress }) => {
  const displayAddress = formattedAddress || [city, state].filter(Boolean).join(', ') || 'Add location';
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.card}>
      <Text style={styles.cardTitle}>Location</Text>
      <View style={styles.locMapBox}>
        <View style={styles.locGridH1} />
        <View style={styles.locGridH2} />
        <View style={styles.locGridV1} />
        <View style={styles.locGridV2} />
        {isPreciseLocation ? (
          <View style={styles.locPrecisePin}>
            <Ionicons name="location" size={18} color="#FFFFFF" />
          </View>
        ) : (
          <View style={styles.locApproxOuter}>
            <View style={styles.locApproxInner}>
              <Ionicons name="home" size={15} color="#FFFFFF" />
            </View>
          </View>
        )}
      </View>
      <Text style={styles.cardSub} numberOfLines={2}>{displayAddress}</Text>
    </TouchableOpacity>
  );
};

export function computeHubSummaries(params: {
  basePriceRupees: string;
  hasWeekendSurcharge: boolean;
  weekendRate: string;
  weeklyDiscount: string;
  monthlyDiscount: string;
  topRatedDiscount?: string;
  newListingDiscount: string;
  lastMinuteDiscount: string;
  instantBookEnabled: boolean;
  bookingType: string;
}) {
  const baseNum = Math.max(0, Math.round(Number(params.basePriceRupees) || 0));
  const rateNum = Math.max(0, Math.round(Number(params.weekendRate) || 0));
  const weekendNum =
    params.hasWeekendSurcharge && rateNum > 0
      ? Math.round(baseNum * (1 + rateNum / 100))
      : baseNum;
  const pricingSubtitle =
    weekendNum > baseNum
      ? `₹${baseNum.toLocaleString('en-IN')} – ₹${weekendNum.toLocaleString('en-IN')} per night`
      : `₹${baseNum.toLocaleString('en-IN')} per night`;

  const discountParts = [
    Number(params.weeklyDiscount) > 0 ? `${params.weeklyDiscount}% weekly discount` : null,
    Number(params.monthlyDiscount) > 0 ? `${params.monthlyDiscount}% monthly discount` : null,
    Number(params.topRatedDiscount) > 0 ? `${params.topRatedDiscount}% top-rated guest discount` : null,
    Number(params.newListingDiscount) > 0 ? `${params.newListingDiscount}% new listing discount` : null,
    Number(params.lastMinuteDiscount) > 0 ? `${params.lastMinuteDiscount}% last-minute discount` : null,
  ].filter(Boolean);
  const discountSubtitle = discountParts.length > 0 ? discountParts.join(' · ') : 'No discounts set';

  const effectiveBooking = params.instantBookEnabled ? params.bookingType : 'MANUAL_REVIEW';
  const bookingSubtitle =
    effectiveBooking === 'INSTANT_BOOK' || effectiveBooking === 'INSTANT'
      ? 'All bookings are automatically approved.'
      : effectiveBooking === 'INSTANT_TRACK_RECORD'
        ? 'Instant Book for guests with a good track record.'
        : 'All bookings require your approval.';

  return { pricingSubtitle, discountSubtitle, effectiveBooking, bookingSubtitle };
}

export const editorShellStyles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 18, paddingBottom: 12 },
  roundBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, fontSize: 19, fontWeight: '700', color: COLORS.textPrimary, marginLeft: 12 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  savedText: { fontSize: 12, color: '#059669', fontWeight: '600' },
  tabWrap: { flexDirection: 'row', backgroundColor: '#F3F4F6', marginHorizontal: 16, marginBottom: 8, padding: 4, borderRadius: 999 },
  tabBtn: { flex: 1, paddingVertical: 8, borderRadius: 999, alignItems: 'center' },
  tabBtnActive: { backgroundColor: '#FFFFFF', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 3, elevation: 1 },
  tabText: { fontSize: 13, fontWeight: '600', color: '#6B7280' },
  tabTextActive: { color: COLORS.textPrimary },
  scrollContent: { padding: 16, paddingBottom: 40, gap: 12 },
  rejectedBanner: { padding: 12, borderRadius: 12, backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FECACA' },
  rejectedText: { fontSize: 12, fontWeight: '600', color: '#991B1B' },
  errorBanner: { padding: 12, borderRadius: 12, backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FECACA' },
  errorText: { fontSize: 12, fontWeight: '600', color: '#991B1B' },
  infoBanner: { padding: 12, borderRadius: 12, backgroundColor: '#FFFBEB', borderWidth: 1, borderColor: '#FDE68A' },
  infoText: { fontSize: 12, color: '#92400E', fontWeight: '500' },
  arrivalCard: { borderRadius: 18, borderWidth: 1, borderColor: '#E5E7EB', padding: 24, alignItems: 'center' },
  arrivalTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  arrivalSub: { fontSize: 13, color: COLORS.textMuted, marginTop: 4, textAlign: 'center' },
  primaryBtn: { backgroundColor: '#111827', paddingVertical: 12, borderRadius: 12, alignItems: 'center', marginTop: 4 },
  primaryBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
});

const styles = StyleSheet.create({
  activeCard: {
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderWidth: 1.5,
    borderColor: '#111827',
  },
  card: {
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardTitle: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  cardSub: { fontSize: 12, color: COLORS.textMuted, marginTop: 3 },
  cardValue: { fontSize: 14, color: '#4B5563', marginTop: 4 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  fanRow: {
    marginTop: 14,
    height: 92,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  fanBox: {
    width: 76,
    height: 76,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
  fanImg: { width: '100%', height: '100%' },
  thumbFallback: { backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  photoCountPill: {
    position: 'absolute',
    top: 2,
    zIndex: 20,
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  photoCountText: { fontSize: 11, fontWeight: '700', color: COLORS.textPrimary },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  smallSaveBtn: {
    backgroundColor: '#111827',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  smallSaveText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  sleepRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  sleepThumb: { width: 42, height: 42, borderRadius: 10, backgroundColor: '#F3F4F6' },
  sleepLabel: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary },
  sleepSub: { fontSize: 12, color: COLORS.textMuted, marginTop: 1 },
  squareRow: { flexDirection: 'row', gap: 10 },
  squareCard: {
    flex: 1,
    maxHeight: 126,
    aspectRatio: 1.15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    padding: 12,
    justifyContent: 'space-between',
  },
  squareTitle: { flex: 1, fontSize: 14, fontWeight: '600', color: COLORS.textPrimary, paddingRight: 6 },
  squareSub: { fontSize: 12, color: COLORS.textMuted, lineHeight: 17 },
  locMapBox: {
    marginTop: 10,
    marginBottom: 4,
    height: 112,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  locGridH1: { position: 'absolute', left: 0, right: 0, top: '33%', height: 1, backgroundColor: '#E5E7EB' },
  locGridH2: { position: 'absolute', left: 0, right: 0, top: '66%', height: 1, backgroundColor: '#E5E7EB' },
  locGridV1: { position: 'absolute', top: 0, bottom: 0, left: '33%', width: 1, backgroundColor: '#E5E7EB' },
  locGridV2: { position: 'absolute', top: 0, bottom: 0, left: '66%', width: 1, backgroundColor: '#E5E7EB' },
  locApproxOuter: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(17,24,39,0.14)', alignItems: 'center', justifyContent: 'center' },
  locApproxInner: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center' },
  locPrecisePin: { width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.brand, alignItems: 'center', justifyContent: 'center' },
});
