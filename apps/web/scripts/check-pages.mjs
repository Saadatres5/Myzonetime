#!/usr/bin/env node
/**
 * check-pages.mjs — indexing quality gate. Run after `npm run build`:
 *     npm run check:pages --prefix apps/web
 * Exits 1 on any ERROR. WARNs are advisory.
 *
 * Checks (per page, on the pre-rendered HTML in dist/):
 *   one canonical = its own URL · indexable robots · unique <title> (30-60 chars) ·
 *   unique meta description (70-155 chars) · image dimensions · exactly one <h1> · >= 250 words of body text ·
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
const { TIMEZONE_DATA: T } = await import(pathToFileURL(path.join(root, 'src/data/timezoneData.js')).href);
const { citiesData } = await import(pathToFileURL(path.join(root, 'src/data/citiesData.js')).href);
const { SUPPORTED_CITY_COUNT } = await import(pathToFileURL(path.join(root, 'src/data/cityCount.js')).href);
const { getLocalHourForUtcDate } = await import(pathToFileURL(path.join(root, 'src/utils/timeZoneHour.js')).href);
const { canonicalPairSlug, isIndexablePair, INDEXABLE_PAIRS } = await import(pathToFileURL(path.join(root, 'src/seo/timeDiffPairs.js')).href);
const { getZoneFacts, getZoneGapRange, formatGap, formatGapSentence } = await import(pathToFileURL(path.join(root, 'src/lib/zoneFacts.js')).href);
const { getCallWindow } = await import(pathToFileURL(path.join(root, 'src/lib/callWindow.js')).href);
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
];

function validatePairClaims(html, page) {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  for (const [leftName, leftZone, rightName, rightZone] of knownPairClaims) {
    const duration = `(?:\\d+\\s*(?:hours?|hrs?)(?:\\s*(?:and\\s*)?\\d+\\s*minutes?)?|\\d+\\s*minutes?)`;
    const pattern = new RegExp(`\\b${leftName}\\b(?:\\s*\\([^)]*\\))?\\s+(?:is|runs)\\s+(${duration})\\s+(ahead of|behind)\\s+${rightName}\\b`, 'gi');
    for (const match of text.matchAll(pattern)) {
      const claimedMinutes = parseDuration(match[1]) * (match[2] === 'ahead of' ? 1 : -1);
      const validRange = getZoneGapRange(leftZone, rightZone);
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
  ],
  '/dubai': [
    ['Mumbai', '1 hour 30 minutes ahead of Dubai'],
  ],
};

const bannedExactClaims = {
  '/new-york': ['+5 hrs (EST/GMT) / +4 hrs (EDT/BST)', '+6 hrs (EST/CET) / +5 hrs (EDT/CEST)'],
  '/london': ['−5 hrs (GMT/EST) / −4 hrs (BST/EDT)', '−8 hrs (GMT/PST) / −7 hrs (BST/PDT)'],
  '/dubai': ['9:30 AM to 6:30 PM'],
};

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
const pairInbound = new Map();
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
  const organizationCount = (html.match(/"@type":"Organization"/g) || []).length;
  const websiteCount = (html.match(/"@type":"WebSite"/g) || []).length;
  if (organizationCount !== 1) err(`${p}: expected one Organization entity, found ${organizationCount}`);
  if (websiteCount !== 1) err(`${p}: expected one WebSite entity, found ${websiteCount}`);
  if (/https?:\/\/www\.google\.com\/settings\/ads/i.test(html)) {
    err(`${p}: redirecting or legacy Google Ads Settings URL is present`);
  }

  for (const pair of INDEXABLE_PAIRS) {
    if (html.includes(`/time-difference/${pair}`) || html.includes(`https://myzonetime.com/time-difference/${pair}`)) {
      pairInbound.set(pair, (pairInbound.get(pair) || 0) + 1);
    }
  }
  if (p.startsWith('/embed')) continue;
  const gtmIdOccurrences = (html.match(/GTM-N637W5GD/g) || []).length;
  if (gtmIdOccurrences !== 1) err(`${p}: expected exactly one GTM container tag`);
  const tag = (re) => (html.match(re) || [])[1];
  const canon = [...html.matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/g)].map(m => m[1]);
  const want = p === '/' ? BASE : BASE + p;
  if (canon.length !== 1) err(`${p}: ${canon.length} canonical tags`);
  else if (canon[0].replace(/\/$/, '') !== want) err(`${p}: canonical is ${canon[0]}`);
  const robots = tag(/<meta[^>]*name="robots"[^>]*content="([^"]*)"/);
  if (!robots) err(`${p}: robots meta is missing`);
  else if (!/index,\s*follow,\s*max-snippet:-1,\s*max-image-preview:large/i.test(robots)) {
    err(`${p}: robots meta must include index,follow and large preview directives`);
  }
  const title = tag(/<title[^>]*>([^<]*)<\/title>/) || '';
  if (title.length < 30 || title.length > 60) warn(`${p}: title length ${title.length}`);
  if (titles.has(title)) err(`${p}: duplicate title with ${titles.get(title)}`); else titles.set(title, p);
  const desc = tag(/<meta[^>]*name="description"[^>]*content="([^"]*)"/) || '';
  if (desc.length < 70 || desc.length > 155) warn(`${p}: description length ${desc.length}`);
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
  const links = new Set([...html.matchAll(/<a[^>]*href="(\/[^"#?]*)"/g)].map(m => m[1]));
  if (links.size < 3) warn(`${p}: only ${links.size} internal links`);
}

if (sitemapUrls.length !== pages.length) {
  err(`sitemap URL count ${sitemapUrls.length} does not match prerendered indexable page count ${pages.length}`);
}

for (const pair of INDEXABLE_PAIRS) {
  const route = `/time-difference/${pair}`;
  if (!pages.includes(route)) err(`${route}: indexable pair was not prerendered`);
  if ((pairInbound.get(pair) || 0) < 1) warn(`${route}: indexable pair has no inbound page reference`);
}

console.log(`\n${pages.length} pages checked — ${errors} error(s), ${warns} warning(s)`);
process.exit(errors ? 1 : 0);
