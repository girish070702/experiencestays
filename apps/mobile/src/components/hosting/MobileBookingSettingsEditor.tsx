import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';

export type BookingSettingMode = 'INSTANT_BOOK' | 'INSTANT_TRACK_RECORD' | 'MANUAL_REVIEW';
const MAX_MSG_LEN = 400;

export function normalizeBookingMode(raw?: string | null): BookingSettingMode {
  if (raw === 'INSTANT' || raw === 'INSTANT_BOOK') return 'INSTANT_BOOK';
  if (raw === 'INSTANT_TRACK_RECORD') return 'INSTANT_TRACK_RECORD';
  return 'MANUAL_REVIEW';
}

function requiresConfirm(saved: BookingSettingMode, next: BookingSettingMode): boolean {
  if (saved === next) return false;
  if (saved === 'INSTANT_BOOK') return next === 'INSTANT_TRACK_RECORD' || next === 'MANUAL_REVIEW';
  if (saved === 'INSTANT_TRACK_RECORD') return next === 'MANUAL_REVIEW';
  return false;
}

const OPTIONS: Array<{
  mode: BookingSettingMode;
  title: string;
  description: string;
  hasLearnMore?: boolean;
  highlightNote?: string;
}> = [
  {
    mode: 'INSTANT_BOOK',
    title: 'Instant Book',
    description: 'All bookings are automatically approved.',
    highlightNote: 'Verified Experience Stays guests can book open dates immediately.',
  },
  {
    mode: 'INSTANT_TRACK_RECORD',
    title: 'Instant Book for guests with a good track record',
    description: 'To book your place automatically, guests must have completed stays on Experience Stays without issues.',
    hasLearnMore: true,
  },
  {
    mode: 'MANUAL_REVIEW',
    title: 'Review all booking requests',
    description: 'All bookings require your approval.',
  },
];

interface MobileBookingSettingsEditorProps {
  savedMode: BookingSettingMode;
  savedMessage: string;
  instantBookEnabled: boolean;
  readOnly?: boolean;
  onSave: (payload: { bookingType?: BookingSettingMode; preBookingMessage?: string }) => Promise<boolean>;
}

