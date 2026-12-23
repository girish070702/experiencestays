import * as assert from 'node:assert/strict';
import {
  getAdvanceNoticeLabel,
  getAvailabilitySidebarLines,
  normalizeAvailabilitySettings,
  validateAvailabilityRange,
} from './availability-editor.types';

function runTests() {
  // 1. Defaults when raw payload is empty/undefined
  const defaults = normalizeAvailabilitySettings(undefined);
  assert.equal(defaults.minNights, 1);
  assert.equal(defaults.maxNights, 365);
  assert.equal(defaults.advanceNotice, 'SAME_DAY');
  assert.equal(defaults.sameDayCutoffTime, '12:00 am');
  assert.deepEqual(getAvailabilitySidebarLines(defaults), [
    '1–365 night stays',
    'Same-day advance notice',
  ]);

  // 2. Custom values normalize and format sidebar lines cleanly
  const custom = normalizeAvailabilitySettings({
    minNights: 2,
    maxNights: 30,
    allowLongerStays: true,
    advanceNotice: '2_DAYS',
    allowSameDayRequests: true,
    sameDayCutoffTime: '8:00 am',
    customMinNightsByDay: { friday: 3, saturday: 3, sunday: 40 },
  });
  assert.equal(custom.minNights, 2);
  assert.equal(custom.maxNights, 30);
  assert.equal(getAdvanceNoticeLabel(custom.advanceNotice), '2 days');
  assert.deepEqual(getAvailabilitySidebarLines(custom), [
    '2–30 night stays',
    '2-day advance notice',
  ]);
  // sunday: 40 exceeds maxNights (30), so normalized away
  assert.deepEqual(custom.customMinNightsByDay, { friday: 3, saturday: 3 });

  // 3. Range validation catches min > max and out-of-bounds
  assert.equal(validateAvailabilityRange(1, 365), null);
  assert.ok(validateAvailabilityRange(10, 5)?.includes('cannot exceed'));
  assert.ok(validateAvailabilityRange(0, 10)?.includes('between 1 and 365'));

  console.log('availability-editor.spec.ts: ALL 3 TESTS PASSED');
}

runTests();
