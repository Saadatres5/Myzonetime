import { getLocalHourForUtcDate, isISODate } from './timeZoneHour.js';

const SLOT_STEP_MINUTES = 15;
export const MAX_MEETING_CITIES = 10;
export const DEFAULT_MEETING_WORK_HOURS = { start: 9, end: 17 };
const partsFormatters = new Map();
const displayFormatters = new Map();

export function getMeetingHourStatus(localHour, startHour, endHour) {
  if (endHour <= startHour) return 'invalid';
  if (localHour >= startHour && localHour < endHour) return 'work';
  const hoursBeforeStart = (startHour - localHour + 24) % 24;
  const hoursAfterEnd = (localHour - endHour + 24) % 24;
  if ((hoursBeforeStart > 0 && hoursBeforeStart <= 2) || hoursAfterEnd < 3) return 'near';
  return 'off';
}

export function rankMeetingHours({ cities, date, workHours = {} }) {
  if (!Array.isArray(cities) || cities.length < 2 || cities.length > MAX_MEETING_CITIES) {
    throw new RangeError(`Choose between 2 and ${MAX_MEETING_CITIES} cities.`);
  }
  if (!isISODate(date)) {
    throw new RangeError('Meeting date must be a valid ISO calendar date.');
  }

  const zones = cities.map(city => {
    if (!city?.id || !city?.name || !city?.timezone) {
      throw new TypeError('Every city must have an id, name, and IANA time zone.');
    }
    return { ...city, hours: getWorkHours(workHours, city.id) };
  });

  return Array.from({ length: 24 }, (_, hour) => {
    const score = { hour, redCells: 0, yellowCells: 0 };
    for (const city of zones) {
      const localHour = getLocalHourForUtcDate(hour, city.timezone, date);
      const status = getMeetingHourStatus(localHour, city.hours.start, city.hours.end);
      if (status === 'off') score.redCells += 1;
      if (status === 'near') score.yellowCells += 1;
    }
    return score;
  }).sort((a, b) =>
    a.redCells - b.redCells ||
    a.yellowCells - b.yellowCells ||
    a.hour - b.hour
  );
}

function localParts(timeZone, instant) {
  let formatter = partsFormatters.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short',
    });
    partsFormatters.set(timeZone, formatter);
  }
  const parts = Object.fromEntries(
    formatter.formatToParts(instant)
      .filter(part => part.type !== 'literal')
      .map(part => [part.type, part.value])
  );
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    hour: Number(parts.hour) % 24,
    minute: Number(parts.minute),
    zoneName: parts.timeZoneName,
  };
}

function getWorkHours(workHours, cityId) {
  const hours = workHours?.[cityId] || DEFAULT_MEETING_WORK_HOURS;
  if (
    !Number.isInteger(hours.start) || hours.start < 0 || hours.start > 23 ||
    !Number.isInteger(hours.end) || hours.end <= hours.start || hours.end > 24
  ) {
    throw new RangeError(`Invalid work hours for ${cityId}.`);
  }
  return hours;
}

function formatLocalTime(timeZone, instant) {
  let formatter = displayFormatters.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
    displayFormatters.set(timeZone, formatter);
  }
  return formatter.format(instant);
}

export function buildMeetingCandidates({ cities, date, durationMinutes = 60, workHours = {} }) {
  if (!Array.isArray(cities) || cities.length < 2 || cities.length > MAX_MEETING_CITIES) {
    throw new RangeError(`Choose between 2 and ${MAX_MEETING_CITIES} cities.`);
  }
  if (!isISODate(date)) {
    throw new RangeError('Meeting date must be a valid ISO calendar date.');
  }
  if (
    !Number.isInteger(durationMinutes) ||
    durationMinutes < SLOT_STEP_MINUTES ||
    durationMinutes > 480 ||
    durationMinutes % SLOT_STEP_MINUTES !== 0
  ) {
    throw new RangeError('Meeting duration must be 15 to 480 minutes in 15-minute increments.');
  }

  const zones = cities.map(city => {
    if (!city?.id || !city?.name || !city?.timezone) {
      throw new TypeError('Every city must have an id, name, and IANA time zone.');
    }
    const hours = getWorkHours(workHours, city.id);
    try {
      new Intl.DateTimeFormat('en-US', { timeZone: city.timezone });
    } catch {
      throw new RangeError(`Invalid time zone for ${city.name}.`);
    }
    return { ...city, hours };
  });

  const [year, month, day] = date.split('-').map(Number);
  const dateStart = Date.UTC(year, month - 1, day);
  const candidates = [];

  for (let minutes = 0; minutes + durationMinutes <= 24 * 60; minutes += SLOT_STEP_MINUTES) {
    const start = dateStart + minutes * 60_000;
    const end = start + durationMinutes * 60_000;
    const participantTimes = zones.map(city => {
      const localStart = localParts(city.timezone, new Date(start));
      const localEnd = localParts(city.timezone, new Date(end));
      const startMinute = localStart.hour * 60 + localStart.minute;
      const endMinute = localEnd.hour * 60 + localEnd.minute;
      const withinWorkHours =
        localStart.date === localEnd.date &&
        startMinute >= city.hours.start * 60 &&
        endMinute <= city.hours.end * 60;

      return {
        city: city.name,
        withinWorkHours,
        time: `${formatLocalTime(city.timezone, new Date(start))} ${localStart.zoneName}`,
      };
    });

    if (participantTimes.every(participant => participant.withinWorkHours)) {
      const instant = new Date(start);
      candidates.push({
        id: `slot-${start}`,
        utc: `${instant.toISOString().slice(0, 16).replace('T', ' ')} UTC`,
        localTimes: participantTimes.map(({ city, time }) => ({ city, time })),
      });
    }
  }

  return candidates;
}
