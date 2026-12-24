import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import {
  ADVANCE_NOTICE_OPTIONS,
  AdvanceNoticeOption,
  AvailabilitySettings,
  CustomMinNightsByDayMap,
  SAME_DAY_CUTOFF_TIMES,
  validateAvailabilityRange,
  WEEKDAY_OPTIONS,
  WeekdayKey,
} from './mobile-availability.types';

const PanelFooter: React.FC<{
  canSave: boolean;
  isSaving: boolean;
  readOnly?: boolean;
  onCancel: () => void;
  onSave: () => void;
}> = ({ canSave, isSaving, readOnly, onCancel, onSave }) => {
  if (readOnly) return null;
  return (
    <View style={styles.footerRow}>
      <TouchableOpacity onPress={onCancel} style={styles.cancelBtn}>
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>
      <TouchableOpacity
        disabled={!canSave || isSaving}
        onPress={onSave}
        style={[styles.saveBtn, (!canSave || isSaving) && styles.disabled]}
      >
        {isSaving ? <ActivityIndicator size="small" color="#FFFFFF" /> : <Text style={styles.saveText}>Save</Text>}
      </TouchableOpacity>
    </View>
  );
};

export const MinimumNightsPanel: React.FC<{
  settings: AvailabilitySettings;
  isSaving: boolean;
  readOnly?: boolean;
  onCancel: () => void;
  onSave: (patch: Partial<AvailabilitySettings>) => Promise<void>;
}> = ({ settings, isSaving, readOnly, onCancel, onSave }) => {
  const [minNights, setMinNights] = useState(settings.minNights);
  const [customDays, setCustomDays] = useState<CustomMinNightsByDayMap>(settings.customMinNightsByDay);
  const [showCustom, setShowCustom] = useState(false);

  useEffect(() => {
    setMinNights(settings.minNights);
    setCustomDays(settings.customMinNightsByDay);
  }, [settings.minNights, settings.customMinNightsByDay]);

  const rangeError = validateAvailabilityRange(minNights, settings.maxNights);
  const isDirty =
    minNights !== settings.minNights ||
    JSON.stringify(customDays) !== JSON.stringify(settings.customMinNightsByDay);

  const handleDayChange = (day: WeekdayKey, raw: string) => {
    const cleaned = raw.replace(/\D/g, '');
    if (!cleaned) {
      const next = { ...customDays };
      delete next[day];
      setCustomDays(next);
      return;
    }
    const parsed = parseInt(cleaned, 10);
    if (!Number.isNaN(parsed)) {
      setCustomDays({ ...customDays, [day]: Math.max(1, Math.min(settings.maxNights, parsed)) });
    }
  };

  if (showCustom) {
    return (
      <View style={styles.boxCard}>
        <TouchableOpacity onPress={() => setShowCustom(false)} style={styles.backPill}>
          <Ionicons name="arrow-back" size={16} color={COLORS.textPrimary} />
          <Text style={styles.backText}>Back to minimum nights</Text>
        </TouchableOpacity>
        <Text style={styles.panelTitle}>Customise by check-in day</Text>
        <Text style={styles.panelSub}>
          Leave blank to use your default ({minNights} {minNights === 1 ? 'night' : 'nights'}).
        </Text>
        {WEEKDAY_OPTIONS.map(({ key, label }) => (
          <View key={key} style={styles.dayRow}>
            <Text style={styles.dayLabel}>{label}</Text>
            <TextInput
              value={customDays[key] !== undefined ? String(customDays[key]) : ''}
              onChangeText={(t) => handleDayChange(key, t)}
              editable={!readOnly}
              keyboardType="number-pad"
              placeholder={String(minNights)}
              placeholderTextColor="#9CA3AF"
              style={styles.dayInput}
            />
          </View>
        ))}
        <PanelFooter
          canSave={!rangeError && isDirty}
          isSaving={isSaving}
          readOnly={readOnly}
          onCancel={onCancel}
          onSave={() => void onSave({ minNights, customMinNightsByDay: customDays })}
        />
      </View>
    );
  }

  return (
    <View style={styles.boxCard}>
      <Text style={styles.panelTitle}>Minimum nights</Text>
      <Text style={styles.panelSub}>Per stay</Text>
      <View style={styles.bigInputWrap}>
        <TextInput
          value={String(minNights)}
          onChangeText={(t) => setMinNights(parseInt(t.replace(/\D/g, ''), 10) || 1)}
          editable={!readOnly}
          keyboardType="number-pad"
          style={styles.bigInput}
        />
        {rangeError ? <Text style={styles.errText}>{rangeError}</Text> : null}
      </View>
      <TouchableOpacity onPress={() => setShowCustom(true)} style={styles.customBtn}>
        <Text style={styles.customBtnText}>Customise by check-in day</Text>
        <Ionicons name="chevron-forward" size={16} color="#6B7280" />
      </TouchableOpacity>
      <PanelFooter
        canSave={!rangeError && isDirty}
        isSaving={isSaving}
        readOnly={readOnly}
        onCancel={onCancel}
        onSave={() => void onSave({ minNights, customMinNightsByDay: customDays })}
      />
    </View>
  );
};

