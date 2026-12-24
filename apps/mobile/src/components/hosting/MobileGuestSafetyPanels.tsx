import React, { useEffect, useState } from 'react';
import {
  Alert,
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
  GuestSafetyBoolKey,
  GuestSafetyCategoryId,
  GuestSafetyItemDef,
  GuestSafetyState,
  PROPERTY_INFO_ITEMS,
  SAFETY_CONSIDERATIONS_ITEMS,
  SAFETY_DEVICES_ITEMS,
} from './mobile-guest-safety.types';

const SafetyToggleRow: React.FC<{
  item: GuestSafetyItemDef;
  value: boolean | null;
  readOnly?: boolean;
  onChange: (next: boolean) => void;
  extraSlot?: React.ReactNode;
}> = ({ item, value, readOnly, onChange, extraSlot }) => (
  <View style={styles.row}>
    <View style={styles.rowTop}>
      <View style={styles.rowTextWrap}>
        <Text style={styles.rowTitle}>{item.title}</Text>
        <Text style={styles.rowDesc}>{item.description}</Text>
        {!!item.note && <Text style={styles.rowNote}>{item.note}</Text>}
        {!!item.learnMoreText && (
          <TouchableOpacity
            onPress={() => Alert.alert(item.title, item.learnMoreText || item.description)}
            style={styles.learnBtn}
          >
            <Text style={styles.learnText}>{item.learnMoreLabel || 'Learn more'}</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.toggleBtns}>
        <TouchableOpacity
          disabled={readOnly}
          onPress={() => onChange(false)}
          accessibilityLabel={`No: ${item.title}`}
          style={styles.touchBox}
        >
          <View style={[styles.circle, value === false && styles.circleActive]}>
            <Ionicons name="close" size={16} color={value === false ? '#FFFFFF' : '#374151'} />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          disabled={readOnly}
          onPress={() => onChange(true)}
          accessibilityLabel={`Yes: ${item.title}`}
          style={styles.touchBox}
        >
          <View style={[styles.circle, value === true && styles.circleActive]}>
            <Ionicons name="checkmark" size={16} color={value === true ? '#FFFFFF' : '#374151'} />
          </View>
        </TouchableOpacity>
      </View>
    </View>
    {extraSlot}
  </View>
);

export const MobileGuestSafetyCategoryPanel: React.FC<{
  title: string;
  category: GuestSafetyCategoryId;
  savedState: GuestSafetyState;
  isSaving: boolean;
  readOnly?: boolean;
  onCancel: () => void;
  onSave: (patch: Partial<GuestSafetyState>) => Promise<void>;
}> = ({ title, category, savedState, isSaving, readOnly, onCancel, onSave }) => {
  const items =
    category === 'considerations'
      ? SAFETY_CONSIDERATIONS_ITEMS
      : category === 'devices'
        ? SAFETY_DEVICES_ITEMS
        : PROPERTY_INFO_ITEMS;

  const [draft, setDraft] = useState<GuestSafetyState>(savedState);
  const [editingCameraNote, setEditingCameraNote] = useState(false);

  useEffect(() => {
    setDraft(savedState);
    setEditingCameraNote(false);
  }, [savedState, category]);

  const isDirty =
    items.some((i) => draft[i.key] !== savedState[i.key]) ||
    (category === 'considerations' &&
      draft.specialConsiderations.trim() !== savedState.specialConsiderations.trim()) ||
    (category === 'devices' &&
      draft.exteriorCameraDetails.trim() !== savedState.exteriorCameraDetails.trim());

  const handleToggle = (key: GuestSafetyBoolKey, val: boolean) => {
    setDraft((prev) => ({ ...prev, [key]: val }));
  };

  const handleSaveClick = () => {
    const patch: Partial<GuestSafetyState> = {};
    for (const item of items) {
      (patch as Record<string, unknown>)[item.key] = draft[item.key];
    }
    if (category === 'considerations') patch.specialConsiderations = draft.specialConsiderations;
    if (category === 'devices') patch.exteriorCameraDetails = draft.exteriorCameraDetails;
    void onSave(patch);
  };

  return (
    <View style={styles.panelRoot}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
        <Text style={styles.heading}>{title}</Text>
        {items.map((item) => (
          <SafetyToggleRow
            key={item.key}
            item={item}
            value={draft[item.key]}
            readOnly={readOnly}
            onChange={(val) => handleToggle(item.key, val)}
            extraSlot={
              category === 'devices' &&
              item.key === 'hasExteriorCameras' &&
              draft.hasExteriorCameras === true ? (
                <View style={styles.cameraBox}>
                  {editingCameraNote ? (
                    <TextInput
                      multiline
                      maxLength={500}
                      editable={!readOnly}
                      value={draft.exteriorCameraDetails}
                      onChangeText={(txt) =>
                        setDraft((prev) => ({ ...prev, exteriorCameraDetails: txt.slice(0, 500) }))
                      }
                      placeholder="Describe where exterior cameras are located and what they cover."
                      style={styles.textArea}
                    />
                  ) : (
                    <View style={{ gap: 8 }}>
                      <Text style={styles.cameraNoteText}>
                        {draft.exteriorCameraDetails.trim()
                          ? `"${draft.exteriorCameraDetails.trim()}"`
                          : 'Add details about your exterior cameras and recording devices.'}
                      </Text>
                      {!readOnly && (
                        <TouchableOpacity
                          onPress={() => setEditingCameraNote(true)}
                          style={styles.editChip}
                        >
                          <Text style={styles.editChipText}>Edit</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  )}
                </View>
              ) : null
            }
          />
        ))}

        {category === 'considerations' && (
          <View style={styles.specialBlock}>
            <Text style={styles.rowTitle}>Special considerations</Text>
            <Text style={styles.rowDesc}>
              Let guests know if any property features could be unsafe and explain why.
            </Text>
            <TextInput
              multiline
              maxLength={500}
              editable={!readOnly}
              value={draft.specialConsiderations}
              onChangeText={(txt) =>
                setDraft((prev) => ({ ...prev, specialConsiderations: txt.slice(0, 500) }))
              }
              placeholder="Explain any special safety considerations..."
              style={[styles.textArea, { marginTop: 10, minHeight: 88 }]}
            />
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          onPress={() => {
            setDraft(savedState);
            onCancel();
          }}
          disabled={isSaving}
          style={styles.cancelBtn}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          disabled={readOnly || !isDirty || isSaving}
          onPress={handleSaveClick}
          style={[styles.saveBtn, (readOnly || !isDirty || isSaving) && styles.saveBtnDisabled]}
        >
          <Text style={[styles.saveText, (readOnly || !isDirty || isSaving) && styles.saveTextDisabled]}>
            {isSaving ? 'Saving...' : 'Save'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  panelRoot: { flex: 1, justifyContent: 'space-between' },
  scrollBody: { paddingHorizontal: 18, paddingTop: 6, paddingBottom: 24 },
  heading: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 8 },
  row: { paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  rowTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 },
  rowTextWrap: { flex: 1 },
  rowTitle: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  rowDesc: { fontSize: 12, color: COLORS.textMuted, marginTop: 4, lineHeight: 18 },
  rowNote: { fontSize: 12, color: COLORS.textMuted, marginTop: 6, lineHeight: 18 },
  learnBtn: { marginTop: 8, alignSelf: 'flex-start' },
  learnText: { fontSize: 12, fontWeight: '700', color: COLORS.textPrimary, textDecorationLine: 'underline' },
  toggleBtns: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  touchBox: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  circle: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  circleActive: { backgroundColor: '#111827' },
  cameraBox: { marginTop: 12, borderRadius: 14, backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB', padding: 12 },
  cameraNoteText: { fontSize: 12, color: '#4B5563', lineHeight: 18 },
  editChip: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB' },
  editChipText: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary },
  specialBlock: { paddingTop: 16 },
  textArea: { borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 12, backgroundColor: '#FFFFFF', padding: 12, fontSize: 13, color: COLORS.textPrimary, textAlignVertical: 'top', minHeight: 72 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, paddingVertical: 12, borderTopWidth: 1, borderTopColor: '#E5E7EB', backgroundColor: '#FFFFFF' },
  cancelBtn: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 10 },
  cancelText: { fontSize: 14, fontWeight: '600', color: '#374151' },
  saveBtn: { minHeight: 44, paddingHorizontal: 24, borderRadius: 10, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center' },
  saveBtnDisabled: { backgroundColor: '#E5E7EB' },
  saveText: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
  saveTextDisabled: { color: '#9CA3AF' },
});
