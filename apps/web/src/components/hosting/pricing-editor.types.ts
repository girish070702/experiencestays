export const MIN_NIGHTLY_PRICE_RUPEES = 100;
export const MAX_NIGHTLY_PRICE_RUPEES = 1000000;
export const MAX_WEEKEND_SURCHARGE_RATE = 100;
export const PLATFORM_COMMISSION_RATE = 0.1;

export type PricingPanelId = 'base' | 'weekend';

export interface PricingConfigInput {
  basePriceRupees: number;
  hasWeekendSurcharge: boolean;
  weekendSurchargeRate: number;
}

export interface ComputedPricingSummary {
  basePriceRupees: number;
  hasWeekendSurcharge: boolean;
  weekendSurchargeRate: number;
  weekendPriceRupees: number;
  platformFeeRupees: number;
  hostEarnRupees: number;
  weekendPlatformFeeRupees: number;
  weekendHostEarnRupees: number;
  sidebarSubtitle: string;
}

export function paiseToWholeRupees(basePricePaise?: number, basePriceRupees?: number): number {
  if (typeof basePricePaise === 'number' && Number.isFinite(basePricePaise) && basePricePaise > 0) {
    return Math.round(basePricePaise / 100);
  }
  if (typeof basePriceRupees === 'number' && Number.isFinite(basePriceRupees) && basePriceRupees > 0) {
    return Math.round(basePriceRupees);
  }
  return 0;
}

export function computePricingSummary(input: PricingConfigInput): ComputedPricingSummary {
  const safeBase = Math.max(0, Math.round(Number(input.basePriceRupees) || 0));
  const surchargeEnabled = Boolean(input.hasWeekendSurcharge);
  const safeRate = surchargeEnabled
    ? Math.max(0, Math.min(MAX_WEEKEND_SURCHARGE_RATE, Math.round(Number(input.weekendSurchargeRate) || 0)))
    : 0;

  const weekendPriceRupees = Math.round(safeBase * (1 + safeRate / 100));
  const platformFeeRupees = Math.round(safeBase * PLATFORM_COMMISSION_RATE);
  const hostEarnRupees = Math.max(0, safeBase - platformFeeRupees);
  const weekendPlatformFeeRupees = Math.round(weekendPriceRupees * PLATFORM_COMMISSION_RATE);
  const weekendHostEarnRupees = Math.max(0, weekendPriceRupees - weekendPlatformFeeRupees);

  let sidebarSubtitle = 'Set nightly price';
  if (safeBase > 0) {
    if (surchargeEnabled && safeRate > 0 && weekendPriceRupees > safeBase) {
      sidebarSubtitle = `₹${safeBase.toLocaleString('en-IN')} – ₹${weekendPriceRupees.toLocaleString('en-IN')} per night`;
    } else {
      sidebarSubtitle = `₹${safeBase.toLocaleString('en-IN')} per night`;
    }
  }

  return {
    basePriceRupees: safeBase,
    hasWeekendSurcharge: surchargeEnabled,
    weekendSurchargeRate: safeRate,
    weekendPriceRupees,
    platformFeeRupees,
    hostEarnRupees,
    weekendPlatformFeeRupees,
    weekendHostEarnRupees,
    sidebarSubtitle,
  };
}

export function validateNightlyPriceRupees(priceRupees: number): string | null {
  if (!Number.isInteger(priceRupees) || priceRupees < MIN_NIGHTLY_PRICE_RUPEES) {
    return `Nightly base price must be at least ₹${MIN_NIGHTLY_PRICE_RUPEES.toLocaleString('en-IN')}.`;
  }
  if (priceRupees > MAX_NIGHTLY_PRICE_RUPEES) {
    return `Nightly base price cannot exceed ₹${MAX_NIGHTLY_PRICE_RUPEES.toLocaleString('en-IN')}.`;
  }
  return null;
}

export function syncCachedListingPrice(listingId: string, nextBaseRupees: number): void {
  try {
    const storedUser = localStorage.getItem('currentUser');
    const user = storedUser ? JSON.parse(storedUser) : null;
    const userKey = user?.id || user?.email || user?.phone;
    if (!userKey) return;
    const listKey = `experience_stays_created_listings_${userKey}`;
    const rawList = localStorage.getItem(listKey);
    if (rawList) {
      const parsed = JSON.parse(rawList);
      if (Array.isArray(parsed)) {
        const updated = parsed.map((item: any) =>
          item?.id === listingId ? { ...item, basePrice: nextBaseRupees } : item,
        );
        localStorage.setItem(listKey, JSON.stringify(updated));
      }
    }
    const singleKey = `experience_stays_created_listing_${userKey}`;
    const rawSingle = localStorage.getItem(singleKey);
    if (rawSingle) {
      const parsedSingle = JSON.parse(rawSingle);
      if (parsedSingle?.id === listingId) {
        localStorage.setItem(singleKey, JSON.stringify({ ...parsedSingle, basePrice: nextBaseRupees }));
      }
    }
  } catch {
    // Ignore storage sync errors
  }
}