export const MaximumNightsPanel: React.FC<{
  settings: AvailabilitySettings;
  isSaving: boolean;
  readOnly?: boolean;
  onCancel: () => void;
  onSave: (patch: Partial<AvailabilitySettings>) => Promise<void>;
}> = ({ settings, isSaving, readOnly, onCancel, onSave }) => {
  const [maxNights, setMaxNights] = useState(settings.maxNights);
  const [allowLongerStays, setAllowLongerStays] = useState(settings.allowLongerStays);

  useEffect(() => {
    setMaxNights(settings.maxNights);
    setAllowLongerStays(settings.allowLongerStays);
  }, [settings.maxNights, settings.allowLongerStays]);

  const rangeError = validateAvailabilityRange(settings.minNights, maxNights);
  const isDirty = maxNights !== settings.maxNights || allowLongerStays !== settings.allowLongerStays;

  return (
    <View style={styles.boxCard}>
      <Text style={styles.panelTitle}>Maximum nights</Text>
      <View style={styles.bigInputWrap}>
        <TextInput
          value={String(maxNights)}
          onChangeText={(t) => setMaxNights(parseInt(t.replace(/\D/g, ''), 10) || settings.minNights)}
          editable={!readOnly}
          keyboardType="number-pad"
          style={styles.bigInput}
        />
        {rangeError ? <Text style={styles.errText}>{rangeError}</Text> : null}
      </View>
      <View style={styles.switchRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.switchTitle}>Allow requests for longer stays</Text>
          <Text style={styles.panelSub}>Review requests longer than your maximum nights.</Text>
        </View>
        <Switch value={allowLongerStays} onValueChange={setAllowLongerStays} disabled={readOnly} />
      </View>
      <PanelFooter
        canSave={!rangeError && isDirty}
        isSaving={isSaving}
        readOnly={readOnly}
        onCancel={onCancel}
        onSave={() => void onSave({ maxNights, allowLongerStays })}
      />
    </View>
  );
};

export const AdvanceNoticePanel: React.FC<{
  settings: AvailabilitySettings;
  isSaving: boolean;
  readOnly?: boolean;
  onCancel: () => void;
  onSave: (patch: Partial<AvailabilitySettings>) => Promise<void>;
}> = ({ settings, isSaving, readOnly, onCancel, onSave }) => {
  const [advanceNotice, setAdvanceNotice] = useState<AdvanceNoticeOption>(settings.advanceNotice);
  const [allowSameDayRequests, setAllowSameDayRequests] = useState(settings.allowSameDayRequests);

  useEffect(() => {
    setAdvanceNotice(settings.advanceNotice);
    setAllowSameDayRequests(settings.allowSameDayRequests);
  }, [settings.advanceNotice, settings.allowSameDayRequests]);

  const isDirty = advanceNotice !== settings.advanceNotice || allowSameDayRequests !== settings.allowSameDayRequests;

  return (
    <View style={styles.boxCard}>
      <Text style={styles.panelTitle}>Advance notice</Text>
      <Text style={styles.panelSub}>How much notice do you need before check-in?</Text>
      <View style={styles.listWrap}>
        {ADVANCE_NOTICE_OPTIONS.map((opt) => {
          const selected = advanceNotice === opt.value;
          return (
            <TouchableOpacity
              key={opt.value}
              disabled={readOnly}
              onPress={() => setAdvanceNotice(opt.value)}
              style={[styles.listRow, selected && styles.listRowActive]}
            >
              <Text style={[styles.listText, selected && styles.listTextActive]}>{opt.label}</Text>
              {selected && <Ionicons name="checkmark" size={18} color="#111827" />}
            </TouchableOpacity>
          );
        })}
      </View>
      <View style={styles.switchRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.switchTitle}>Allow requests for the same day</Text>
          <Text style={styles.panelSub}>Review and approve each reservation request.</Text>
        </View>
        <Switch value={allowSameDayRequests} onValueChange={setAllowSameDayRequests} disabled={readOnly} />
      </View>
      <PanelFooter
        canSave={isDirty}
        isSaving={isSaving}
        readOnly={readOnly}
        onCancel={onCancel}
        onSave={() => void onSave({ advanceNotice, allowSameDayRequests })}
      />
    </View>
  );
};

