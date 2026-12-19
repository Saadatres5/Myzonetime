// Offset-band data for the interactive time zone map.
// Bands are fixed UTC offsets (not political boundaries); example places
// may move to a neighbouring band during daylight saving time.
export const MAP_BANDS = [
  [-12,'Baker Island'],[-11,'Pago Pago'],[-10,'Honolulu'],[-9,'Anchorage'],
  [-8,'Los Angeles'],[-7,'Denver'],[-6,'Chicago'],[-5,'New York'],
  [-4,'Santiago'],[-3,'São Paulo'],[-2,'South Georgia'],[-1,'Azores'],
  [0,'London'],[1,'Paris'],[2,'Cairo'],[3,'Moscow / Doha'],[4,'Dubai'],
  [5,'Karachi'],[6,'Dhaka'],[7,'Bangkok'],[8,'Singapore / Beijing'],
  [9,'Tokyo / Seoul'],[10,'Sydney (standard)'],[11,'Nouméa'],
  [12,'Auckland (standard)'],[13,'Apia'],[14,'Kiritimati'],
].map(([offset, example]) => ({ offset, example }));

export const FRACTIONAL_ZONES = [
  { offset: -3.5, label: 'UTC−3:30', example: 'St. John’s (standard)' },
  { offset: 3.5, label: 'UTC+3:30', example: 'Tehran' },
  { offset: 4.5, label: 'UTC+4:30', example: 'Kabul' },
  { offset: 5.5, label: 'UTC+5:30', example: 'India (IST)' },
  { offset: 5.75, label: 'UTC+5:45', example: 'Nepal' },
  { offset: 6.5, label: 'UTC+6:30', example: 'Yangon' },
  { offset: 8.75, label: 'UTC+8:45', example: 'Eucla' },
  { offset: 9.5, label: 'UTC+9:30', example: 'Adelaide (standard)' },
  { offset: 10.5, label: 'UTC+10:30', example: 'Lord Howe (standard)' },
  { offset: 12.75, label: 'UTC+12:45', example: 'Chatham Islands (standard)' },
];

export function offsetLabel(offset) {
  if (offset === 0) return 'UTC±0';
  const sign = offset > 0 ? '+' : '−';
  const abs = Math.abs(offset);
  const h = Math.floor(abs);
  const m = Math.round((abs - h) * 60);
  return m ? `UTC${sign}${h}:${String(m).padStart(2, '0')}` : `UTC${sign}${h}`;
}

// Live clock for a fixed offset. Returns null without an instant so
// prerendered HTML never freezes a server time.
export function timeAtOffset(instant, offset) {
  if (!instant) return null;
  const shifted = new Date(instant.getTime() + offset * 3600000);
  return shifted.toLocaleTimeString('en-US', {
    timeZone: 'UTC', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true,
  });
}

export function dateAtOffset(instant, offset) {
  if (!instant) return null;
  const shifted = new Date(instant.getTime() + offset * 3600000);
  return shifted.toLocaleDateString('en-US', {
    timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  });
}
