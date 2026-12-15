import { wallToInstant, todayInZone } from './wallTime.js';

export function getCallWindow(targetTimezone, visitorTimezone, now = new Date(), startTime = '09:00', endTime = '18:00') {
  const date = todayInZone(targetTimezone, now);
  const start = wallToInstant(targetTimezone, date, startTime);
  const end = wallToInstant(targetTimezone, date, endTime);
  if (!start || !end) throw new RangeError(`Unable to calculate call window for ${targetTimezone}`);

  const format = new Intl.DateTimeFormat('en-US', {
    timeZone: visitorTimezone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  const formatDate = new Intl.DateTimeFormat('en-US', {
    timeZone: visitorTimezone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const startDate = formatDate.format(start);
  const endDate = formatDate.format(end);
  const nextDay = startDate !== endDate;

  return {
    start: format.format(start),
    end: format.format(end),
    startDate,
    endDate,
    nextDay,
    label: `${format.format(start)}${nextDay ? ` (${startDate})` : ''}–${format.format(end)}${nextDay ? ` (${endDate})` : ''}`,
  };
}
