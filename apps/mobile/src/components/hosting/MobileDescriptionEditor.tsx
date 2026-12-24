import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import {
  DESCRIPTION_SECTIONS,
  DescriptionFields,
  DescriptionSectionKey,
} from './mobile-description.types';

interface MobileDescriptionEditorProps {
  fields: DescriptionFields;
  readOnly?: boolean;
  onRegisterBack?: (fn: (() => boolean) | null) => void;
  onSaveDescription: (patch: Partial<DescriptionFields>) => Promise<boolean>;
}

export const MobileDescriptionEditor: React.FC<MobileDescriptionEditorProps> = ({
  fields,
  readOnly = false,
  onRegisterBack,
  onSaveDescription,
}) => {
  const [selectedKey, setSelectedKey] = useState<DescriptionSectionKey | null>(null);
  const [draftValue, setDraftValue] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const activeSection = selectedKey
    ? DESCRIPTION_SECTIONS.find((s) => s.key === selectedKey) ?? null
    : null;

  useEffect(() => {
    if (selectedKey) {
      setDraftValue(fields[selectedKey] ?? '');
    }
  }, [selectedKey, fields]);

  useEffect(() => {
    onRegisterBack?.(selectedKey ? () => { setSelectedKey(null); return true; } : null);
    return () => onRegisterBack?.(null);
  }, [selectedKey, onRegisterBack]);

  const savedValue = selectedKey ? fields[selectedKey] ?? '' : '';
  const isDirty = selectedKey !== null && draftValue.trim() !== savedValue.trim();

  const handleSave = async () => {
    if (!selectedKey || !isDirty || isSaving || readOnly) return;
    setIsSaving(true);
    try {
      await onSaveDescription({ [selectedKey]: draftValue });
    } finally {
      setIsSaving(false);
    }
  };

  if (!activeSection) {
    return (
      <View style={styles.overviewWrap}>
        <Text style={styles.pageTitle}>Description</Text>
        <View style={styles.listWrap}>
          {DESCRIPTION_SECTIONS.map((sec, idx) => {
            const val = fields[sec.key]?.trim();
            return (
              <TouchableOpacity
                key={sec.key}
                onPress={() => setSelectedKey(sec.key)}
                style={[styles.rowBtn, idx > 0 && styles.rowBorder]}
              >
                <View style={styles.rowTextWrap}>
                  <Text style={styles.rowTitle}>{sec.title}</Text>
                  <Text style={styles.rowSub} numberOfLines={2}>
                    {val || 'Add details'}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  }

  const remaining = Math.max(0, activeSection.maxLength - draftValue.length);

  return (
    <View style={styles.detailWrap}>
      <View style={styles.detailHeader}>
        <TouchableOpacity
          onPress={() => setSelectedKey(null)}
          accessibilityLabel="Back to description overview"
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={18} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.detailHeaderTitle}>Description</Text>
      </View>

      <Text style={styles.sectionTitle}>{activeSection.title}</Text>
      {activeSection.showCounter && (
        <Text style={styles.counterText}>
          {remaining}/{activeSection.maxLength} available
        </Text>
      )}

      <TextInput
        multiline
        textAlignVertical="top"
        maxLength={activeSection.maxLength}
        value={draftValue}
        onChangeText={(text) => setDraftValue(text.slice(0, activeSection.maxLength))}
        placeholder={activeSection.placeholder}
        placeholderTextColor={COLORS.textMuted}
        editable={!readOnly && !isSaving}
        style={styles.textarea}
      />

      {!readOnly && (
        <View style={styles.footerBar}>
          <TouchableOpacity
            onPress={() => {
              setDraftValue(savedValue);
              setSelectedKey(null);
            }}
            disabled={isSaving}
            style={styles.cancelBtn}
          >
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => void handleSave()}
            disabled={!isDirty || isSaving}
            style={[styles.saveBtn, (!isDirty || isSaving) && styles.saveBtnDisabled]}
          >
            <Text style={[styles.saveBtnText, (!isDirty || isSaving) && styles.saveBtnTextDisabled]}>
              {isSaving ? 'Saving...' : 'Save'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  overviewWrap: { paddingVertical: 4 },
  pageTitle: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 12 },
  listWrap: { borderRadius: 14, backgroundColor: COLORS.bg },
  rowBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    gap: 12,
  },
  rowBorder: { borderTopWidth: 1, borderTopColor: COLORS.border },
  rowTextWrap: { flex: 1, gap: 4 },
  rowTitle: { fontSize: 15, fontWeight: '600', color: COLORS.textPrimary },
  rowSub: { fontSize: 13, color: COLORS.textMuted, lineHeight: 18 },
  detailWrap: { gap: 12, paddingVertical: 4 },
  detailHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 4 },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailHeaderTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textPrimary },
  sectionTitle: { fontSize: 20, fontWeight: '600', color: COLORS.textPrimary },
  counterText: { fontSize: 12, fontWeight: '500', color: COLORS.textMuted },
  textarea: {
    minHeight: 180,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
    color: COLORS.textPrimary,
    lineHeight: 22,
    backgroundColor: COLORS.bg,
  },
  footerBar: {
    marginTop: 12,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cancelBtn: { paddingVertical: 10, paddingHorizontal: 12 },
  cancelBtnText: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  saveBtn: {
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: COLORS.textPrimary,
  },
  saveBtnDisabled: { backgroundColor: COLORS.border },
  saveBtnText: { fontSize: 14, fontWeight: '600', color: COLORS.bg },
  saveBtnTextDisabled: { color: COLORS.textMuted },
});
