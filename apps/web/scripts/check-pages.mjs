#!/usr/bin/env node
/**
 * check-pages.mjs — indexing quality gate. Run after `npm run build`:
 *     npm run check:pages --prefix apps/web
 * Exits 1 on any ERROR. WARNs are advisory.
 *
 * Checks (per page, on the pre-rendered HTML in dist/):
 *   one canonical = its own URL · indexable robots · unique <title> (30-60 chars) ·
 *   unique meta description (120-155 chars) · image dimensions · exactly one <h1> · >= 250 words of body text ·
 *   JSON-LD present · >= 3 internal links out
 * Dataset checks (cities + time zones):
 *   required fields · overview >= 60 words · >= 5 FAQs · FAQ answers not duplicated across
 *   pages · every relatedCities / relatedTimezones target exists · no inbound-orphans
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const BASE = 'https://myzonetime.com';
let errors = 0, warns = 0;
const err  = (m) => { errors++; console.log('  ERROR ' + m); };
const warn = (m) => { warns++;  console.log('  WARN  ' + m); };
const words = (t) => (t.match(/\S+/g) || []).length;

// ── Dataset checks ───────────────────────────────────────────────────────────
const { CITY_SEO_DATA: C } = await import(pathToFileURL(path.join(root, 'src/data/cityPageData.js')).href);
const { TIMEZONE_DATA: T, getDefinedOffset } = await import(pathToFileURL(path.join(root, 'src/data/timezoneData.js')).href);
const { citiesData } = await import(pathToFileURL(path.join(root, 'src/data/citiesData.js')).href);
const { SUPPORTED_CITY_COUNT } = await import(pathToFileURL(path.join(root, 'src/data/cityCount.js')).href);
const { getLocalHourForUtcDate } = await import(pathToFileURL(path.join(root, 'src/utils/timeZoneHour.js')).href);
const { canonicalPairSlug, isIndexablePair, INDEXABLE_PAIRS } = await import(pathToFileURL(path.join(root, 'src/seo/timeDiffPairs.js')).href);
const { getZoneFacts, formatGap, formatGapSentence } = await import(pathToFileURL(path.join(root, 'src/lib/zoneFacts.js')).href);
const { zoneOffsetMinutes } = await import(pathToFileURL(path.join(root, 'src/lib/wallTime.js')).href);
const { getCallWindow } = await import(pathToFileURL(path.join(root, 'src/lib/callWindow.js')).href);
// ── tzdata rule-change variants ─────────────────────────────────────────────
// America/Vancouver and Africa/Casablanca changed rules in tzdata 2026e
// (Vancouver permanent UTC-7 from Mar 2026; Casablanca permanent UTC+0 from
// Sep 2026). Build hosts on older tzdata (e.g. Hostinger Node 18) compute
// the pre-change gaps, so a claim validated only against host tzdata can
// pass locally and fail in production (2026-12-16 deploy: 11 errors).
// Content therefore states gaps spanning both rule sets, and this
// validator accepts the union of both: host offset, the pre-change pattern
// (Vancouver = Los Angeles pattern; Casablanca = UTC+1 outside Ramadan,
// UTC+0 during it — both values are possible across a year), and the
// post-change fixed offset. All other zones have a single variant, so
// arithmetic errors there still fail exactly as before.
function offsetVariants(zone, ts) {
  const variants = new Set([zoneOffsetMinutes(zone, ts)]);
  if (zone === 'America/Vancouver') {
    variants.add(zoneOffsetMinutes('America/Los_Angeles', ts)); // pre-2026e PST/PDT
    variants.add(-420); // 2026e permanent UTC-7
  }
  if (zone === 'Africa/Casablanca') {
    variants.add(0);  // 2026e permanent UTC+0 (and Ramadan under old rules)
    variants.add(60); // pre-2026e UTC+1 outside Ramadan
  }
  return [...variants];
}
function gapVariantsAt(zoneA, zoneB, ts) {
  const gaps = new Set();
  for (const a of offsetVariants(zoneA, ts))
    for (const b of offsetVariants(zoneB, ts)) gaps.add(a - b);
  return [...gaps].sort((x, y) => x - y);
}
function gapRangeVariants(zoneA, zoneB, year) {
  const gaps = new Set();
  for (let week = 0; week < 52; week++)
    for (const g of gapVariantsAt(zoneA, zoneB, Date.UTC(year, 0, 1 + week * 7, 12))) gaps.add(g);
  return [...gaps].sort((x, y) => x - y);
}

const HAND_BUILT = new Set(['london','dubai','new-york','tokyo','singapore','sydney','riyadh','abu-dhabi','istanbul','oslo','bangkok','paris','kuala-lumpur']);

console.log('Dataset: supported cities and meeting planner date handling');
if (citiesData.length !== SUPPORTED_CITY_COUNT) {
  err(`supported city count is ${citiesData.length}, but public copy is set to ${SUPPORTED_CITY_COUNT}`);
}
for (const [date, hour, expected] of [
  ['2026-03-08', 6, 1],
  ['2026-03-08', 7, 3],
  ['2026-11-01', 5, 1],
  ['2026-11-01', 6, 1],
]) {
  const actual = getLocalHourForUtcDate(hour, 'America/New_York', date);
  if (actual !== expected) err(`${date} ${hour}:00 UTC mapped to ${actual}:00 in New York; expected ${expected}:00`);
}

console.log('Dataset: cities');
const inbound = {}; const faqSeen = new Map();
const note = (k, who) => { (inbound[k] ||= new Set()).add(who); };
for (const [slug, c] of Object.entries(C)) {
  for (const f of ['name','country','countryCode','region','timezone','tzName','tzAbbr','lat','lon','currency','callingCode','heroDescription','overview'])
    if (c[f] === undefined || c[f] === '') err(`${slug}: missing ${f}`);
  if (words(c.overview || '') < 60) err(`${slug}: overview < 60 words`);
  if ((c.faqs || []).length < 5) warn(`${slug}: fewer than 5 FAQs`);
  for (const f of c.faqs || []) {
    const k = f.a.trim().toLowerCase();
    if (faqSeen.has(k) && faqSeen.get(k) !== slug) warn(`${slug}: FAQ answer duplicated from ${faqSeen.get(k)}`);
    faqSeen.set(k, slug);
  }
  for (const r of c.relatedCities || []) { if (!C[r] && !HAND_BUILT.has(r)) warn(`${slug}: relatedCities → "${r}" has no page (link is hidden)`); else note(r, slug); }
  for (const r of c.relatedTimezones || []) if (!T[r]) warn(`${slug}: relatedTimezones → "${r}" has no page (link is hidden)`); else note('tz:' + r, slug);
  getZoneFacts(c.timezone);
}
console.log('Dataset: time zones');
for (const [k, t] of Object.entries(T)) {
  for (const f of ['abbr','fullName','ianaTz','description'])
    if (!t[f]) err(`tz ${k}: missing ${f}`);
  if (words(t.description || '') < 60) err(`tz ${k}: description < 60 words`);
  if ((t.faqs || []).length < 4) warn(`tz ${k}: fewer than 4 FAQs`);
  for (const f of t.faqs || []) {
    const key = f.a.trim().toLowerCase();
    if (faqSeen.has(key) && faqSeen.get(key) !== 'tz:' + k) warn(`tz ${k}: FAQ answer duplicated from ${faqSeen.get(key)}`);
    faqSeen.set(key, 'tz:' + k);
  }
  for (const r of t.relatedTimezones || []) if (!T[r]) warn(`tz ${k}: relatedTimezones → "${r}" has no page`); else note('tz:' + r, 'tz:' + k);
}
for (const slug of Object.keys(C)) if (!HAND_BUILT.has(slug) && !inbound[slug]) warn(`${slug}: no other page links to it (orphan) — add it to a relatedCities list`);
for (const k of Object.keys(T)) if (!inbound['tz:' + k]) warn(`tz ${k}: no other page links to it (orphan)`);

const bannedPhrases = [
  ['UAE 30 minutes behind India', /UAE.{0,80}30 minutes behind India/i],
  ['India never observed DST', /India (?:has )?never observed (?:daylight saving|DST)/i],
  ['UAE Sunday–Thursday workweek', /UAE.{0,80}Sunday(?:\s|–|-)Thursday/i],
  ['500+ cities', /500\+\s*cities/i],
  ['always accurate', /\balways accurate\b/i],
  ['no tracking', /\bno tracking\b/i],
];
const sourceText = JSON.stringify({ cities: C, timezones: T });
for (const [label, pattern] of bannedPhrases) {
  if (pattern.test(sourceText)) err(`banned phrase detected: ${label}`);
}


// ── Seasonal gap-claim validation ────────────────────────────────────────────
// Every "N hours ahead of/behind <city>" claim in city hero/overview/FAQ
// copy is checked against IANA offsets for the coming calendar year.
// Seasonal claims ("in winter"/"in summer"/"in January") must match that
// season's gap exactly — this is the check that would have caught the
// Berlin/Rome/Chicago/Toronto/Cairo summer errors, where the claimed value
// occurs only in DST transition weeks. "Year-round/always" claims must hold
// every week; "most of the year" claims must hold in both January and July.
// Season words are read as northern-hemisphere unless the claim is marked
// Australian/NZ (AEST/AEDT/NZST/NZDT), matching how the copy is written.
console.log('Dataset: seasonal gap claims');
{
  const refYear = new Date().getUTCFullYear() + 1;
  const nameInfo = new Map();
  for (const c of Object.values(C)) nameInfo.set(c.name, { zone: c.timezone, lat: c.lat });
  for (const [alias, zone, lat] of [
    ['Delhi', 'Asia/Kolkata', 28.6], ['India', 'Asia/Kolkata', 28.6],
    ['UAE', 'Asia/Dubai', 25.2], ['Colombia', 'America/Bogota', 4.7],
    ['Costa Rica', 'America/Costa_Rica', 9.9],
  ]) nameInfo.set(alias, { zone, lat });
  const names = [...nameInfo.keys()].sort((a, b) => b.length - a.length);
  const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const nameRe = new RegExp(`\\b(${names.map(esc).join('|')})\\b`, 'g');
  const wordNums = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20 };
  const claimRe = new RegExp(
    String.raw`(?:(\d+(?:\.\d+)?)\s*(?:to|–|-)\s*(\d+(?:\.\d+)?)\s*hours?|(\d+(?:\.\d+)?)\s*hours?(?:\s*(\d+)\s*minutes?)?|(\d+)\s*minutes?|\b(${Object.keys(wordNums).join('|')})\s+hours?)\s+(ahead of|behind|ahead)\b`,
    'gi');
  const gapAt = (a, b, month) =>
    gapVariantsAt(a, b, Date.UTC(refYear, month, 15, 12));

  for (const [slug, city] of Object.entries(C)) {
    const texts = [
      ['hero', city.heroDescription],
      ['overview', city.overview],
      ...(city.faqs || []).map(f => [f.q, f.a]),
    ];
    for (const [label, text] of texts) {
      if (!text) continue;
      const claims = [...text.matchAll(claimRe)];
      let prev = null; // { subject, object, end, sentenceStart }
      let prevEnd = 0;
      claims.forEach((m, i) => {
        const after = text.slice(m.index + m[0].length);
        if (/^\s+(?:Coordinated Universal Time|UTC)\b/.test(after)) return;
        const objectMatch = new RegExp(`^\\s+(?:the\\s+)?(${names.map(esc).join('|')})\\b`).exec(after);
        const object = objectMatch ? objectMatch[1] : null;
        const claimEnd = m.index + m[0].length + (objectMatch ? objectMatch[0].length : 0);
        const sentenceStart = Math.max(text.lastIndexOf('. ', m.index), text.lastIndexOf('; ', m.index)) + 1;
        const before = text.slice(sentenceStart, m.index);
        const nameHits = [...before.matchAll(nameRe)];
        const lastHit = nameHits[nameHits.length - 1];
        let subject = null;
        if (lastHit) {
          const between = before.slice(lastHit.index + lastHit[0].length);
          const explicitSubject = /^\s*(\([^)]*\))?\s+(is|was|stays|remains|sits)(\s+(always|exactly|normally))?\s*$/.test(between);
          if (explicitSubject) subject = lastHit[1];
        }
        if (!subject && prev && prev.sentenceStart === sentenceStart) subject = prev.subject;
        if (!subject) subject = city.name;
        const resolvedObject = object || (prev && prev.sentenceStart === sentenceStart ? prev.object : null);
        const thisPrevEnd = prevEnd;
        prev = { subject, object: resolvedObject, end: claimEnd, sentenceStart };
        prevEnd = claimEnd;
        if (!resolvedObject || resolvedObject === subject) return;
        const subj = nameInfo.get(subject);
        const obj = nameInfo.get(resolvedObject);
        if (!subj || !obj) return;

        const direction = m[7].startsWith('ahead') ? 1 : -1;
        const isRange = m[1] !== undefined;
        const claimed = isRange
          ? [Number(m[1]) * 60 * direction, Number(m[2]) * 60 * direction]
          : [((m[3] !== undefined ? Number(m[3]) * 60 + Number(m[4] || 0)
              : m[5] !== undefined ? Number(m[5])
              : wordNums[m[6].toLowerCase()] * 60)) * direction];
        const nextStart = i + 1 < claims.length ? claims[i + 1].index : text.length;
        const sentenceEnd = text.indexOf('. ', claimEnd);
        let afterSeg = text.slice(claimEnd, Math.min(nextStart, sentenceEnd === -1 ? text.length : sentenceEnd));
        afterSeg = afterSeg.replace(/\(([^)]*)\)/g, (whole, inner) =>
          /\b(AEST|AEDT|NZST|NZDT)\b/.test(inner) ? ` ${inner} ` : ' ');
        if (!/\bboth\b[^.]*\bwinter\b[^.]*\bsummer\b|\bwinter and (?:in )?summer\b/i.test(afterSeg)) {
          afterSeg = afterSeg.split(/,\s|\s+and\s+|\s+while\s+|;|—/)[0];
        }
        const beforeSeg = text.slice(i > 0 ? thisPrevEnd : sentenceStart, m.index);
        const context = `${beforeSeg} ${afterSeg}`;
        const fail = (why) => err(`${slug} (${label}): "${m[0]} ${resolvedObject}" — ${subject} vs ${resolvedObject} ${why} [${text.slice(Math.max(0, m.index - 40), claimEnd + 40)}]`);

        const range = gapRangeVariants(subj.zone, obj.zone, refYear);
        if (isRange) {
          const abs = range.map(Math.abs);
          const lo = Math.min(...claimed.map(Math.abs));
          const hi = Math.max(...claimed.map(Math.abs));
          if (lo !== Math.min(...abs) || hi !== Math.max(...abs)) {
            fail(`range ${lo / 60}-${hi / 60}h does not match IANA range ${Math.min(...abs) / 60}-${Math.max(...abs) / 60}h in ${refYear}`);
          }
          return;
        }
        const value = claimed[0];
        if (!range.includes(value)) {
          fail(`claimed ${value / 60}h is outside IANA gap range ${range.map(g => g / 60).join(', ')}h in ${refYear}`);
          return;
        }
        const southern = /\b(Australian|AEST|AEDT|NZST|NZDT)\b/.test(context);
        const seasons = [];
        // A season word before the claim only counts when it opens the
        // sentence ("In summer, Paris is ..."), not when it belonged to
        // the previous claim in the same sentence.
        const beforeSeason = thisPrevEnd <= sentenceStart ? beforeSeg : '';
        if (/\bwinter\b/i.test(afterSeg) || (seasons.length === 0 && /\bwinter\b/i.test(beforeSeason) && !/\bsummer\b/i.test(afterSeg))) seasons.push(southern ? 6 : 0);
        if (/\bsummer\b/i.test(afterSeg) || (seasons.length === 0 && /\bsummer\b/i.test(beforeSeason) && !/\bwinter\b/i.test(afterSeg))) seasons.push(southern ? 0 : 6);
        if (/\bJanuary\b/.test(afterSeg)) seasons.push(0);
        if (/\bJuly\b/.test(afterSeg)) seasons.push(6);
        for (const month of seasons) {
          const expected = gapAt(subj.zone, obj.zone, month);
          if (!expected.includes(value)) {
            fail(`claimed ${value / 60}h but IANA gap in ${month === 0 ? 'January' : 'July'} ${refYear} is ${expected.map(g => g / 60).join(' or ')}h`);
          }
        }
        const qualifierContext = `${/\b(always|year-round)\s*$/.test(beforeSeg.trimEnd()) ? 'always ' : ''}${afterSeg}`;
        if (/\b(year-round|always|throughout the year|all year)\b/i.test(qualifierContext) && range.length !== 1) {
          fail(`claimed year-round but IANA gap varies (${range.map(g => g / 60).join(', ')}h) in ${refYear}`);
        }
        if (/\bmost of the year\b/i.test(afterSeg)) {
          const jan = gapAt(subj.zone, obj.zone, 0);
          const jul = gapAt(subj.zone, obj.zone, 6);
          if (!jan.includes(value) || !jul.includes(value)) {
            fail(`claimed ${value / 60}h for most of the year but January/July ${refYear} gaps are ${jan.map(g => g / 60).join(' or ')}h/${jul.map(g => g / 60).join(' or ')}h`);
          }
        }
      });
    }
  }
}

const robotsText = fs.existsSync(path.join(dist, 'robots.txt'))
  ? fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8')
  : '';
if (/Disallow:\s*\/\*\?\*/i.test(robotsText)) err('robots.txt must not broadly disallow every query string');
for (const required of ['Disallow: /api/', 'Disallow: /embed/', 'Disallow: /health', 'Sitemap: https://myzonetime.com/sitemap.xml']) {
  if (!robotsText.includes(required)) err(`robots.txt is missing "${required}"`);
}

