/**
 * overlapIndex.js — Global Meeting Overlap Index calculations.
 *
 * Methodology (also published on /global-meeting-overlap-index):
 *  - Work hours are 09:00–17:00 local time in every city.
 *  - For a sample date, each city's UTC offset is taken from the IANA
 *    database via Intl at 12:00 UTC that day, so daylight saving rules
 *    for that date are applied exactly as the site's clocks apply them.
 *  - Overlap = minutes of the UTC day that fall inside 09:00–17:00 in
 *    every city at once.
 *  - Annual figures sample the 15th of each month of the index year and
 *    report the mean, minimum and maximum of those 12 samples. Sampling
 *    the 15th avoids transition weekends, so values describe typical
 *    weeks, not clock-change days.
 * No number on the index page is hardcoded; everything derives from
 * these functions, and check-pages.mjs re-derives sampled rows.
 */
import { zoneOffsetMinutes } from './wallTime.js';

export const INDEX_YEAR = 2027;
export const WORK_START_MIN = 9 * 60;
export const WORK_END_MIN = 17 * 60;

// Major business cities. `id` matches the meeting planner's city ids so
// every row can deep-link a pre-loaded planner preset.
export const INDEX_CITIES = [
  { id: 'sfc', name: 'San Francisco', timezone: 'America/Los_Angeles' },
  { id: 'lax', name: 'Los Angeles', timezone: 'America/Los_Angeles' },
  { id: 'chi2', name: 'Chicago', timezone: 'America/Chicago' },
  { id: 'nyc', name: 'New York', timezone: 'America/New_York' },
  { id: 'yyz', name: 'Toronto', timezone: 'America/Toronto' },
  { id: 'mex', name: 'Mexico City', timezone: 'America/Mexico_City' },
  { id: 'lon', name: 'London', timezone: 'Europe/London' },
  { id: 'ber', name: 'Berlin', timezone: 'Europe/Berlin' },
  { id: 'par', name: 'Paris', timezone: 'Europe/Paris' },
  { id: 'jnb', name: 'Johannesburg', timezone: 'Africa/Johannesburg' },
  { id: 'dxb', name: 'Dubai', timezone: 'Asia/Dubai' },
  { id: 'bom', name: 'Mumbai', timezone: 'Asia/Kolkata' },
  { id: 'sin', name: 'Singapore', timezone: 'Asia/Singapore' },
  { id: 'hkg', name: 'Hong Kong', timezone: 'Asia/Hong_Kong' },
  { id: 'tyo', name: 'Tokyo', timezone: 'Asia/Tokyo' },
  { id: 'syd', name: 'Sydney', timezone: 'Australia/Sydney' },
  { id: 'akl', name: 'Auckland', timezone: 'Pacific/Auckland' },
];

const cityById = new Map(INDEX_CITIES.map(c => [c.id, c]));
export function indexCity(id) {
  const city = cityById.get(id);
  if (!city) throw new RangeError(`Unknown index city: ${id}`);
  return city;
}

/** UTC offset (minutes) of a zone at 12:00 UTC on an ISO date. */
export function offsetOnDate(timezone, isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return zoneOffsetMinutes(timezone, Date.UTC(y, m - 1, d, 12));
}

/**
 * Overlap for a set of zones on one date.
 * Returns { minutes, windowUtc: {startMin, endMin} | null } where the
 * window is the longest contiguous UTC range (minutes from 00:00 UTC,
 * endMin may exceed 1440 when the window wraps past UTC midnight —
 * startMin is always normalised to [0,1440)).
 */
export function overlapOnDate(timezones, isoDate) {
  const offsets = timezones.map(tz => offsetOnDate(tz, isoDate));
  const inside = new Array(1440).fill(false);
  for (let utcMin = 0; utcMin < 1440; utcMin++) {
    inside[utcMin] = offsets.every(off => {
      const local = ((utcMin + off) % 1440 + 1440) % 1440;
      return local >= WORK_START_MIN && local < WORK_END_MIN;
    });
  }
  const minutes = inside.filter(Boolean).length;
  if (!minutes) return { minutes: 0, windowUtc: null };
  // Longest run, allowing wrap past midnight.
  let best = { start: 0, len: 0 };
  let runStart = null;
  for (let i = 0; i < 2880; i++) {
    if (inside[i % 1440]) {
      if (runStart === null) runStart = i;
      const len = i - runStart + 1;
      if (len > best.len && len <= minutes) best = { start: runStart, len };
    } else {
      runStart = null;
    }
    if (i >= 1440 && best.len === minutes) break;
  }
  const startMin = best.start % 1440;
  return { minutes, windowUtc: { startMin, endMin: startMin + best.len } };
}

