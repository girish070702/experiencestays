import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import { formatMobileShortDate } from './MobileAvailabilityCalendar';

interface MobileBookingSummaryProps {
  basePriceRupees: number;
  hasWeekendSurcharge?: boolean;
  weekendSurchargeRate?: number;
  discounts?: Record<string, number> | null;
  guestCapacity: number;
  minNights?: number;
  maxNights?: number;
  applicationNumber: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  onGuestsChange: (nextGuests: number) => void;
}

export const MobileBookingSummary: React.FC<MobileBookingSummaryProps> = ({
  basePriceRupees,
  hasWeekendSurcharge,
  weekendSurchargeRate = 0,
  discounts = {},
  guestCapacity,
  minNights = 1,
  maxNights = 365,
  applicationNumber,
  checkIn,
  checkOut,
  guests,
  onGuestsChange,
}) => {
  const hasValidRange = Boolean(checkIn && checkOut);
  const nights = (() => {
    if (!checkIn || !checkOut) return Math.max(1, minNights);
    const start = new Date(checkIn).getTime();
    const end = new Date(checkOut).getTime();
    if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return Math.max(1, minNights);
    return Math.round((end - start) / (1000 * 60 * 60 * 24));
  })();

  const safeDiscounts = discounts || {};
  const subtotal = nights * basePriceRupees;
  const activeDiscountPct =
    nights >= 28 && (safeDiscounts.monthly || 0) > 0
      ? Number(safeDiscounts.monthly)
      : nights >= 7 && (safeDiscounts.weekly || 0) > 0
        ? Number(safeDiscounts.weekly)
        : (safeDiscounts.newListing || 0) > 0
          ? Number(safeDiscounts.newListing)
          : 0;
  const discountAmount = Math.round((subtotal * activeDiscountPct) / 100);
  const totalBeforeTaxes = Math.max(0, subtotal - discountAmount);

  const stayError = !hasValidRange
    ? 'Select check-in and checkout dates on the calendar above.'
    : nights < minNights
      ? `Minimum stay is ${minNights} ${minNights === 1 ? 'night' : 'nights'}.`
      : nights > maxNights
        ? `Maximum stay is ${maxNights} nights.`
        : null;

  return (
    <View style={styles.card}>
      <View style={styles.datesRow}>
        <View style={styles.dateBox}>
          <Text style={styles.dateLabel}>CHECK-IN</Text>
          <Text style={styles.dateVal}>{checkIn ? formatMobileShortDate(checkIn) : 'Add date'}</Text>
        </View>
        <View style={styles.vDivider} />
        <View style={styles.dateBox}>
          <Text style={styles.dateLabel}>CHECKOUT</Text>
          <Text style={styles.dateVal}>{checkOut ? formatMobileShortDate(checkOut) : 'Add date'}</Text>
        </View>
      </View>

      <View style={styles.guestsRow}>
        <View>
          <Text style={styles.dateLabel}>GUESTS</Text>
          <Text style={styles.dateVal}>
            {guests} {guests === 1 ? 'guest' : 'guests'} (max {guestCapacity})
          </Text>
        </View>
        <View style={styles.stepper}>
          <TouchableOpacity
            onPress={() => onGuestsChange(Math.max(1, guests - 1))}
            disabled={guests <= 1}
            style={[styles.stepBtn, guests <= 1 && { opacity: 0.35 }]}
            accessibilityLabel="Decrease guests"
          >
            <Ionicons name="remove" size={16} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => onGuestsChange(Math.min(guestCapacity, guests + 1))}
            disabled={guests >= guestCapacity}
            style={[styles.stepBtn, guests >= guestCapacity && { opacity: 0.35 }]}
            accessibilityLabel="Increase guests"
          >
            <Ionicons name="add" size={16} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      {stayError && <Text style={styles.errorText}>{stayError}</Text>}

      <View style={styles.priceRows}>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>
            ₹{basePriceRupees.toLocaleString('en-IN')} × {nights} {nights === 1 ? 'night' : 'nights'}
          </Text>
          <Text style={styles.priceVal}>₹{subtotal.toLocaleString('en-IN')}</Text>
        </View>
        {discountAmount > 0 && (
          <View style={styles.priceRow}>
            <Text style={styles.discountLabel}>Stay discount ({activeDiscountPct}%)</Text>
            <Text style={styles.discountLabel}>-₹{discountAmount.toLocaleString('en-IN')}</Text>
          </View>
        )}
        <View style={[styles.priceRow, styles.totalRow]}>
          <Text style={styles.totalText}>Total before taxes</Text>
          <Text style={styles.totalText}>₹{totalBeforeTaxes.toLocaleString('en-IN')}</Text>
        </View>
      </View>

      {hasWeekendSurcharge && (
        <Text style={styles.noteText}>
          Weekend surcharge: +{weekendSurchargeRate}% applies on Fri &amp; Sat nights.
        </Text>
      )}

      <View style={styles.badgeBox}>
        <Ionicons name="shield-checkmark-outline" size={16} color={COLORS.textPrimary} />
        <Text style={styles.badgeText}>
          Listing #{applicationNumber} — Verified by Experience Stays.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { marginTop: 18, borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#FFFFFF', padding: 14, gap: 12 },
  datesRow: { flexDirection: 'row', borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 12, overflow: 'hidden' },
  dateBox: { flex: 1, padding: 10 },
  vDivider: { width: 1, backgroundColor: '#D1D5DB' },
  dateLabel: { fontSize: 10, fontWeight: '700', color: '#4B5563', letterSpacing: 0.5 },
  dateVal: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary, marginTop: 2 },
  guestsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 12, padding: 10 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepBtn: { width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: '#D1D5DB', alignItems: 'center', justifyContent: 'center' },
  errorText: { fontSize: 12, color: '#E11D48', fontWeight: '600' },
  priceRows: { gap: 8, paddingTop: 4 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between' },
  priceLabel: { fontSize: 13, color: '#4B5563' },
  priceVal: { fontSize: 13, color: COLORS.textPrimary },
  discountLabel: { fontSize: 13, color: '#047857', fontWeight: '600' },
  totalRow: { borderTopWidth: 1, borderTopColor: '#E5E7EB', paddingTop: 10, marginTop: 2 },
  totalText: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  noteText: { fontSize: 12, color: COLORS.textMuted },
  badgeBox: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#F9FAFB', padding: 10, borderRadius: 10 },
  badgeText: { fontSize: 12, color: '#4B5563', flex: 1 },
});
