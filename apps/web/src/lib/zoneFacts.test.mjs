import test from 'node:test';
import assert from 'node:assert/strict';
import { getZoneFacts, getZoneGapRange, formatGap, formatGapSentence } from './zoneFacts.js';

test('derives current offsets and DST behavior from IANA zones', () => {
  const cairo = getZoneFacts('Africa/Cairo', new Date('2026-07-15T12:00:00Z'));
  assert.equal(cairo.currentLabel, 'UTC+3');
  assert.equal(cairo.observesDst, true);

  const tehran = getZoneFacts('Asia/Tehran', new Date('2026-07-15T12:00:00Z'));
  assert.equal(tehran.currentLabel, 'UTC+3:30');
  assert.equal(tehran.observesDst, false);
});

test('samples weekly gap ranges without hardcoded offsets', () => {
  assert.deepEqual(getZoneGapRange('Asia/Dubai', 'Asia/Kolkata', 2026), [-90]);
  assert.deepEqual(getZoneGapRange('America/New_York', 'Europe/London', 2026), [-300, -240]);
});

test('reports stable year-round gaps without exposing transition-only values', () => {
  assert.equal(formatGap('America/New_York', 'Europe/London', 2026), '5 hours behind (year-round except transition weeks)');
  assert.equal(formatGap('America/New_York', 'Europe/Paris', 2026), '6 hours behind (year-round except transition weeks)');
  assert.equal(formatGap('Europe/London', 'America/Los_Angeles', 2026), '8 hours ahead (year-round except transition weeks)');
  assert.equal(formatGapSentence('America/New_York', 'Europe/London', 'New York', 'London', 2026),
    'New York is 5 hours behind London year-round except during DST transition weeks.');
});

test('preserves direction from the first zone to the second', () => {
  assert.deepEqual(getZoneGapRange('Europe/London', 'America/New_York', 2026), [240, 300]);
  assert.deepEqual(getZoneGapRange('Australia/Sydney', 'Asia/Kolkata', 2026), [270, 330]);
  assert.deepEqual(getZoneGapRange('Asia/Kolkata', 'Asia/Dubai', 2026), [90]);
});
