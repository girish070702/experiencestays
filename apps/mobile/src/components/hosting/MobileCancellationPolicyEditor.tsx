import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import {
  CancellationPanelId,
  CancellationPolicyState,
  getLongTermPolicyLabel,
  getShortTermPolicyLabel,
  LONG_TERM_POLICY_OPTIONS,
  LongTermCancellationPolicy,
  SHORT_TERM_POLICY_OPTIONS,
  ShortTermCancellationPolicy,
} from './mobile-cancellation-policy.types';

interface MobileCancellationPolicyEditorProps {
  policy: CancellationPolicyState;
  readOnly?: boolean;
  onRegisterBack?: (fn: (() => boolean) | null) => void;
  onSavePolicy: (patch: Partial<CancellationPolicyState>) => Promise<boolean>;
}

export const MobileCancellationPolicyEditor: React.FC<MobileCancellationPolicyEditorProps> = ({
  policy,
  readOnly,
  onRegisterBack,
  onSavePolicy,
}) => {
  const [selectedPanel, setSelectedPanel] = useState<CancellationPanelId | null>(null);
  const [draftShort, setDraftShort] = useState<ShortTermCancellationPolicy>(policy.shortTermCancellationPolicy);
  const [draftLong, setDraftLong] = useState<LongTermCancellationPolicy>(policy.longTermCancellationPolicy);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setDraftShort(policy.shortTermCancellationPolicy);
    setDraftLong(policy.longTermCancellationPolicy);
  }, [policy.shortTermCancellationPolicy, policy.longTermCancellationPolicy]);

  useEffect(() => {
    if (!onRegisterBack) return;
    if (selectedPanel) {
      onRegisterBack(() => {
        setSelectedPanel(null);
        return true;
      });
    } else {
      onRegisterBack(null);
    }
    return () => onRegisterBack(null);
  }, [selectedPanel, onRegisterBack]);

  const handleSavePatch = async (patch: Partial<CancellationPolicyState>, closePanel = true) => {
    if (isSaving || readOnly) return;
    setIsSaving(true);
    try {
      const ok = await onSavePolicy(patch);
      if (ok && closePanel) setSelectedPanel(null);
    } finally {
      setIsSaving(false);
    }
  };

  if (selectedPanel) {
    const isShort = selectedPanel === 'short-term';
    const isDirty = isShort
      ? draftShort !== policy.shortTermCancellationPolicy
      : draftLong !== policy.longTermCancellationPolicy;

    return (
      <View style={styles.panelRoot}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
          <Text style={styles.panelTitle}>{isShort ? 'Short-term stays' : 'Long-term stays'}</Text>
          <Text style={styles.panelSub}>
            {isShort ? 'For less than 28 nights' : 'For 28 nights or more'}
          </Text>

          <View style={styles.optionsList}>
            {isShort
              ? SHORT_TERM_POLICY_OPTIONS.map((opt) => {
                  const active = draftShort === opt.value;
                  return (
                    <TouchableOpacity
                      key={opt.value}
                      disabled={readOnly}
                      activeOpacity={0.8}
                      onPress={() => setDraftShort(opt.value)}
                      style={[styles.optionCard, active && styles.optionCardActive]}
                    >
                      <View style={styles.optionHeader}>
                        <Text style={styles.optionLabel}>{opt.label}</Text>
                        <TouchableOpacity
                          onPress={() => Alert.alert(`${opt.label} policy`, opt.infoText)}
                          style={styles.infoBtn}
                          accessibilityLabel={`More info about ${opt.label}`}
                        >
                          <Ionicons name="information-circle-outline" size={18} color="#6B7280" />
                        </TouchableOpacity>
                      </View>
                      <Text style={styles.bullet}>• {opt.bullets[0]}</Text>
                      <Text style={styles.bullet}>• {opt.bullets[1]}</Text>
                    </TouchableOpacity>
                  );
                })
              : LONG_TERM_POLICY_OPTIONS.map((opt) => {
                  const active = draftLong === opt.value;
                  return (
                    <TouchableOpacity
                      key={opt.value}
                      disabled={readOnly}
                      activeOpacity={0.8}
                      onPress={() => setDraftLong(opt.value)}
                      style={[styles.optionCard, active && styles.optionCardActive]}
                    >
                      <Text style={styles.optionLabel}>{opt.label}</Text>
                      <Text style={styles.bullet}>• {opt.bullets[0]}</Text>
                      <Text style={styles.bullet}>• {opt.bullets[1]}</Text>
                    </TouchableOpacity>
                  );
                })}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity
            disabled={readOnly || !isDirty || isSaving}
            onPress={() =>
              void handleSavePatch(
                isShort
                  ? { shortTermCancellationPolicy: draftShort }
                  : { longTermCancellationPolicy: draftLong },
              )
            }
            style={[styles.saveBtn, (readOnly || !isDirty || isSaving) && styles.saveBtnDisabled]}
          >
            <Text style={[styles.saveText, (readOnly || !isDirty || isSaving) && styles.saveTextDisabled]}>
              {isSaving ? 'Saving...' : 'Save'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            disabled={isSaving}
            onPress={() => {
              setDraftShort(policy.shortTermCancellationPolicy);
              setDraftLong(policy.longTermCancellationPolicy);
              setSelectedPanel(null);
            }}
            style={styles.cancelBtn}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.overviewBody}>
      <Text style={styles.pageTitle}>Cancellation policy</Text>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setSelectedPanel('short-term')}
        style={styles.overviewCard}
      >
        <Text style={styles.cardKicker}>Short-term stays</Text>
        <Text style={styles.cardHint}>For less than 28 nights</Text>
        <Text style={styles.cardValue}>{getShortTermPolicyLabel(policy.shortTermCancellationPolicy)}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setSelectedPanel('long-term')}
        style={styles.overviewCard}
      >
        <Text style={styles.cardKicker}>Long-term stays</Text>
        <Text style={styles.cardHint}>For 28 nights or more</Text>
        <Text style={styles.cardValue}>{getLongTermPolicyLabel(policy.longTermCancellationPolicy)}</Text>
      </TouchableOpacity>

      <View style={styles.switchCard}>
        <View style={{ flex: 1, paddingRight: 12 }}>
          <Text style={styles.optionLabel}>Non-refundable option</Text>
          <Text style={styles.switchDesc}>
            For short-term stays, guests pay 10% less for you to keep your full payout if they cancel.{' '}
            <Text
              onPress={() =>
                Alert.alert(
                  'Non-refundable option',
                  'When enabled, guests can choose a non-refundable rate at a 10% discount on short-term stays, and you keep your full payout even if they cancel.',
                )
              }
              style={styles.learnLink}
            >
              Learn more
            </Text>
          </Text>
        </View>
        <Switch
          value={policy.nonRefundableOption}
          disabled={readOnly || isSaving}
          onValueChange={(next) => void handleSavePatch({ nonRefundableOption: next }, false)}
          trackColor={{ false: '#D1D5DB', true: '#111827' }}
          thumbColor="#FFFFFF"
        />
      </View>

      <Text style={styles.footerNote}>
        All standard stay policies include a 24-hour free cancellation period.
      </Text>
    </ScrollView>
  );
};

