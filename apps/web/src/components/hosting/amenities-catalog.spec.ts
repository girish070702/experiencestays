import * as assert from 'node:assert/strict';
import {
  AMENITIES_CATALOG,
  AMENITY_CATEGORIES,
  getAmenityById,
  getAmenityLabel,
  normalizeAmenityIds,
} from './amenities-catalog';

function runTests() {
  // 1. All 141 amenities have unique IDs and valid categories
  assert.ok(AMENITIES_CATALOG.length >= 135);
  const idSet = new Set(AMENITIES_CATALOG.map((a) => a.id));
  assert.equal(idSet.size, AMENITIES_CATALOG.length);

  const validCats = new Set<string>(AMENITY_CATEGORIES.filter((c) => c !== 'All'));
  for (const item of AMENITIES_CATALOG) {
    assert.ok(validCats.has(item.category), `Invalid category on ${item.id}`);
  }

  // 2. Lookup and label formatting work for known & fallback IDs
  assert.equal(getAmenityById('air_conditioning')?.label, 'Air conditioning');
  assert.equal(getAmenityLabel('free_parking_on_premises'), 'Free parking on premises');
  assert.equal(getAmenityLabel('custom_unknown_item'), 'Custom Unknown Item');

  // 3. Normalization deduplicates & cleans IDs
  assert.deepEqual(normalizeAmenityIds([' Wifi ', 'wifi', 'TV', 123, '']), ['wifi', 'tv']);

  console.log(`amenities-catalog.spec.ts: ALL 3 TESTS PASSED (${AMENITIES_CATALOG.length} amenities)`);
}

runTests();
