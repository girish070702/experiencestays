export interface DynamicPricingInput {
  currentPricePaise: number;
  minPricePaise: number;
  maxPricePaise: number;
  windowViews: number;
  windowSkips: number;
  windowBookings: number;
}

export interface DynamicPricingResult {
  adjusted: boolean;
  nextPricePaise: number;
  reason: 'SKIP_RATE_DROP' | 'BOOKING_RATE_SURGE' | 'NO_CHANGE';
  resetWindow: boolean;
}

const MIN_EVALUATION_VIEWS = 30;
const SKIP_COUNT_THRESHOLD = 7;
const BOOKING_COUNT_THRESHOLD = 5;

/**
 * Evaluates whether a listing's nightly price should automatically adjust
 * within [minPricePaise, maxPricePaise] based on rolling 30-view demand.
 */
export function evaluateDynamicPrice(input: DynamicPricingInput): DynamicPricingResult {
  const min = Math.max(0, Math.round(input.minPricePaise));
  const max = Math.max(min, Math.round(input.maxPricePaise));
  const current = Math.min(max, Math.max(min, Math.round(input.currentPricePaise)));

  if (input.windowViews < MIN_EVALUATION_VIEWS || max <= min) {
    return {
      adjusted: false,
      nextPricePaise: current,
      reason: 'NO_CHANGE',
      resetWindow: false,
    };
  }

  const stepSize = Math.max(10000, Math.round((max - min) * 0.25));

  if (input.windowBookings >= BOOKING_COUNT_THRESHOLD && current < max) {
    const nextPricePaise = Math.min(max, current + stepSize);
    return {
      adjusted: nextPricePaise !== current,
      nextPricePaise,
      reason: 'BOOKING_RATE_SURGE',
      resetWindow: true,
    };
  }

  if (input.windowSkips >= SKIP_COUNT_THRESHOLD && current > min) {
    const nextPricePaise = Math.max(min, current - stepSize);
    return {
      adjusted: nextPricePaise !== current,
      nextPricePaise,
      reason: 'SKIP_RATE_DROP',
      resetWindow: true,
    };
  }

  return {
    adjusted: false,
    nextPricePaise: current,
    reason: 'NO_CHANGE',
    resetWindow: true,
  };
}
