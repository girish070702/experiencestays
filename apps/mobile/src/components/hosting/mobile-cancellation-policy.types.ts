export type ShortTermCancellationPolicy = 'FLEXIBLE' | 'MODERATE' | 'LIMITED' | 'FIRM';
export type LongTermCancellationPolicy = 'FIRM_LONG_TERM' | 'STRICT_LONG_TERM';
export type CancellationPanelId = 'short-term' | 'long-term';

export interface CancellationPolicyState {
  shortTermCancellationPolicy: ShortTermCancellationPolicy;
  longTermCancellationPolicy: LongTermCancellationPolicy;
  nonRefundableOption: boolean;
}

export const SHORT_TERM_POLICY_OPTIONS: ReadonlyArray<{
  value: ShortTermCancellationPolicy;
  label: string;
  bullets: [string, string];
  infoText: string;
}> = [
  {
    value: 'FLEXIBLE',
    label: 'Flexible',
    bullets: [
      'Full refund at least 1 day before check-in',
      'Partial refund within 1 day of check-in',
    ],
    infoText:
      'Guests get a full refund if they cancel up to 24 hours before check-in. Cancellations within 24 hours of check-in are refunded minus the first night.',
  },
  {
    value: 'MODERATE',
    label: 'Moderate',
    bullets: [
      'Full refund at least 5 days before check-in',
      'Partial refund within 5 days of check-in',
    ],
    infoText:
      'Guests get a full refund if they cancel at least 5 days before check-in. If they cancel within 5 days, 50% of remaining nights are refunded.',
  },
  {
    value: 'LIMITED',
    label: 'Limited',
    bullets: [
      'Full refund at least 14 days before check-in',
      'Partial refund 7–14 days before check-in',
    ],
    infoText:
      'Guests get a full refund if they cancel at least 14 days before check-in, and a 50% refund if they cancel between 7 and 14 days before check-in.',
  },
  {
    value: 'FIRM',
    label: 'Firm',
    bullets: [
      'Full refund at least 30 days before check-in',
      'Partial refund 7–30 days before check-in',
    ],
    infoText:
      'Guests get a full refund if they cancel at least 30 days before check-in, and a 50% refund if they cancel between 7 and 30 days before check-in.',
  },
];

export const LONG_TERM_POLICY_OPTIONS: ReadonlyArray<{
  value: LongTermCancellationPolicy;
  label: string;
  bullets: [string, string];
}> = [
  {
    value: 'FIRM_LONG_TERM',
    label: 'Firm Long-Term',
    bullets: [
      'Full refund up to 30 days before check-in',
      'After that, the first 30 days of the stay are non-refundable',
    ],
  },
  {
    value: 'STRICT_LONG_TERM',
    label: 'Strict Long-Term',
    bullets: [
      'Full refund if cancelled within 48 hours of booking and at least 28 days before check-in',
      'After that, the first 30 days of the stay are non-refundable',
    ],
  },
];

export function getShortTermPolicyLabel(val: ShortTermCancellationPolicy): string {
  return SHORT_TERM_POLICY_OPTIONS.find((o) => o.value === val)?.label ?? 'Moderate';
}

export function getLongTermPolicyLabel(val: LongTermCancellationPolicy): string {
  return LONG_TERM_POLICY_OPTIONS.find((o) => o.value === val)?.label ?? 'Firm Long-Term';
}

export function normalizeCancellationPolicy(
  raw?: Partial<{
    shortTermCancellationPolicy: string | null;
    longTermCancellationPolicy: string | null;
    nonRefundableOption: boolean;
  }> | null,
): CancellationPolicyState {
  const validShort = new Set<string>(SHORT_TERM_POLICY_OPTIONS.map((o) => o.value));
  const validLong = new Set<string>(LONG_TERM_POLICY_OPTIONS.map((o) => o.value));

  const shortTermCancellationPolicy: ShortTermCancellationPolicy =
    raw?.shortTermCancellationPolicy && validShort.has(raw.shortTermCancellationPolicy)
      ? (raw.shortTermCancellationPolicy as ShortTermCancellationPolicy)
      : 'MODERATE';

  const longTermCancellationPolicy: LongTermCancellationPolicy =
    raw?.longTermCancellationPolicy && validLong.has(raw.longTermCancellationPolicy)
      ? (raw.longTermCancellationPolicy as LongTermCancellationPolicy)
      : 'FIRM_LONG_TERM';

  return {
    shortTermCancellationPolicy,
    longTermCancellationPolicy,
    nonRefundableOption: Boolean(raw?.nonRefundableOption),
  };
}
