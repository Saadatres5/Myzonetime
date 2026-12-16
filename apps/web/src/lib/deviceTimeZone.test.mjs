import assert from 'node:assert/strict';
import test from 'node:test';
import { describeDeviceZone, dstStatusSentence } from './deviceTimeZone.js';

test('detector describes a DST zone in winter and summer', () => {
  const winter = describeDeviceZone('America/New_York', new Date('2027-01-15T12:00:00Z'));
  assert.equal(winter.offsetLabel, 'UTC−5');
  assert.equal(winter.observesDst, true);
  assert.equal(winter.dstActive, false);
  assert.match(dstStatusSentence(winter), /not currently in effect/);

  const summer = describeDeviceZone('America/New_York', new Date('2027-07-15T12:00:00Z'));
  assert.equal(summer.offsetLabel, 'UTC−4');
  assert.equal(summer.dstActive, true);
  assert.match(dstStatusSentence(summer), /currently in effect/);
});

test('detector describes a fixed-offset zone', () => {
  const dubai = describeDeviceZone('Asia/Dubai', new Date('2027-07-15T12:00:00Z'));
  assert.equal(dubai.offsetLabel, 'UTC+4');
  assert.equal(dubai.observesDst, false);
  assert.equal(dubai.dstActive, false);
  assert.match(dstStatusSentence(dubai), /does not observe daylight saving/);
});

test('detector handles southern-hemisphere DST', () => {
  const january = describeDeviceZone('Australia/Sydney', new Date('2027-01-15T12:00:00Z'));
  assert.equal(january.offsetLabel, 'UTC+11');
  assert.equal(january.dstActive, true);
  const july = describeDeviceZone('Australia/Sydney', new Date('2027-07-15T12:00:00Z'));
  assert.equal(july.offsetLabel, 'UTC+10');
  assert.equal(july.dstActive, false);
});

test('detector returns null for missing or invalid zones', () => {
  assert.equal(describeDeviceZone(undefined), null);
  assert.equal(describeDeviceZone(''), null);
  assert.equal(describeDeviceZone('Not/AZone'), null);
  assert.equal(dstStatusSentence(null), '');
});
