import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateDateRange } from './dateCalculator.js';

test('counts both selected dates, including a same-day range', () => {
  assert.deepEqual(calculateDateRange('2024-02-29', '2024-02-29'), {
    totalDays: 1,
    weeks: 0,
    remainingDays: 1,
    businessDays: 1,
  });
});

test('counts inclusive calendar and business days across a weekend', () => {
  assert.deepEqual(calculateDateRange('2024-03-01', '2024-03-04'), {
    totalDays: 4,
    weeks: 0,
    remainingDays: 4,
    businessDays: 2,
  });
});

test('handles leap days without depending on the machine time zone', () => {
  assert.deepEqual(calculateDateRange('2024-02-28', '2024-03-01'), {
    totalDays: 3,
    weeks: 0,
    remainingDays: 3,
    businessDays: 3,
  });
});

test('counts calendar days consistently across a daylight-saving boundary', () => {
  assert.deepEqual(calculateDateRange('2024-03-09', '2024-03-11'), {
    totalDays: 3,
    weeks: 0,
    remainingDays: 3,
    businessDays: 1,
  });
});

test('rejects reversed and invalid calendar dates', () => {
  assert.deepEqual(calculateDateRange('2024-03-02', '2024-03-01'), {
    error: 'End date must be on or after start date',
  });
  assert.deepEqual(calculateDateRange('2024-02-30', '2024-03-01'), {
    error: 'Enter valid start and end dates',
  });
});
