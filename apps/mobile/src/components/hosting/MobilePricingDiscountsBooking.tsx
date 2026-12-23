import React from 'react';
import { StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../../theme/tokens';

const BOOKING_OPTIONS = [
  { value: 'MANUAL_REVIEW', label: 'Approve all bookings' },
  { value: 'INSTANT_BOOK', label: 'Instant Book' },
  { value: 'INSTANT_TRACK_RECORD', label: 'Good track record' },
] as const;

export const MobilePricingPanel: React.FC<{
  basePriceRupees: string;
  hasWeekendSurcharge: boolean;
  weekendRate: string;
  readOnly: boolean;
  onChangeBase: (v: string) => void;
  onToggleWeekend: (v: boolean) => void;
  onChangeWeekendRate: (v: string) => void;
  onSave: () => void;
}> = ({
  basePriceRupees,
  hasWeekendSurcharge,
  weekendRate,
  readOnly,
  onChangeBase,
  onToggleWeekend,
  onChangeWeekendRate,
  onSave,
}) => (
  <View style={styles.card}>
    <Text style={styles.label}>Nightly base price (₹)</Text>
    <TextInput value={basePriceRupees} onChangeText={onChangeBase} editable={!readOnly} keyboardType="numeric" style={styles.input} />
    <View style={styles.switchRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>Weekend surcharge</Text>
        <Text style={styles.helperText}>Extra % on Fri &amp; Sat nights</Text>
      </View>
      <Switch value={hasWeekendSurcharge} onValueChange={onToggleWeekend} disabled={readOnly} />
    </View>
    {hasWeekendSurcharge && (
      <TextInput value={weekendRate} onChangeText={onChangeWeekendRate} editable={!readOnly} keyboardType="numeric" style={styles.input} />
    )}
    {!readOnly && (
      <TouchableOpacity onPress={onSave} style={styles.primaryBtn}>
        <Text style={styles.primaryBtnText}>Save pricing</Text>
      </TouchableOpacity>
    )}
  </View>
);

export const MobileDiscountsPanel: React.FC<{
  weekly: string;
  monthly: string;
  newListing: string;
  lastMinute: string;
  readOnly: boolean;
  onChange: (key: 'weekly' | 'monthly' | 'newListing' | 'lastMinute', val: string) => void;
  onSave: () => void;
}> = ({ weekly, monthly, newListing, lastMinute, readOnly, onChange, onSave }) => (
  <View style={styles.card}>
    <Text style={styles.label}>Weekly discount (%)</Text>
    <TextInput value={weekly} onChangeText={(v) => onChange('weekly', v)} editable={!readOnly} keyboardType="numeric" style={styles.input} />
    <Text style={styles.label}>Monthly discount (%)</Text>
    <TextInput value={monthly} onChangeText={(v) => onChange('monthly', v)} editable={!readOnly} keyboardType="numeric" style={styles.input} />
    <Text style={styles.label}>New listing promotion (%)</Text>
    <TextInput value={newListing} onChangeText={(v) => onChange('newListing', v)} editable={!readOnly} keyboardType="numeric" style={styles.input} />
    <Text style={styles.label}>Last-minute discount (%)</Text>
    <TextInput value={lastMinute} onChangeText={(v) => onChange('lastMinute', v)} editable={!readOnly} keyboardType="numeric" style={styles.input} />
    {!readOnly && (
      <TouchableOpacity onPress={onSave} style={styles.primaryBtn}>
        <Text style={styles.primaryBtnText}>Save discounts</Text>
      </TouchableOpacity>
    )}
  </View>
);

export const MobileBookingPanel: React.FC<{
  effectiveBooking: string;
  instantBookEnabled: boolean;
  preBookingMessage: string;
  readOnly: boolean;
  onSelectBooking: (val: string) => void;
  onChangeMessage: (val: string) => void;
  onSave: () => void;
}> = ({
  effectiveBooking,
  instantBookEnabled,
  preBookingMessage,
  readOnly,
  onSelectBooking,
  onChangeMessage,
  onSave,
}) => (
  <View style={styles.card}>
    <View style={styles.chipWrap}>
      {BOOKING_OPTIONS.map((opt) => {
        const disabled = readOnly || (!instantBookEnabled && opt.value !== 'MANUAL_REVIEW');
        const active = effectiveBooking === opt.value;
        return (
          <TouchableOpacity
            key={opt.value}
            disabled={disabled}
            onPress={() => onSelectBooking(opt.value)}
            style={[styles.chip, active && styles.chipActive, disabled && { opacity: 0.45 }]}
          >
            <Text style={[styles.chipText, active && styles.chipTextActive]}>{opt.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
    <Text style={styles.label}>Pre-booking message (optional)</Text>
    <TextInput
      value={preBookingMessage}
      onChangeText={onChangeMessage}
      editable={!readOnly}
      multiline
      numberOfLines={3}
      style={[styles.input, { minHeight: 76, textAlignVertical: 'top' }]}
    />
    {!readOnly && (
      <TouchableOpacity onPress={onSave} style={styles.primaryBtn}>
        <Text style={styles.primaryBtnText}>Save booking settings</Text>
      </TouchableOpacity>
    )}
  </View>
);

const styles = StyleSheet.create({
  card: { borderRadius: 18, borderWidth: 1, borderColor: '#E5E7EB', padding: 16, gap: 10 },
  label: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary },
  helperText: { fontSize: 12, color: COLORS.textMuted },
  input: { borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, color: COLORS.textPrimary },
  switchRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, borderWidth: 1, borderColor: '#D1D5DB' },
  chipActive: { backgroundColor: '#111827', borderColor: '#111827' },
  chipText: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary },
  chipTextActive: { color: '#FFFFFF' },
  primaryBtn: { backgroundColor: '#111827', paddingVertical: 12, borderRadius: 12, alignItems: 'center', marginTop: 4 },
  primaryBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
});
