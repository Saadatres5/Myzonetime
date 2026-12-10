export function isISODate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function getLocalHourForUtcDate(utcHour, timezone, date) {
  if (!Number.isInteger(utcHour) || utcHour < 0 || utcHour > 23) {
    throw new RangeError('UTC hour must be an integer from 0 to 23.');
  }
  if (!isISODate(date)) {
    throw new RangeError('Date must be a valid ISO calendar date.');
  }

  const instant = new Date(`${date}T${String(utcHour).padStart(2, '0')}:00:00Z`);
  const hour = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    hour: 'numeric',
    hour12: false,
  }).formatToParts(instant).find(part => part.type === 'hour');

  if (!hour) throw new RangeError(`Unable to resolve local time for ${timezone}.`);
  return Number(hour.value) % 24;
}