function parseDuration(text) {
  const hours = /(\d+)\s*(?:hours?|hrs?)/i.exec(text);
  const minutes = /(\d+)\s*minutes?/i.exec(text);
  return (Number(hours?.[1] || 0) * 60) + Number(minutes?.[1] || 0);
}

const knownPairClaims = [
  ['Dubai', 'Asia/Dubai', 'India', 'Asia/Kolkata'],
  ['New York', 'America/New_York', 'London', 'Europe/London'],
  ['London', 'Europe/London', 'New York', 'America/New_York'],
  ['Tehran', 'Asia/Tehran', 'London', 'Europe/London'],
  ['Cairo', 'Africa/Cairo', 'London', 'Europe/London'],
  ['Cairo', 'Africa/Cairo', 'Dubai', 'Asia/Dubai'],
  ['Berlin', 'Europe/Berlin', 'New York', 'America/New_York'],
  ['Rome', 'Europe/Rome', 'New York', 'America/New_York'],
  ['Paris', 'Europe/Paris', 'New York', 'America/New_York'],
  ['Oslo', 'Europe/Oslo', 'New York', 'America/New_York'],
  ['Chicago', 'America/Chicago', 'London', 'Europe/London'],
  ['Toronto', 'America/Toronto', 'London', 'Europe/London'],
  ['Auckland', 'Pacific/Auckland', 'Los Angeles', 'America/Los_Angeles'],
  ['Vancouver', 'America/Vancouver', 'Toronto', 'America/Toronto'],
  ['Tokyo', 'Asia/Tokyo', 'Vancouver', 'America/Vancouver'],
  ['Casablanca', 'Africa/Casablanca', 'Dubai', 'Asia/Dubai'],
  ['Mumbai', 'Asia/Kolkata', 'Dubai', 'Asia/Dubai'],
  ['Mumbai', 'Asia/Kolkata', 'Singapore', 'Asia/Singapore'],
];

