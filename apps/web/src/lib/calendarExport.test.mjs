import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildIcs, googleCalendarUrl, buildPlannerExport, escapeIcsText, foldIcsLine,
} from './calendarExport.js';

const CITIES = [
  { id: 'lon', name: 'London', country: 'United Kingdom', timezone: 'Europe/London' },
  { id: 'nyc', name: 'New York', country: 'United States', timezone: 'America/New_York' },
];

test('ICS uses UTC DTSTART/DTEND and CRLF line endings', () => {
  const payload = buildPlannerExport({
    cities: CITIES, date: '2027-01-15', startHourUtc: 14, durationMinutes: 60,
    overlapHoursUtc: [14, 15, 16],
    plannerUrl: 'https://myzonetime.com/meeting-planner?cities=lon,nyc&date=2027-01-15',
  });
  const ics = buildIcs({ ...payload, dtstampMs: Date.UTC(2026, 11, 16, 9, 0, 0) });
  assert.ok(ics.includes('DTSTART:20270115T140000Z\r\n'));
  assert.ok(ics.includes('DTEND:20270115T150000Z\r\n'));
  assert.ok(ics.includes('DTSTAMP:20261216T090000Z'));
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n'));
  assert.ok(ics.endsWith('END:VCALENDAR\r\n'));
  // Local times in the description: 14:00 UTC = 14:00 London, 09:00 New York.
  assert.ok(ics.includes('London'));
  assert.ok(payload.description.includes('9:00 AM'));
  assert.ok(payload.description.includes('2:00 PM'));
});

test('DST edge: US springs forward before Europe (2027-03-15)', () => {
  // 2027: US DST starts Mar 14, UK BST starts Mar 28. On Mar 15,
  // 13:00 UTC = 09:00 EDT in New York and 13:00 GMT in London.
  const payload = buildPlannerExport({
    cities: CITIES, date: '2027-03-15', startHourUtc: 13, durationMinutes: 30,
    overlapHoursUtc: [13, 14, 15, 16],
  });
  assert.equal(payload.startMs, Date.UTC(2027, 2, 15, 13));
  assert.ok(payload.description.includes('9:00 AM'), payload.description);
  assert.ok(payload.description.includes('1:00 PM'), payload.description);
  const ics = buildIcs({ ...payload, dtstampMs: payload.startMs });
  assert.ok(ics.includes('DTSTART:20270315T130000Z'));
  assert.ok(ics.includes('DTEND:20270315T133000Z'));
});

test('Google Calendar URL carries UTC dates and encoded title', () => {
  const payload = buildPlannerExport({
    cities: CITIES, date: '2027-07-15', startHourUtc: 13, durationMinutes: 60,
    overlapHoursUtc: [13, 14, 15],
  });
  const url = googleCalendarUrl(payload);
  assert.ok(url.startsWith('https://calendar.google.com/calendar/render?'));
  assert.ok(url.includes('dates=20270715T130000Z%2F20270715T140000Z'));
  assert.ok(url.includes('action=TEMPLATE'));
});

test('ICS text escaping and line folding follow RFC 5545', () => {
  assert.equal(escapeIcsText('a,b;c\\d\ne'), 'a\\,b\\;c\\\\d\\ne');
  const long = `DESCRIPTION:${'x'.repeat(200)}`;
  const folded = foldIcsLine(long);
  for (const line of folded.split('\r\n')) {
    assert.ok(new TextEncoder().encode(line).length <= 75, line);
  }
  assert.ok(folded.split('\r\n')[1].startsWith(' '));
  assert.equal(folded.replace(/\r\n /g, ''), long);
});

test('invalid exports are rejected', () => {
  assert.throws(() => buildPlannerExport({ cities: [CITIES[0]], date: '2027-01-15', startHourUtc: 14 }));
  assert.throws(() => buildPlannerExport({ cities: CITIES, date: '15-01-2027', startHourUtc: 14 }));
  assert.throws(() => buildIcs({ title: 'x', startMs: 2000, endMs: 1000 }));
});
