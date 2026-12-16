import { CITY_SEO_DATA } from '../data/cityPageData.js';
import { SLUG_TO_ID } from './timeDiffPairs.js';
import { getZoneFacts, formatGapSentence } from '../lib/zoneFacts.js';

// City names shared with well-known places elsewhere get their country in
// the title so the SERP result is unambiguous (Paris, France vs Paris,
// Texas; San José, Costa Rica vs San Jose, California; Perth, Australia
// vs Perth, Scotland).
const AMBIGUOUS_CITY_SLUGS = new Set(['paris', 'san-jose', 'perth']);

export function getCityPageMeta(slug) {
  const city = CITY_SEO_DATA[slug];
  if (!city) throw new RangeError(`Unknown city metadata slug: ${slug}`);
  const facts = getZoneFacts(city.timezone);
  const offsetDescription = facts.observesDst
    ? `${facts.standardLabel} / ${facts.daylightLabel} (${facts.daylightName})`
    : facts.currentLabel;

  return {
    title: AMBIGUOUS_CITY_SLUGS.has(slug)
      ? `${city.name}, ${city.country} Time Now – Live Clock & Time Zone`
      : `${city.name} Time Now – Live Clock & Time Zone`,
    description: `Current time in ${city.name} with live seconds, ${city.timezone} (${offsetDescription}), ${facts.observesDst ? 'seasonal DST' : 'no DST'}, and time differences to major cities.`,
  };
}

export function isCityPageSlug(slug) {
  return Boolean(CITY_SEO_DATA[slug]);
}

export function getCitySlugByName(name, timezone) {
  const entry = Object.entries(CITY_SEO_DATA).find(([, city]) => (
    city.name === name && city.timezone === timezone
  ));
  if (!entry) throw new RangeError(`Unknown city metadata for ${name} (${timezone})`);
  return entry[0];
}

export function getCityPlannerUrl(slug, preferredPartnerSlug) {
  const city = CITY_SEO_DATA[slug];
  if (!city) throw new RangeError(`Unknown city metadata slug: ${slug}`);

  const cityIds = [...new Set([
    slug,
    preferredPartnerSlug,
    ...(city.relatedCities || []),
  ].filter(Boolean).map(citySlug => SLUG_TO_ID[citySlug]).filter(Boolean))].slice(0, 3);

  return cityIds.length
    ? `/meeting-planner?cities=${cityIds.join(',')}`
    : '/meeting-planner';
}

// Brand suffix rule: "| MyZoneTime" only when the title itself is under
// 45 characters; longer pair titles stand alone so they stay <=65 chars.
function pairTitle(name1, name2) {
  const base = `Time Difference Between ${name1} and ${name2}`;
  return base.length < 45 ? `${base} | MyZoneTime` : base;
}

export function getPairPageMeta(slug1, slug2, date = new Date()) {
  const city1 = CITY_SEO_DATA[slug1];
  const city2 = CITY_SEO_DATA[slug2];
  if (!city1 || !city2) {
    // Valid pair of supported cities without SEO city pages (e.g.
    // berlin-and-warsaw): generic meta instead of throwing, which
    // previously turned these requests into HTTP 500s in server.js.
    const formatSlug = s => s.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    const name1 = city1?.name || formatSlug(slug1);
    const name2 = city2?.name || formatSlug(slug2);
    return {
      title: pairTitle(name1, name2),
      description: `Compare the current time in ${name1} and ${name2}, the hour difference between them, and how daylight saving affects meeting times.`,
    };
  }

  // Seasonally qualified annual sentence, not a frozen "currently" gap:
  // prerendered meta descriptions must stay correct across DST transitions.
  const annualDifference = formatGapSentence(
    city2.timezone, city1.timezone, city2.name, city1.name, date.getUTCFullYear());

  return {
    title: pairTitle(city1.name, city2.name),
    description: `${annualDifference} Compare live clocks and meeting times.`,
  };
}
