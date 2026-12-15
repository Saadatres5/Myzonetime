import test from 'node:test';
import assert from 'node:assert/strict';
import { gregorianToHijri } from './islamicDateConverter.js';

test('converts a known Gregorian date with Umm al-Qura', () => {
  const result = gregorianToHijri(new Date('2024-01-01T12:00:00Z'));
  assert.equal(result.day, '19');
  assert.equal(result.monthName, 'Jumada II');
  assert.equal(result.year, '1445');
});
