import * as assert from 'node:assert/strict';
import {
  computePricingSummary,
  paiseToWholeRupees,
  validateNightlyPriceRupees,
} from './pricing-editor.types';

function runTests() {
  // 1. Converts paise cleanly to integer rupees
  assert.equal(paiseToWholeRupees(220100, undefined), 2201);
  assert.equal(paiseToWholeRupees(0, 3500), 3500);
  assert.equal(paiseToWholeRupees(undefined, undefined), 0);

  // 2. Computes 10% PRD commission without weekend surcharge
  const weekdayOnly = computePricingSummary({
    basePriceRupees: 2500,
    hasWeekendSurcharge: false,
    weekendSurchargeRate: 10,
  });
  assert.equal(weekdayOnly.platformFeeRupees, 250);
  assert.equal(weekdayOnly.hostEarnRupees, 2250);
  assert.equal(weekdayOnly.weekendPriceRupees, 2500);
  assert.equal(weekdayOnly.sidebarSubtitle, '₹2,500 per night');

  // 3. Computes weekend surge rate and range subtitle cleanly
  const withWeekend = computePricingSummary({
    basePriceRupees: 3000,
    hasWeekendSurcharge: true,
    weekendSurchargeRate: 20,
  });
  assert.equal(withWeekend.weekendPriceRupees, 3600);
  assert.equal(withWeekend.weekendPlatformFeeRupees, 360);
  assert.equal(withWeekend.weekendHostEarnRupees, 3240);
  assert.equal(withWeekend.sidebarSubtitle, '₹3,000 – ₹3,600 per night');

  // 4. Guards invalid nightly prices below ₹100
  assert.ok(validateNightlyPriceRupees(99));
  assert.equal(validateNightlyPriceRupees(100), null);

  console.log('pricing-editor.spec.ts: ALL TESTS PASSED');
}

runTests();
