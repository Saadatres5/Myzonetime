import { zoneOffsetMinutes } from './wallTime.js';

const ZONE_ABBREVIATIONS = {
  'Europe/London': ['GMT', 'BST'],
  'America/New_York': ['EST', 'EDT'],
  'America/Miami': ['EST', 'EDT'],
  'America/Chicago': ['CST', 'CDT'],
  'America/Toronto': ['EST', 'EDT'],
  'America/Vancouver': ['PST', 'PDT'],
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

function zoneLabel(timeZone, date) {
  const labels = ZONE_ABBREVIATIONS[timeZone];
  if (labels) {
    const year = date.getUTCFullYear();
    const january = zoneOffsetMinutes(timeZone, Date.UTC(year, 0, 15, 12));
    const july = zoneOffsetMinutes(timeZone, Date.UTC(year, 6, 15, 12));
    const current = zoneOffsetMinutes(timeZone, date.getTime());
    return labels[january !== july && current !== january ? 1 : 0];
  }
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'short',
  }).formatToParts(date);
  return parts.find(part => part.type === 'timeZoneName')?.value || formatOffset(zoneOffsetMinutes(timeZone, date.getTime()));
}

export function getZoneFacts(timeZone, date = new Date()) {
  const year = date.getUTCFullYear();
  const standardDate = new Date(Date.UTC(year, 0, 15, 12));
  const daylightDate = new Date(Date.UTC(year, 6, 15, 12));
  const standardOffset = zoneOffsetMinutes(timeZone, standardDate.getTime());
  const daylightOffset = zoneOffsetMinutes(timeZone, daylightDate.getTime());
  const observesDst = standardOffset !== daylightOffset;
  const currentOffset = zoneOffsetMinutes(timeZone, date.getTime());

  return {
    currentOffset,
    currentLabel: formatOffset(currentOffset),
    standardOffset,
    standardLabel: formatOffset(standardOffset),
    daylightOffset,
    daylightLabel: formatOffset(daylightOffset),
    standardName: zoneLabel(timeZone, standardDate),
    daylightName: zoneLabel(timeZone, daylightDate),
    currentName: zoneLabel(timeZone, date),
    observesDst,
  };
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
  return januaryGap === julyGap ? januaryGap : null;
}

export function formatGap(timeZoneA, timeZoneB, year) {
  const stableGap = getStableGap(timeZoneA, timeZoneB, year);
  if (stableGap !== null) {
    const direction = stableGap === 0
      ? 'same time'
      : `${formatDuration(Math.abs(stableGap))} ${stableGap > 0 ? 'ahead' : 'behind'}`;
    return `${direction} (year-round except transition weeks)`;
  }
  return formatGapRange(timeZoneA, timeZoneB, year).join(' / ');
}

export function formatGapSentence(timeZoneA, timeZoneB, nameA, nameB, year) {
  const stableGap = getStableGap(timeZoneA, timeZoneB, year);
  if (stableGap !== null) {
    const direction = stableGap === 0
      ? 'same time'
      : `${formatDuration(Math.abs(stableGap))} ${stableGap > 0 ? 'ahead of' : 'behind'}`;
    const neitherObservesDst = !getZoneFacts(timeZoneA).observesDst && !getZoneFacts(timeZoneB).observesDst;
    return neitherObservesDst
      ? `${nameA} is ${direction} ${nameB} year-round.`
      : `${nameA} is ${direction} ${nameB} year-round except during DST transition weeks.`;
  }
  const gapValues = getZoneGapRange(timeZoneA, timeZoneB, year);
  const gaps = gapValues.map(gap =>
    gap === 0 ? 'the same time as' : `${formatDuration(gap)} ${gap > 0 ? 'ahead of' : 'behind'}`);
  if (gaps.length === 1) {
    return `${nameA} is ${gaps[0]} ${nameB} year-round except during DST transition weeks.`;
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