export const SameDayCutoffPanel: React.FC<{
  settings: AvailabilitySettings;
  isSaving: boolean;
  readOnly?: boolean;
  onCancel: () => void;
  onSave: (patch: Partial<AvailabilitySettings>) => Promise<void>;
}> = ({ settings, isSaving, readOnly, onCancel, onSave }) => {
  const [cutoffTime, setCutoffTime] = useState(settings.sameDayCutoffTime);
  useEffect(() => setCutoffTime(settings.sameDayCutoffTime), [settings.sameDayCutoffTime]);

  return (
    <View style={styles.boxCard}>
      <Text style={styles.panelTitle}>Same-day advance notice</Text>
      <Text style={styles.panelSub}>Guests can book on the same day until this time.</Text>
      <View style={styles.listWrap}>
        {SAME_DAY_CUTOFF_TIMES.map((slot) => {
          const selected = cutoffTime === slot;
          return (
            <TouchableOpacity
              key={slot}
              disabled={readOnly}
              onPress={() => setCutoffTime(slot)}
              style={[styles.listRow, selected && styles.listRowActive]}
            >
              <Text style={[styles.listText, selected && styles.listTextActive]}>{slot}</Text>
              {selected && <Ionicons name="checkmark" size={18} color="#111827" />}
            </TouchableOpacity>
          );
        })}
      </View>
      <PanelFooter
        canSave={cutoffTime !== settings.sameDayCutoffTime}
        isSaving={isSaving}
        readOnly={readOnly}
        onCancel={onCancel}
        onSave={() => void onSave({ sameDayCutoffTime: cutoffTime })}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  boxCard: { borderRadius: 18, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#FFFFFF', padding: 16, gap: 10 },
  panelTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary },
  panelSub: { fontSize: 12, color: '#6B7280', lineHeight: 17 },
  bigInputWrap: { alignItems: 'center', paddingVertical: 18 },
  bigInput: { fontSize: 44, fontWeight: '700', color: COLORS.textPrimary, textAlign: 'center', minWidth: 110, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  errText: { fontSize: 12, color: '#DC2626', marginTop: 6 },
  customBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderRadius: 14, borderWidth: 1, borderColor: '#E5E7EB', paddingHorizontal: 14, paddingVertical: 12 },
  customBtnText: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary },
  backPill: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingBottom: 4 },
  backText: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary },
  dayRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  dayLabel: { fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  dayInput: { width: 76, borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6, textAlign: 'right', fontSize: 14, color: COLORS.textPrimary },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 6 },
  switchTitle: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  listWrap: { borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#F3F4F6', marginTop: 4 },
  listRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 11, paddingHorizontal: 8, borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  listRowActive: { backgroundColor: '#F9FAFB' },
  listText: { fontSize: 14, color: '#374151' },
  listTextActive: { fontWeight: '700', color: '#111827' },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTopWidth: 1, borderTopColor: '#E5E7EB', marginTop: 6 },
  cancelBtn: { paddingHorizontal: 14, paddingVertical: 10 },
  cancelText: { fontSize: 14, fontWeight: '600', color: '#4B5563' },
  saveBtn: { backgroundColor: '#111827', paddingHorizontal: 22, paddingVertical: 11, borderRadius: 12, minWidth: 84, alignItems: 'center' },
  saveText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  disabled: { opacity: 0.4 },
});
