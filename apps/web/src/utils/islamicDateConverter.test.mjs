import test from 'node:test';
import assert from 'node:assert/strict';
import { gregorianToHijri, getHijriMonthSpans } from './islamicDateConverter.js';

test('converts a known Gregorian date with Umm al-Qura', () => {
  const result = gregorianToHijri(new Date('2024-01-01T12:00:00Z'));
  assert.equal(result.day, '19');
  assert.equal(result.monthName, 'Jumada II');
  assert.equal(result.year, '1445');
});

test('builds distinct Gregorian spans for every month of a Hijri year', () => {
  const spans = getHijriMonthSpans(1445);
  assert.equal(spans.length, 12);
  assert.equal(new Set(spans.map(span => span.gregorianSpan)).size, 12);
  assert.match(spans[0].gregorianSpan, /Jul 19, 2023 – Aug 16, 2023/);
});
