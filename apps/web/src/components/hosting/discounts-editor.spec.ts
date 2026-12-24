import * as assert from 'node:assert/strict';
import { computePricingSummary } from './pricing-editor.types';
import {
  computeDiscountStayPreview,
  getDiscountSidebarLines,
  normalizeDiscounts,
} from './discounts-editor.types';

function runTests() {
  // 1. Normalizes defaults & clamps > 90%
  const normalized = normalizeDiscounts({
    weekly: 10,
    monthly: 25,
    topRated: 99,
    newListing: -5,
  });
  assert.deepEqual(normalized, {
    weekly: 10,
    monthly: 25,
    topRated: 90,
    newListing: 0,
    lastMinute: 0,
  });

  // 2. Sidebar lines format cleanly
  assert.deepEqual(getDiscountSidebarLines(normalized), [
    '10% weekly discount',
    '25% monthly discount',
    '90% top-rated guest discount',
  ]);
  assert.deepEqual(
    getDiscountSidebarLines({ weekly: 0, monthly: 0, topRated: 0, newListing: 0, lastMinute: 0 }),
    ['No discounts set'],
  );

  // 3. Weekly & Monthly stay math includes weekend surcharge and 10% platform commission
  const pricing = computePricingSummary({
    basePriceRupees: 2000,
    hasWeekendSurcharge: true,
    weekendSurchargeRate: 10,
  });
  const weekly = computeDiscountStayPreview('weekly', 10, pricing);
  // Gross 7 nights: 5 * 2000 + 2 * 2200 = 14,400; 10% discount -> 12,960; 10% fee -> earn 11,664
  assert.equal(weekly.grossTotalRupees, 14400);
  assert.equal(weekly.discountedGuestTotalRupees, 12960);
  assert.equal(weekly.platformFeeRupees, 1296);
  assert.equal(weekly.hostEarnRupees, 11664);

  console.log('discounts-editor.spec.ts: ALL TESTS PASSED');
}

runTests();
