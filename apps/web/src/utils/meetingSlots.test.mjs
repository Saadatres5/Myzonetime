import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMeetingCandidates } from './meetingSlots.js';

const LONDON = { id: 'lon', name: 'London', timezone: 'Europe/London' };
const NEW_YORK = { id: 'nyc', name: 'New York', timezone: 'America/New_York' };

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
