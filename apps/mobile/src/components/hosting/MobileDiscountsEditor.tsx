import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';

export type DiscountKey = 'weekly' | 'monthly' | 'topRated' | 'newListing' | 'lastMinute';
export type HostDiscountsMap = Record<DiscountKey, number>;

const MAX_DISCOUNT = 90;
const COMMISSION_RATE = 0.1;
const PRESET_PCTS = [0, 10, 15, 20, 25, 50] as const;

const DISCOUNT_ITEMS: Array<{
  key: DiscountKey;
  group: 'length' | 'promo';
  shortTitle: string;
  heading: string;
  conditionLabel: string;
  tipText: string;
  infoMessage: string;
}> = [
  {
    key: 'weekly',
    group: 'length',
    shortTitle: 'Weekly',
    heading: 'Weekly discount',
    conditionLabel: 'For 7 nights or more',
    tipText: 'Tip: To attract weekly stays, try 10%',
    infoMessage: 'Weekly discounts apply automatically when a guest books 7 or more consecutive nights. Based on 5 weekday nights + 2 weekend nights.',
  },
  {
    key: 'monthly',
    group: 'length',
    shortTitle: 'Monthly',
    heading: 'Monthly discount',
    conditionLabel: 'For 28–30 night stays',
    tipText: 'Tip: Extended short-stays (28–30 nights) book faster at 20%–25%',
    infoMessage: 'Experience Stays short-stay bookings support up to 30 nights max. This discount applies to stays of 28 to 30 nights.',
  },
  {
    key: 'topRated',
    group: 'promo',
    shortTitle: 'Top-rated guests',
    heading: 'Top-rated guests discount',
    conditionLabel: 'For guests rated 4.8+ with 3+ reviews',
    tipText: 'Tip: Reward reliable guests with 10%–15%',
    infoMessage: 'Applies to guests who maintain a 4.8+ average rating with at least 3 completed stays.',
  },
  {
    key: 'newListing',
    group: 'promo',
    shortTitle: 'New listing promotion',
    heading: 'New listing promotion',
    conditionLabel: 'Until your listing has 3 reviews or 10 bookings',
    tipText: 'Tip: New listings gain initial momentum at 20%',
    infoMessage: 'Helps boost early visibility on Explore until you receive your first 3 guest reviews.',
  },
  {
    key: 'lastMinute',
    group: 'promo',
    shortTitle: 'Last-minute',
    heading: 'Last-minute discount',
    conditionLabel: 'For stays booked 14 days or less before check-in',
    tipText: 'Tip: Fill unbooked dates quickly with 6%–10%',
    infoMessage: 'Encourages spontaneous travellers booking within 14 days of arrival.',
  },
];

function computeStayPreview(
  key: DiscountKey,
  pctInput: number,
  baseRupees: number,
  weekendRupees: number,
) {
  const pct = Math.max(0, Math.min(MAX_DISCOUNT, Math.round(pctInput || 0)));
  let grossTotal = baseRupees;
  let stayLabel = 'per night';
  let overviewPrefix = 'Nightly rate';

  if (key === 'weekly') {
    grossTotal = baseRupees * 5 + weekendRupees * 2;
    stayLabel = 'Weekly average (7 nights)';
    overviewPrefix = 'Weekly average is';
  } else if (key === 'monthly') {
    grossTotal = baseRupees * 20 + weekendRupees * 8;
    stayLabel = '28-night average';
    overviewPrefix = 'Monthly average is';
  }

  const guestTotal = Math.round(grossTotal * (1 - pct / 100));
  const fee = Math.round(guestTotal * COMMISSION_RATE);
  const earn = Math.max(0, guestTotal - fee);

  return {
    guestTotal,
    fee,
    earn,
    stayLabel,
    overviewCaption: `${overviewPrefix} ₹${guestTotal.toLocaleString('en-IN')}`,
  };
}

interface MobileDiscountsEditorProps {
  initialDiscounts: HostDiscountsMap;
  basePriceRupees: number;
  weekendPriceRupees: number;
  readOnly?: boolean;
  onSave: (next: HostDiscountsMap) => Promise<boolean>;
}

