import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';

const MIN_PRICE = 100;
const MAX_PRICE = 1000000;
const MAX_WEEKEND_RATE = 100;
const COMMISSION_RATE = 0.1;
const BASE_STEPS = [-500, -100, 100, 500] as const;
const WEEKEND_PRESETS = [0, 10, 15, 25, 50] as const;

export interface MobilePricingConfig {
  basePriceRupees: number;
  hasWeekendSurcharge: boolean;
  weekendSurchargeRate: number;
}

function computeSummary(input: MobilePricingConfig) {
  const safeBase = Math.max(0, Math.round(Number(input.basePriceRupees) || 0));
  const enabled = Boolean(input.hasWeekendSurcharge);
  const safeRate = enabled ? Math.max(0, Math.min(MAX_WEEKEND_RATE, Math.round(Number(input.weekendSurchargeRate) || 0))) : 0;
  const weekendPrice = Math.round(safeBase * (1 + safeRate / 100));
  const fee = Math.round(safeBase * COMMISSION_RATE);
  const earn = Math.max(0, safeBase - fee);
  const weekendEarn = Math.max(0, weekendPrice - Math.round(weekendPrice * COMMISSION_RATE));
  return { safeBase, enabled, safeRate, weekendPrice, fee, earn, weekendEarn };
}

interface MobilePricingEditorProps {
  initialPricing: MobilePricingConfig;
  readOnly?: boolean;
  onSave: (next: MobilePricingConfig) => Promise<boolean>;
}

