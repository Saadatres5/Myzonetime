/**
 * timeTools.js — agent-facing time tools, shared by:
 *   • the browser (WebMCP: navigator.modelContext.registerTool)  → src/webmcp.js
 *   • the server  (MCP endpoint POST /mcp + server card)         → server.js
 *
 * Pure JavaScript on top of Intl (IANA time zone database, DST-aware). No dependencies,
 * no network calls, no side effects, so it runs unchanged in Node and in the browser.
 */

// Common city / country names → IANA zone. Anything not listed here is looked up by
// matching the last segment of an IANA name (e.g. "Kolkata", "Sao Paulo").
const ALIASES = {
  'utc': 'UTC', 'gmt': 'UTC', 'zulu': 'UTC',
  'dubai': 'Asia/Dubai', 'uae': 'Asia/Dubai', 'abu dhabi': 'Asia/Dubai', 'sharjah': 'Asia/Dubai',
  'london': 'Europe/London', 'uk': 'Europe/London', 'united kingdom': 'Europe/London',
  'new york': 'America/New_York', 'nyc': 'America/New_York', 'washington': 'America/New_York',
  'boston': 'America/New_York', 'miami': 'America/New_York', 'toronto': 'America/Toronto',
  'los angeles': 'America/Los_Angeles', 'san francisco': 'America/Los_Angeles', 'seattle': 'America/Los_Angeles',
  'las vegas': 'America/Los_Angeles', 'chicago': 'America/Chicago', 'houston': 'America/Chicago',
  'dallas': 'America/Chicago', 'denver': 'America/Denver', 'mexico city': 'America/Mexico_City',
  'vancouver': 'America/Vancouver', 'sao paulo': 'America/Sao_Paulo', 'brazil': 'America/Sao_Paulo',
  'buenos aires': 'America/Argentina/Buenos_Aires',
  'paris': 'Europe/Paris', 'france': 'Europe/Paris', 'berlin': 'Europe/Berlin', 'germany': 'Europe/Berlin',
  'madrid': 'Europe/Madrid', 'spain': 'Europe/Madrid', 'rome': 'Europe/Rome', 'italy': 'Europe/Rome',
  'amsterdam': 'Europe/Amsterdam', 'zurich': 'Europe/Zurich', 'moscow': 'Europe/Moscow', 'russia': 'Europe/Moscow',
  'istanbul': 'Europe/Istanbul', 'turkey': 'Europe/Istanbul', 'athens': 'Europe/Athens',
  'cairo': 'Africa/Cairo', 'egypt': 'Africa/Cairo', 'johannesburg': 'Africa/Johannesburg', 'south africa': 'Africa/Johannesburg',
  'lagos': 'Africa/Lagos', 'nigeria': 'Africa/Lagos', 'nairobi': 'Africa/Nairobi', 'casablanca': 'Africa/Casablanca',
  'riyadh': 'Asia/Riyadh', 'saudi arabia': 'Asia/Riyadh', 'doha': 'Asia/Qatar', 'qatar': 'Asia/Qatar',
  'kuwait': 'Asia/Kuwait', 'kuwait city': 'Asia/Kuwait', 'muscat': 'Asia/Muscat', 'oman': 'Asia/Muscat',
  'baghdad': 'Asia/Baghdad', 'tehran': 'Asia/Tehran', 'iran': 'Asia/Tehran',
  'karachi': 'Asia/Karachi', 'pakistan': 'Asia/Karachi', 'lahore': 'Asia/Karachi', 'islamabad': 'Asia/Karachi',
  'india': 'Asia/Kolkata', 'ist': 'Asia/Kolkata', 'mumbai': 'Asia/Kolkata', 'delhi': 'Asia/Kolkata',
  'new delhi': 'Asia/Kolkata', 'bangalore': 'Asia/Kolkata', 'bengaluru': 'Asia/Kolkata', 'kolkata': 'Asia/Kolkata',
  'chennai': 'Asia/Kolkata', 'hyderabad': 'Asia/Kolkata', 'dhaka': 'Asia/Dhaka', 'bangladesh': 'Asia/Dhaka',
  'colombo': 'Asia/Colombo', 'kathmandu': 'Asia/Kathmandu', 'nepal': 'Asia/Kathmandu',
  'bangkok': 'Asia/Bangkok', 'thailand': 'Asia/Bangkok', 'jakarta': 'Asia/Jakarta', 'indonesia': 'Asia/Jakarta',
  'singapore': 'Asia/Singapore', 'kuala lumpur': 'Asia/Kuala_Lumpur', 'malaysia': 'Asia/Kuala_Lumpur',
  'manila': 'Asia/Manila', 'philippines': 'Asia/Manila', 'hong kong': 'Asia/Hong_Kong',
  'beijing': 'Asia/Shanghai', 'shanghai': 'Asia/Shanghai', 'china': 'Asia/Shanghai',
  'taipei': 'Asia/Taipei', 'seoul': 'Asia/Seoul', 'south korea': 'Asia/Seoul',
  'tokyo': 'Asia/Tokyo', 'japan': 'Asia/Tokyo',
  'sydney': 'Australia/Sydney', 'melbourne': 'Australia/Melbourne', 'brisbane': 'Australia/Brisbane',
  'perth': 'Australia/Perth', 'australia': 'Australia/Sydney', 'auckland': 'Pacific/Auckland',
  'new zealand': 'Pacific/Auckland', 'honolulu': 'Pacific/Honolulu', 'hawaii': 'Pacific/Honolulu',
};

