import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';

export const MIN_OVERNIGHT_GUESTS = 1;
export const MAX_OVERNIGHT_GUESTS = 50;

interface MobileMaximumGuestsEditorProps {
  savedGuestCapacity: number;
  readOnly?: boolean;
  onSaveGuestCapacity: (nextCapacity: number) => Promise<boolean>;
}

function clampGuestCount(value: number): number {
  if (!Number.isFinite(value)) return MIN_OVERNIGHT_GUESTS;
  return Math.max(MIN_OVERNIGHT_GUESTS, Math.min(MAX_OVERNIGHT_GUESTS, Math.round(value)));
}

export const MobileMaximumGuestsEditor: React.FC<MobileMaximumGuestsEditorProps> = ({
  savedGuestCapacity,
  readOnly = false,
  onSaveGuestCapacity,
}) => {
  const normalizedSaved = clampGuestCount(savedGuestCapacity);
  const [draftCapacity, setDraftCapacity] = useState(normalizedSaved);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setDraftCapacity(clampGuestCount(savedGuestCapacity));
  }, [savedGuestCapacity]);

  const isDirty = draftCapacity !== normalizedSaved;
  const canDecrease = !readOnly && !isSaving && draftCapacity > MIN_OVERNIGHT_GUESTS;
  const canIncrease = !readOnly && !isSaving && draftCapacity < MAX_OVERNIGHT_GUESTS;

  const handleSave = async () => {
    if (!isDirty || isSaving || readOnly) return;
    setIsSaving(true);
    try {
      await onSaveGuestCapacity(draftCapacity);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Ionicons name="people-outline" size={32} color={COLORS.textPrimary} />
      </View>

      <Text style={styles.heading}>How many people can sleep in your home?</Text>

      <View style={styles.stepperRow}>
        <TouchableOpacity
          onPress={() => setDraftCapacity((c) => Math.max(MIN_OVERNIGHT_GUESTS, c - 1))}
          disabled={!canDecrease}
          accessibilityLabel="Decrease maximum overnight guests"
          style={[styles.stepBtn, !canDecrease && styles.stepBtnDisabled]}
        >
          <Ionicons name="remove" size={20} color={canDecrease ? COLORS.textPrimary : COLORS.textMuted} />
        </TouchableOpacity>

        <Text style={styles.countText}>{draftCapacity}</Text>

        <TouchableOpacity
          onPress={() => setDraftCapacity((c) => Math.min(MAX_OVERNIGHT_GUESTS, c + 1))}
          disabled={!canIncrease}
          accessibilityLabel="Increase maximum overnight guests"
          style={[styles.stepBtn, !canIncrease && styles.stepBtnDisabled]}
        >
          <Ionicons name="add" size={20} color={canIncrease ? COLORS.textPrimary : COLORS.textMuted} />
        </TouchableOpacity>
      </View>

      {!readOnly && (
        <View style={styles.actionsRow}>
          {isDirty && (
            <TouchableOpacity
              onPress={() => setDraftCapacity(normalizedSaved)}
              disabled={isSaving}
              style={styles.cancelBtn}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          )}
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
  container: { alignItems: 'center', paddingVertical: 24, paddingHorizontal: 16 },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  heading: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 20,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 28,
    marginBottom: 24,
  },
  stepBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBtnDisabled: { opacity: 0.35 },
  countText: {
    minWidth: 72,
    textAlign: 'center',
    fontSize: 54,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  cancelBtn: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.bg,
  },
  cancelBtnText: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  saveBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: COLORS.textPrimary,
  },
  saveBtnDisabled: { backgroundColor: COLORS.border },
  saveBtnText: { fontSize: 14, fontWeight: '600', color: COLORS.bg },
  saveBtnTextDisabled: { color: COLORS.textMuted },
});
