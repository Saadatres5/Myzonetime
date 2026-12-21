import { zoneOffsetMinutes } from './wallTime.js';

const ZONE_ABBREVIATIONS = {
  'Europe/London': ['GMT', 'BST'],
  'America/New_York': ['EST', 'EDT'],
  'America/Miami': ['EST', 'EDT'],
  'America/Chicago': ['CST', 'CDT'],
  'America/Toronto': ['EST', 'EDT'],
  'Europe/Zurich': ['CET', 'CEST'],
  'Europe/Vienna': ['CET', 'CEST'],
  'Europe/Stockholm': ['CET', 'CEST'],
  'Europe/Brussels': ['CET', 'CEST'],
  'Europe/Warsaw': ['CET', 'CEST'],
  'Europe/Prague': ['CET', 'CEST'],
  'Europe/Budapest': ['CET', 'CEST'],
  'Europe/Lisbon': ['WET', 'WEST'],
  'Europe/Athens': ['EET', 'EEST'],
  'Pacific/Auckland': ['NZST', 'NZDT'],
  'Australia/Melbourne': ['AEST', 'AEDT'],
  'Africa/Cairo': ['EET', 'EEST'],
  'Australia/Sydney': ['AEST', 'AEDT'],
  'Asia/Dubai': ['GST', 'GST'],
  'Asia/Kolkata': ['IST', 'IST'],
};

function formatOffset(minutes) {
  const sign = minutes >= 0 ? '+' : '−';
  const absolute = Math.abs(minutes);
  const hours = Math.floor(absolute / 60);
  const remainder = absolute % 60;
  return `UTC${sign}${hours}${remainder ? `:${String(remainder).padStart(2, '0')}` : ''}`;
}

function zoneLabel(timeZone, date, offset, standardOffset, daylightOffset) {
  const labels = ZONE_ABBREVIATIONS[timeZone];
  // Only use the hardcoded pair when the zone still alternates between the
  // two offsets. A zone that has stopped switching (e.g. America/Vancouver
  // staying on UTC-7 under current rules) must fall through to Intl, which
  // reports the abbreviation actually in effect.
  if (labels && standardOffset !== daylightOffset) {
    return labels[offset === daylightOffset ? 1 : 0];
  }
  if (labels && labels[0] === labels[1]) return labels[0];
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'short',
  }).formatToParts(date);
  return parts.find(part => part.type === 'timeZoneName')?.value || formatOffset(offset);
}

const zoneFactsCache = new Map();

export function getZoneFacts(timeZone, date = new Date()) {
  const cacheKey = `${timeZone}|${date.toISOString().slice(0, 10)}`;
  const cached = zoneFactsCache.get(cacheKey);
  if (cached) return cached;

  // Sample the coming year rather than January/July of the calendar year.
  // A zone whose rules changed mid-year (America/Vancouver staying on
  // UTC-7 from March 2026, Africa/Casablanca on UTC+0 from September 2026
  // in current tzdata) then reports its current behaviour instead of the
  // pattern it followed earlier in the year.
  let standardOffset = Infinity;
  let daylightOffset = -Infinity;
  let standardDate = date;
  let daylightDate = date;
  for (let step = 0; step <= 26; step++) {
    const sample = new Date(date.getTime() + step * 14 * 24 * 60 * 60 * 1000);
    const offset = zoneOffsetMinutes(timeZone, sample.getTime());
    if (offset < standardOffset) { standardOffset = offset; standardDate = sample; }
    if (offset > daylightOffset) { daylightOffset = offset; daylightDate = sample; }
  }
  const observesDst = standardOffset !== daylightOffset;
  const currentOffset = zoneOffsetMinutes(timeZone, date.getTime());

  const facts = {
    currentOffset,
    currentLabel: formatOffset(currentOffset),
    standardOffset,
    standardLabel: formatOffset(standardOffset),
    daylightOffset,
    daylightLabel: formatOffset(daylightOffset),
    standardName: zoneLabel(timeZone, standardDate, standardOffset, standardOffset, daylightOffset),
    daylightName: zoneLabel(timeZone, daylightDate, daylightOffset, standardOffset, daylightOffset),
    currentName: zoneLabel(timeZone, date, currentOffset, standardOffset, daylightOffset),
    observesDst,
  };
  zoneFactsCache.set(cacheKey, facts);
  return facts;
}