function validatePairClaims(html, page) {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  for (const [leftName, leftZone, rightName, rightZone] of knownPairClaims) {
    const duration = `(?:\\d+\\s*(?:hours?|hrs?)(?:\\s*(?:and\\s*)?\\d+\\s*minutes?)?|\\d+\\s*minutes?)`;
    const pattern = new RegExp(`\\b${leftName}\\b(?:\\s*\\([^)]*\\))?\\s+(?:is|runs)\\s+(${duration})\\s+(ahead of|behind)\\s+${rightName}\\b`, 'gi');
    for (const match of text.matchAll(pattern)) {
      const claimedMinutes = parseDuration(match[1]) * (match[2] === 'ahead of' ? 1 : -1);
      const validRange = gapRangeVariants(leftZone, rightZone, new Date().getUTCFullYear());
      if (!validRange.includes(claimedMinutes)) {
        err(`${page}: ${leftName}/${rightName} claim ${match[1]} ${match[2]} is outside IANA gap range ${validRange.join(', ')}`);
      }

    }
  }
}

const exactFactClaims = {
  '/new-york': [
    // Table rows use explicit-subject ahead sentences (London/Paris ahead
    // of New York); the reverse New-York-behind sentences live only in
    // FAQ answers, which are not in the prerendered HTML.
    formatGapSentence('Europe/London', 'America/New_York', 'London', 'New York'),
    formatGapSentence('Europe/Paris', 'America/New_York', 'Paris', 'New York'),
  ],
  '/london': [
    formatGapSentence('Europe/London', 'America/New_York', 'London', 'New York'),
    formatGapSentence('Europe/London', 'America/Los_Angeles', 'London', 'Los Angeles'),
    formatGap('Europe/London', 'America/New_York'),
    formatGap('Europe/London', 'America/Los_Angeles'),
  ],
  '/dubai': [
    getCallWindow('Asia/Dubai', 'Asia/Kolkata').label,
  ],
  // London–Lisbon both observe DST on the same schedule: the gap is
  // constant, so the enricher must say so instead of claiming DST
  // changes the number (Batch F verification, 2026-12-19).
  '/time-difference/london-and-lisbon': [
    'both observe daylight saving time on the same schedule',
    'London and Lisbon have the same local time year-round',
    'Both cities change clocks for daylight saving time on the same schedule, so this difference stays the same all year',
  ],
  // Constant non-zero gap: year-round qualifier + same-schedule footnote.
  '/time-difference/london-and-paris': [
    'Paris is 1 hour ahead of London year-round',
    'Both cities change clocks for daylight saving time on the same schedule, so this difference stays the same all year',
  ],
  // Varying gap keeps the seasonal footnote.
  '/time-difference/new-york-and-london': [
    'this table can shift by an hour during the year',
  ],
};