let _zoneIndex = null;
function zoneIndex() {
  if (_zoneIndex) return _zoneIndex;
  _zoneIndex = new Map();
  try {
    for (const z of Intl.supportedValuesOf('timeZone')) {
      _zoneIndex.set(z.toLowerCase(), z);
      const last = z.split('/').pop().replace(/_/g, ' ').toLowerCase();
      if (!_zoneIndex.has(last)) _zoneIndex.set(last, z);
    }
  } catch { /* older runtimes: aliases only */ }
  return _zoneIndex;
}

/** Resolve a city / country / IANA name to a valid IANA zone, or null. */
export function resolveZone(input) {
  if (typeof input !== 'string') return null;
  const key = input.trim().toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ');
  if (!key) return null;
  const candidates = [
    ALIASES[key],
    zoneIndex().get(input.trim().toLowerCase()),
    zoneIndex().get(key),
    input.trim(),
  ];
  for (const c of candidates) {
    if (!c) continue;
    try { new Intl.DateTimeFormat('en-US', { timeZone: c }); return c === 'utc' ? 'UTC' : c; } catch { /* next */ }
  }
  return null;
}

const pad = (n) => String(n).padStart(2, '0');

function parts(zone, ms) {
  const f = new Intl.DateTimeFormat('en-US', {
    timeZone: zone, hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
  const o = {};
  for (const p of f.formatToParts(new Date(ms))) if (p.type !== 'literal') o[p.type] = Number(p.value);
  return o;
}

/** UTC offset of `zone` at instant `ms`, in minutes (e.g. +330 for India). */
export function offsetMinutes(zone, ms) {
  const p = parts(zone, ms);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return Math.round((asUtc - Math.floor(ms / 1000) * 1000) / 60000);
}

function offsetLabel(min) {
  const sign = min < 0 ? '-' : '+';
  const a = Math.abs(min);
  const h = Math.floor(a / 60), m = a % 60;
  return `UTC${sign}${h}${m ? ':' + pad(m) : ''}`;
}

function wallToInstant(zone, y, mo, d, h, mi) {
  const guess = Date.UTC(y, mo - 1, d, h, mi, 0);
  const o1 = offsetMinutes(zone, guess);
  let t = guess - o1 * 60000;
  const o2 = offsetMinutes(zone, t);
  if (o2 !== o1) t = guess - o2 * 60000;
  return t;
}

function fmt(zone, ms) {
  const p = parts(zone, ms);
  const off = offsetMinutes(zone, ms);
  return {
    zone,
    local_time: `${p.year}-${pad(p.month)}-${pad(p.day)} ${pad(p.hour)}:${pad(p.minute)}:${pad(p.second)}`,
    utc_offset: offsetLabel(off),
    utc_offset_minutes: off,
    weekday: new Intl.DateTimeFormat('en-US', { timeZone: zone, weekday: 'long' }).format(new Date(ms)),
  };
}

function parseWall(text, zone, nowMs) {
  const s = String(text || '').trim();
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{1,2}):(\d{2})$/);
  if (m) return { y: +m[1], mo: +m[2], d: +m[3], h: +m[4], mi: +m[5] };
  m = s.match(/^(\d{1,2}):(\d{2})\s*([AaPp][Mm])?$/);
  if (m) {
    let h = +m[1];
    if (m[3]) { const pm = m[3].toLowerCase() === 'pm'; if (h === 12) h = pm ? 12 : 0; else if (pm) h += 12; }
    const t = parts(zone, nowMs);
    return { y: t.year, mo: t.month, d: t.day, h, mi: +m[2] };
  }
  return null;
}

