/**
 * calendarExport.js — client-side calendar export for the meeting
 * planner: iCalendar (.ics) text and a Google Calendar template URL.
 * No backend; the planner downloads the .ics via a Blob.
 *
 * All instants are UTC milliseconds. The planner grid is anchored to a
 * UTC date + UTC hour, so conversion is exact and DST is already
 * accounted for in the local times listed in the description.
 */

/** RFC 5545 UTC timestamp: 20270314T140000Z */
export function formatIcsUtc(ms) {
  const d = new Date(ms);
  const pad = n => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
}

/** Escape a text value per RFC 5545 §3.3.11. */
export function escapeIcsText(text) {
  return String(text)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r\n|\r|\n/g, '\\n');
}

/**
 * Fold a content line to ≤75 octets (RFC 5545 §3.1): continuation lines
 * start with a single space. Folds on character boundaries that keep
 * each physical line within 75 UTF-8 octets.
 */
export function foldIcsLine(line) {
  const encoder = new TextEncoder();
  if (encoder.encode(line).length <= 75) return line;
  const chunks = [];
  let current = '';
  let currentBytes = 0;
  let limit = 75;
  for (const ch of line) {
    const chBytes = encoder.encode(ch).length;
    if (currentBytes + chBytes > limit) {
      chunks.push(current);
      current = ' ';
      currentBytes = 1;
      limit = 75;
    }
    current += ch;
    currentBytes += chBytes;
  }
  chunks.push(current);
  return chunks.join('\r\n');
}

/**
 * Build a one-event .ics document.
 * { title, startMs, endMs, description, location, url, uid, dtstampMs }
 */
export function buildIcs({ title, startMs, endMs, description = '', location = '', url = '', uid, dtstampMs = Date.now() }) {
  if (!title) throw new TypeError('Calendar event needs a title.');
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) {
    throw new RangeError('Calendar event end must be after its start.');
  }
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MyZoneTime//Meeting Planner//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid || `meeting-${startMs}@myzonetime.com`}`,
    `DTSTAMP:${formatIcsUtc(dtstampMs)}`,
    `DTSTART:${formatIcsUtc(startMs)}`,
    `DTEND:${formatIcsUtc(endMs)}`,
    `SUMMARY:${escapeIcsText(title)}`,
  ];
  if (description) lines.push(`DESCRIPTION:${escapeIcsText(description)}`);
  if (location) lines.push(`LOCATION:${escapeIcsText(location)}`);
  if (url) lines.push(`URL:${url}`);
  lines.push('END:VEVENT', 'END:VCALENDAR');
  return lines.map(foldIcsLine).join('\r\n') + '\r\n';
}

/** Google Calendar "create event" template URL (UTC dates). */
export function googleCalendarUrl({ title, startMs, endMs, description = '', location = '' }) {
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) {
    throw new RangeError('Calendar event end must be after its start.');
  }
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${formatIcsUtc(startMs)}/${formatIcsUtc(endMs)}`,
  });
  if (description) params.set('details', description);
  if (location) params.set('location', location);
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Local date/time label for a city at an instant, e.g. "Sun, Mar 14, 10:00 AM EDT". */
export function localTimeLabel(timezone, ms) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    weekday: 'short', month: 'short', day: 'numeric',
    hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
  }).format(new Date(ms));
}

/**
 * Assemble the planner export payload for a chosen UTC slot.
 * cities: [{id,name,country,timezone}], date: ISO UTC date,
 * startHourUtc: 0–23, durationMinutes, overlapHoursUtc: number[],
 * plannerUrl: share link.
 */
export function buildPlannerExport({ cities, date, startHourUtc, durationMinutes = 60, overlapHoursUtc = [], plannerUrl = '' }) {
  if (!Array.isArray(cities) || cities.length < 2) {
    throw new RangeError('Choose at least two cities to export a meeting.');
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date));
  if (!match) throw new RangeError('Meeting date must be an ISO calendar date.');
  const [, y, m, d] = match.map(Number);
  if (!Number.isInteger(startHourUtc) || startHourUtc < 0 || startHourUtc > 23) {
    throw new RangeError('Start hour must be a UTC hour between 0 and 23.');
  }
  const startMs = Date.UTC(y, m - 1, d, startHourUtc);
  const endMs = startMs + durationMinutes * 60000;
  const title = `Meeting: ${cities.map(c => c.name).join(' · ')}`;
  const overlapText = overlapHoursUtc.length
    ? `Shared work-hours overlap on ${date}: ${overlapHoursUtc.map(h => `${String(h).padStart(2, '0')}:00`).join(', ')} UTC.`
    : `No hour on ${date} falls inside every city's configured work hours; this slot is the planner's top-ranked alternative.`;
  const description = [
    `Planned with the MyZoneTime meeting planner for ${date} (UTC date).`,
    '',
    'Local start time in each city:',
    ...cities.map(c => `- ${c.name}, ${c.country}: ${localTimeLabel(c.timezone, startMs)} (${c.timezone})`),
    '',
    overlapText,
    ...(plannerUrl ? ['', `Planner link: ${plannerUrl}`] : []),
  ].join('\n');
  return {
    title,
    startMs,
    endMs,
    description,
    location: cities.map(c => c.name).join(' / '),
    url: plannerUrl,
    uid: `meeting-${cities.map(c => c.id).join('-')}-${startMs}@myzonetime.com`,
  };
}
