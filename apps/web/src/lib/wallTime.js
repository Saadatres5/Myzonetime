/**
 * wallTime.js — convert a wall-clock date/time in an IANA time zone to the exact instant.
 *
 * Used by the Time Zone Converter ("9:00 PM in Sydney on 5 Dec is ... in London").
 * DST-safe: the zone's UTC offset is evaluated at the resulting instant, so it follows
 * each place's daylight saving rules for the chosen date.
 */

/** Offset (minutes east of UTC) of `timeZone` at the instant `ms`. */
export function zoneOffsetMinutes(timeZone, ms) {
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
  const p = {};
  for (const part of dtf.formatToParts(new Date(ms))) p[part.type] = part.value;
  const asIfUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return (asIfUtc - Math.floor(ms / 1000) * 1000) / 60000;
}

/**
 * @param {string} timeZone IANA zone, e.g. "Australia/Sydney"
 * @param {string} dateStr  "YYYY-MM-DD"
 * @param {string} timeStr  "HH:MM"
 * @returns {Date|null} the instant, or null for invalid input
 */
export function wallToInstant(timeZone, dateStr, timeStr) {
  try {
    const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr || '');
    const t = /^(\d{1,2}):(\d{2})$/.exec(timeStr || '');
    if (!d || !t) return null;
    const asUtc = Date.UTC(+d[1], +d[2] - 1, +d[3], +t[1], +t[2]);
    let guess = asUtc - zoneOffsetMinutes(timeZone, asUtc) * 60000;
    guess = asUtc - zoneOffsetMinutes(timeZone, guess) * 60000; // refine across DST changes
    const out = new Date(guess);
    return Number.isNaN(out.getTime()) ? null : out;
  } catch {
    return null;
  }
}

/** Today's date as "YYYY-MM-DD" in `timeZone`. */
export function todayInZone(timeZone, now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}
