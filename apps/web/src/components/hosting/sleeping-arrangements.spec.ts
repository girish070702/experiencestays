import * as assert from 'node:assert/strict';
import {
  BED_TYPES,
  deriveSleepingRooms,
  formatRoomBedSummary,
  isSleepingArrangementsVisible,
} from './sleeping-arrangements.types';

function runTests() {
  // 1. Visibility gate requires BOTH living-room and bedroom photos
  assert.equal(isSleepingArrangementsVisible({}), false);
  assert.equal(isSleepingArrangementsVisible({ 'living-room': ['a.jpg'] }), false);
  assert.equal(isSleepingArrangementsVisible({ bedroom: ['b.jpg'] }), false);
  assert.equal(
    isSleepingArrangementsVisible({ 'living-room': ['a.jpg'], bedroom: ['b.jpg'] }),
    true,
  );
  assert.equal(
    isSleepingArrangementsVisible({ 'living-room': ['a.jpg'], 'bedroom-1': ['b.jpg'] }),
    true,
  );

  // 2. All 14 bed types in exact order
  assert.equal(BED_TYPES.length, 14);
  assert.equal(BED_TYPES[0]?.label, 'Single');
  assert.equal(BED_TYPES[7]?.label, 'Sofa');
  assert.equal(BED_TYPES[13]?.label, 'Water bed');

  // 3. Single bedroom in Photo tour produces only Living room + Bedroom (never duplicate Bedroom 1 & 2)
  const singleBedroomRooms = deriveSleepingRooms(
    { 'living-room': ['lr.jpg'], bedroom: ['br.jpg'] },
    2,
    {
      'living-room': { roomId: 'living-room', label: 'Living room', beds: { sofa: 1 } },
      'bedroom-1': { roomId: 'bedroom-1', label: 'Bedroom 1', beds: { king: 1 } },
    },
  );
  assert.equal(singleBedroomRooms.length, 2);
  assert.equal(singleBedroomRooms[0]?.roomId, 'living-room');
  assert.equal(singleBedroomRooms[0]?.label, 'Living room');
  assert.equal(formatRoomBedSummary(singleBedroomRooms[0]?.beds), '1 sofa');
  assert.equal(singleBedroomRooms[1]?.roomId, 'bedroom');
  assert.equal(singleBedroomRooms[1]?.label, 'Bedroom');
  assert.equal(formatRoomBedSummary(singleBedroomRooms[1]?.beds), '1 king bed');

  // 4. Multiple bedroom spaces in Photo tour derive numbered bedrooms cleanly
  const multiBedroomRooms = deriveSleepingRooms(
    { 'living-room': ['lr.jpg'], 'bedroom-1': ['b1.jpg'], 'bedroom-2': ['b2.jpg'] },
    2,
    {
      'bedroom-1': { roomId: 'bedroom-1', label: 'Bedroom 1', beds: { queen: 1 } },
    },
  );
  assert.equal(multiBedroomRooms.length, 3);
  assert.equal(multiBedroomRooms[1]?.label, 'Bedroom 1');
  assert.equal(formatRoomBedSummary(multiBedroomRooms[1]?.beds), '1 queen bed');
  assert.equal(multiBedroomRooms[2]?.label, 'Bedroom 2');
  assert.equal(formatRoomBedSummary(multiBedroomRooms[2]?.beds), 'Add beds');
  assert.equal(formatRoomBedSummary({ single: 2, floor_mattress: 2 }), '2 single beds, 2 floor mattresses');

  console.log('sleeping-arrangements.spec.ts: ALL TESTS PASSED');
}

runTests();
