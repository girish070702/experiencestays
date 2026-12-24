import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import { ACCESSIBILITY_FEATURES, AccessibilityFeatureId } from './mobile-accessibility.types';

interface MobileAccessibilityEditorProps {
  savedFeatures: AccessibilityFeatureId[];
  readOnly?: boolean;
  onRegisterBack?: (fn: (() => boolean) | null) => void;
  onSaveFeatures: (next: AccessibilityFeatureId[]) => Promise<boolean>;
}

function getFeatureIconName(id: AccessibilityFeatureId): keyof typeof MaterialCommunityIcons.glyphMap {
  switch (id) {
    case 'disabled_parking_spot': return 'car-outline';
    case 'lit_path_to_entrance': return 'lightbulb-outline';
    case 'step_free_access': return 'shoe-print';
    case 'wide_entrance_32in': return 'door-open';
    case 'pool_or_hot_tub_hoist': return 'waves';
    case 'ceiling_or_mobile_hoist': return 'wheelchair-accessibility';
  }
}

export const MobileAccessibilityEditor: React.FC<MobileAccessibilityEditorProps> = ({
  savedFeatures,
  readOnly = false,
  onRegisterBack,
  onSaveFeatures,
}) => {
  const [selectedId, setSelectedId] = useState<AccessibilityFeatureId | null>(null);
  const [draftHasFeature, setDraftHasFeature] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const activeFeature = selectedId
    ? ACCESSIBILITY_FEATURES.find((f) => f.id === selectedId) ?? null
    : null;
  const savedHasActive = activeFeature ? savedFeatures.includes(activeFeature.id) : false;

  useEffect(() => {
    if (activeFeature) setDraftHasFeature(savedFeatures.includes(activeFeature.id));
  }, [activeFeature, savedFeatures]);

  useEffect(() => {
    onRegisterBack?.(selectedId ? () => { setSelectedId(null); return true; } : null);
    return () => onRegisterBack?.(null);
  }, [selectedId, onRegisterBack]);

  const handleSave = async () => {
    if (!activeFeature || isSaving || readOnly || draftHasFeature === savedHasActive) return;
    const next = draftHasFeature
      ? [...savedFeatures, activeFeature.id]
      : savedFeatures.filter((id) => id !== activeFeature.id);
    setIsSaving(true);
    try {
      const ok = await onSaveFeatures(next);
      if (ok) setSelectedId(null);
    } finally {
      setIsSaving(false);
    }
  };

  if (!activeFeature) {
    return (
      <View style={styles.wrap}>
        <Text style={styles.pageTitle}>Accessibility features</Text>
        <View style={styles.listWrap}>
          {ACCESSIBILITY_FEATURES.map((feat, idx) => {
            const isAdded = savedFeatures.includes(feat.id);
            return (
              <TouchableOpacity
                key={feat.id}
                onPress={() => setSelectedId(feat.id)}
                style={[styles.rowBtn, idx > 0 && styles.rowBorder]}
              >
                <View style={styles.rowLeft}>
                  <MaterialCommunityIcons name={getFeatureIconName(feat.id)} size={22} color={COLORS.textPrimary} />
                  <Text style={styles.rowTitle}>{feat.title}</Text>
                </View>
                <View style={[styles.badgeCircle, isAdded && styles.badgeCircleActive]}>
                  <Ionicons name={isAdded ? 'checkmark' : 'add'} size={16} color={isAdded ? COLORS.bg : COLORS.textPrimary} />
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  }

  const isDirty = draftHasFeature !== savedHasActive;

  return (
    <View style={styles.wrap}>
      <View style={styles.detailHeader}>
        <TouchableOpacity
          onPress={() => setSelectedId(null)}
          accessibilityLabel="Back to accessibility features"
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={18} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.detailHeaderTitle}>Accessibility features</Text>
      </View>

      <Text style={styles.featureTitle}>{activeFeature.title}</Text>
      <Text style={styles.criteriaText}>{activeFeature.criteria}</Text>

      <TouchableOpacity
        onPress={() => Alert.alert('Accessibility photo guidelines', activeFeature.photoGuideline)}
        style={styles.guidelineLink}
      >
        <Text style={styles.guidelineText}>Review photo guidelines</Text>
      </TouchableOpacity>

      <View style={styles.optionsWrap}>
        {[
          { value: false, label: "I don't have this feature" },
          { value: true, label: 'I have this feature' },
        ].map((opt) => {
          const checked = draftHasFeature === opt.value;
          return (
            <TouchableOpacity
              key={String(opt.value)}
              disabled={readOnly}
              onPress={() => setDraftHasFeature(opt.value)}
              style={[styles.optionCard, checked && styles.optionCardActive]}
            >
              <Text style={styles.optionLabel}>{opt.label}</Text>
              <View style={[styles.radioOuter, checked && styles.radioOuterActive]}>
                {checked && <View style={styles.radioInner} />}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {!readOnly && (
        <View style={styles.footerBar}>
          <TouchableOpacity
            onPress={() => {
              setDraftHasFeature(savedHasActive);
              setSelectedId(null);
            }}
            disabled={isSaving}
            style={styles.cancelBtn}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            disabled={!isDirty || isSaving}
            onPress={() => void handleSave()}
            style={[styles.saveBtn, (!isDirty || isSaving) && styles.saveBtnDisabled]}
          >
            <Text style={[styles.saveText, (!isDirty || isSaving) && styles.saveTextDisabled]}>
              {isSaving ? 'Saving...' : 'Save'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { gap: 14, paddingVertical: 4 },
  pageTitle: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary },
  listWrap: { borderRadius: 12 },
  rowBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 15, gap: 12 },
  rowBorder: { borderTopWidth: 1, borderTopColor: COLORS.border },
  rowLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowTitle: { flex: 1, fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  badgeCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: COLORS.surface, alignItems: 'center', justifyContent: 'center' },
  badgeCircleActive: { backgroundColor: COLORS.textPrimary },
  detailHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: COLORS.surface, alignItems: 'center', justifyContent: 'center' },
  detailHeaderTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textPrimary },
  featureTitle: { fontSize: 20, fontWeight: '600', color: COLORS.textPrimary },
  criteriaText: { fontSize: 14, color: COLORS.textSecondary, lineHeight: 20 },
  guidelineLink: { alignSelf: 'flex-start', paddingVertical: 2 },
  guidelineText: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary, textDecorationLine: 'underline' },
  optionsWrap: { gap: 10, marginTop: 4 },
  optionCard: { minHeight: 56, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.bg, paddingHorizontal: 16, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  optionCardActive: { borderWidth: 2, borderColor: COLORS.textPrimary },
  optionLabel: { fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  radioOuter: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: COLORS.textMuted, alignItems: 'center', justifyContent: 'center' },
  radioOuterActive: { borderColor: COLORS.textPrimary },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.textPrimary },
  footerBar: { marginTop: 12, paddingTop: 14, borderTopWidth: 1, borderTopColor: COLORS.border, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cancelBtn: { paddingVertical: 10, paddingHorizontal: 12 },
  cancelText: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  saveBtn: { paddingHorizontal: 22, paddingVertical: 11, borderRadius: 10, backgroundColor: COLORS.textPrimary },
  saveBtnDisabled: { backgroundColor: COLORS.border },
  saveText: { fontSize: 14, fontWeight: '600', color: COLORS.bg },
  saveTextDisabled: { color: COLORS.textMuted },
});