export const MobileBookingSettingsEditor: React.FC<MobileBookingSettingsEditorProps> = ({
  savedMode,
  savedMessage,
  instantBookEnabled,
  readOnly = false,
  onSave,
}) => {
  const [selectedMode, setSelectedMode] = useState<BookingSettingMode>(savedMode);
  const [pendingConfirm, setPendingConfirm] = useState<BookingSettingMode | null>(null);
  const [isEditingMsg, setIsEditingMsg] = useState(false);
  const [draftMsg, setDraftMsg] = useState(savedMessage);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => setSelectedMode(savedMode), [savedMode]);
  useEffect(() => setDraftMsg(savedMessage), [savedMessage]);

  const visibleOptions = instantBookEnabled
    ? OPTIONS
    : OPTIONS.filter((o) => o.mode === 'MANUAL_REVIEW');
  const displayMode: BookingSettingMode = instantBookEnabled ? selectedMode : 'MANUAL_REVIEW';

  const handleCardPress = (mode: BookingSettingMode) => {
    if (readOnly) return;
    if (requiresConfirm(savedMode, mode)) {
      setPendingConfirm(mode);
      return;
    }
    setSelectedMode(mode);
  };

  const handleSaveMode = async () => {
    if (readOnly || selectedMode === savedMode || isSaving) return;
    setIsSaving(true);
    try {
      await onSave({ bookingType: selectedMode });
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmChange = async () => {
    if (!pendingConfirm || isSaving) return;
    setIsSaving(true);
    try {
      const ok = await onSave({ bookingType: pendingConfirm });
      if (ok) {
        setSelectedMode(pendingConfirm);
        setPendingConfirm(null);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveMessage = async () => {
    if (readOnly || isSaving || draftMsg.length > MAX_MSG_LEN) return;
    if (draftMsg.trim() === savedMessage.trim()) return;
    setIsSaving(true);
    try {
      const ok = await onSave({ preBookingMessage: draftMsg });
      if (ok) setIsEditingMsg(false);
    } finally {
      setIsSaving(false);
    }
  };

  if (isEditingMsg) {
    const msgChanged = draftMsg.trim() !== savedMessage.trim();
    return (
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => {
            setDraftMsg(savedMessage);
            setIsEditingMsg(false);
          }}
          style={styles.backPill}
        >
          <Ionicons name="arrow-back" size={16} color={COLORS.textPrimary} />
          <Text style={styles.backText}>Back to booking settings</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>Pre-booking message</Text>
        <Text style={styles.countText}>
          {draftMsg.length}/{MAX_MSG_LEN} available
        </Text>
        <TextInput
          value={draftMsg}
          onChangeText={(t) => setDraftMsg(t.slice(0, MAX_MSG_LEN))}
          editable={!readOnly}
          multiline
          maxLength={MAX_MSG_LEN}
          placeholder="E.g.: Hello! Please let me know a little about your trip and when you plan to check in."
          placeholderTextColor="#9CA3AF"
          style={styles.textarea}
        />

        {!readOnly && (
          <View style={styles.footerRow}>
            <TouchableOpacity
              onPress={() => {
                setDraftMsg(savedMessage);
                setIsEditingMsg(false);
              }}
              style={styles.cancelBtn}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              disabled={!msgChanged || isSaving}
              onPress={() => void handleSaveMessage()}
              style={[styles.saveBtn, (!msgChanged || isSaving) && styles.disabled]}
            >
              {isSaving ? <ActivityIndicator size="small" color="#FFFFFF" /> : <Text style={styles.saveText}>Save</Text>}
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.heading}>Booking settings</Text>
          <Text style={styles.subtext}>
            {instantBookEnabled
              ? 'Use Instant Book to accept bookings automatically. Or, you can review each request in advance.'
              : 'Instant Book is currently turned off portal-wide by Super Admin. All booking requests require your approval.'}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() =>
            Alert.alert(
              'How booking settings work',
              instantBookEnabled
                ? 'Instant Book confirms eligible reservations automatically. Request-to-Book lets you review each request within a 24-hour response window before confirming.'
                : 'Super Admin has currently disabled Instant Book portal-wide, so only manual booking request approval is active.',
            )
          }
          style={styles.helpBtn}
          accessibilityLabel="Booking settings help"
        >
          <Ionicons name="help-circle-outline" size={20} color="#374151" />
        </TouchableOpacity>
      </View>

      <View style={{ gap: 10, marginTop: 6 }}>
        {visibleOptions.map((opt) => {
          const isSelected = displayMode === opt.mode;
          return (
            <TouchableOpacity
              key={opt.mode}
              disabled={readOnly}
              onPress={() => handleCardPress(opt.mode)}
              activeOpacity={0.85}
              style={[styles.optionCard, isSelected && styles.optionCardActive]}
            >
              <Text style={styles.optionTitle}>{opt.title}</Text>
              <Text style={styles.optionDesc}>
                {opt.description}
                {opt.hasLearnMore ? ' ' : ''}
                {opt.hasLearnMore && (
                  <Text
                    onPress={() =>
                      Alert.alert(
                        'Good track record criteria',
                        'Guests must have verified contact details, at least one completed Experience Stays reservation, and zero unresolved safety or policy incidents.',
                      )
                    }
                    style={styles.learnMore}
                  >
                    Learn more
                  </Text>
                )}
              </Text>
              {opt.highlightNote && isSelected && (
                <View style={styles.highlightBox}>
                  <Ionicons name="sparkles-outline" size={15} color="#374151" />
                  <Text style={styles.highlightText}>{opt.highlightNote}</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.divider} />

      <TouchableOpacity
        onPress={() => setIsEditingMsg(true)}
        style={styles.msgRow}
        activeOpacity={0.8}
      >
        <View style={{ flex: 1 }}>
          <Text style={styles.msgTitle}>
            {savedMessage ? 'Pre-booking message' : 'Add a custom message'}
          </Text>
          <Text style={styles.msgSub} numberOfLines={1}>
            {savedMessage || 'Guests must read this before booking.'}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#374151" />
      </TouchableOpacity>

      {!readOnly && (
        <View style={styles.footerEnd}>
          <TouchableOpacity
            disabled={selectedMode === savedMode || isSaving}
            onPress={() => void handleSaveMode()}
            style={[styles.saveBtn, (selectedMode === savedMode || isSaving) && styles.disabled]}
          >
            {isSaving ? <ActivityIndicator size="small" color="#FFFFFF" /> : <Text style={styles.saveText}>Save</Text>}
          </TouchableOpacity>
        </View>
      )}

      <Modal visible={Boolean(pendingConfirm)} transparent animationType="fade" onRequestClose={() => setPendingConfirm(null)}>
        <View style={styles.modalOverlay}>
          <View style={styles.confirmSheet}>
            <Text style={styles.confirmTitle}>Turn off Instant Book?</Text>
            <Text style={styles.confirmBody}>
              Guests won&apos;t be able to book automatically. You&apos;ll have 24 hours to review and accept requests.
            </Text>
            <View style={styles.confirmActions}>
              <TouchableOpacity onPress={() => setPendingConfirm(null)} style={styles.cancelBtn}>
                <Text style={styles.cancelText}>Keep current</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => void handleConfirmChange()} style={styles.saveBtn}>
                <Text style={styles.saveText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 12 },
  topRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  heading: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary },
  subtext: { fontSize: 13, color: '#6B7280', marginTop: 4, lineHeight: 18 },
  helpBtn: { width: 38, height: 38, borderRadius: 19, borderWidth: 1, borderColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center' },
  optionCard: { borderRadius: 18, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#FFFFFF', padding: 16, gap: 4 },
  optionCardActive: { borderWidth: 2, borderColor: '#111827' },
  optionTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  optionDesc: { fontSize: 13, color: '#6B7280', lineHeight: 18 },
  learnMore: { color: '#111827', fontWeight: '700', textDecorationLine: 'underline' },
  highlightBox: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#F3F4F6', borderRadius: 12, padding: 10, marginTop: 8 },
  highlightText: { flex: 1, fontSize: 12, fontWeight: '500', color: '#1F2937' },
  divider: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 4 },
  msgRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 },
  msgTitle: { fontSize: 15, fontWeight: '600', color: COLORS.textPrimary },
  msgSub: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  backPill: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingVertical: 4 },
  backText: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary },
  countText: { fontSize: 12, color: '#6B7280', fontWeight: '500' },
  textarea: { borderRadius: 16, borderWidth: 1, borderColor: '#D1D5DB', padding: 14, minHeight: 130, textAlignVertical: 'top', fontSize: 14, color: COLORS.textPrimary },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
  footerEnd: { alignItems: 'flex-end', paddingTop: 12, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
  cancelBtn: { paddingHorizontal: 14, paddingVertical: 10 },
  cancelText: { fontSize: 14, fontWeight: '600', color: '#4B5563' },
  saveBtn: { backgroundColor: '#111827', paddingHorizontal: 22, paddingVertical: 11, borderRadius: 12, minWidth: 84, alignItems: 'center' },
  saveText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  disabled: { opacity: 0.4 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: 24 },
  confirmSheet: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, gap: 10 },
  confirmTitle: { fontSize: 17, fontWeight: '700', color: COLORS.textPrimary },
  confirmBody: { fontSize: 13, color: '#4B5563', lineHeight: 19 },
  confirmActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 8 },
});