export function getZoneGapRange(timeZoneA, timeZoneB, year = new Date().getUTCFullYear()) {
  const gaps = new Set();
  for (let week = 0; week < 52; week++) {
    const date = new Date(Date.UTC(year, 0, 1 + week * 7, 12));
    const gap = zoneOffsetMinutes(timeZoneA, date.getTime()) - zoneOffsetMinutes(timeZoneB, date.getTime());
    gaps.add(gap);
  }
  return [...gaps].sort((a, b) => a - b);
}

export function formatDuration(minutes) {
  const absolute = Math.abs(minutes);
  const hours = Math.floor(absolute / 60);
  const remainder = absolute % 60;
  return [
    hours ? `${hours} ${hours === 1 ? 'hour' : 'hours'}` : '',
    remainder ? `${remainder} minutes` : '',
  ].filter(Boolean).join(' ') || '0 hours';
}

export function formatGapRange(timeZoneA, timeZoneB, year) {
  const gaps = getZoneGapRange(timeZoneA, timeZoneB, year);
  return gaps.map(gap => {
    const direction = gap === 0 ? 'same time' : `${formatDuration(gap)} ${gap > 0 ? 'ahead' : 'behind'}`;
    return direction;
  });
}

export function getStableGap(timeZoneA, timeZoneB, year = new Date().getUTCFullYear()) {
  const january = new Date(Date.UTC(year, 0, 15, 12));
  const july = new Date(Date.UTC(year, 6, 15, 12));
  const januaryGap = zoneOffsetMinutes(timeZoneA, january.getTime()) - zoneOffsetMinutes(timeZoneB, january.getTime());
  const julyGap = zoneOffsetMinutes(timeZoneA, july.getTime()) - zoneOffsetMinutes(timeZoneB, july.getTime());
  if (januaryGap !== julyGap) return null;
  // When no explicit year is being described, the gap in effect now must
  // also match; otherwise a mid-year rule change (e.g. Vancouver-Toronto
  // in late 2026) would yield a stale "year-round" claim.
  if (year === new Date().getUTCFullYear()) {
    const now = Date.now();
    const currentGap = zoneOffsetMinutes(timeZoneA, now) - zoneOffsetMinutes(timeZoneB, now);
    if (currentGap !== januaryGap) return null;
  }
  return januaryGap;
}

export function formatGap(timeZoneA, timeZoneB, year) {
  const stableGap = getStableGap(timeZoneA, timeZoneB, year);
  if (stableGap !== null) {
    const direction = stableGap === 0
      ? 'same time'
      : `${formatDuration(Math.abs(stableGap))} ${stableGap > 0 ? 'ahead' : 'behind'}`;
    return getZoneGapRange(timeZoneA, timeZoneB, year).length === 1
      ? `${direction} (year-round)`
      : `${direction} (year-round except transition weeks)`;
  }
  return formatGapRange(timeZoneA, timeZoneB, year).join(' / ');
}

export function formatGapSentence(timeZoneA, timeZoneB, nameA, nameB, year) {
  const stableGap = getStableGap(timeZoneA, timeZoneB, year);
  if (stableGap !== null) {
    if (stableGap === 0 && getZoneGapRange(timeZoneA, timeZoneB, year).length === 1) {
      return `${nameA} and ${nameB} have the same local time year-round.`;
    }
    const direction = stableGap === 0
      ? 'at the same local time as'
      : `${formatDuration(Math.abs(stableGap))} ${stableGap > 0 ? 'ahead of' : 'behind'}`;
    const constantGap = getZoneGapRange(timeZoneA, timeZoneB, year).length === 1;
    return constantGap
      ? `${nameA} is ${direction} ${nameB} year-round.`
      : `${nameA} is ${direction} ${nameB} year-round except during DST transition weeks.`;
  }
  const gapValues = getZoneGapRange(timeZoneA, timeZoneB, year);
  const gaps = gapValues.map(gap =>
    gap === 0 ? 'the same time as' : `${formatDuration(gap)} ${gap > 0 ? 'ahead of' : 'behind'}`);
  if (gaps.length === 1) {
    return `${nameA} is ${gaps[0]} ${nameB} year-round.`;
  }
  // Same direction all year: state it once ("4 hours 30 minutes or
  // 5 hours 30 minutes ahead of X") instead of repeating it per value.
  if (gapValues.every(gap => gap > 0) || gapValues.every(gap => gap < 0)) {
    const direction = gapValues[0] > 0 ? 'ahead of' : 'behind';
    const durations = gapValues.map(gap => formatDuration(gap)).join(' or ');
    return `${nameA} is ${durations} ${direction} ${nameB}, depending on the DST season.`;
  }
  return `${nameA} is ${gaps.join(' or ')} ${nameB}, depending on the DST season.`;
}

export { formatOffset };
