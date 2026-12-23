import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../../theme/tokens';

const PLACE_TYPES = [
  { value: 'ENTIRE_PLACE', label: 'Entire place' },
  { value: 'PRIVATE_ROOM', label: 'Private room' },
  { value: 'SHARED_ROOM', label: 'Shared room' },
] as const;

const CATEGORIES = [
  'House',
  'Flat',
  'Apartment',
  'Villa',
  'Guest house',
  'Cabin',
  'Cave',
  'Cottage',
  'Farm stay',
] as const;

interface MobilePropertyTypeSectionProps {
  placeType: string;
  category: string;
  readOnly?: boolean;
  onChangePlaceType: (val: string) => void;
  onChangeCategory: (val: string) => void;
}

export const MobilePropertyTypeSection: React.FC<MobilePropertyTypeSectionProps> = ({
  placeType,
  category,
  readOnly = false,
  onChangePlaceType,
  onChangeCategory,
}) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Property type</Text>
      <Text style={styles.label}>Privacy / place type</Text>
      <View style={styles.chipWrap}>
        {PLACE_TYPES.map((pt) => {
          const active = placeType === pt.value;
          return (
            <TouchableOpacity
              key={pt.value}
              disabled={readOnly}
              onPress={() => onChangePlaceType(pt.value)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{pt.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={[styles.label, { marginTop: 12 }]}>Property category</Text>
      <View style={styles.chipWrap}>
        {CATEGORIES.map((cat) => {
          const active = category.toLowerCase() === cat.toLowerCase();
          return (
            <TouchableOpacity
              key={cat}
              disabled={readOnly}
              onPress={() => onChangeCategory(cat)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{cat}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' },
  title: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 8 },
  label: { fontSize: 12, fontWeight: '600', color: COLORS.textMuted, marginBottom: 6 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
  },
  chipActive: { backgroundColor: '#111827', borderColor: '#111827' },
  chipText: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary },
  chipTextActive: { color: '#FFFFFF' },
});
