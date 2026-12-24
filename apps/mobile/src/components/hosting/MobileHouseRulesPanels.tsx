import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../../theme/tokens';
import { HouseRulesState, QUIET_HOURS_SLOTS } from './mobile-house-rules.types';

const RuleFooter: React.FC<{
  canSave: boolean;
  isSaving: boolean;
  readOnly?: boolean;
  showRemove?: boolean;
  onRemove?: () => void;
  onCancel?: () => void;
  onSave: () => void;
}> = ({ canSave, isSaving, readOnly, showRemove, onRemove, onCancel, onSave }) => {
  if (readOnly) return null;
  return (
    <View style={styles.footerBar}>
      {showRemove && onRemove ? (
        <TouchableOpacity onPress={onRemove} disabled={isSaving} style={styles.textBtn}>
          <Text style={styles.textBtnLabel}>Remove</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={onCancel} disabled={isSaving} style={styles.textBtn}>
          <Text style={styles.textBtnLabel}>Cancel</Text>
        </TouchableOpacity>
      )}
      <TouchableOpacity
        disabled={!canSave || isSaving}
        onPress={onSave}
        style={[styles.saveBtn, (!canSave || isSaving) && styles.saveBtnDisabled]}
      >
        <Text style={[styles.saveText, (!canSave || isSaving) && styles.saveTextDisabled]}>
          {isSaving ? 'Saving...' : 'Save'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export const MobileRadioChoicePanel: React.FC<{
  title: string;
  subtitle?: string;
  learnMoreText?: string;
  options: Array<{ value: string; label: string }>;
  savedValue: string | null;
  isSaving: boolean;
  readOnly?: boolean;
  onRemove: () => void;
  onSave: (value: string) => void;
}> = ({ title, subtitle, learnMoreText, options, savedValue, isSaving, readOnly, onRemove, onSave }) => {
  const [draft, setDraft] = useState<string | null>(savedValue);
  useEffect(() => setDraft(savedValue), [savedValue]);

  return (
    <View style={styles.panelWrap}>
      <Text style={styles.panelTitle}>{title}</Text>
      {!!subtitle && (
        <Text style={styles.subtitle}>
          {subtitle}{' '}
          {!!learnMoreText && (
            <Text onPress={() => Alert.alert(title, learnMoreText)} style={styles.underlineLink}>
              Learn more
            </Text>
          )}
        </Text>
      )}
      <View style={styles.choicesWrap}>
        {options.map((opt) => {
          const active = draft === opt.value;
          return (
            <TouchableOpacity
              key={opt.value}
              disabled={readOnly}
              onPress={() => setDraft(opt.value)}
              style={[styles.choiceCard, active && styles.choiceCardActive]}
            >
              <Text style={styles.choiceLabel}>{opt.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <RuleFooter
        canSave={draft !== null && draft !== savedValue}
        isSaving={isSaving}
        readOnly={readOnly}
        showRemove={savedValue !== null}
        onRemove={onRemove}
        onCancel={() => setDraft(savedValue)}
        onSave={() => draft !== null && onSave(draft)}
      />
    </View>
  );
};

export const MobileQuietHoursPanel: React.FC<{
  start: string | null;
  end: string | null;
  isSaving: boolean;
  readOnly?: boolean;
  onRemove: () => void;
  onSave: (start: string, end: string) => void;
}> = ({ start, end, isSaving, readOnly, onRemove, onSave }) => {
  const [draftStart, setDraftStart] = useState(start || '8:00 pm');
  const [draftEnd, setDraftEnd] = useState(end || '7:00 am');
  const [picking, setPicking] = useState<'start' | 'end' | null>(null);

  useEffect(() => {
    setDraftStart(start || '8:00 pm');
    setDraftEnd(end || '7:00 am');
  }, [start, end]);

  const isDirty = draftStart !== start || draftEnd !== end;

  return (
    <View style={styles.panelWrap}>
      <Text style={styles.panelTitle}>Quiet hours</Text>
      <View style={styles.quietRow}>
        <TouchableOpacity disabled={readOnly} onPress={() => setPicking(picking === 'start' ? null : 'start')} style={[styles.timeBox, picking === 'start' && styles.timeBoxActive]}>
          <Text style={styles.timeLabel}>Start time</Text>
          <Text style={styles.timeValue}>{draftStart}</Text>
        </TouchableOpacity>
        <Text style={styles.dash}>–</Text>
        <TouchableOpacity disabled={readOnly} onPress={() => setPicking(picking === 'end' ? null : 'end')} style={[styles.timeBox, picking === 'end' && styles.timeBoxActive]}>
          <Text style={styles.timeLabel}>End time</Text>
          <Text style={styles.timeValue}>{draftEnd}</Text>
        </TouchableOpacity>
      </View>

      {picking && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.slotsRow}>
          {QUIET_HOURS_SLOTS.map((slot) => {
            const active = (picking === 'start' ? draftStart : draftEnd) === slot;
            return (
              <TouchableOpacity
                key={slot}
                onPress={() => {
                  if (picking === 'start') setDraftStart(slot);
                  else setDraftEnd(slot);
                  setPicking(null);
                }}
                style={[styles.slotChip, active && styles.slotChipActive]}
              >
                <Text style={[styles.slotText, active && styles.slotTextActive]}>{slot}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}

      <RuleFooter
        canSave={isDirty}
        isSaving={isSaving}
        readOnly={readOnly}
        showRemove={start !== null && end !== null}
        onRemove={onRemove}
        onCancel={() => { setDraftStart(start || '8:00 pm'); setDraftEnd(end || '7:00 am'); }}
        onSave={() => onSave(draftStart, draftEnd)}
      />
    </View>
  );
};

export const MobileLockUpPanel: React.FC<{
  rules: HouseRulesState;
  isSaving: boolean;
  readOnly?: boolean;
  onRemove: () => void;
  onSave: (required: boolean, instructions: string) => void;
}> = ({ rules, isSaving, readOnly, onRemove, onSave }) => {
  const [required, setRequired] = useState(Boolean(rules.lockUpRequired));
  const [instructions, setInstructions] = useState(rules.lockUpInstructions);
  const [isEditingNote, setIsEditingNote] = useState(false);

  useEffect(() => {
    setRequired(Boolean(rules.lockUpRequired));
    setInstructions(rules.lockUpInstructions);
  }, [rules.lockUpRequired, rules.lockUpInstructions]);

  const isDirty = required !== rules.lockUpRequired || instructions.trim() !== rules.lockUpInstructions.trim();

  return (
    <View style={styles.panelWrap}>
      <Text style={styles.panelTitle}>Lock up at checkout</Text>
      <View style={styles.choicesWrap}>
        {[{ val: false, label: 'Not required' }, { val: true, label: 'Required' }].map((opt) => {
          const active = required === opt.val;
          return (
            <TouchableOpacity key={String(opt.val)} disabled={readOnly} onPress={() => setRequired(opt.val)} style={[styles.choiceCard, active && styles.choiceCardActive]}>
              <Text style={styles.choiceLabel}>{opt.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {required && (
        <View style={styles.noteBox}>
          {isEditingNote ? (
            <TextInput
              multiline
              maxLength={500}
              value={instructions}
              editable={!readOnly}
              onChangeText={(t) => setInstructions(t.slice(0, 500))}
              placeholder="e.g. Lock the main door gate properly. Place the keys back inside the lockbox."
              placeholderTextColor={COLORS.textMuted}
              style={styles.noteInput}
            />
          ) : (
            <View style={styles.notePreviewRow}>
              <Text style={styles.notePreviewText}>{instructions.trim() || 'Add checkout lock-up instructions for guests.'}</Text>
              {!readOnly && (
                <TouchableOpacity onPress={() => setIsEditingNote(true)} style={styles.editChip}>
                  <Text style={styles.editChipText}>Edit</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      )}

      <RuleFooter
        canSave={isDirty}
        isSaving={isSaving}
        readOnly={readOnly}
        showRemove={rules.lockUpRequired !== null}
        onRemove={onRemove}
        onCancel={() => { setRequired(Boolean(rules.lockUpRequired)); setInstructions(rules.lockUpInstructions); setIsEditingNote(false); }}
        onSave={() => onSave(required, instructions)}
      />
    </View>
  );
};

export const MobileAdditionalRuleTextPanel: React.FC<{
  title: string;
  placeholder: string;
  tipsMessage: string;
  savedValue: string;
  isSaving: boolean;
  readOnly?: boolean;
  onCancel: () => void;
  onSave: (val: string) => void;
}> = ({ title, placeholder, tipsMessage, savedValue, isSaving, readOnly, onCancel, onSave }) => {
  const [draft, setDraft] = useState(savedValue);
  useEffect(() => setDraft(savedValue), [savedValue]);
  const remaining = Math.max(0, 500 - draft.length);
  const isDirty = draft.trim() !== savedValue.trim();

  return (
    <View style={styles.panelWrap}>
      <Text style={styles.panelTitle}>{title}</Text>
      <TextInput
        multiline
        textAlignVertical="top"
        maxLength={500}
        value={draft}
        editable={!readOnly && !isSaving}
        onChangeText={(t) => setDraft(t.slice(0, 500))}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textMuted}
        style={styles.textarea}
      />
      <Text style={styles.counterText}>
        {remaining} {remaining === 1 ? 'character' : 'characters'} available
      </Text>
      {!readOnly && (
        <View style={styles.footerBar}>
          <View style={styles.leftActions}>
            <TouchableOpacity onPress={() => Alert.alert(`${title} tips`, tipsMessage)} style={styles.textBtn}>
              <Text style={styles.tipsText}>Get tips</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onCancel} disabled={isSaving} style={styles.textBtn}>
              <Text style={styles.textBtnLabel}>Cancel</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity disabled={!isDirty || isSaving} onPress={() => onSave(draft)} style={[styles.saveBtn, (!isDirty || isSaving) && styles.saveBtnDisabled]}>
            <Text style={[styles.saveText, (!isDirty || isSaving) && styles.saveTextDisabled]}>{isSaving ? 'Saving...' : 'Save'}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  panelWrap: { gap: 14 },
  panelTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textPrimary },
  subtitle: { fontSize: 13, color: COLORS.textMuted, lineHeight: 19 },
  underlineLink: { textDecorationLine: 'underline', fontWeight: '600', color: COLORS.textPrimary },
  choicesWrap: { gap: 10 },
  choiceCard: { minHeight: 54, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.bg, paddingHorizontal: 16, justifyContent: 'center' },
  choiceCardActive: { borderWidth: 2, borderColor: COLORS.textPrimary, backgroundColor: COLORS.surface },
  choiceLabel: { fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  quietRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  timeBox: { flex: 1, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, backgroundColor: COLORS.bg },
  timeBoxActive: { borderColor: COLORS.textPrimary, borderWidth: 1.5 },
  timeLabel: { fontSize: 11, fontWeight: '500', color: COLORS.textMuted },
  timeValue: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary, marginTop: 2 },
  dash: { fontSize: 16, color: COLORS.textMuted },
  slotsRow: { gap: 8, paddingVertical: 4 },
  slotChip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.bg },
  slotChipActive: { backgroundColor: COLORS.textPrimary, borderColor: COLORS.textPrimary },
  slotText: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary },
  slotTextActive: { color: COLORS.bg },
  noteBox: { borderRadius: 14, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, padding: 14 },
  noteInput: { minHeight: 90, fontSize: 14, color: COLORS.textPrimary, backgroundColor: COLORS.bg, borderRadius: 10, padding: 10, borderWidth: 1, borderColor: COLORS.border },
  notePreviewRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 },
  notePreviewText: { flex: 1, fontSize: 13, color: COLORS.textSecondary, lineHeight: 19 },
  editChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border },
  editChipText: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary },
  textarea: { minHeight: 160, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, padding: 12, fontSize: 14, color: COLORS.textPrimary, backgroundColor: COLORS.bg },
  counterText: { fontSize: 12, color: COLORS.textMuted },
  footerBar: { marginTop: 8, paddingTop: 14, borderTopWidth: 1, borderTopColor: COLORS.border, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  leftActions: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  textBtn: { paddingVertical: 10, paddingHorizontal: 8 },
  textBtnLabel: { fontSize: 14, fontWeight: '600', color: COLORS.textMuted },
  tipsText: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  saveBtn: { paddingHorizontal: 22, paddingVertical: 11, borderRadius: 10, backgroundColor: COLORS.textPrimary },
  saveBtnDisabled: { backgroundColor: COLORS.border },
  saveText: { fontSize: 14, fontWeight: '600', color: COLORS.bg },
  saveTextDisabled: { color: COLORS.textMuted },
});
