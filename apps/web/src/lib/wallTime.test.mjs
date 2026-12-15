import test from 'node:test';
import assert from 'node:assert/strict';
import { wallToInstant, zoneOffsetMinutes } from './wallTime.js';

test('converts wall time through DST-aware IANA offsets', () => {
  const instant = wallToInstant('America/New_York', '2026-01-15', '09:00');
  assert.equal(instant?.toISOString(), '2026-01-15T14:00:00.000Z');
  assert.equal(zoneOffsetMinutes('America/New_York', instant.getTime()), -300);
});