export const MobileDiscountsEditor: React.FC<MobileDiscountsEditorProps> = ({
  initialDiscounts,
  basePriceRupees,
  weekendPriceRupees,
  readOnly = false,
  onSave,
}) => {
  const [selectedKey, setSelectedKey] = useState<DiscountKey | null>(null);
  const [draft, setDraft] = useState<HostDiscountsMap>(initialDiscounts);
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setDraft(initialDiscounts);
  }, [initialDiscounts]);

  useEffect(() => {
    setBreakdownOpen(false);
  }, [selectedKey]);

  const activeItem = useMemo(
    () => DISCOUNT_ITEMS.find((i) => i.key === selectedKey) || null,
    [selectedKey],
  );

  const isDirty = DISCOUNT_ITEMS.some(
    (i) => (draft[i.key] ?? 0) !== (initialDiscounts[i.key] ?? 0),
  );

  const handleSave = async () => {
    if (readOnly || !isDirty || isSaving) return;
    setIsSaving(true);
    try {
      const ok = await onSave(draft);
      if (ok) setSelectedKey(null);
    } finally {
      setIsSaving(false);
    }
  };

  if (!activeItem) {
    const renderCard = (item: (typeof DISCOUNT_ITEMS)[number]) => {
      const pct = initialDiscounts[item.key] ?? 0;
      const preview = computeStayPreview(item.key, pct, basePriceRupees, weekendPriceRupees);
      return (
        <TouchableOpacity
          key={item.key}
          onPress={() => setSelectedKey(item.key)}
          activeOpacity={0.85}
          style={styles.overviewCard}
        >
          <Text style={styles.cardKicker}>
            {item.shortTitle} · {item.conditionLabel}
          </Text>
          <View style={styles.rowBaseline}>
            <Text style={styles.bigPct}>{pct}%</Text>
            <Text style={styles.captionText}>{preview.overviewCaption}</Text>
          </View>
        </TouchableOpacity>
      );
    };

    return (
      <View style={styles.container}>
        <Text style={styles.heading}>Discounts</Text>
        <Text style={styles.subtext}>
          Adjust your length-of-stay and promotional discounts. Saved changes update your listing everywhere.
        </Text>
        <View style={styles.listGap}>
          {DISCOUNT_ITEMS.filter((i) => i.group === 'length').map(renderCard)}
        </View>
        <Text style={styles.sectionLabel}>PROMOTIONAL DISCOUNTS</Text>
        <View style={styles.listGap}>
          {DISCOUNT_ITEMS.filter((i) => i.group === 'promo').map(renderCard)}
        </View>
      </View>
    );
  }

  const activePct = draft[activeItem.key] ?? 0;
  const preview = computeStayPreview(activeItem.key, activePct, basePriceRupees, weekendPriceRupees);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => {
          setDraft(initialDiscounts);
          setSelectedKey(null);
        }}
        style={styles.backPill}
      >
        <Ionicons name="arrow-back" size={16} color={COLORS.textPrimary} />
        <Text style={styles.backText}>All discounts</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>{activeItem.heading}</Text>
      <Text style={styles.subtext}>{activeItem.conditionLabel}</Text>

      <View style={styles.centerPreview}>
        <Text style={styles.heroPrice}>₹{preview.guestTotal.toLocaleString('en-IN')}</Text>
        <Text style={styles.stayLabel}>{preview.stayLabel}</Text>

        <TouchableOpacity
          onPress={() => setBreakdownOpen((p) => !p)}
          style={styles.earnToggle}
        >
          <Text style={styles.earnToggleText}>
            You earn ₹{preview.earn.toLocaleString('en-IN')}
          </Text>
          <Ionicons
            name={breakdownOpen ? 'chevron-up' : 'chevron-down'}
            size={16}
            color="#4B5563"
          />
        </TouchableOpacity>

        {breakdownOpen && (
          <View style={styles.breakdownBox}>
            <View style={styles.breakRow}>
              <Text style={styles.breakLabel}>Guest price ({activePct}% off)</Text>
              <Text style={styles.breakVal}>₹{preview.guestTotal.toLocaleString('en-IN')}</Text>
            </View>
            <View style={styles.breakRow}>
              <Text style={styles.breakLabel}>Platform commission (10%)</Text>
              <Text style={styles.breakVal}>-₹{preview.fee.toLocaleString('en-IN')}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.breakRow}>
              <Text style={styles.breakTotalLabel}>You earn</Text>
              <Text style={styles.breakTotalLabel}>₹{preview.earn.toLocaleString('en-IN')}</Text>
            </View>
          </View>
        )}
      </View>

      <View style={styles.boxCard}>
        <View style={styles.tipRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.boxTitle}>Set a discount</Text>
            <Text style={styles.tipText}>{activeItem.tipText}</Text>
            <TouchableOpacity
              onPress={() => Alert.alert(activeItem.heading, activeItem.infoMessage)}
            >
              <Text style={styles.learnMore}>Learn more</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.pctInputWrap}>
            <TextInput
              value={String(activePct)}
              onChangeText={(t) => {
                const parsed = parseInt(t.replace(/\D/g, ''), 10);
                const next = Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(MAX_DISCOUNT, parsed));
                setDraft((prev) => ({ ...prev, [activeItem.key]: next }));
              }}
              editable={!readOnly}
              keyboardType="number-pad"
              maxLength={2}
              style={styles.pctInput}
            />
            <Text style={styles.pctSymbol}>%</Text>
          </View>
        </View>

        <View style={styles.presetsRow}>
          {PRESET_PCTS.map((pct) => (
            <TouchableOpacity
              key={pct}
              disabled={readOnly}
              onPress={() => setDraft((prev) => ({ ...prev, [activeItem.key]: pct }))}
              style={[styles.presetPill, activePct === pct && styles.presetPillActive]}
            >
              <Text style={[styles.presetText, activePct === pct && { color: '#FFFFFF' }]}>
                {pct}%
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {!readOnly && (
        <View style={styles.footerRow}>
          <TouchableOpacity
            onPress={() => {
              setDraft(initialDiscounts);
              setSelectedKey(null);
            }}
            style={styles.cancelBtn}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            disabled={!isDirty || isSaving}
            onPress={() => void handleSave()}
            style={[styles.saveBtn, (!isDirty || isSaving) && styles.disabled]}
          >
            {isSaving ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Text style={styles.saveText}>Save</Text>
            )}
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 12 },
  heading: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary },
  subtext: { fontSize: 13, color: '#6B7280', lineHeight: 18 },
  listGap: { gap: 10, marginTop: 4 },
  sectionLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 0.8, color: '#6B7280', marginTop: 8 },
  overviewCard: { borderRadius: 18, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#FFFFFF', padding: 16, gap: 6 },
  cardKicker: { fontSize: 12, fontWeight: '500', color: '#6B7280' },
  rowBaseline: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 },
  bigPct: { fontSize: 24, fontWeight: '700', color: COLORS.textPrimary },
  captionText: { fontSize: 12, color: '#4B5563' },
  backPill: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingVertical: 4 },
  backText: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary },
  centerPreview: { alignItems: 'center', paddingVertical: 14 },
  heroPrice: { fontSize: 36, fontWeight: '700', color: COLORS.textPrimary },
  stayLabel: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  earnToggle: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 10, paddingVertical: 6, paddingHorizontal: 10 },
  earnToggleText: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  breakdownBox: { width: '100%', borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#F9FAFB', padding: 14, gap: 8, marginTop: 8 },
  breakRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  breakLabel: { fontSize: 13, color: '#4B5563' },
  breakVal: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary },
  divider: { height: 1, backgroundColor: '#E5E7EB' },
  breakTotalLabel: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  boxCard: { borderRadius: 18, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#FFFFFF', padding: 16, gap: 14 },
  tipRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  boxTitle: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  tipText: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  learnMore: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary, textDecorationLine: 'underline', marginTop: 4 },
  pctInputWrap: { flexDirection: 'row', alignItems: 'center', borderRadius: 12, borderWidth: 1, borderColor: '#D1D5DB', paddingHorizontal: 10, paddingVertical: 6 },
  pctInput: { width: 34, textAlign: 'right', fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  pctSymbol: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary, marginLeft: 2 },
  presetsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  presetPill: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, borderWidth: 1, borderColor: '#D1D5DB' },
  presetPillActive: { backgroundColor: '#111827', borderColor: '#111827' },
  presetText: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
  cancelBtn: { paddingHorizontal: 14, paddingVertical: 10 },
  cancelText: { fontSize: 14, fontWeight: '600', color: '#4B5563' },
  saveBtn: { backgroundColor: '#111827', paddingHorizontal: 24, paddingVertical: 11, borderRadius: 12, minWidth: 88, alignItems: 'center' },
  saveText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  disabled: { opacity: 0.4 },
});