export const MobilePricingEditor: React.FC<MobilePricingEditorProps> = ({
  initialPricing,
  readOnly = false,
  onSave,
}) => {
  const [panel, setPanel] = useState<'base' | 'weekend' | null>(null);
  const [draftBase, setDraftBase] = useState(initialPricing.basePriceRupees);
  const [draftEnabled, setDraftEnabled] = useState(initialPricing.hasWeekendSurcharge);
  const [draftRate, setDraftRate] = useState(initialPricing.weekendSurchargeRate);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setDraftBase(initialPricing.basePriceRupees);
    setDraftEnabled(initialPricing.hasWeekendSurcharge);
    setDraftRate(initialPricing.weekendSurchargeRate);
  }, [initialPricing.basePriceRupees, initialPricing.hasWeekendSurcharge, initialPricing.weekendSurchargeRate]);

  const saved = useMemo(() => computeSummary(initialPricing), [initialPricing]);
  const draft = useMemo(
    () => computeSummary({ basePriceRupees: draftBase, hasWeekendSurcharge: draftEnabled, weekendSurchargeRate: draftRate }),
    [draftBase, draftEnabled, draftRate],
  );

  const validationError =
    !Number.isInteger(draftBase) || draftBase < MIN_PRICE
      ? `Nightly base price must be at least ₹${MIN_PRICE}.`
      : draftBase > MAX_PRICE
        ? `Nightly base price cannot exceed ₹${MAX_PRICE.toLocaleString('en-IN')}.`
        : null;

  const isDirty =
    draftBase !== initialPricing.basePriceRupees ||
    draftEnabled !== initialPricing.hasWeekendSurcharge ||
    draftRate !== initialPricing.weekendSurchargeRate;

  const resetAndBack = () => {
    setDraftBase(initialPricing.basePriceRupees);
    setDraftEnabled(initialPricing.hasWeekendSurcharge);
    setDraftRate(initialPricing.weekendSurchargeRate);
    setPanel(null);
  };

  const handleSave = async () => {
    if (readOnly || validationError || isSaving || !isDirty) return;
    setIsSaving(true);
    try {
      const ok = await onSave({
        basePriceRupees: draftBase,
        hasWeekendSurcharge: draftEnabled,
        weekendSurchargeRate: Math.max(0, Math.min(MAX_WEEKEND_RATE, draftRate)),
      });
      if (ok) setPanel(null);
    } finally {
      setIsSaving(false);
    }
  };

  if (!panel) {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>Pricing</Text>
        <Text style={styles.subtext}>
          These settings apply to all nights, unless you customise them by date.
        </Text>

        <TouchableOpacity onPress={() => setPanel('base')} activeOpacity={0.85} style={styles.overviewCard}>
          <Text style={styles.cardKicker}>Nightly base price</Text>
          <View style={styles.rowBaseline}>
            <Text style={styles.bigPrice}>
              ₹{saved.safeBase.toLocaleString('en-IN')}
              <Text style={styles.perNight}> / night</Text>
            </Text>
            <Text style={styles.earnHint}>You earn ₹{saved.earn.toLocaleString('en-IN')}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setPanel('weekend')} activeOpacity={0.85} style={styles.overviewCard}>
          <Text style={styles.cardKicker}>Weekend price (Fri &amp; Sat)</Text>
          <View style={styles.rowBaseline}>
            <Text style={styles.bigPrice}>
              {saved.enabled && saved.safeRate > 0
                ? `+${saved.safeRate}% · ₹${saved.weekendPrice.toLocaleString('en-IN')}`
                : 'Off'}
            </Text>
            <Text style={styles.earnHint}>
              {saved.enabled && saved.safeRate > 0 ? `You earn ₹${saved.weekendEarn.toLocaleString('en-IN')}` : 'Same as base price'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={resetAndBack} style={styles.backPill}>
        <Ionicons name="arrow-back" size={16} color={COLORS.textPrimary} />
        <Text style={styles.backText}>All pricing options</Text>
      </TouchableOpacity>

      {panel === 'base' ? (
        <>
          <Text style={styles.heading}>Nightly base price</Text>
          <Text style={styles.subtext}>
            Adjust your standard per-night rate. Saving updates your listing everywhere immediately.
          </Text>

          <View style={styles.boxCard}>
            <View style={styles.priceInputRow}>
              <TouchableOpacity
                disabled={readOnly || draftBase <= MIN_PRICE}
                onPress={() => setDraftBase((b) => Math.max(MIN_PRICE, b - 50))}
                style={[styles.circleBtn, (readOnly || draftBase <= MIN_PRICE) && styles.disabled]}
              >
                <Ionicons name="remove" size={18} color="#111827" />
              </TouchableOpacity>
              <View style={styles.rupeeInputWrap}>
                <Text style={styles.rupeeSign}>₹</Text>
                <TextInput
                  value={String(draftBase || '')}
                  onChangeText={(t) => setDraftBase(parseInt(t.replace(/\D/g, ''), 10) || 0)}
                  editable={!readOnly}
                  keyboardType="number-pad"
                  style={styles.rupeeInput}
                />
              </View>
              <TouchableOpacity
                disabled={readOnly || draftBase >= MAX_PRICE}
                onPress={() => setDraftBase((b) => Math.min(MAX_PRICE, b + 50))}
                style={[styles.circleBtn, (readOnly || draftBase >= MAX_PRICE) && styles.disabled]}
              >
                <Ionicons name="add" size={18} color="#111827" />
              </TouchableOpacity>
            </View>

            <View style={styles.pillsRow}>
              {BASE_STEPS.map((delta) => (
                <TouchableOpacity
                  key={delta}
                  disabled={readOnly}
                  onPress={() => setDraftBase((b) => Math.max(MIN_PRICE, Math.min(MAX_PRICE, b + delta)))}
                  style={styles.stepPill}
                >
                  <Text style={styles.stepPillText}>
                    {delta > 0 ? `+₹${delta}` : `-₹${Math.abs(delta)}`}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            {validationError ? <Text style={styles.errText}>{validationError}</Text> : null}
          </View>

          <View style={styles.boxCard}>
            <Text style={styles.breakdownTitle}>Your earnings breakdown</Text>
            <View style={styles.breakRow}>
              <Text style={styles.breakLabel}>Guest nightly price (before taxes)</Text>
              <Text style={styles.breakVal}>₹{draft.safeBase.toLocaleString('en-IN')}</Text>
            </View>
            <View style={styles.breakRow}>
              <Text style={styles.breakLabel}>Platform commission (10%)</Text>
              <Text style={styles.breakVal}>-₹{draft.fee.toLocaleString('en-IN')}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.breakRow}>
              <Text style={styles.earnLabel}>You earn per night</Text>
              <Text style={styles.earnVal}>₹{draft.earn.toLocaleString('en-IN')}</Text>
            </View>
            {draft.enabled && draft.safeRate > 0 && (
              <View style={[styles.breakRow, { marginTop: 4 }]}>
                <Text style={styles.breakLabel}>Weekend rate (Fri &amp; Sat, +{draft.safeRate}%)</Text>
                <Text style={styles.breakLabel}>
                  ₹{draft.weekendPrice.toLocaleString('en-IN')} (You earn ₹{draft.weekendEarn.toLocaleString('en-IN')})
                </Text>
              </View>
            )}
          </View>
        </>
      ) : (
        <>
          <Text style={styles.heading}>Weekend price</Text>
          <Text style={styles.subtext}>
            Apply a percentage increase automatically for Friday and Saturday nights.
          </Text>

          <View style={styles.switchCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.breakdownTitle}>Enable weekend adjustment</Text>
              <Text style={styles.earnHint}>Applies on Friday &amp; Saturday check-in nights.</Text>
            </View>
            <Switch value={draftEnabled} onValueChange={setDraftEnabled} disabled={readOnly} />
          </View>

          {draftEnabled && (
            <View style={styles.boxCard}>
              <View style={styles.priceInputRow}>
                <TouchableOpacity
                  disabled={readOnly || draftRate <= 0}
                  onPress={() => setDraftRate((r) => Math.max(0, r - 1))}
                  style={[styles.circleBtn, (readOnly || draftRate <= 0) && styles.disabled]}
                >
                  <Ionicons name="remove" size={18} color="#111827" />
                </TouchableOpacity>
                <Text style={styles.bigRate}>+{draftRate}%</Text>
                <TouchableOpacity
                  disabled={readOnly || draftRate >= MAX_WEEKEND_RATE}
                  onPress={() => setDraftRate((r) => Math.min(MAX_WEEKEND_RATE, r + 1))}
                  style={[styles.circleBtn, (readOnly || draftRate >= MAX_WEEKEND_RATE) && styles.disabled]}
                >
                  <Ionicons name="add" size={18} color="#111827" />
                </TouchableOpacity>
              </View>
              <View style={styles.pillsRow}>
                {WEEKEND_PRESETS.map((pct) => (
                  <TouchableOpacity
                    key={pct}
                    disabled={readOnly}
                    onPress={() => setDraftRate(pct)}
                    style={[styles.stepPill, draftRate === pct && styles.stepPillActive]}
                  >
                    <Text style={[styles.stepPillText, draftRate === pct && { color: '#FFFFFF' }]}>
                      +{pct}%
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.weekendPreview}>
                Weekend rate: ₹{draft.weekendPrice.toLocaleString('en-IN')}/night · You earn ₹{draft.weekendEarn.toLocaleString('en-IN')}
              </Text>
            </View>
          )}
        </>
      )}

      {!readOnly && (
        <View style={styles.footerRow}>
          <TouchableOpacity onPress={resetAndBack} style={styles.cancelBtn}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            disabled={!isDirty || Boolean(validationError) || isSaving}
            onPress={() => void handleSave()}
            style={[styles.saveBtn, (!isDirty || Boolean(validationError) || isSaving) && styles.disabled]}
          >
            {isSaving ? <ActivityIndicator size="small" color="#FFFFFF" /> : <Text style={styles.saveText}>Save</Text>}
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 14 },
  heading: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary },
  subtext: { fontSize: 13, color: '#6B7280', lineHeight: 18 },
  overviewCard: { borderRadius: 18, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#FFFFFF', padding: 16, gap: 6 },
  cardKicker: { fontSize: 12, fontWeight: '500', color: '#6B7280' },
  rowBaseline: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 },
  bigPrice: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary },
  perNight: { fontSize: 13, fontWeight: '400', color: '#6B7280' },
  earnHint: { fontSize: 12, color: '#4B5563' },
  backPill: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingVertical: 4 },
  backText: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary },
  boxCard: { borderRadius: 18, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#FFFFFF', padding: 16, gap: 12 },
  priceInputRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16 },
  circleBtn: { width: 38, height: 38, borderRadius: 19, borderWidth: 1, borderColor: '#D1D5DB', alignItems: 'center', justifyContent: 'center' },
  rupeeInputWrap: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 2, borderBottomColor: '#111827', paddingHorizontal: 8, minWidth: 120, justifyContent: 'center' },
  rupeeSign: { fontSize: 26, fontWeight: '700', color: COLORS.textPrimary, marginRight: 4 },
  rupeeInput: { fontSize: 28, fontWeight: '700', color: COLORS.textPrimary, minWidth: 80, textAlign: 'center', paddingVertical: 4 },
  pillsRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  stepPill: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, borderWidth: 1, borderColor: '#D1D5DB', backgroundColor: '#FFFFFF' },
  stepPillActive: { backgroundColor: '#111827', borderColor: '#111827' },
  stepPillText: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary },
  errText: { fontSize: 12, color: '#DC2626', textAlign: 'center', fontWeight: '500' },
  breakdownTitle: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  breakRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  breakLabel: { fontSize: 12, color: '#6B7280', flex: 1 },
  breakVal: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary },
  divider: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 2 },
  earnLabel: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  earnVal: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  switchCard: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 18, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#FFFFFF', padding: 16 },
  bigRate: { fontSize: 30, fontWeight: '700', color: COLORS.textPrimary, minWidth: 90, textAlign: 'center' },
  weekendPreview: { fontSize: 12, color: '#4B5563', textAlign: 'center', fontWeight: '500' },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
  cancelBtn: { paddingHorizontal: 14, paddingVertical: 10 },
  cancelText: { fontSize: 14, fontWeight: '600', color: '#4B5563' },
  saveBtn: { backgroundColor: '#111827', paddingHorizontal: 24, paddingVertical: 11, borderRadius: 12, minWidth: 88, alignItems: 'center' },
  saveText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  disabled: { opacity: 0.4 },
});