const directionAssertions = {
  '/london': [
    ['London', '5 hours ahead of New York'],
  ],
  '/india-time': [
    ['Sydney', '4 hours 30 minutes ahead of India'],
    ['Sydney', '5 hours 30 minutes ahead of India'],
    ['India', 'India is 4 hours 30 minutes or 5 hours 30 minutes ahead of London'],
    ['India', 'India is 1 hour 30 minutes ahead of Dubai'],
    ['India', 'India is 9 hours 30 minutes or 10 hours 30 minutes ahead of New York'],
    ['India', 'India is 2 hours 30 minutes ahead of Doha year-round'],
    ['India', 'India is 2 hours 30 minutes behind Singapore year-round'],
    ['India', 'India is 3 hours 30 minutes behind Tokyo year-round'],
    ['Toronto', 'India is 9 hours 30 minutes ahead'],
    ['Toronto', 'India is 10 hours 30 minutes ahead'],
    ['Los Angeles', 'India is 12 hours 30 minutes ahead'],
    ['Los Angeles', 'India is 13 hours 30 minutes ahead'],
    ['India', 'India is 2 hours 30 minutes behind'],
    ['Doha', 'What is the time difference between India and Doha?'],
  ],
  '/dubai': [
    ['Mumbai', '1 hour 30 minutes ahead of Dubai'],
  ],
  '/paris': [
    ['Paris', 'Paris is 6 hours ahead of New York for most of the year'],
    ['Paris', 'It is never 7 hours'],
  ],
  '/berlin': [['Berlin', 'Berlin is 6 hours ahead of New York for most of the year']],
  '/rome': [['Rome', 'Rome is 6 hours ahead of New York for most of the year']],
  '/chicago': [['Chicago', 'Chicago is 6 hours behind London for most of the year']],
  '/toronto': [['Toronto', 'Toronto is 5 hours behind London for most of the year']],
  '/cairo': [
    ['Cairo', 'Cairo is 2 hours ahead of London in both winter'],
    ['Cairo', '1 hour behind Dubai in summer'],
  ],
  '/auckland': [['Auckland', 'Auckland is 21 hours ahead of Los Angeles in January']],
  '/vancouver': [
    ['Vancouver', 'Vancouver is 2 to 3 hours behind Toronto in winter'],
    ['Tokyo', 'Tokyo (UTC+9, no DST) is 16 to 17 hours ahead of Vancouver'],
  ],
  '/casablanca': [
    ['Casablanca', 'Casablanca is 3 to 4 hours behind Dubai'],
    ['London', 'London is 1 hour ahead of Casablanca or level with it'],
  ],
};

const bannedExactClaims = {
  '/new-york': ['+5 hrs (EST/GMT) / +4 hrs (EDT/BST)', '+6 hrs (EST/CET) / +5 hrs (EDT/CEST)'],
  '/london': ['−5 hrs (GMT/EST) / −4 hrs (BST/EDT)', '−8 hrs (GMT/PST) / −7 hrs (BST/PDT)'],
  '/dubai': ['9:30 AM to 6:30 PM'],
  '/paris': ['briefly be 5 or 7 hours', 'Use the converter above'],
  '/berlin': ['5 hours ahead in summer (CEST vs EDT)'],
  '/rome': ['Rome is 6 hours ahead of New York in winter and 5 hours ahead in summer'],
  '/chicago': ['6 hours behind London in winter and 5 hours behind in summer'],
  '/toronto': ['5 hours behind London in winter and 4 hours behind in summer'],
  '/cairo': ["Cairo's offset stays fixed", '1 hour ahead in summer (BST)'],
  '/auckland': ['20 hours ahead of Los Angeles in winter'],
  '/vancouver': ['Vancouver is 3 hours behind Toronto year-round', '17 hours ahead of Vancouver in winter'],
  '/casablanca': ['Outside Ramadan, Casablanca is 3 hours behind Dubai', 'temporarily reverting to UTC+0 during Ramadan'],
  '/time-difference/london-and-lisbon': ['Why DST Changes This Number', 'this table can shift by an hour during the year'],
  '/time-difference/london-and-paris': ['Paris is 1 hour ahead of London for most of the year', 'this table can shift by an hour during the year'],
};


