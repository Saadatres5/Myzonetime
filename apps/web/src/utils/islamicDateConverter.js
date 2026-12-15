export function gregorianToHijri(date) {
  if (!date) return null;
  
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      calendar: 'islamic-umalqura',
      timeZone: 'Asia/Riyadh',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    
    const parts = formatter.formatToParts(date);
    
    const day = parts.find(p => p.type === 'day')?.value;
    const monthName = parts.find(p => p.type === 'month')?.value;
    // Year might contain " AH" at the end, so we extract just the number
    const yearString = parts.find(p => p.type === 'year')?.value || '';
    const year = yearString.split(' ')[0];

    return { 
      day, 
      month: monthName, 
      year, 
      monthName 
    };
  } catch (error) {
    console.error("Error converting to Hijri date:", error);
    return null;
  }
}

export function formatHijriDate(hijriDate) {
  if (!hijriDate || !hijriDate.day || !hijriDate.monthName || !hijriDate.year) {
    return '';
  }

  return `Hijri Date: ${hijriDate.day} ${hijriDate.monthName} ${hijriDate.year}`;
}

function getHijriParts(date) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    calendar: 'islamic-umalqura',
    timeZone: 'Asia/Riyadh',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const parts = formatter.formatToParts(date);
  const year = Number((parts.find(part => part.type === 'year')?.value || '').split(' ')[0]);
  const monthName = parts.find(part => part.type === 'month')?.value || '';
  const day = Number(parts.find(part => part.type === 'day')?.value || 0);
  return { year, monthName, day };
}

export function getHijriMonthSpans(hijriYear) {
  const approximateGregorianYear = hijriYear + 579;
  const start = new Date(Date.UTC(approximateGregorianYear - 2, 0, 1));
  const end = new Date(Date.UTC(approximateGregorianYear + 2, 11, 31));
  const months = new Map();

  for (let cursor = start.getTime(); cursor <= end.getTime(); cursor += 86400000) {
    const date = new Date(cursor);
    const parts = getHijriParts(date);
    if (parts.year !== hijriYear) continue;
    const key = parts.monthName;
    const existing = months.get(key);
    if (existing) existing.end = date;
    else months.set(key, { monthName: key, start: date, end: date });
  }

  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return [...months.values()]
    .sort((a, b) => a.start - b.start)
    .map(month => ({
      ...month,
      gregorianSpan: month.start.getTime() === month.end.getTime()
        ? formatter.format(month.start)
        : `${formatter.format(month.start)} – ${formatter.format(month.end)}`,
    }));
}