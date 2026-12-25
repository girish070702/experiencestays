import React, { useEffect, useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import {
  findCategoryGroupForProperty,
  LISTING_TYPES,
  PLACE_CATEGORY_GROUPS,
} from './mobile-property-type-catalog';

interface SelectOption {
  value: string;
  label: string;
}

const MobileSelectBox: React.FC<{
  label?: string;
  value: string;
  options: SelectOption[];
  disabled?: boolean;
  compact?: boolean;
  onChange: (val: string) => void;
}> = ({ label, value, options, disabled, compact, onChange }) => {
  const [open, setOpen] = useState(false);
  const selectedLabel = options.find((o) => o.value === value)?.label || value;

  return (
    <>
      <TouchableOpacity
        disabled={disabled}
        onPress={() => setOpen(true)}
        activeOpacity={0.8}
        style={compact ? styles.compactSelect : styles.selectBox}
      >
        <View style={{ flex: 1 }}>
          {label ? <Text style={styles.selectLabel}>{label}</Text> : null}
          <Text style={styles.selectValue} numberOfLines={1}>{selectedLabel}</Text>
        </View>
        <Ionicons name="chevron-down" size={18} color="#4B5563" />
      </TouchableOpacity>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setOpen(false)}
          style={styles.modalOverlay}
        >
          <View style={styles.modalSheet}>
            {label ? <Text style={styles.sheetTitle}>{label}</Text> : null}
            <ScrollView style={{ maxHeight: 360 }}>
              {options.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <TouchableOpacity
                    key={opt.value}
                    onPress={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    style={[styles.optionRow, isSelected && styles.optionRowActive]}
                  >
                    <Text style={[styles.optionText, isSelected && styles.optionTextActive]}>
                      {opt.label}
                    </Text>
                    {isSelected && <Ionicons name="checkmark" size={18} color="#111827" />}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

interface MobilePropertyTypeSectionProps {
  placeType: string;
  category: string;
  totalFloors: number;
  listingFloor: number;
  yearBuilt: string;
  propertySize: string;
  sizeUnit: 'sq ft' | 'sq m';
  readOnly?: boolean;
  onChangePlaceType: (val: string) => void;
  onChangeCategory: (val: string) => void;
  onChangeTotalFloors: (val: number) => void;
  onChangeListingFloor: (val: number) => void;
  onChangeYearBuilt: (val: string) => void;
  onChangePropertySize: (val: string) => void;
  onChangeSizeUnit: (val: 'sq ft' | 'sq m') => void;
}

export const MobilePropertyTypeSection: React.FC<MobilePropertyTypeSectionProps> = ({
  placeType,
  category,
  totalFloors,
  listingFloor,
  yearBuilt,
  propertySize,
  sizeUnit,
  readOnly = false,
  onChangePlaceType,
  onChangeCategory,
  onChangeTotalFloors,
  onChangeListingFloor,
  onChangeYearBuilt,
  onChangePropertySize,
  onChangeSizeUnit,
}) => {
  const initialGroup = findCategoryGroupForProperty(category);
  const [groupId, setGroupId] = useState<string>(initialGroup.id);

  useEffect(() => {
    const grp = findCategoryGroupForProperty(category);
    setGroupId(grp.id);
  }, [category]);

  const currentGroup =
    PLACE_CATEGORY_GROUPS.find((g) => g.id === groupId) || PLACE_CATEGORY_GROUPS[0]!;
  const currentTypeOption =
    currentGroup.types.find((t) => t.value.toLowerCase() === category.toLowerCase().trim()) ||
    currentGroup.types[0];
  const currentListingOption =
    LISTING_TYPES.find((l) => l.value === placeType) || LISTING_TYPES[0];
  const showsFloors = currentTypeOption?.showsFloors ?? true;

  const handleGroupChange = (nextGroupId: string) => {
    setGroupId(nextGroupId);
    const nextGroup = PLACE_CATEGORY_GROUPS.find((g) => g.id === nextGroupId);
    if (nextGroup?.types[0]) {
      onChangeCategory(nextGroup.types[0].value);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Property type</Text>

      <MobileSelectBox
        label="Which is most like your place?"
        value={groupId}
        options={PLACE_CATEGORY_GROUPS.map((g) => ({ value: g.id, label: g.label }))}
        disabled={readOnly}
        onChange={handleGroupChange}
      />

      <View>
        <MobileSelectBox
          label="Property type"
          value={currentTypeOption?.value || category}
          options={currentGroup.types.map((t) => ({ value: t.value, label: t.label }))}
          disabled={readOnly}
          onChange={onChangeCategory}
        />
        <Text style={styles.desc}>{currentTypeOption?.description}</Text>
      </View>

      <View>
        <MobileSelectBox
          label="Listing type"
          value={placeType || 'ENTIRE_PLACE'}
          options={LISTING_TYPES.map((l) => ({ value: l.value, label: l.label }))}
          disabled={readOnly}
          onChange={onChangePlaceType}
        />
        <Text style={styles.desc}>{currentListingOption?.description}</Text>
      </View>

      {showsFloors && (
        <View style={styles.floorsWrap}>
          <View style={styles.stepperRow}>
            <Text style={styles.stepperLabel}>How many floors in the building?</Text>
            <View style={styles.stepperControls}>
              <TouchableOpacity
                disabled={readOnly || totalFloors <= 1}
                onPress={() => {
                  const next = Math.max(1, totalFloors - 1);
                  onChangeTotalFloors(next);
                  if (listingFloor > next) onChangeListingFloor(next);
                }}
                style={[styles.stepBtn, (readOnly || totalFloors <= 1) && styles.stepDisabled]}
              >
                <Ionicons name="remove" size={16} color="#374151" />
              </TouchableOpacity>
              <Text style={styles.stepVal}>{totalFloors}</Text>
              <TouchableOpacity
                disabled={readOnly || totalFloors >= 100}
                onPress={() => onChangeTotalFloors(Math.min(100, totalFloors + 1))}
                style={[styles.stepBtn, (readOnly || totalFloors >= 100) && styles.stepDisabled]}
              >
                <Ionicons name="add" size={16} color="#374151" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.stepperRow}>
            <Text style={styles.stepperLabel}>Which floor is the listing on?</Text>
            <View style={styles.stepperControls}>
              <TouchableOpacity
                disabled={readOnly || listingFloor <= 1}
                onPress={() => onChangeListingFloor(Math.max(1, listingFloor - 1))}
                style={[styles.stepBtn, (readOnly || listingFloor <= 1) && styles.stepDisabled]}
              >
                <Ionicons name="remove" size={16} color="#374151" />
              </TouchableOpacity>
              <Text style={styles.stepVal}>{listingFloor}</Text>
              <TouchableOpacity
                disabled={readOnly || listingFloor >= totalFloors}
                onPress={() => onChangeListingFloor(Math.min(totalFloors, listingFloor + 1))}
                style={[styles.stepBtn, (readOnly || listingFloor >= totalFloors) && styles.stepDisabled]}
              >
                <Ionicons name="add" size={16} color="#374151" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      <TextInput
        value={yearBuilt}
        onChangeText={(t) => onChangeYearBuilt(t.replace(/\D/g, '').slice(0, 4))}
        editable={!readOnly}
        keyboardType="number-pad"
        placeholder="Year built"
        placeholderTextColor="#6B7280"
        style={styles.textInput}
      />

      <View>
        <View style={styles.sizeRow}>
          <TextInput
            value={propertySize}
            onChangeText={(t) => onChangePropertySize(t.replace(/[^\d.]/g, ''))}
            editable={!readOnly}
            keyboardType="numeric"
            placeholder="Property size"
            placeholderTextColor="#6B7280"
            style={styles.sizeInput}
          />
          <View style={styles.sizeUnitWrap}>
            <MobileSelectBox
              compact
              value={sizeUnit}
              options={[
                { value: 'sq ft', label: 'sq ft' },
                { value: 'sq m', label: 'sq m' },
              ]}
              disabled={readOnly}
              onChange={(v) => onChangeSizeUnit(v as 'sq ft' | 'sq m')}
            />
          </View>
        </View>
        <Text style={styles.desc}>The amount of indoor space that&apos;s available to guests.</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 16 },
  heading: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary },
  selectBox: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    borderRadius: 14, borderWidth: 1, borderColor: '#D1D5DB', backgroundColor: '#FFFFFF',
    paddingHorizontal: 14, paddingVertical: 10,
  },
  compactSelect: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 10, paddingVertical: 12,
  },
  selectLabel: { fontSize: 11, fontWeight: '500', color: '#6B7280' },
  selectValue: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary, marginTop: 1 },
  desc: { fontSize: 12, color: '#6B7280', marginTop: 6, lineHeight: 17 },
  floorsWrap: { gap: 14, paddingTop: 4 },
  stepperRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  stepperLabel: { flex: 1, fontSize: 14, color: COLORS.textPrimary, paddingRight: 10 },
  stepperControls: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stepBtn: {
    width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: '#D1D5DB',
    alignItems: 'center', justifyContent: 'center',
  },
  stepDisabled: { opacity: 0.35 },
  stepVal: { width: 24, textAlign: 'center', fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  textInput: {
    borderRadius: 14, borderWidth: 1, borderColor: '#D1D5DB', backgroundColor: '#FFFFFF',
    paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: COLORS.textPrimary,
  },
  sizeRow: {
    flexDirection: 'row', alignItems: 'center', borderRadius: 14, borderWidth: 1,
    borderColor: '#D1D5DB', backgroundColor: '#FFFFFF', overflow: 'hidden',
  },
  sizeInput: { flex: 2, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: COLORS.textPrimary },
  sizeUnitWrap: { flex: 1, borderLeftWidth: 1, borderLeftColor: '#D1D5DB' },
  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: 24,
  },
  modalSheet: {
    backgroundColor: '#FFFFFF', borderRadius: 20, paddingVertical: 12, paddingHorizontal: 16,
  },
  sheetTitle: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary, paddingVertical: 8 },
  optionRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: 12, paddingHorizontal: 10, borderRadius: 10,
  },
  optionRowActive: { backgroundColor: '#F3F4F6' },
  optionText: { fontSize: 14, color: '#374151' },
  optionTextActive: { fontWeight: '700', color: '#111827' },
});
