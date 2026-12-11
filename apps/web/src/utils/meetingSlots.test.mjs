import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMeetingCandidates, rankMeetingHours } from './meetingSlots.js';

const LONDON = { id: 'lon', name: 'London', timezone: 'Europe/London' };
const NEW_YORK = { id: 'nyc', name: 'New York', timezone: 'America/New_York' };
const SEOUL = { id: 'sel', name: 'Seoul', timezone: 'Asia/Seoul' };

test('ranks no-overlap hours by fewest off-hours, then fewest near-work hours', () => {
  const ranked = rankMeetingHours({
    cities: [LONDON, SEOUL],
    date: '2025-01-15',
  });

  assert.deepEqual(
    ranked.slice(0, 5).map(({ hour, redCells, yellowCells }) => [hour, redCells, yellowCells]),
    [
      [7, 0, 1],
      [9, 0, 1],
      [10, 0, 1],
      [8, 0, 2],
      [0, 1, 0],
    ]
  );

  const customized = rankMeetingHours({
    cities: [LONDON, SEOUL],
    date: '2025-01-15',
    workHours: {
      lon: { start: 8, end: 17 },
      sel: { start: 9, end: 19 },
    },
  });
  assert.deepEqual(
    customized.filter(({ redCells, yellowCells }) => redCells === 0 && yellowCells === 0).map(({ hour }) => hour),
    [8, 9]
  );
});

test('candidate local times use each zone’s DST rules for the selected date', () => {
  const candidates = buildMeetingCandidates({
    cities: [LONDON, NEW_YORK],
    date: '2025-11-24',
    durationMinutes: 60,
  });
  const slot = candidates.find(candidate => candidate.utc === '2025-11-24 14:00 UTC');

  assert.ok(slot);
  assert.match(slot.localTimes[0].time, /2:00 PM GMT$/);
  assert.match(slot.localTimes[1].time, /9:00 AM EST$/);
});

test('applies separately configured work hours to each city', () => {
  const candidates = buildMeetingCandidates({
    cities: [LONDON, NEW_YORK],
    date: '2025-11-24',
    durationMinutes: 60,
    workHours: {
      lon: { start: 10, end: 18 },
      nyc: { start: 10, end: 18 },
    },
  });

  assert.ok(candidates.some(candidate => candidate.utc === '2025-11-24 15:00 UTC'));
  assert.ok(!candidates.some(candidate => candidate.utc === '2025-11-24 14:00 UTC'));
});

test('rejects invalid dates, zones, and durations explicitly', () => {
  assert.throws(() => buildMeetingCandidates({
    cities: [LONDON, NEW_YORK],
    date: '2025-02-30',
  }), /valid ISO calendar date/);
  assert.throws(() => buildMeetingCandidates({
    cities: [LONDON, { id: 'bad', name: 'Unknown', timezone: 'Not/AZone' }],
    date: '2025-11-24',
  }), /Invalid time zone/);
  assert.throws(() => buildMeetingCandidates({
    cities: [LONDON, NEW_YORK],
    date: '2025-11-24',
    durationMinutes: 13,
  }), /15 to 480 minutes/);
  assert.throws(() => buildMeetingCandidates({
    cities: Array.from({ length: 11 }, (_, index) => ({
      id: `city-${index}`,
      name: `City ${index}`,
      timezone: 'UTC',
    })),
    date: '2025-11-24',
  }), /between 2 and 10 cities/);
});
