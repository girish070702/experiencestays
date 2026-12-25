import * as assert from 'node:assert/strict';
import {
  getBookingSettingSidebarText,
  normalizeBookingMode,
  requiresConfirmationModal,
} from './booking-settings.types';

function runTests() {
  // 1. Normalizes legacy wizard & DB bookingType strings cleanly
  assert.equal(normalizeBookingMode('INSTANT'), 'INSTANT_BOOK');
  assert.equal(normalizeBookingMode('INSTANT_BOOK'), 'INSTANT_BOOK');
  assert.equal(normalizeBookingMode('INSTANT_TRACK_RECORD'), 'INSTANT_TRACK_RECORD');
  assert.equal(normalizeBookingMode('REQUEST'), 'MANUAL_REVIEW');
  assert.equal(normalizeBookingMode('MANUAL_REVIEW'), 'MANUAL_REVIEW');
  assert.equal(normalizeBookingMode(undefined), 'MANUAL_REVIEW');

  // 2. Sidebar subtitles match expected setting strings
  assert.equal(
    getBookingSettingSidebarText('INSTANT_BOOK'),
    'All bookings are automatically approved.',
  );
  assert.equal(
    getBookingSettingSidebarText('INSTANT_TRACK_RECORD'),
    'Instant Book for guests with a good track record.',
  );
  assert.equal(
    getBookingSettingSidebarText('MANUAL_REVIEW'),
    'All bookings require your approval.',
  );

  // 3. Confirmation modal triggers only when restricting Instant Book
  assert.equal(requiresConfirmationModal('INSTANT_BOOK', 'INSTANT_TRACK_RECORD'), true);
  assert.equal(requiresConfirmationModal('INSTANT_BOOK', 'MANUAL_REVIEW'), true);
  assert.equal(requiresConfirmationModal('INSTANT_TRACK_RECORD', 'MANUAL_REVIEW'), true);
  assert.equal(requiresConfirmationModal('MANUAL_REVIEW', 'INSTANT_BOOK'), false);
  assert.equal(requiresConfirmationModal('INSTANT_BOOK', 'INSTANT_BOOK'), false);

  console.log('booking-settings.spec.ts: ALL TESTS PASSED');
}

runTests();
