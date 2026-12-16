import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeOffsetMs,
  correctedNow,
  getServerTimeState,
  syncServerTime,
  _resetServerTime,
} from './serverTime.js';

test('computeOffsetMs uses the request midpoint', () => {
  // Sent at 1000, received at 1100, server stamped 6050 (device 5s slow).
  assert.equal(computeOffsetMs(6050, 1000, 1100), 5000);
  assert.equal(computeOffsetMs(1050, 1000, 1100), 0);
});

test('computeOffsetMs rejects junk and implausible offsets', () => {
  assert.equal(computeOffsetMs(NaN, 0, 1), null);
  assert.equal(computeOffsetMs(100, 200, 100), null);
  assert.equal(computeOffsetMs(30 * 24 * 3600 * 1000, 0, 10), null);
});

test('sync applies the lowest-RTT sample; correctedNow uses it', async () => {
  _resetServerTime();
  let clock = 1_000_000;
  const nowFn = () => clock;
  const replies = [
    { rtt: 200, serverTimeMs: 1_000_100 + 60_000 }, // offset +60s, slow
    { rtt: 40, serverTimeMs: 1_000_220 + 60_000 },  // offset +60s, fast
    { rtt: 90, serverTimeMs: 1_000_285 + 60_000 },
  ];
  let i = 0;
  const fetchFn = async () => {
    const reply = replies[i++];
    clock += reply.rtt;
    return { ok: true, json: async () => ({ serverTimeMs: reply.serverTimeMs }) };
  };
  const offset = await syncServerTime({ fetchFn, nowFn });
  assert.equal(offset, 60_000);
  assert.deepEqual(getServerTimeState(), { offsetMs: 60_000, synced: true });
  const drift = correctedNow().getTime() - Date.now();
  assert.ok(Math.abs(drift - 60_000) < 1000, `drift ${drift}`);
});

test('sync failure falls back to device time (offset 0)', async () => {
  _resetServerTime();
  const fetchFn = async () => { throw new Error('offline'); };
  assert.equal(await syncServerTime({ fetchFn }), 0);
  assert.deepEqual(getServerTimeState(), { offsetMs: 0, synced: false });
});

test('sync ignores non-OK and malformed responses', async () => {
  _resetServerTime();
  const fetchFn = async () => ({ ok: true, json: async () => ({ nope: true }) });
  assert.equal(await syncServerTime({ fetchFn, samples: 1 }), 0);
  _resetServerTime();
  const fetch404 = async () => ({ ok: false, json: async () => ({}) });
  assert.equal(await syncServerTime({ fetch404, samples: 1 }), 0);
});
