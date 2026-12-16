/**
 * serverTime.js — lightweight server-clock offset correction.
 *
 * Live clocks normally trust the visitor's device clock (`new Date()`),
 * so a device set minutes/hours wrong shows the wrong "exact time".
 * On load we sample GET /api/server-time a few times, estimate the
 * offset between server and device clocks (correcting for round-trip
 * latency by assuming the server stamped its reply at the midpoint of
 * the request), and keep the sample with the lowest round-trip time.
 * Clocks then read correctedNow() instead of new Date().
 *
 * Failure is silent: if the endpoint is unreachable or returns junk,
 * the offset stays 0 and clocks fall back to device time — exactly the
 * previous behaviour. No correction is ever applied during SSR/prerender
 * (sync is only started from the browser entry points).
 */

let offsetMs = 0;
let synced = false;
let syncPromise = null;

// Reject implausible offsets (corrupt response / clock set years wrong
// is a device problem we should not silently "fix" by days).
const MAX_OFFSET_MS = 7 * 24 * 60 * 60 * 1000;

/** Offset estimate from one sample: server stamp vs request midpoint. */
export function computeOffsetMs(serverTimeMs, sentAtMs, receivedAtMs) {
  if (![serverTimeMs, sentAtMs, receivedAtMs].every(Number.isFinite)) return null;
  if (receivedAtMs < sentAtMs) return null;
  const offset = serverTimeMs - (sentAtMs + receivedAtMs) / 2;
  return Math.abs(offset) <= MAX_OFFSET_MS ? offset : null;
}

/** Current time corrected by the measured server offset. */
export function correctedNow() {
  return new Date(Date.now() + offsetMs);
}

export function getServerTimeState() {
  return { offsetMs, synced };
}

/** Test hook: reset module state between cases. */
export function _resetServerTime() {
  offsetMs = 0;
  synced = false;
  syncPromise = null;
}

async function sampleOnce(fetchFn, nowFn) {
  const sentAt = nowFn();
  const res = await fetchFn('/api/server-time', {
    cache: 'no-store',
    credentials: 'omit',
    headers: { Accept: 'application/json' },
  });
  const receivedAt = nowFn();
  if (!res || !res.ok) return null;
  const data = await res.json();
  const offset = computeOffsetMs(data?.serverTimeMs, sentAt, receivedAt);
  if (offset === null) return null;
  return { offset, rttMs: receivedAt - sentAt };
}

/**
 * Sample the server clock (default 3 tries, lowest RTT wins) and store
 * the offset. Safe to call repeatedly — concurrent/duplicate calls share
 * one in-flight sync. Resolves to the applied offset (0 on failure).
 */
export function syncServerTime({ fetchFn, nowFn = Date.now, samples = 3 } = {}) {
  if (syncPromise) return syncPromise;
  const doFetch = fetchFn || (typeof fetch !== 'undefined' ? fetch : null);
  if (!doFetch) return Promise.resolve(0);
  syncPromise = (async () => {
    let best = null;
    for (let i = 0; i < samples; i++) {
      try {
        const sample = await sampleOnce(doFetch, nowFn);
        if (sample && (!best || sample.rttMs < best.rttMs)) best = sample;
      } catch {
        // Offline / blocked: keep device time.
      }
    }
    if (best) {
      offsetMs = best.offset;
      synced = true;
    }
    return offsetMs;
  })();
  return syncPromise;
}