export const CancellationPolicySummaryCard: React.FC<{
  policy: CancellationPolicyState;
  onPress: () => void;
}> = ({ policy, onPress }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.sumCard}>
    <Text style={styles.sumTitle}>Cancellation policy</Text>
    <Text style={styles.sumSub}>{getShortTermPolicyLabel(policy.shortTermCancellationPolicy)} for short-term stays</Text>
    <Text style={styles.sumSub}>{getLongTermPolicyLabel(policy.longTermCancellationPolicy)} for long-term stays</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  overviewBody: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 28, gap: 12 },
  pageTitle: { fontSize: 24, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 },
  overviewCard: { borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#FFFFFF', padding: 16 },
  cardKicker: { fontSize: 12, fontWeight: '600', color: '#4B5563' },
  cardHint: { fontSize: 11, color: '#9CA3AF', marginTop: 2 },
  cardValue: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary, marginTop: 8 },
  switchCard: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#FFFFFF', padding: 16 },
  switchDesc: { fontSize: 12, color: COLORS.textMuted, marginTop: 4, lineHeight: 18 },
  learnLink: { textDecorationLine: 'underline', fontWeight: '600', color: COLORS.textPrimary },
  footerNote: { fontSize: 12, color: COLORS.textMuted, textAlign: 'center', marginTop: 6, lineHeight: 18 },
  panelRoot: { flex: 1, justifyContent: 'space-between' },
  scrollBody: { paddingHorizontal: 18, paddingTop: 6, paddingBottom: 24 },
  panelTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary, textAlign: 'center' },
  panelSub: { fontSize: 12, color: COLORS.textMuted, textAlign: 'center', marginTop: 2, marginBottom: 16 },
  optionsList: { gap: 12 },
  optionCard: { borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#FFFFFF', padding: 16, gap: 4 },
  optionCardActive: { borderWidth: 2, borderColor: '#111827' },
  optionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  optionLabel: { fontSize: 15, fontWeight: '600', color: COLORS.textPrimary },
  infoBtn: { padding: 4 },
  bullet: { fontSize: 12, color: COLORS.textMuted, lineHeight: 18 },
  footer: { paddingHorizontal: 18, paddingVertical: 12, borderTopWidth: 1, borderTopColor: '#E5E7EB', backgroundColor: '#FFFFFF', gap: 8 },
  saveBtn: { minHeight: 46, borderRadius: 12, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center' },
  saveBtnDisabled: { backgroundColor: '#E5E7EB' },
  saveText: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
  saveTextDisabled: { color: '#9CA3AF' },
  cancelBtn: { minHeight: 46, borderRadius: 12, borderWidth: 1, borderColor: '#111827', backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  cancelText: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  sumCard: { backgroundColor: '#FFFFFF', borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB', padding: 16, gap: 4 },
  sumTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 2 },
  sumSub: { fontSize: 13, color: COLORS.textMuted },
});
