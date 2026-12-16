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
  // Direction assertions: explicit subject must match true ahead/behind.
  assert.equal(formatGapSentence('Europe/London', 'America/New_York', 'London', 'New York', 2026),
    'London is 5 hours ahead of New York year-round except during DST transition weeks.');
  assert.equal(formatGapSentence('Europe/Paris', 'America/New_York', 'Paris', 'New York', 2026),
    'Paris is 6 hours ahead of New York year-round except during DST transition weeks.');
  assert.equal(formatGapSentence('Asia/Kolkata', 'Asia/Dubai', 'Mumbai', 'Dubai', 2026),
    'Mumbai is 1 hour 30 minutes ahead of Dubai year-round.');
  assert.equal(formatGapSentence('Australia/Sydney', 'Asia/Kolkata', 'Sydney', 'India', 2026),
    'Sydney is 4 hours 30 minutes or 5 hours 30 minutes ahead of India, depending on the DST season.');
});

test('preserves direction from the first zone to the second', () => {
  assert.deepEqual(getZoneGapRange('Europe/London', 'America/New_York', 2026), [240, 300]);
  assert.deepEqual(getZoneGapRange('Australia/Sydney', 'Asia/Kolkata', 2026), [270, 330]);
  assert.deepEqual(getZoneGapRange('Asia/Kolkata', 'Asia/Dubai', 2026), [90]);
});

test('seasonal gaps where both cities move clocks stay constant', () => {
  // Regression: city FAQs once claimed these narrowed in summer.
  assert.equal(formatGapSentence('Europe/Berlin', 'America/New_York', 'Berlin', 'New York', 2027),
    'Berlin is 6 hours ahead of New York year-round except during DST transition weeks.');
  assert.equal(formatGapSentence('Europe/Rome', 'America/New_York', 'Rome', 'New York', 2027),
    'Rome is 6 hours ahead of New York year-round except during DST transition weeks.');
  assert.equal(formatGapSentence('America/Chicago', 'Europe/London', 'Chicago', 'London', 2027),
    'Chicago is 6 hours behind London year-round except during DST transition weeks.');
  assert.equal(formatGapSentence('America/Toronto', 'Europe/London', 'Toronto', 'London', 2027),
    'Toronto is 5 hours behind London year-round except during DST transition weeks.');
  // Egypt reinstated DST in 2023, so Cairo-London is 2 hours in both seasons.
  assert.equal(formatGapSentence('Africa/Cairo', 'Europe/London', 'Cairo', 'London', 2027),
    'Cairo is 2 hours ahead of London year-round except during DST transition weeks.');
  assert.equal(formatGapSentence('Africa/Cairo', 'Asia/Dubai', 'Cairo', 'Dubai', 2027),
    'Cairo is 2 hours or 1 hour behind Dubai, depending on the DST season.');
  // Auckland-Los Angeles: 21 hours in January, 19 in July, never 20 in winter.
  assert.deepEqual(getZoneGapRange('Pacific/Auckland', 'America/Los_Angeles', 2027), [1140, 1200, 1260]);
});

test('zones that stopped switching report current rules, not the old pattern', () => {
  // tzdata 2026e: Vancouver stays on UTC-7 from March 2026 and Casablanca
  // on UTC+0 from September 2026. If a future tzdata release restores
  // seasonal switching, this test should be updated with the prose.
  const vancouver = getZoneFacts('America/Vancouver', new Date('2026-12-16T12:00:00Z'));
  assert.equal(vancouver.currentLabel, 'UTC−7');
  assert.equal(vancouver.observesDst, false);
  const casablanca = getZoneFacts('Africa/Casablanca', new Date('2026-12-16T12:00:00Z'));
  assert.equal(casablanca.currentLabel, 'UTC+0');
  assert.equal(casablanca.observesDst, false);
});
