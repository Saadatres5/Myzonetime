#!/usr/bin/env node
/**
 * check-pages.mjs — indexing quality gate. Run after `npm run build`:
 *     npm run check:pages --prefix apps/web
 * Exits 1 on any ERROR. WARNs are advisory.
 *
 * Checks (per page, on the pre-rendered HTML in dist/):
 *   one canonical = its own URL · indexable robots · unique <title> (30-60 chars) ·
 *   unique meta description (70-155 chars) · keywords · image dimensions · exactly one <h1> · >= 250 words of body text ·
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
  for (const f of ['name','country','countryCode','region','timezone','utcOffset','utcLabel','tzName','tzAbbr','lat','lon','currency','callingCode','heroDescription','overview'])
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
}
console.log('Dataset: time zones');
for (const [k, t] of Object.entries(T)) {
  for (const f of ['abbr','fullName','offset','utcLabel','ianaTz','description'])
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
const requiredKeywordPhrases = new Map([
  ['/daylight-saving-time', 'DST'],
  ['/hawaii-time', 'Hawaii time now'],
  ['/holidays', 'upcoming US holidays'],
  ['/moon-phase', 'moon phase today'],
  ['/es/hora-miami', 'hora actual en Miami'],
  ['/us/eastern-time', 'what time is it in Eastern Time right now'],
  ['/us/central-time', 'what time is it in central time'],
  ['/us/pacific-time', 'what time is it in California'],
]);
const sitemapPath = path.join(dist, 'sitemap.xml');
const sitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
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
  if (robots && /noindex/i.test(robots)) warn(`${p}: noindex (ok only if intentional)`);
  const title = tag(/<title[^>]*>([^<]*)<\/title>/) || '';
  if (title.length < 30 || title.length > 60) warn(`${p}: title length ${title.length}`);
  if (titles.has(title)) err(`${p}: duplicate title with ${titles.get(title)}`); else titles.set(title, p);
  const desc = tag(/<meta[^>]*name="description"[^>]*content="([^"]*)"/) || '';
  if (desc.length < 70 || desc.length > 155) warn(`${p}: description length ${desc.length}`);
  if (descs.has(desc)) err(`${p}: duplicate description with ${descs.get(desc)}`); else descs.set(desc, p);
  const keywords = [...html.matchAll(/<meta[^>]*name="keywords"[^>]*content="([^"]*)"/g)];
  const keywordTerms = keywords[0]?.[1].split(',').map(term => term.trim()).filter(Boolean) || [];
  const hasShortTail = keywordTerms.some(term => term.split(/\s+/).length <= 3);
  const hasLongTail = keywordTerms.some(term => term.split(/\s+/).length >= 4);
  if (keywords.length !== 1 || !keywordTerms.length || !hasShortTail || !hasLongTail) {
    err(`${p}: keywords must include short-tail and long-tail terms`);
  }
  const requiredKeywordPhrase = requiredKeywordPhrases.get(p);
  if (requiredKeywordPhrase && !keywordTerms.some(term => term.toLowerCase().includes(requiredKeywordPhrase.toLowerCase()))) {
    err(`${p}: keywords are missing "${requiredKeywordPhrase}"`);
  }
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

for (const pair of INDEXABLE_PAIRS) {
  const route = `/time-difference/${pair}`;
  if (!pages.includes(route)) err(`${route}: indexable pair was not prerendered`);
  if ((pairInbound.get(pair) || 0) < 1) warn(`${route}: indexable pair has no inbound page reference`);
}

console.log(`\n${pages.length} pages checked — ${errors} error(s), ${warns} warning(s)`);
process.exit(errors ? 1 : 0);
