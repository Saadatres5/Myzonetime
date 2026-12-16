/**
 * dstTransitions.js — find a zone's UTC-offset transitions in a year,
 * derived from Intl (the IANA database as shipped with the runtime)
 * rather than hardcoded rules. Used by /daylight-saving-time so the
 * published transition dates always match the rules the clocks use,
 * including rule changes (e.g. zones that stop observing DST simply
 * return no transitions).
 */
import { zoneOffsetMinutes } from './wallTime.js';

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Transitions of `timeZone` whose instant falls in calendar `year`
 * (UTC year bounds). Returns [{ instantMs, offsetBefore, offsetAfter,
 * direction: 'forward' | 'back' }] in chronological order. 'forward'
 * means clocks jump ahead (spring forward, offset increases).
 */
export function getZoneTransitions(timeZone, year) {
  const start = Date.UTC(year, 0, 1);
  const end = Date.UTC(year + 1, 0, 1);
  const transitions = [];
  let prevMs = start;
  let prevOffset = zoneOffsetMinutes(timeZone, prevMs);

  for (let ms = start + DAY_MS; ms <= end; ms += DAY_MS) {
    const offset = zoneOffsetMinutes(timeZone, ms);
    if (offset !== prevOffset) {
      // Binary-search the first instant with the new offset.
      let lo = prevMs; // old offset
      let hi = ms;     // new offset
      while (hi - lo > 1000) {
        const mid = lo + Math.floor((hi - lo) / 2000) * 1000;
        if (zoneOffsetMinutes(timeZone, mid) === prevOffset) lo = mid;
        else hi = mid;
      }
      transitions.push({
        instantMs: hi,
        offsetBefore: prevOffset,
        offsetAfter: offset,
        direction: offset > prevOffset ? 'forward' : 'back',
      });
      prevOffset = offset;
    }
    prevMs = ms;
  }
  return transitions.filter(t => t.instantMs >= start && t.instantMs < end);
}

/** Local calendar date of a transition instant in its own zone. */
export function transitionLocalDate(timeZone, instantMs) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(instantMs));
}
