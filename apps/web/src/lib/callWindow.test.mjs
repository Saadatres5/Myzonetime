import test from 'node:test';
import assert from 'node:assert/strict';
import { getCallWindow } from './callWindow.js';

test('formats a target business window in the visitor timezone and labels next day', () => {
  const window = getCallWindow(
    'America/New_York',
    'Asia/Dubai',
    new Date('2026-01-15T12:00:00Z'),
  );

  assert.equal(window.start, '6:00 PM');
  assert.equal(window.end, '3:00 AM');
  assert.equal(window.nextDay, true);
  assert.match(window.label, /\(Thu, Jan 15\).*\(Fri, Jan 16\)/);
});

test('formats a December New York window in Dubai', () => {
  const window = getCallWindow(
    'America/New_York',
    'Asia/Dubai',
    new Date('2026-12-15T12:00:00Z'),
    '08:00',
    '10:00',
  );
  assert.equal(window.label, '5:00 PM–7:00 PM');
});
