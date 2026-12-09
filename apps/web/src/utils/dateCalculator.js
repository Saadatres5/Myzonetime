const DAY_MS = 24 * 60 * 60 * 1000;

function parseDateValue(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const timestamp = Date.UTC(year, month - 1, day);
  const date = new Date(timestamp);
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    return null;
  }
  return timestamp;
}

export function toDateInputValue(date) {
  const pad = (value) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function calculateDateRange(startValue, endValue) {
  const start = parseDateValue(startValue);
  const end = parseDateValue(endValue);

  if (start === null || end === null) {
    return { error: 'Enter valid start and end dates' };
  }
  if (end < start) {
    return { error: 'End date must be on or after start date' };
  }

  const totalDays = Math.floor((end - start) / DAY_MS) + 1;
  let businessDays = 0;
  for (let timestamp = start; timestamp <= end; timestamp += DAY_MS) {
    const weekday = new Date(timestamp).getUTCDay();
    if (weekday !== 0 && weekday !== 6) businessDays++;
  }

  return {
    totalDays,
    weeks: Math.floor(totalDays / 7),
    remainingDays: totalDays % 7,
    businessDays,
  };
}
