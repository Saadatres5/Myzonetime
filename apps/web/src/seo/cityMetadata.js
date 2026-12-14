import { CITY_SEO_DATA } from '../data/cityPageData.js';
import { SLUG_TO_ID } from './timeDiffPairs.js';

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

function formatUtcOffset(minutes) {
  const sign = minutes < 0 ? '-' : '+';
  const absolute = Math.abs(minutes);
  const hours = Math.floor(absolute / 60);
  const remainder = absolute % 60;
  return `UTC${sign}${hours}${remainder ? `:${String(remainder).padStart(2, '0')}` : ''}`;
}

export function getCityPageMeta(slug, date = new Date()) {
  const city = CITY_SEO_DATA[slug];
  if (!city) throw new RangeError(`Unknown city metadata slug: ${slug}`);

  const offset = formatUtcOffset(getOffsetMinutes(city.timezone, date));
  return {
    title: `${city.name} Time Now – Live Clock, Time Zone & Difference`,
    description: `Current time in ${city.name} with live seconds, ${city.timezone} (${offset}), ${city.dst ? 'seasonal DST' : 'no DST'}, and time differences to major cities.`,
  };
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
  if (!city1 || !city2) throw new RangeError(`Unknown city pair metadata: ${slug1}, ${slug2}`);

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
    title: `${city1.name} to ${city2.name} Time Difference – Hours Ahead or Behind`,
    description: `${currentDifference} See live clocks for both cities, DST changes, and check work-hour overlap in the meeting planner.`,
  };
}
