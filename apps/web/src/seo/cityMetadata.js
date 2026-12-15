import { CITY_SEO_DATA } from '../data/cityPageData.js';
import { SLUG_TO_ID } from './timeDiffPairs.js';
import { getZoneFacts } from '../lib/zoneFacts.js';

function getOffsetMinutes(timezone, date) {
  const name = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    timeZoneName: 'shortOffset',
  }).formatToParts(date).find(part => part.type === 'timeZoneName')?.value;
  const match = name?.match(/^GMT(?:([+-])(\d{1,2})(?::(\d{2}))?)?$/);
  if (!match) throw new RangeError(`Unable to determine UTC offset for ${timezone}`);
  const minutes = Number(match[2] || 0) * 60 + Number(match[3] || 0);
  return match[1] === '-' ? -minutes : minutes;
}

export function getCityPageMeta(slug) {
  const city = CITY_SEO_DATA[slug];
  if (!city) throw new RangeError(`Unknown city metadata slug: ${slug}`);
  const facts = getZoneFacts(city.timezone);
  const offsetDescription = facts.observesDst
    ? `${facts.standardLabel} / ${facts.daylightLabel} (${facts.daylightName})`
    : facts.currentLabel;

  return {
    title: `${city.name} Time Now – Live Clock & Time Zone`,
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
      title: `Time Difference Between ${name1} and ${name2} | MyZoneTime`,
      description: `Compare the current time in ${name1} and ${name2}, the hour difference between them, and how daylight saving affects meeting times.`,
    };
  }

  const difference = getOffsetMinutes(city2.timezone, date) - getOffsetMinutes(city1.timezone, date);
  const absolute = Math.abs(difference);
  const hours = Math.floor(absolute / 60);
  const minutes = absolute % 60;
  const duration = [
    hours ? `${hours} ${hours === 1 ? 'hour' : 'hours'}` : '',
    minutes ? `${minutes} minutes` : '',
  ].filter(Boolean).join(' ') || '0 hours';
  const currentDifference = difference === 0
    ? `${city1.name} and ${city2.name} currently have the same local time.`
    : `${city2.name} is currently ${duration} ${difference > 0 ? 'ahead of' : 'behind'} ${city1.name}.`;

  return {
    title: `Time Difference: ${city1.name} & ${city2.name} | MyZoneTime`,
    description: `${currentDifference} Compare live clocks and see how daylight saving affects meeting times.`,
  };
}
