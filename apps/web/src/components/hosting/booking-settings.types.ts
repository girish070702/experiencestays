export type BookingSettingMode =
  | 'INSTANT_BOOK'
  | 'INSTANT_TRACK_RECORD'
  | 'MANUAL_REVIEW';

export const MAX_PRE_BOOKING_MESSAGE_LEN = 400;

export function normalizeBookingMode(raw?: string | null): BookingSettingMode {
  if (raw === 'INSTANT' || raw === 'INSTANT_BOOK') return 'INSTANT_BOOK';
  if (raw === 'INSTANT_TRACK_RECORD') return 'INSTANT_TRACK_RECORD';
  return 'MANUAL_REVIEW';
}

export function getBookingSettingSidebarText(mode: BookingSettingMode): string {
  if (mode === 'INSTANT_BOOK') return 'All bookings are automatically approved.';
  if (mode === 'INSTANT_TRACK_RECORD') {
    return 'Instant Book for guests with a good track record.';
  }
  return 'All bookings require your approval.';
}

export function requiresConfirmationModal(
  savedMode: BookingSettingMode,
  nextMode: BookingSettingMode,
): boolean {
  if (savedMode === nextMode) return false;
  if (savedMode === 'INSTANT_BOOK') {
    return nextMode === 'INSTANT_TRACK_RECORD' || nextMode === 'MANUAL_REVIEW';
  }
  if (savedMode === 'INSTANT_TRACK_RECORD') {
    return nextMode === 'MANUAL_REVIEW';
  }
  return false;
}

export interface BookingModeOptionMeta {
  mode: BookingSettingMode;
  title: string;
  description: string;
  hasLearnMore?: boolean;
  highlightNote?: string;
}

export const BOOKING_SETTING_OPTIONS: BookingModeOptionMeta[] = [
  {
    mode: 'INSTANT_BOOK',
    title: 'Instant Book',
    description: 'All bookings are automatically approved.',
    highlightNote: 'Verified Experience Stays guests can book open dates immediately.',
  },
  {
    mode: 'INSTANT_TRACK_RECORD',
    title: 'Instant Book for guests with a good track record',
    description:
      'To book your place automatically, guests must have completed stays on Experience Stays without issues.',
    hasLearnMore: true,
  },
  {
    mode: 'MANUAL_REVIEW',
    title: 'Review all booking requests',
    description: 'All bookings require your approval.',
  },
];