// ── Contrast tokens ──────────────────────────────────────────────────────────
// Filled surfaces with white text (--btn-primary/--btn-secondary/--accent in
// every theme) must meet WCAG AA 4.5:1 against white. --primary/--secondary
// are bright text/icon tokens on dark backgrounds and are not checked here.
console.log('Contrast: filled-surface tokens vs white');
{
  const css = fs.readFileSync(path.join(root, 'src/index.css'), 'utf8');
  const lum = (h, sat, l) => {
    const f = (n) => {
      const k = (n + h / 30) % 12;
      const a = (sat / 100) * Math.min(l / 100, 1 - l / 100);
      const c = l / 100 - a * Math.max(-1, Math.min(k - 3, Math.min(9 - k, 1)));
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(0) + 0.7152 * f(8) + 0.0722 * f(4);
  };
  for (const token of ['--btn-primary', '--btn-secondary', '--accent']) {
    const values = [...css.matchAll(new RegExp(token + ':\\s*(\\d+)\\s+(\\d+)%\\s+(\\d+)%', 'g'))];
    if (values.length < 3) err(`${token}: expected a value in each theme, found ${values.length}`);
    for (const [, h, sat, l] of values) {
      const ratio = 1.05 / (lum(+h, +sat, +l) + 0.05);
      if (ratio < 4.5) err(`${token}: hsl(${h} ${sat}% ${l}%) is ${ratio.toFixed(2)}:1 vs white (< 4.5:1)`);
    }
  }
}

// ── Built-page checks ───────────────────────────────────────────────────────
console.log('Built pages');
if (!fs.existsSync(dist)) { err('dist/ not found — run npm run build first'); process.exit(1); }
const pages = [];
(function walk(d, rel) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name === 'assets' || e.name === 'server') continue;
    if (e.isDirectory()) walk(path.join(d, e.name), rel + '/' + e.name);
    else if (e.name === 'index.html') pages.push(rel || '/');
  }
})(dist, '');
const requiredPairs = [
  'riyadh-and-london',
  'london-and-kuala-lumpur',
  'nairobi-and-dubai',
  'amsterdam-and-sydney',
];
const sitemapPath = path.join(dist, 'sitemap.xml');
const sitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
for (const pair of requiredPairs) {
  const slug = canonicalPairSlug(pair);
  if (!slug || !isIndexablePair(slug)) {
    err(`time difference pair "${pair}" is not indexable`);
    continue;
  }
  const route = `/time-difference/${slug}`;
  if (!pages.includes(route)) err(`${route}: required comparison page was not prerendered`);
  if (!sitemap.includes(`${BASE}${route}`)) err(`${route}: required comparison page is missing from sitemap.xml`);
}
const titles = new Map(), descs = new Map();
const inboundLinks = new Map(pages.map(p => [p, new Set()]));
for (const p of pages) {
  const html = fs.readFileSync(path.join(dist, p === '/' ? '' : p, 'index.html'), 'utf8');
  const pageText = html.replace(/<!-- -->/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  validatePairClaims(html, p);
  for (const claim of exactFactClaims[p] || []) {
    if (!html.includes(claim)) err(`${p}: missing generated IANA fact "${claim}"`);
  }
  for (const claim of bannedExactClaims[p] || []) {
    if (html.includes(claim)) err(`${p}: stale hardcoded fact "${claim}"`);
  }
  for (const [subject, claim] of directionAssertions[p] || []) {
    if (!pageText.includes(claim)) err(`${p}: missing ${subject} direction assertion "${claim}"`);
  }
  // AdSense loader gating: present exactly once on ad-bearing pages, absent elsewhere.
  const adUnits = (html.match(/class="adsbygoogle"/g) || []).length;
  const adLoaders = (html.match(/adsbygoogle\.js\?client=/g) || []).length;
  if (adUnits > 0 && adLoaders !== 1) err(`${p}: ${adUnits} ad unit(s) but ${adLoaders} AdSense loader(s)`);
  if (adUnits === 0 && adLoaders !== 0) err(`${p}: AdSense loader on a page with no ad unit`);
  // Unsplash preconnect only where an Unsplash image is actually used.
  const usesUnsplash = html.includes('images.unsplash.com');
  const unsplashPreconnect = /rel="preconnect" href="https:\/\/images\.unsplash\.com"/.test(html);
  if (usesUnsplash !== unsplashPreconnect) {
    err(`${p}: Unsplash preconnect ${unsplashPreconnect ? 'present' : 'missing'} but image ${usesUnsplash ? 'used' : 'not used'}`);
  }
  if (p.startsWith('/embed')) {
    // Chrome-less utility widget: no site chrome, no GTM/AdSense, noindex.
    if (!/name="robots" content="noindex, nofollow"/.test(html)) err(`${p}: embed must be noindex, nofollow`);
    for (const banned of ['<header', '<footer', '<nav', 'Popular time tools', 'GTM-N637W5GD', 'googletagmanager', 'adsbygoogle']) {
      if (html.includes(banned)) err(`${p}: embed contains banned chrome/third-party marker "${banned}"`);
    }
    for (const city of ['New York', 'London', 'Dubai', 'Tokyo', 'Sydney', 'Powered by MyZoneTime']) {
      if (!html.includes(city)) err(`${p}: embed missing "${city}"`);
    }
    continue;
  }
  const organizationCount = (html.match(/"@type":"Organization"/g) || []).length;
  const websiteCount = (html.match(/"@type":"WebSite"/g) || []).length;
  if (organizationCount !== 1) err(`${p}: expected one Organization entity, found ${organizationCount}`);
  if (websiteCount !== 1) err(`${p}: expected one WebSite entity, found ${websiteCount}`);
  if (/https?:\/\/www\.google\.com\/settings\/ads/i.test(html)) {
    err(`${p}: redirecting or legacy Google Ads Settings URL is present`);
  }

  for (const m of html.matchAll(/<a[^>]*href="(\/[^"#?]*)"/g)) {
    const target = m[1].replace(/\/$/, '') || '/';
    if (target !== p && inboundLinks.has(target)) inboundLinks.get(target).add(p);
  }
  if (p.startsWith('/embed')) continue;
  const gtmIdOccurrences = (html.match(/GTM-N637W5GD/g) || []).length;
  if (gtmIdOccurrences !== 1) err(`${p}: expected exactly one GTM container tag`);
  const tag = (re) => (html.match(re) || [])[1];
  const canon = [...html.matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/g)].map(m => m[1]);
  // Homepage canonical is the slash form, matching sitemap/og/hreflang.
  const want = p === '/' ? BASE + '/' : BASE + p;
  if (canon.length !== 1) err(`${p}: ${canon.length} canonical tags`);
  else if (canon[0] !== want) err(`${p}: canonical is ${canon[0]}, want ${want}`);
  const robots = tag(/<meta[^>]*name="robots"[^>]*content="([^"]*)"/);
  if (!robots) err(`${p}: robots meta is missing`);
  else if (!/index,\s*follow,\s*max-snippet:-1,\s*max-image-preview:large/i.test(robots)) {
    err(`${p}: robots meta must include index,follow and large preview directives`);
  }
  const title = tag(/<title[^>]*>([^<]*)<\/title>/) || '';
  // Abbreviation pages must show the abbreviation's DEFINED offset in the
  // title (MDT = UTC-6 even in winter), not the zone's current offset.
  if (p.startsWith('/timezone/') && T[p.slice('/timezone/'.length)]) {
    const entry = T[p.slice('/timezone/'.length)];
    const wantTitle = `${entry.abbr} Time Now — ${getDefinedOffset(entry).label} | MyZoneTime`;
    if (title !== wantTitle) err(`${p}: title "${title}" does not show defined offset, want "${wantTitle}"`);
  }
  if (title.length < 30 || title.length > 60) warn(`${p}: title length ${title.length}`);
  if (titles.has(title)) err(`${p}: duplicate title with ${titles.get(title)}`); else titles.set(title, p);
  const desc = tag(/<meta[^>]*name="description"[^>]*content="([^"]*)"/) || '';
  if (desc.length < 120 || desc.length > 155) warn(`${p}: description length ${desc.length}`);
  if (descs.has(desc)) err(`${p}: duplicate description with ${descs.get(desc)}`); else descs.set(desc, p);
  if (/name="keywords"/i.test(html)) err(`${p}: meta keywords are forbidden`);
  for (const image of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\bwidth="\d+"/i.test(image[0]) || !/\bheight="\d+"/i.test(image[0])) warn(`${p}: image is missing width or height`);
    if (!/\btitle="[^"]+"/i.test(image[0])) warn(`${p}: image is missing a title`);
  }
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) err(`${p}: ${h1} <h1> tags`);
  const h2s = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)]
    .map(([, heading]) => heading.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase())
    .filter(Boolean);
  if (new Set(h2s).size !== h2s.length) err(`${p}: duplicate <h2> text`);
  const body = (html.match(/<body[\s\S]*<\/body>/) || [''])[0].replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ');
  const wc = words(body);
  if (wc < 250) err(`${p}: only ${wc} words of body text (thin)`); else if (wc < 400) warn(`${p}: ${wc} words — consider adding more unique content`);
  if (!/application\/ld\+json/.test(html)) warn(`${p}: no JSON-LD`);
  for (const langPath of ['/ar', '/es', '/hi']) {
    if (!html.includes(`href="${langPath}"`)) err(`${p}: footer language switcher missing ${langPath} link`);
  }
  // Push A: US regional pages get a sitewide footer link push.
  for (const usPath of ['/us/eastern-time', '/us/central-time', '/us/pacific-time']) {
    if (!html.includes(`href="${usPath}"`)) err(`${p}: footer missing US time-zone link ${usPath}`);
  }
  const links = new Set([...html.matchAll(/<a[^>]*href="(\/[^"#?]*)"/g)].map(m => m[1]));
  if (links.size < 3) warn(`${p}: only ${links.size} internal links`);
}

const indexablePages = pages.filter(p => !p.startsWith('/embed'));
if (sitemapUrls.length !== indexablePages.length) {
  err(`sitemap URL count ${sitemapUrls.length} does not match prerendered indexable page count ${indexablePages.length}`);
}
if (!pages.includes('/embed/world-clock')) err('/embed/world-clock: chrome-less embed was not prerendered');

for (const pair of INDEXABLE_PAIRS) {
  const route = `/time-difference/${pair}`;
  if (!pages.includes(route)) err(`${route}: indexable pair was not prerendered`);
}
const lastmods = new Set([...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(m => m[1]));
if (lastmods.size !== 1) err(`sitemap lastmod values are not uniform: ${[...lastmods].join(', ')}`);
const orphans = indexablePages.filter(p => p !== '/' && inboundLinks.get(p).size === 0);
for (const orphan of orphans) {
  err(`${orphan}: orphan page — no inbound internal links from other prerendered pages`);
}
// ── Flagship assets: Overlap Index + DST calendar ─────────────────────────
// Published numbers must match values re-derived here from IANA offsets.
{
  const { rankedPairs, rankedTriples, indexRow, formatWindowUtc } =
    await import(pathToFileURL(path.join(root, 'src/lib/overlapIndex.js')).href);
  const { getZoneTransitions, transitionLocalDate } =
    await import(pathToFileURL(path.join(root, 'src/lib/dstTransitions.js')).href);
  const readPage = route => {
    const file = path.join(dist, route.replace(/^\//, ''), 'index.html');
    return fs.existsSync(file) ? fs.readFileSync(file, 'utf8').replace(/<!-- -->/g, '') : '';
  };
  const overlapHtml = readPage('/global-meeting-overlap-index');
  if (!overlapHtml) err('/global-meeting-overlap-index: not prerendered');
  if (!sitemap.includes(`${BASE}/global-meeting-overlap-index`)) {
    err('/global-meeting-overlap-index: missing from sitemap.xml');
  }
  const fmtH = h => (Number.isInteger(h) ? `${h}` : h.toFixed(2).replace(/0$/, ''));
  const sampledRows = [
    rankedPairs()[0],
    rankedTriples()[0],
    rankedPairs().at(-1),
  ];
  // London–New York is cited in the FAQ with generated values.
  const lonNyc = indexRow(['lon', 'nyc']);
  if (!overlapHtml.includes(`${fmtH(lonNyc.meanHours)} hours on average`)) {
    err(`overlap index: London-New York FAQ mean ${fmtH(lonNyc.meanHours)} hours not in page`);
  }
  for (const row of sampledRows) {
    if (!overlapHtml.includes(row.label)) err(`overlap index: missing row "${row.label}"`);
    if (!overlapHtml.includes(`${fmtH(row.meanHours)} hrs`)) {
      err(`overlap index: ${row.label} mean ${fmtH(row.meanHours)} hrs not in page`);
    }
    const janWindow = formatWindowUtc(row.january.windowUtc);
    if (!overlapHtml.includes(janWindow)) {
      err(`overlap index: ${row.label} January window "${janWindow}" not in page`);
    }
  }
  if (!overlapHtml.includes('"@type":"Dataset"') && !overlapHtml.includes('"@type": "Dataset"')) {
    err('overlap index: Dataset schema missing');
  }
  if (!overlapHtml.includes('https://creativecommons.org/licenses/by/4.0/')) {
    err('overlap index: Dataset license missing');
  }
  const dstHtml = readPage('/daylight-saving-time');
  for (const zone of ['America/New_York', 'Europe/London', 'Europe/Berlin', 'America/Toronto', 'Australia/Sydney', 'Pacific/Auckland', 'Asia/Jerusalem', 'America/Santiago']) {
    for (const tr of getZoneTransitions(zone, 2027)) {
      const date = transitionLocalDate(zone, tr.instantMs);
      if (!dstHtml.includes(date)) err(`/daylight-saving-time: 2027 ${zone} transition "${date}" missing from calendar table`);
    }
  }
  if (!dstHtml.includes('DST Transition Calendar 2027')) {
    err('/daylight-saving-time: 2027 calendar heading missing');
  }
}

// ── Push A quick wins (2026-12-16) ────────────────────────────────────────
// Synonym H2/FAQ wording, generated chart/year values, and FAQ
// visible == schema on every page Push A touched. Money/home titles are
// deliberately not asserted here beyond the generic checks above; Push A
// must not change them.
{
  const readPage = route => {
    const file = path.join(dist, route.replace(/^\//, ''), 'index.html');
    return fs.existsSync(file) ? fs.readFileSync(file, 'utf8').replace(/<!-- -->/g, '') : '';
  };
  const visibleText = html => html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#0?39;|&#x27;|&apos;/gi, "'")
    .replace(/\s+/g, ' ');
  const requiredText = {
    '/meeting-planner': [
      'About this world meeting planner',
      'What is a world meeting planner?',
      'What is a time and date meeting planner?',
      'Turkey meeting planner: Istanbul time and overlap',
      'How do I plan a meeting with Turkey (Istanbul)?', 'How do I set up an international meeting?', 'What is the best meeting time between Los Angeles and Tokyo?',
    ],
    '/global-meeting-overlap-index': ['>world meeting planner<', '>Time and date meeting planner<'],
    '/time-calculator': [
      'Hours calculator', 'Time clock calculator', 'Adding times together',
      'How many hours in a year?', 'What is an hours calculator?',
      'How does a time clock calculator work?', 'How do you add times together?',
      'Date and time calculator', 'What is a date and time calculator?', 'href="/date-calculator"',
      'How many hours are in a year?', '8,760 hours', '8,784 hours',
    ],
    '/timezone-converter': [
      'Time conversion chart', 'How do I convert UTC to EST?',
      'How do I convert Eastern Time (ET) to Central Time (CT)?',
      '>international meeting planner<', 'Convert UTC to local time',
      'How do I convert UTC to my local time?', 'What is UTC time right now?', 'href="/what-time-zone-am-i-in"',
      'href="/timezone/gst"', 'href="/india-time"',
      'href="/us/eastern-time"', 'href="/us/central-time"', 'href="/us/pacific-time"', 'What is 1400 UK time in 12-hour format?', 'How do I convert UK time to USA time?',
      'Free time zone converter to convert time between any two cities', 'Use this time zone converter for any city pair', 'The time zone converter reads', 'This time zone converter', 'use the time zone converter above',
      'Time zone conversion examples', 'Dubai to London', 'New York to London', 'Mumbai to Dubai', 'Sydney to Singapore', 'href="/world-clock"', 'href="/time-difference-calculator"', 'First, pick the city you convert from', 'Therefore, convert for the day of your call', 'However, short zone names can mislead you', 'For example, 12:00 UTC is 4:00 PM in Dubai',
    ],
    '/unix-time': ['Current Unix time', 'What is the current Unix time?', 'What is epoch time?', 'What is a Linux timestamp?'],
    '/time-difference-calculator': [
      'What is the time difference between London and Doha?',
      'What is the time difference between the UK and Saudi Arabia?',
      'What is the time difference between Spain and Singapore?',
      'What is the time difference between New York and Thailand?',
      'What is the time difference between Kuwait and Qatar?',
      'href="/time-difference/london-and-doha"',
      'href="/time-difference/madrid-and-singapore"',
      'href="/time-difference/amsterdam-and-sydney"', 'What is the time difference between New York and Sydney, Australia?', 'What is the time difference between California and Japan?', 'What is the time difference between California and Hawaii?', 'What is the time difference between EST and PST?',
    ],
    '/world-clock': ['What is the world clock time in the UK?', 'What is global time right now?', 'Where can I see a time zone map?', 'Time Zone Map: Reading UTC Offset Bands', 'href="/time-zone-map"', 'href="/timezone"', 'href="/tokyo"', 'href="/sydney"', 'Can I plan a meeting from the world clock?'],
    '/time-zone-map': ['Interactive Time Zone Map', 'World Time Zone Map by UTC Offset', 'Half-Hour and 45-Minute Time Zones', 'UTC+14', 'Kiritimati', 'href="/world-clock"', 'href="/india-time"'],
    '/date-calculator': ['How many days are between two dates?', 'How do I calculate business days between dates?'],
    '/london': ['What time is it in London right now?', 'Is Lisbon in the same time zone as London?'],
    '/oslo': ['What is the time difference between Norway and Japan?'],
    '/riyadh': ['Is Doha in the same time zone as Riyadh?', 'How do I convert Riyadh time to other cities?', 'What is Riyadh time now?'],
    '/istanbul': ['What is the time difference between Turkey and Qatar?'],
    '/abu-dhabi': ['What is the time difference between Qatar and Abu Dhabi?'],
    '/bangkok': ['Which countries use Indochina Time (ICT)?', 'How do I convert Bangkok time to other cities?'],
    '/timezone/ict': ['Which countries use ICT time?'],
    '/sydney': ['What time is it in Australia right now?'],
    '/tokyo': ['What time zone does Japan use?'],
    '/sunrise-sunset': ['What time is sunrise today?', 'What time is sunset today?', 'What time is sunset tonight?', 'What time is sunset in Hawaii?', 'Honolulu', 'San Diego'],
    '/holidays': ['Is today a holiday?', 'When is Thanksgiving?'],
    '/timer': ['How do I use this countdown timer?', 'What is a countdown timer used for?', 'How do I set a timer for 1 hour?', '40 min timer'],
    '/moon-phase': ['Is it a full moon tonight?', 'How do I use this as a moon phase calendar?', 'What time is moonrise tonight?'],
    '/hawaii-time': ['What is the time difference between California and Hawaii?', 'What is Eastern Time compared with Hawaii time?'],
    '/timezone/sgt': ['What does SGT stand for?'],
    '/timezone/eet': ['How do I convert EET (UTC+2) to UTC?'],
    '/hijri-calendar': ["What is today's Islamic date?", 'What is the Hijri era?'],
    '/timezone': ['What is a time zone offset?', 'How many time zones are there in the world?', 'What are all the time zones?', 'href="/time-zone-map"'],
    '/timezone/aest': ['What does AEST stand for?'],
    '/timezone/jst': ['How do I convert JST (UTC+9) to UTC?'],
    '/timezone/cst': ['Is Mexico City time the same as Chicago time?', 'How do I convert CST to EST or PST?'],
    '/timezone/utc': ['How do I convert UTC to EST?'],
    '/timezone/gmt': ['How do I convert GMT to EST or CST?'],
    '/timezone/est': ['How do I convert EST to PST or CST?'],
    '/timezone/pst': ['What is 9 AM or 10 AM PST in EST?'],
    '/athens': ['Is Athens time the same as Istanbul?', 'one hour behind Istanbul'],
    '/timezone/gst': ['Is GST the same as Dubai time?', 'What is the time difference between GST and India (IST)?'],
    '/dubai': ['Is Dubai time the same as GST time?'],
    '/india-time': [
      'What is the time difference between India and Doha?',
      'Quick facts: India has one time zone, Asia/Kolkata',
      'href="/mumbai"', 'href="/delhi"',
      'href="/time-difference/doha-and-mumbai"', 'href="/time-difference/toronto-and-mumbai"',
      'What is the current time in India with seconds?',
      'What is India time in 12-hour format?',
      'How many time zones are in India?',
    ],
    '/paris': ['What is Paris time now?', 'What is the time in Paris right now?', 'Worked examples for converting Paris time'],
    '/world-clock-widget': ['What is an embedded clock?'],
    '/us/eastern-time': ['href="/us/central-time"', 'href="/us/pacific-time"'],
    '/us/central-time': ['href="/us/eastern-time"', 'href="/us/pacific-time"'],
    '/us/pacific-time': ['href="/us/eastern-time"', 'href="/us/central-time"', 'What time is it in California right now?', 'What is California time compared with New York?'],
  };
  for (const [route, strings] of Object.entries(requiredText)) {
    const html = readPage(route);
    if (!html) { err(`${route}: Push A page not prerendered`); continue; }
    for (const s of strings) if (!html.includes(s)) err(`${route}: Push A content missing "${s}"`);
  }
  // Leap-aware generated year answer must match this build's year.
  {
    const year = new Date().getUTCFullYear();
    const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    const expected = `${year} has ${leap ? 366 : 365} days and ${(leap ? 8784 : 8760).toLocaleString('en-US')} hours`;
    if (!visibleText(readPage('/time-calculator')).includes(expected)) {
      err(`/time-calculator: generated hours-in-year answer missing "${expected}"`);
    }
  }
  // Conversion chart cells re-derived from IANA offsets for this year.
  {
    const year = new Date().getUTCFullYear();
    const fmtOffset = minutes => {
      if (minutes === 0) return 'UTC±0';
      const sign = minutes > 0 ? '+' : '−';
      const abs = Math.abs(minutes);
      const rem = abs % 60;
      return `UTC${sign}${Math.floor(abs / 60)}${rem ? `:${String(rem).padStart(2, '0')}` : ''}`;
    };
    const chartHtml = readPage('/timezone-converter');
    for (const [zone, month, abbr] of [
      ['America/New_York', 0, 'EST'], ['America/New_York', 6, 'EDT'],
      ['America/Chicago', 0, 'CST'], ['America/Chicago', 6, 'CDT'],
      ['America/Los_Angeles', 0, 'PST'], ['America/Los_Angeles', 6, 'PDT'],
      ['Europe/Paris', 0, 'CET'], ['Europe/Paris', 6, 'CEST'],
      ['Australia/Sydney', 0, 'AEDT'], ['Australia/Sydney', 6, 'AEST'],
      ['Asia/Kolkata', 0, 'IST'],
    ]) {
      const offset = fmtOffset(zoneOffsetMinutes(zone, Date.UTC(year, month, 15, 12)));
      if (!chartHtml.includes(`${abbr} (${offset})`)) {
        err(`/timezone-converter: chart cell "${abbr} (${offset})" for ${zone} month ${month} missing`);
      }
    }
  }
  // FAQ visible == schema on Push A pages: every FAQPage question and
  // answer in JSON-LD must appear in the visible (non-script) text.
  for (const route of ['/meeting-planner', '/time-calculator', '/timezone-converter',
    '/unix-time', '/india-time', '/paris', '/riyadh',
    '/us/eastern-time', '/us/central-time', '/us/pacific-time']) {
    const html = readPage(route);
    const text = visibleText(html);
    let faqCount = 0;
    for (const [, json] of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      let parsed;
      try { parsed = JSON.parse(json); } catch { continue; }
      const nodes = parsed['@graph'] || [parsed];
      for (const node of nodes) {
        if (node['@type'] !== 'FAQPage') continue;
        for (const q of node.mainEntity || []) {
          faqCount++;
          const question = (q.name || '').replace(/\s+/g, ' ');
          const answer = (q.acceptedAnswer?.text || '').replace(/\s+/g, ' ');
          if (!text.includes(question)) err(`${route}: FAQ schema question not visible: "${question}"`);
          if (!text.includes(answer)) err(`${route}: FAQ schema answer not visible for "${question}"`);
        }
      }
    }
    if (faqCount === 0) err(`${route}: no FAQPage schema found for Push A visible==schema check`);
  }
}

// ── Push B batch-2 new pages (2026-12-16) ────────────────────────────────
// +31 pages: /florida-time, /what-time-zone-am-i-in, /us/mountain-time,
// /es/hora-colombia, /es/hora-venezuela and 26 city pages. (The spec
// enumerates 30 and defers /time-zone-map; Mountain Time completes the US
// regional set so Denver links up like the other US cities.) Gates: pages
// prerendered + in sitemap + markdown, >=2 inbound links per new city,
// US city <-> regional links, Florida both zones, detector prerender is
// generic with device-setting caveat and no geolocation/IP in source,
// Spanish hreflang, generated 2027 DST dates on city pages, FAQ visible
// == schema on every new page, and no bulk-indexing of new-city pairs.
{
  const readPage = route => {
    const file = path.join(dist, route.replace(/^\//, ''), 'index.html');
    return fs.existsSync(file) ? fs.readFileSync(file, 'utf8').replace(/<!-- -->/g, '') : '';
  };
  const visibleText = html => html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#0?39;|&#x27;|&apos;/gi, "'")
    .replace(/\s+/g, ' ');
  const newCities = ['san-francisco', 'boston', 'washington-dc', 'houston', 'denver', 'las-vegas',
    'copenhagen', 'helsinki', 'dublin', 'brisbane', 'santiago', 'taipei', 'osaka', 'kyiv',
    'bucharest', 'sofia', 'zagreb', 'tallinn', 'riga', 'vilnius', 'reykjavik', 'tunis',
    'algiers', 'amman', 'beirut', 'tel-aviv'];
  const newStatic = ['/florida-time', '/what-time-zone-am-i-in', '/us/mountain-time',
    '/es/hora-colombia', '/es/hora-venezuela'];
  const newRoutes = [...newStatic, ...newCities.map(slug => `/${slug}`)];
  if (newRoutes.length !== 31) err(`Push B route list has ${newRoutes.length} entries, expected 31`);
  for (const route of newRoutes) {
    const html = readPage(route);
    if (!html) { err(`${route}: Push B page not prerendered`); continue; }
    if (!sitemap.includes(`${BASE}${route}`)) err(`${route}: Push B page missing from sitemap.xml`);
    if (!fs.existsSync(path.join(dist, route.replace(/^\//, ''), 'index.md'))) {
      err(`${route}: Push B markdown version missing`);
    }
    if (!html.includes('2026-12-16') && !html.includes('2026-12-19')) err(`${route}: Push B page missing dateModified`);
    // FAQ visible == schema on every new page.
    const text = visibleText(html);
    let faqCount = 0;
    for (const [, json] of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      let parsed;
      try { parsed = JSON.parse(json); } catch { continue; }
      const nodes = [];
      (function collect(node) {
        if (!node || typeof node !== 'object') return;
        if (Array.isArray(node['@graph'])) node['@graph'].forEach(collect);
        else nodes.push(node);
      })(parsed);
      for (const node of nodes) {
        if (node['@type'] !== 'FAQPage') continue;
        for (const q of node.mainEntity || []) {
          faqCount++;
          const question = (q.name || '').replace(/\s+/g, ' ');
          const answer = (q.acceptedAnswer?.text || '').replace(/\s+/g, ' ');
          if (!text.includes(question)) err(`${route}: FAQ schema question not visible: "${question}"`);
          if (!text.includes(answer)) err(`${route}: FAQ schema answer not visible for "${question}"`);
        }
      }
    }
    if (faqCount === 0) err(`${route}: no FAQPage schema found for Push B visible==schema check`);
  }
  for (const slug of newCities) {
    const inboundCount = inboundLinks.get(`/${slug}`)?.size || 0;
    if (inboundCount < 2) err(`/${slug}: Push B city has only ${inboundCount} inbound internal link(s), need >= 2`);
  }
  // US cannibalization guard: city links up, regional page links down.
  for (const [slug, region] of [['san-francisco', 'pacific'], ['las-vegas', 'pacific'],
    ['boston', 'eastern'], ['washington-dc', 'eastern'], ['houston', 'central'], ['denver', 'mountain']]) {
    if (!readPage(`/${slug}`).includes(`href="/us/${region}-time"`)) {
      err(`/${slug}: missing link up to /us/${region}-time`);
    }
    if (!readPage(`/us/${region}-time`).includes(`href="/${slug}"`)) {
      err(`/us/${region}-time}: missing link down to /${slug}`);
    }
  }
  // Generated 2027 DST dates on every new city page.
  const { getZoneTransitions, transitionLocalDate } =
    await import(pathToFileURL(path.join(root, 'src/lib/dstTransitions.js')).href);
  for (const slug of newCities) {
    const html = readPage(`/${slug}`);
    const transitions = getZoneTransitions(C[slug].timezone, 2027);
    if (transitions.length === 0) {
      if (!html.includes('has no clock changes in 2027')) {
        err(`/${slug}: missing generated no-clock-change statement for 2027`);
      }
    } else {
      for (const tr of transitions) {
        const date = transitionLocalDate(C[slug].timezone, tr.instantMs);
        if (!html.includes(date)) err(`/${slug}: generated 2027 DST date "${date}" missing`);
      }
    }
  }
  // Florida: both zones named, both clocks, required links, never single-zone.
  {
    const html = readPage('/florida-time');
    for (const s of ['Eastern Time — most of Florida', 'Central Time — western Panhandle',
      'Pensacola', 'Miami', 'href="/us/eastern-time"', 'href="/us/central-time"', 'href="/miami"']) {
      if (!html.includes(s)) err(`/florida-time: missing "${s}"`);
    }
    if (/all of Florida (?:is|uses) Eastern/i.test(visibleText(html))
      && !visibleText(html).includes('Is all of Florida on Eastern Time?')) {
      err('/florida-time: presents Florida as single-zone');
    }
  }
  // Detector: prerender is generic + labelled example, device-setting
  // caveat present, converter/planner links, and the source uses only
  // resolvedOptions().timeZone (no geolocation, no IP lookup).
  {
    const html = readPage('/what-time-zone-am-i-in');
    const text = visibleText(html);
    for (const s of ['Example: a device set to', 'America/New_York',
      'can differ from your physical location', 'href="/timezone-converter"', 'href="/meeting-planner"',
      'What is my time zone?', 'What is my local time right now?', 'href="/world-clock"']) {
      if (!html.includes(s) && !text.includes(s)) err(`/what-time-zone-am-i-in: missing "${s}"`);
    }
    const source = fs.readFileSync(path.join(root, 'src/pages/WhatTimeZoneAmIInPage.jsx'), 'utf8');
    if (!source.includes('Intl.DateTimeFormat().resolvedOptions().timeZone')) {
      err('/what-time-zone-am-i-in: source must read Intl.DateTimeFormat().resolvedOptions().timeZone');
    }
    for (const banned of ['navigator.geolocation', 'getCurrentPosition', 'ipapi', 'ip-api', 'ipinfo']) {
      if (source.includes(banned)) err(`/what-time-zone-am-i-in: source must not use ${banned}`);
    }
  }
  // Spanish pages: self-referencing hreflang="es", inbound from /es home
  // and /es/hora-miami, correct fixed offsets.
  for (const [route, offset] of [['/es/hora-colombia', 'UTC−5'], ['/es/hora-venezuela', 'UTC−4']]) {
    const html = readPage(route);
    if (!html.includes(`hrefLang="es" href="${BASE}${route}"`)
      && !html.includes(`hreflang="es" href="${BASE}${route}"`)) {
      err(`${route}: missing self-referencing hreflang="es"`);
    }
    if (!html.includes(offset)) err(`${route}: missing fixed offset ${offset}`);
    if (!readPage('/es').includes(`href="${route}"`)) err(`/es: missing inbound link to ${route}`);
    if (!readPage('/es/hora-miami').includes(`href="${route}"`)) {
      err(`/es/hora-miami: missing inbound link to ${route}`);
    }
  }
  if (!readPage('/es/hora-colombia').includes(`hreflang="en" href="${BASE}/bogota"`)) {
    err('/es/hora-colombia: missing hreflang="en" alternate to /bogota');
  }
  if (!readPage('/bogota').includes(`hreflang="es" href="${BASE}/es/hora-colombia"`)) {
    err('/bogota: missing reciprocal hreflang="es" alternate to /es/hora-colombia');
  }
  // Pair round 2 stays gated: no bulk-indexing of new-city pairs.
  if (INDEXABLE_PAIRS.size !== 153) {
    err(`indexable pair count is ${INDEXABLE_PAIRS.size}, expected 153 (Push B must not bulk-index pairs)`);
  }
  for (const pair of INDEXABLE_PAIRS) {
    const [a, b] = pair.split('-and-');
    if (newCities.includes(a) || newCities.includes(b)) {
      err(`time-difference/${pair}: Push B must not index new-city pairs yet`);
    }
  }
}

console.log(`Orphan pages: ${orphans.length} of ${indexablePages.length}`);

console.log(`\n${indexablePages.length} pages checked (+ embed widget) — ${errors} error(s), ${warns} warning(s)`);
process.exit(errors ? 1 : 0);
