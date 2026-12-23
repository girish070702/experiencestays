import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';

interface MobileAvailabilityCalendarProps {
  city: string;
  checkIn: string;
  checkOut: string;
  minNights?: number;
  maxNights?: number;
  blockedDates?: string[];
  onDatesChange: (nextCheckIn: string, nextCheckOut: string) => void;
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function toIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export function formatMobileShortDate(iso: string): string {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function getMonthGrid(year: number, monthIndex: number): Array<string | null> {
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: Array<string | null> = Array.from({ length: firstDay }, () => null);
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push(toIsoDate(year, monthIndex, d));
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export const MobileAvailabilityCalendar: React.FC<MobileAvailabilityCalendarProps> = ({
  city,
  checkIn,
  checkOut,
  minNights = 1,
  maxNights = 365,
  blockedDates = [],
  onDatesChange,
}) => {
  const { width } = useWindowDimensions();
  const showTwoMonths = width >= 720;
  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const todayYear = Number(todayIso.slice(0, 4));
  const todayMonth = Number(todayIso.slice(5, 7)) - 1;

  const [viewMonth, setViewMonth] = useState(() => ({ year: todayYear, month: todayMonth }));
  const blockedSet = useMemo(() => new Set(blockedDates), [blockedDates]);

  const months = useMemo(() => {
    const first = new Date(viewMonth.year, viewMonth.month, 1);
    const list = [{ year: first.getFullYear(), month: first.getMonth() }];
    if (showTwoMonths) {
      const second = new Date(viewMonth.year, viewMonth.month + 1, 1);
      list.push({ year: second.getFullYear(), month: second.getMonth() });
    }
    return list;
  }, [viewMonth, showTwoMonths]);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn).getTime();
    const end = new Date(checkOut).getTime();
    if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 0;
    return Math.round((end - start) / (1000 * 60 * 60 * 24));
  }, [checkIn, checkOut]);

  const canGoPrev =
    viewMonth.year > todayYear ||
    (viewMonth.year === todayYear && viewMonth.month > todayMonth);

  const shiftMonth = (delta: number) => {
    const next = new Date(viewMonth.year, viewMonth.month + delta, 1);
    if (
      next.getFullYear() < todayYear ||
      (next.getFullYear() === todayYear && next.getMonth() < todayMonth)
    ) {
      return;
    }
    setViewMonth({ year: next.getFullYear(), month: next.getMonth() });
  };

  const handleDayPress = (iso: string) => {
    if (iso < todayIso || blockedSet.has(iso)) return;
    if (!checkIn || (checkIn && checkOut) || iso <= checkIn) {
      onDatesChange(iso, '');
      return;
    }
    const diffDays = Math.round(
      (new Date(iso).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24),
    );
    if (diffDays < minNights || diffDays > maxNights) {
      onDatesChange(iso, '');
      return;
    }
    if (blockedDates.some((b) => b > checkIn && b < iso)) {
      onDatesChange(iso, '');
      return;
    }
    onDatesChange(checkIn, iso);
  };

  const heading =
    nights > 0
      ? `${nights} ${nights === 1 ? 'night' : 'nights'} in ${city}`
      : checkIn
        ? 'Select checkout date'
        : 'Select check-in date';

  const subtitle =
    nights > 0
      ? `${formatMobileShortDate(checkIn)} - ${formatMobileShortDate(checkOut)}`
      : minNights > 1
        ? `Minimum stay: ${minNights} nights`
        : 'Add your travel dates for exact pricing';

  return (
    <View style={styles.wrap}>
      <Text style={styles.heading}>{heading}</Text>
      <Text style={styles.sub}>{subtitle}</Text>

      <View style={styles.navRow}>
        <TouchableOpacity
          disabled={!canGoPrev}
          onPress={() => shiftMonth(-1)}
          style={[styles.navBtn, !canGoPrev && { opacity: 0.3 }]}
          accessibilityLabel="Previous month"
        >
          <Ionicons name="chevron-back" size={18} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.monthHeaderSingle}>
          {!showTwoMonths
            ? new Date(months[0].year, months[0].month, 1).toLocaleDateString('en-US', {
                month: 'long',
                year: 'numeric',
              })
            : ''}
        </Text>
        <TouchableOpacity
          onPress={() => shiftMonth(1)}
          style={styles.navBtn}
          accessibilityLabel="Next month"
        >
          <Ionicons name="chevron-forward" size={18} color={COLORS.textPrimary} />
        </TouchableOpacity>
      </View>

