/**
 * deviceTimeZone.js — pure helpers for /what-time-zone-am-i-in.
 *
 * The page reads the visitor's IANA zone from
 * Intl.DateTimeFormat().resolvedOptions().timeZone in the browser only:
 * no geolocation permission, no IP lookup, nothing sent to a server.
 * These helpers turn that zone name into the offset/DST facts the page
 * displays, using the same IANA-derived zoneFacts as the city pages.
 */
import { getZoneFacts, formatOffset } from './zoneFacts.js';

/**
 * Facts about a device time zone at `date`, or null when the zone name
 * is missing/invalid (very old browsers can report undefined).
 */
export function describeDeviceZone(timeZone, date = new Date()) {
  if (!timeZone || typeof timeZone !== 'string') return null;
  let facts;
  try {
    facts = getZoneFacts(timeZone, date);
  } catch {
    return null;
  }
  const dstActive = facts.observesDst && facts.currentOffset === facts.daylightOffset;
  return {
    timeZone,
    offsetMinutes: facts.currentOffset,
    offsetLabel: formatOffset(facts.currentOffset),
    abbreviation: facts.currentName,
    observesDst: facts.observesDst,
    dstActive,
    standardLabel: facts.standardLabel,
    daylightLabel: facts.daylightLabel,
    standardName: facts.standardName,
    daylightName: facts.daylightName,
  };
}

/** Human sentence for the DST status line on the detector page. */
export function dstStatusSentence(description) {
  if (!description) return '';
  if (!description.observesDst) {
    return `Your device zone does not observe daylight saving time, so it stays on ${description.offsetLabel} all year.`;
  }
  return description.dstActive
    ? `Daylight saving time is currently in effect on your device (${description.daylightName}, ${description.daylightLabel}); standard time is ${description.standardName} (${description.standardLabel}).`
    : `Daylight saving time is not currently in effect on your device (${description.standardName}, ${description.standardLabel}); in summer it moves to ${description.daylightName} (${description.daylightLabel}).`;
}
