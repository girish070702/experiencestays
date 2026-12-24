import { ComputedPricingSummary, PLATFORM_COMMISSION_RATE } from './pricing-editor.types';

export type DiscountKey = 'weekly' | 'monthly' | 'topRated' | 'newListing' | 'lastMinute';

export type HostDiscountsMap = Record<DiscountKey, number>;

export const MAX_DISCOUNT_PERCENT = 90;

export interface DiscountMetaItem {
  key: DiscountKey;
  group: 'length' | 'promo';
  shortTitle: string;
  heading: string;
  conditionLabel: string;
  sidebarSuffix: string;
  tipText: string;
  infoMessage: string;
}

export const DISCOUNT_ITEMS: DiscountMetaItem[] = [
  {
    key: 'weekly',
    group: 'length',
    shortTitle: 'Weekly',
    heading: 'Weekly discount',
    conditionLabel: 'For 7 nights or more',
    sidebarSuffix: 'weekly discount',
    tipText: 'Tip: To attract weekly stays, try 10%',
    infoMessage:
      'Weekly discounts apply automatically when a guest books 7 or more consecutive nights. Based on 5 weekday nights + 2 weekend nights.',
  },
  {
    key: 'monthly',
    group: 'length',
    shortTitle: 'Monthly',
    heading: 'Monthly discount',
    conditionLabel: 'For 28–30 night stays',
    sidebarSuffix: 'monthly discount',
    tipText: 'Tip: Extended short-stays (28–30 nights) book faster at 20%–25%',
    infoMessage:
      'Experience Stays short-stay bookings support up to 30 nights max. This discount applies to stays of 28 to 30 nights.',
  },
  {
    key: 'topRated',
    group: 'promo',
    shortTitle: 'Top-rated guests',
    heading: 'Top-rated guests discount',
    conditionLabel: 'For guests rated 4.8+ with 3+ reviews',
    sidebarSuffix: 'top-rated guest discount',
    tipText: 'Tip: Reward reliable guests with 10%–15%',
    infoMessage:
      'Applies to guests who maintain a 4.8+ average rating with at least 3 completed stays.',
  },
  {
    key: 'newListing',
    group: 'promo',
    shortTitle: 'New listing promotion',
    heading: 'New listing promotion',
    conditionLabel: 'Until your listing has 3 reviews or 10 bookings',
    sidebarSuffix: 'new listing discount',
    tipText: 'Tip: New listings gain initial momentum at 20%',
    infoMessage:
      'Helps boost early visibility on Explore until you receive your first 3 guest reviews.',
  },
  {
    key: 'lastMinute',
    group: 'promo',
    shortTitle: 'Last-minute',
    heading: 'Last-minute discount',
    conditionLabel: 'For stays booked 14 days or less before check-in',
    sidebarSuffix: 'last-minute discount',
    tipText: 'Tip: Fill unbooked dates quickly with 6%–10%',
    infoMessage:
      'Encourages spontaneous travellers booking within 14 days of arrival.',
  },
];

export function normalizeDiscounts(raw: unknown): HostDiscountsMap {
  const src = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const pick = (primary: string, alias?: string) => {
    const val = Number(src[primary] ?? (alias ? src[alias] : 0) ?? 0);
    if (!Number.isFinite(val)) return 0;
    return Math.max(0, Math.min(MAX_DISCOUNT_PERCENT, Math.round(val)));
  };

  return {
    weekly: pick('weekly', 'weeklyPercent'),
    monthly: pick('monthly', 'monthlyPercent'),
    topRated: pick('topRated', 'topRatedPercent'),
    newListing: pick('newListing', 'newListingPercent'),
    lastMinute: pick('lastMinute', 'lastMinutePercent'),
  };
}

export function getDiscountSidebarLines(discounts: HostDiscountsMap): string[] {
  const lines: string[] = [];
  for (const item of DISCOUNT_ITEMS) {
    const pct = discounts[item.key] ?? 0;
    if (pct > 0) {
      lines.push(`${pct}% ${item.sidebarSuffix}`);
    }
  }
  return lines.length > 0 ? lines : ['No discounts set'];
}

export interface DiscountStayPreview {
  grossTotalRupees: number;
  discountedGuestTotalRupees: number;
  platformFeeRupees: number;
  hostEarnRupees: number;
  overviewCaption: string;
  stayLabel: string;
}

export function computeDiscountStayPreview(
  key: DiscountKey,
  discountPct: number,
  pricing: ComputedPricingSummary,
): DiscountStayPreview {
  const pct = Math.max(0, Math.min(MAX_DISCOUNT_PERCENT, Math.round(discountPct || 0)));
  const weekdayRate = pricing.basePriceRupees;
  const weekendRate = pricing.hasWeekendSurcharge ? pricing.weekendPriceRupees : weekdayRate;

  let grossTotal = weekdayRate;
  let stayLabel = 'per night';
  let overviewPrefix = 'Nightly rate';

  if (key === 'weekly') {
    grossTotal = weekdayRate * 5 + weekendRate * 2;
    stayLabel = 'Weekly average (7 nights)';
    overviewPrefix = 'Weekly average is';
  } else if (key === 'monthly') {
    grossTotal = weekdayRate * 20 + weekendRate * 8;
    stayLabel = '28-night average';
    overviewPrefix = 'Monthly average is';
  }

  const discountedGuestTotalRupees = Math.round(grossTotal * (1 - pct / 100));
  const platformFeeRupees = Math.round(discountedGuestTotalRupees * PLATFORM_COMMISSION_RATE);
  const hostEarnRupees = Math.max(0, discountedGuestTotalRupees - platformFeeRupees);

  return {
    grossTotalRupees: grossTotal,
    discountedGuestTotalRupees,
    platformFeeRupees,
    hostEarnRupees,
    overviewCaption: `${overviewPrefix} ₹${discountedGuestTotalRupees.toLocaleString('en-IN')}`,
    stayLabel,
  };
}
