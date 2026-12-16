import assert from 'node:assert/strict';
import test from 'node:test';
import { getZoneTransitions, transitionLocalDate } from './dstTransitions.js';

const summary = (zone, year) => getZoneTransitions(zone, year)
  .map(t => `${t.direction} ${transitionLocalDate(zone, t.instantMs)}`);

test('2027 transitions match IANA rules for US/UK/EU/CA/AU/NZ', () => {
  assert.deepEqual(summary('America/New_York', 2027), [
    'forward Sunday, March 14, 2027',
    'back Sunday, November 7, 2027',
  ]);
  assert.deepEqual(summary('Europe/London', 2027), [
    'forward Sunday, March 28, 2027',
    'back Sunday, October 31, 2027',
  ]);
  assert.deepEqual(summary('Europe/Berlin', 2027), [
    'forward Sunday, March 28, 2027',
    'back Sunday, October 31, 2027',
  ]);
  assert.deepEqual(summary('America/Toronto', 2027), [
    'forward Sunday, March 14, 2027',
    'back Sunday, November 7, 2027',
  ]);
  // Southern hemisphere: DST ends in April, starts again Sep/Oct.
  assert.deepEqual(summary('Australia/Sydney', 2027), [
    'back Sunday, April 4, 2027',
    'forward Sunday, October 3, 2027',
  ]);
  assert.deepEqual(summary('Pacific/Auckland', 2027), [
    'back Sunday, April 4, 2027',
    'forward Sunday, September 26, 2027',
  ]);
});

test('zones without DST return no transitions', () => {
  assert.deepEqual(getZoneTransitions('Asia/Dubai', 2027), []);
  assert.deepEqual(getZoneTransitions('Asia/Kolkata', 2027), []);
});
