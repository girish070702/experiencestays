export type AdvanceNoticeOption = 'SAME_DAY' | '1_DAY' | '2_DAYS' | '3_DAYS' | '7_DAYS';

export type WeekdayKey =
  | 'sunday'
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday';

export type AvailabilityPanelId =
  | 'min-nights'
  | 'max-nights'
  | 'advance-notice'
  | 'same-day-cutoff';

export type CustomMinNightsByDayMap = Partial<Record<WeekdayKey, number>>;

export interface AvailabilitySettings {
  minNights: number;
  maxNights: number;
  allowLongerStays: boolean;
  advanceNotice: AdvanceNoticeOption;
  allowSameDayRequests: boolean;
  sameDayCutoffTime: string;
  customMinNightsByDay: CustomMinNightsByDayMap;
}

export const ADVANCE_NOTICE_OPTIONS: ReadonlyArray<{
  value: AdvanceNoticeOption;
  label: string;
  sidebarPrefix: string;
}> = [
  { value: 'SAME_DAY', label: 'Same day', sidebarPrefix: 'Same-day' },
  { value: '1_DAY', label: '1 day', sidebarPrefix: '1-day' },
  { value: '2_DAYS', label: '2 days', sidebarPrefix: '2-day' },
  { value: '3_DAYS', label: '3 days', sidebarPrefix: '3-day' },
  { value: '7_DAYS', label: '7 days', sidebarPrefix: '7-day' },
];

export const SAME_DAY_CUTOFF_TIMES: readonly string[] = [
  '12:00 am',
  '6:00 am',
  '7:00 am',
  '8:00 am',
  '9:00 am',
  '10:00 am',
  '11:00 am',
  '12:00 pm',
  '1:00 pm',
  '2:00 pm',
  '3:00 pm',
  '4:00 pm',
  '5:00 pm',
  '6:00 pm',
  '7:00 pm',
  '8:00 pm',
  '9:00 pm',
  '10:00 pm',
  '11:00 pm',
];

export const WEEKDAY_OPTIONS: ReadonlyArray<{ key: WeekdayKey; label: string }> = [
  { key: 'sunday', label: 'Sunday' },
  { key: 'monday', label: 'Monday' },
  { key: 'tuesday', label: 'Tuesday' },
  { key: 'wednesday', label: 'Wednesday' },
  { key: 'thursday', label: 'Thursday' },
  { key: 'friday', label: 'Friday' },
  { key: 'saturday', label: 'Saturday' },
];

export function normalizeAvailabilitySettings(raw?: Partial<{
  minNights: number;
  maxNights: number;
  allowLongerStays: boolean;
  advanceNotice: string;
  allowSameDayRequests: boolean;
  sameDayCutoffTime: string;
  customMinNightsByDay: Record<string, unknown>;
}> | null): AvailabilitySettings {
  const minNights =
    typeof raw?.minNights === 'number' && Number.isInteger(raw.minNights) && raw.minNights >= 1
      ? Math.min(365, raw.minNights)
      : 1;
  const maxNights =
    typeof raw?.maxNights === 'number' && Number.isInteger(raw.maxNights) && raw.maxNights >= minNights
      ? Math.min(365, raw.maxNights)
      : Math.max(minNights, 365);

  const validAdvance = new Set<string>(ADVANCE_NOTICE_OPTIONS.map((o) => o.value));
  const advanceNotice: AdvanceNoticeOption =
    raw?.advanceNotice && validAdvance.has(raw.advanceNotice)
      ? (raw.advanceNotice as AdvanceNoticeOption)
      : 'SAME_DAY';

  const sameDayCutoffTime =
    raw?.sameDayCutoffTime && SAME_DAY_CUTOFF_TIMES.includes(raw.sameDayCutoffTime)
      ? raw.sameDayCutoffTime
      : '12:00 am';

  const customMinNightsByDay: CustomMinNightsByDayMap = {};
  if (raw?.customMinNightsByDay && typeof raw.customMinNightsByDay === 'object') {
    for (const { key } of WEEKDAY_OPTIONS) {
      const val = raw.customMinNightsByDay[key];
      if (typeof val === 'number' && Number.isInteger(val) && val >= 1 && val <= maxNights) {
        customMinNightsByDay[key] = val;
      }
    }
  }

  return {
    minNights,
    maxNights,
    allowLongerStays: Boolean(raw?.allowLongerStays),
    advanceNotice,
    allowSameDayRequests: Boolean(raw?.allowSameDayRequests),
    sameDayCutoffTime,
    customMinNightsByDay,
  };
}

export function getAdvanceNoticeLabel(value: AdvanceNoticeOption): string {
  return ADVANCE_NOTICE_OPTIONS.find((o) => o.value === value)?.label ?? 'Same day';
}

export function getAvailabilitySidebarLines(settings: AvailabilitySettings): [string, string] {
  const opt = ADVANCE_NOTICE_OPTIONS.find((o) => o.value === settings.advanceNotice);
  const prefix = opt?.sidebarPrefix ?? 'Same-day';
  return [
    `${settings.minNights}–${settings.maxNights} night stays`,
    `${prefix} advance notice`,
  ];
}

export function validateAvailabilityRange(minNights: number, maxNights: number): string | null {
  if (!Number.isInteger(minNights) || minNights < 1 || minNights > 365) {
    return 'Minimum nights must be a whole number between 1 and 365.';
  }
  if (!Number.isInteger(maxNights) || maxNights < 1 || maxNights > 365) {
    return 'Maximum nights must be a whole number between 1 and 365.';
  }
  if (minNights > maxNights) {
    return `Minimum nights (${minNights}) cannot exceed maximum nights (${maxNights}).`;
  }
  return null;
}