      <View style={[styles.monthsRow, showTwoMonths && { flexDirection: 'row', gap: 20 }]}>
        {months.map(({ year, month }) => {
          const label = new Date(year, month, 1).toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric',
          });
          const cells = getMonthGrid(year, month);
          return (
            <View key={`${year}-${month}`} style={{ flex: 1 }}>
              {showTwoMonths && <Text style={styles.monthLabel}>{label}</Text>}
              <View style={styles.weekRow}>
                {WEEKDAYS.map((d, i) => (
                  <Text key={`${d}-${i}`} style={styles.weekDay}>
                    {d}
                  </Text>
                ))}
              </View>
              <View style={styles.daysGrid}>
                {cells.map((iso, idx) => {
                  if (!iso) return <View key={`empty-${idx}`} style={styles.dayCell} />;
                  const isDisabled = iso < todayIso || blockedSet.has(iso);
                  const isStart = iso === checkIn;
                  const isEnd = iso === checkOut;
                  const isSelected = isStart || isEnd;
                  const inRange = Boolean(checkIn && checkOut) && iso > checkIn && iso < checkOut;

                  return (
                    <View
                      key={iso}
                      style={[styles.dayCell, inRange && styles.inRangeCell]}
                    >
                      <TouchableOpacity
                        disabled={isDisabled}
                        onPress={() => handleDayPress(iso)}
                        style={[styles.dayPill, isSelected && styles.selectedPill]}
                        accessibilityLabel={iso}
                      >
                        <Text
                          style={[
                            styles.dayText,
                            isDisabled && styles.disabledText,
                            isSelected && styles.selectedText,
                          ]}
                        >
                          {Number(iso.slice(8, 10))}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  );
                })}
              </View>
            </View>
          );
        })}
      </View>

      <View style={styles.footerRow}>
        <Text style={styles.footerNote}>
          {blockedDates.length === 0
            ? 'All upcoming dates currently available'
            : `${blockedDates.length} unavailable dates marked`}
        </Text>
        {(checkIn || checkOut) && (
          <TouchableOpacity onPress={() => onDatesChange('', '')} style={styles.clearBtn}>
            <Text style={styles.clearText}>Clear dates</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { paddingTop: 18, borderTopWidth: 1, borderTopColor: '#EBEBEB', marginTop: 18 },
  heading: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary },
  sub: { fontSize: 13, color: COLORS.textMuted, marginTop: 3 },
  navRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, marginBottom: 8 },
  navBtn: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5F5F5' },
  monthHeaderSingle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  monthsRow: { gap: 16 },
  monthLabel: { textAlign: 'center', fontSize: 14, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 8 },
  weekRow: { flexDirection: 'row', marginBottom: 6 },
  weekDay: { flex: 1, textAlign: 'center', fontSize: 12, fontWeight: '600', color: COLORS.textMuted },
  daysGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: { width: '14.2857%', height: 42, alignItems: 'center', justifyContent: 'center' },
  inRangeCell: { backgroundColor: '#F3F4F6' },
  dayPill: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  selectedPill: { backgroundColor: '#111827' },
  dayText: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary },
  disabledText: { color: '#D1D5DB', textDecorationLine: 'line-through' },
  selectedText: { color: '#FFFFFF', fontWeight: '700' },
  footerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 },
  footerNote: { fontSize: 12, color: COLORS.textMuted },
  clearBtn: { paddingVertical: 6, paddingHorizontal: 4 },
  clearText: { fontSize: 13, fontWeight: '700', color: COLORS.textPrimary, textDecorationLine: 'underline' },
});
