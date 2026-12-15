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
