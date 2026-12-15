import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateSunriseSunset, formatSolarDuration } from './sunrise.js';

function minutesFromUtcMidnight(date) {
  return date.getUTCHours() * 60 + date.getUTCMinutes();
}

test('calculates London solar times within two minutes on a known date', () => {
  const result = calculateSunriseSunset(51.5074, -0.1278, new Date(Date.UTC(2026, 5, 21, 12)));
  assert.ok(Math.abs(minutesFromUtcMidnight(result.sunrise) - (3 * 60 + 43)) <= 2);
  assert.ok(Math.abs(minutesFromUtcMidnight(result.sunset) - (20 * 60 + 21)) <= 2);
});

test('formats duration without rolling 60 minutes into an extra hour', () => {
  assert.equal(formatSolarDuration(659.6), '11h 0m');
});
