import test from 'node:test';
import assert from 'node:assert/strict';
import { formatClockHour, meetingTip } from './meetingTip.js';

test('noon is 12 PM, midnight is 12 AM', () => {
  assert.equal(formatClockHour(12), '12 PM');
  assert.equal(formatClockHour(0), '12 AM');
  assert.equal(formatClockHour(24), '12 AM');
  assert.equal(formatClockHour(14.5), '2:30 PM');
});

test('London to Doha winter tip says 12 PM', () => {
  assert.equal(
    meetingTip(3, 'London', 'Doha'),
    'Best time to call: 9 AM in London is 12 PM in Doha.',
  );
});

test('negative and fractional differences format correctly', () => {
  assert.equal(
    meetingTip(-4, 'Dubai', 'London'),
    'Best time to call: 4 PM in Dubai is 12 PM in London.',
  );
  assert.equal(
    meetingTip(5.5, 'London', 'Mumbai'),
    'Best time to call: 9 AM in London is 2:30 PM in Mumbai.',
  );
});
