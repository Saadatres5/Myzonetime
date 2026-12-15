import test from 'node:test';
import assert from 'node:assert/strict';
import { getZoneFacts, getZoneGapRange } from './zoneFacts.js';

test('derives current offsets and DST behavior from IANA zones', () => {
  const cairo = getZoneFacts('Africa/Cairo', new Date('2026-07-15T12:00:00Z'));
  assert.equal(cairo.currentLabel, 'UTC+3');
  assert.equal(cairo.observesDst, true);

  const tehran = getZoneFacts('Asia/Tehran', new Date('2026-07-15T12:00:00Z'));
  assert.equal(tehran.currentLabel, 'UTC+3:30');
  assert.equal(tehran.observesDst, false);
});

test('samples weekly gap ranges without hardcoded offsets', () => {
  assert.deepEqual(getZoneGapRange('Asia/Dubai', 'Asia/Kolkata', 2026), [90]);
  assert.deepEqual(getZoneGapRange('Europe/London', 'America/New_York', 2026), [-300, -240]);
});