class ToolError extends Error {}

function needZone(value, label) {
  const z = resolveZone(value);
  if (!z) throw new ToolError(`Unknown ${label} "${value}". Use a city name (e.g. "Dubai") or an IANA zone (e.g. "Asia/Dubai").`);
  return z;
}

const TOOL_IMPL = {
  get_current_time({ timezone }) {
    const zone = needZone(timezone, 'timezone');
    return fmt(zone, Date.now());
  },

  convert_time({ time, from_timezone, to_timezone }) {
    const from = needZone(from_timezone, 'from_timezone');
    const to = needZone(to_timezone, 'to_timezone');
    const w = parseWall(time, from, Date.now());
    if (!w || w.h > 23 || w.mi > 59 || w.mo < 1 || w.mo > 12 || w.d < 1 || w.d > 31)
      throw new ToolError('time must look like "14:30", "2:30 PM" or "2026-03-15 14:30" (24-hour, in the from_timezone).');
    const ms = wallToInstant(from, w.y, w.mo, w.d, w.h, w.mi);
    return { input: fmt(from, ms), result: fmt(to, ms), note: 'Daylight saving time is applied for the date used.' };
  },

  time_difference({ from_timezone, to_timezone }) {
    const a = needZone(from_timezone, 'from_timezone');
    const b = needZone(to_timezone, 'to_timezone');
    const now = Date.now();
    const diff = offsetMinutes(b, now) - offsetMinutes(a, now);
    const abs = Math.abs(diff), h = Math.floor(abs / 60), m = abs % 60;
    const span = `${h} hour${h === 1 ? '' : 's'}${m ? ` ${m} minutes` : ''}`;
    return {
      from: fmt(a, now),
      to: fmt(b, now),
      difference_minutes: diff,
      summary: diff === 0 ? `${b} and ${a} are on the same time right now.`
        : `${b} is ${span} ${diff > 0 ? 'ahead of' : 'behind'} ${a} right now.`,
      note: 'The gap can change by an hour when either place starts or ends daylight saving time.',
    };
  },
};

const zoneProp = (desc) => ({ type: 'string', description: desc });

/** Tool definitions (MCP / WebMCP shape): name, description, inputSchema, annotations. */
export const TOOL_DEFS = [
  {
    name: 'get_current_time',
    description: 'Get the current local date and time in a city or IANA time zone, with its UTC offset (daylight-saving aware).',
    inputSchema: {
      type: 'object',
      properties: { timezone: zoneProp('City or country (e.g. "Dubai", "India") or IANA zone (e.g. "Asia/Dubai").') },
      required: ['timezone'],
    },
  },
  {
    name: 'convert_time',
    description: 'Convert a clock time from one city / time zone to another, applying daylight saving rules for that date.',
    inputSchema: {
      type: 'object',
      properties: {
        time: { type: 'string', description: 'Time to convert, in from_timezone: "14:30", "2:30 PM" (today) or "2026-03-15 14:30".' },
        from_timezone: zoneProp('Source city or IANA zone, e.g. "New York".'),
        to_timezone: zoneProp('Target city or IANA zone, e.g. "Dubai".'),
      },
      required: ['time', 'from_timezone', 'to_timezone'],
    },
  },
  {
    name: 'time_difference',
    description: 'Get the current time difference in hours between two cities or time zones.',
    inputSchema: {
      type: 'object',
      properties: {
        from_timezone: zoneProp('First city or IANA zone, e.g. "London".'),
        to_timezone: zoneProp('Second city or IANA zone, e.g. "Dubai".'),
      },
      required: ['from_timezone', 'to_timezone'],
    },
  },
].map((t) => ({
  ...t,
  annotations: {
    readOnlyHint: true,
    destructiveHint: false,
    // convert_time is a pure function of its arguments; the other two
    // read the current time, so repeating them gives a different result.
    idempotentHint: t.name === 'convert_time',
    openWorldHint: false,
  },
}));

/** Run a tool. Returns MCP-style { content:[{type:'text',text}], isError? }. Never throws. */
export function runTool(name, args) {
  const impl = TOOL_IMPL[name];
  if (!impl) return { isError: true, content: [{ type: 'text', text: `Unknown tool "${name}".` }] };
  try {
    const out = impl(args && typeof args === 'object' ? args : {});
    return { content: [{ type: 'text', text: JSON.stringify(out, null, 2) }] };
  } catch (e) {
    const msg = e instanceof ToolError ? e.message : 'Could not complete that request.';
    return { isError: true, content: [{ type: 'text', text: msg }] };
  }
}