/** Sample dates: the 15th of each month of `year`. */
export function sampleDates(year = INDEX_YEAR) {
  return Array.from({ length: 12 }, (_, i) =>
    `${year}-${String(i + 1).padStart(2, '0')}-15`);
}

/**
 * Annual index row for a combination of city ids:
 * mean/min/max overlap hours across the 12 monthly samples, plus the
 * January and July UTC windows (the two DST extremes for most combos).
 */
export function indexRow(cityIds, year = INDEX_YEAR) {
  const cities = cityIds.map(indexCity);
  const zones = cities.map(c => c.timezone);
  const samples = sampleDates(year).map(date => ({ date, ...overlapOnDate(zones, date) }));
  const hours = samples.map(s => s.minutes / 60);
  const mean = hours.reduce((a, b) => a + b, 0) / hours.length;
  return {
    cityIds,
    cities,
    label: cities.map(c => c.name).join(' – '),
    meanHours: Math.round(mean * 100) / 100,
    minHours: Math.min(...hours),
    maxHours: Math.max(...hours),
    january: samples[0],
    july: samples[6],
    samples,
    plannerUrl: `/meeting-planner?cities=${cityIds.join(',')}`,
  };
}

/** All unordered pairs, ranked by mean annual overlap (desc). */
export function rankedPairs(year = INDEX_YEAR) {
  const rows = [];
  for (let i = 0; i < INDEX_CITIES.length; i++) {
    for (let j = i + 1; j < INDEX_CITIES.length; j++) {
      // Skip same-zone pairs (e.g. San Francisco–Los Angeles): a trivial
      // 8-hour "overlap" that teaches nothing.
      if (INDEX_CITIES[i].timezone === INDEX_CITIES[j].timezone) continue;
      rows.push(indexRow([INDEX_CITIES[i].id, INDEX_CITIES[j].id], year));
    }
  }
  return rows.sort((a, b) =>
    b.meanHours - a.meanHours || b.minHours - a.minHours || a.label.localeCompare(b.label));
}

// Curated three-city combinations distributed teams actually run.
export const INDEX_TRIPLES = [
  ['nyc', 'lon', 'dxb'],
  ['lon', 'dxb', 'sin'],
  ['sfc', 'nyc', 'lon'],
  ['syd', 'sin', 'lon'],
  ['nyc', 'lon', 'ber'],
  ['lax', 'nyc', 'lon'],
  ['lon', 'bom', 'sin'],
  ['sfc', 'tyo', 'syd'],
  ['nyc', 'dxb', 'bom'],
  ['lon', 'jnb', 'dxb'],
];

export function rankedTriples(year = INDEX_YEAR) {
  return INDEX_TRIPLES
    .map(ids => indexRow(ids, year))
    .sort((a, b) => b.meanHours - a.meanHours || a.label.localeCompare(b.label));
}

/** "13:00–17:00 UTC" from a windowUtc, or "no shared work hours". */
export function formatWindowUtc(windowUtc) {
  if (!windowUtc) return 'no shared 9–5 window';
  const fmt = min => {
    const m = ((min % 1440) + 1440) % 1440;
    return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  };
  return `${fmt(windowUtc.startMin)}–${fmt(windowUtc.endMin)} UTC`;
}

/** Local clock range in `timezone` for a UTC window on an ISO date. */
export function formatWindowLocal(timezone, isoDate, windowUtc) {
  if (!windowUtc) return '—';
  const off = offsetOnDate(timezone, isoDate);
  const fmt = min => {
    const m = ((min % 1440) + 1440) % 1440;
    const h24 = Math.floor(m / 60);
    const suffix = h24 < 12 ? 'AM' : 'PM';
    const h = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h}:${String(m % 60).padStart(2, '0')} ${suffix}`;
  };
  return `${fmt(windowUtc.startMin + off)}–${fmt(windowUtc.endMin + off)}`;
}
