import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  overlapOnDate, indexRow, rankedPairs, rankedTriples, formatWindowUtc,
} from './overlapIndex.js';

test('London–New York January overlap is 3 hours, 14:00–17:00 UTC', () => {
  // Jan: London GMT (9–17 UTC), New York EST UTC-5 (14–22 UTC).
  const r = overlapOnDate(['Europe/London', 'America/New_York'], '2027-01-15');
  assert.equal(r.minutes, 180);
  assert.equal(formatWindowUtc(r.windowUtc), '14:00–17:00 UTC');
});

test('London–New York July overlap stays 3 hours but shifts an hour earlier in UTC', () => {
  // Jul: London BST UTC+1 (8–16 UTC), New York EDT UTC-4 (13–21 UTC).
  const r = overlapOnDate(['Europe/London', 'America/New_York'], '2027-07-15');
  assert.equal(r.minutes, 180);
  assert.equal(formatWindowUtc(r.windowUtc), '13:00–16:00 UTC');
});

test('half-hour zone: London–Mumbai January overlap is 2.5 hours', () => {
  // Mumbai IST UTC+5:30 (03:30–11:30 UTC), London 9–17 UTC.
  const r = overlapOnDate(['Europe/London', 'Asia/Kolkata'], '2027-01-15');
  assert.equal(r.minutes, 150);
  assert.equal(formatWindowUtc(r.windowUtc), '09:00–11:30 UTC');
});

test('London–Sydney has no shared 9–5 window in January', () => {
  // London 09:00–17:00 UTC; Sydney AEDT (UTC+11) 22:00–06:00 UTC.
  const r = overlapOnDate(['Europe/London', 'Australia/Sydney'], '2027-01-15');
  assert.equal(r.minutes, 0);
  assert.equal(r.windowUtc, null);
});

test('indexRow annual mean is within min/max and planner preset is built', () => {
  const row = indexRow(['nyc', 'lon']);
  assert.ok(row.meanHours >= row.minHours && row.meanHours <= row.maxHours);
  assert.equal(row.plannerUrl, '/meeting-planner?cities=nyc,lon');
  assert.equal(row.samples.length, 12);
});

test('rankedPairs excludes same-zone pairs and sorts descending', () => {
  const rows = rankedPairs();
  assert.ok(!rows.some(r => r.label === 'San Francisco – Los Angeles'));
  for (let i = 1; i < rows.length; i++) {
    assert.ok(rows[i - 1].meanHours >= rows[i].meanHours);
  }
  // Neighbouring zones top the index; trans-Pacific pairs sit at zero.
  assert.ok(rows[0].meanHours >= 7);
  assert.equal(rows[rows.length - 1].meanHours, 0);
});

test('rankedTriples returns the curated combinations', () => {
  const rows = rankedTriples();
  assert.equal(rows.length, 10);
  assert.ok(rows.every(r => r.cities.length === 3));
});
