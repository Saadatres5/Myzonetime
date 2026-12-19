/** Format a fractional 24-hour clock value as 12-hour time (12 = noon PM). */
export function formatClockHour(hour24) {
  const totalMinutes = ((Math.round(hour24 * 60) % 1440) + 1440) % 1440;
  const hour = Math.floor(totalMinutes / 60);
  const minute = totalMinutes % 60;
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return minute ? `${hour12}:${String(minute).padStart(2, '0')} ${suffix}` : `${hour12} ${suffix}`;
}

/** Meeting tip for a signed hour difference (city2 minus city1). */
export function meetingTip(diff, city1Name, city2Name) {
  if (diff === 0) return 'Business hours align perfectly. Call anytime between 9 AM and 5 PM.';
  if (Math.abs(diff) > 8) {
    return `Large time difference. Consider early morning in ${diff > 0 ? city1Name : city2Name} and late evening in ${diff > 0 ? city2Name : city1Name}.`;
  }
  if (diff > 0) {
    return `Best time to call: 9 AM in ${city1Name} is ${formatClockHour(9 + diff)} in ${city2Name}.`;
  }
  return `Best time to call: 4 PM in ${city1Name} is ${formatClockHour(16 + diff)} in ${city2Name}.`;
}
