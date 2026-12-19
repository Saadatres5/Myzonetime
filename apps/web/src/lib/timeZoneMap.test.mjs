import test from 'node:test';
import assert from 'node:assert/strict';
import { MAP_BANDS, FRACTIONAL_ZONES, offsetLabel, timeAtOffset } from './timeZoneMap.js';

test('bands cover UTC-12 to UTC+14 hourly', () => {
  assert.equal(MAP_BANDS.length, 27);
  assert.equal(MAP_BANDS[0].offset, -12);
  assert.equal(MAP_BANDS.at(-1).offset, 14);
});
test('offset labels and fixed-offset clock', () => {
  assert.equal(offsetLabel(5.5), 'UTC+5:30');
  assert.equal(offsetLabel(-3.5), 'UTC−3:30');
  assert.equal(offsetLabel(0), 'UTC±0');
  const noon = new Date('2026-12-19T12:00:00Z');
  assert.match(timeAtOffset(noon, 4), /04:00:00 PM/);
  assert.match(timeAtOffset(noon, 5.5), /05:30:00 PM/);
  assert.equal(timeAtOffset(null, 4), null);
  assert.ok(FRACTIONAL_ZONES.some(z => z.offset === 5.75));
});
