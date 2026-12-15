import { CITY_SEO_DATA } from '../data/cityPageData.js';
import { TIMEZONE_DATA } from '../data/timezoneData.js';
import { INDEXABLE_PAIRS } from './timeDiffPairs.js';

export const STATIC_ROUTES = [
  { key: 'home', path: '/', indexable: true, prerender: true, kind: 'core' },
  { key: 'world-clock', path: '/world-clock', indexable: true, prerender: true, kind: 'core' },
  { key: 'timezone-converter', path: '/timezone-converter', indexable: true, prerender: true, kind: 'core' },
  { key: 'stopwatch', path: '/stopwatch', indexable: true, prerender: true, kind: 'core' },
  { key: 'timer', path: '/timer', indexable: true, prerender: true, kind: 'core' },
  { key: 'countdown', path: '/countdown', indexable: true, prerender: true, kind: 'core' },
  { key: 'date-calculator', path: '/date-calculator', indexable: true, prerender: true, kind: 'core' },
  { key: 'work-hours-calculator', path: '/work-hours-calculator', indexable: true, prerender: true, kind: 'core' },
  { key: 'meeting-planner', path: '/meeting-planner', indexable: true, prerender: true, kind: 'core' },
  { key: 'ai-meeting-planner', path: '/ai-meeting-planner', indexable: true, prerender: true, kind: 'core' },
  { key: 'hijri-calendar', path: '/hijri-calendar', indexable: true, prerender: true, kind: 'core' },
  { key: 'india-time', path: '/india-time', indexable: true, prerender: true, kind: 'core' },
  { key: 'time-calculator', path: '/time-calculator', indexable: true, prerender: true, kind: 'core' },
  { key: 'time-management-tips', path: '/time-management-tips', indexable: true, prerender: true, kind: 'core' },
  { key: 'windows-time-settings', path: '/windows-time-settings', indexable: true, prerender: true, kind: 'core' },
  { key: 'time-difference-calculator', path: '/time-difference-calculator', indexable: true, prerender: true, kind: 'core' },
  { key: 'world-clock-widget', path: '/world-clock-widget', indexable: true, prerender: true, kind: 'core' },
  { key: 'embed-world-clock', path: '/embed/world-clock', indexable: false, prerender: false, kind: 'utility' },
  { key: 'privacy-policy', path: '/privacy-policy', indexable: true, prerender: true, kind: 'core' },
  { key: 'terms-of-service', path: '/terms-of-service', indexable: true, prerender: true, kind: 'core' },
  { key: 'about', path: '/about', indexable: true, prerender: true, kind: 'core' },
  { key: 'contact-us', path: '/contact-us', indexable: true, prerender: true, kind: 'core' },
  { key: 'timezone-index', path: '/timezone', indexable: true, prerender: true, kind: 'core' },
  { key: 'london', path: '/london', indexable: true, prerender: true, kind: 'city' },
  { key: 'dubai', path: '/dubai', indexable: true, prerender: true, kind: 'city' },
  { key: 'new-york', path: '/new-york', indexable: true, prerender: true, kind: 'city' },
  { key: 'tokyo', path: '/tokyo', indexable: true, prerender: true, kind: 'city' },
  { key: 'singapore', path: '/singapore', indexable: true, prerender: true, kind: 'city' },
  { key: 'sydney', path: '/sydney', indexable: true, prerender: true, kind: 'city' },
  { key: 'riyadh', path: '/riyadh', indexable: true, prerender: true, kind: 'city' },
  { key: 'abu-dhabi', path: '/abu-dhabi', indexable: true, prerender: true, kind: 'city' },
  { key: 'istanbul', path: '/istanbul', indexable: true, prerender: true, kind: 'city' },
  { key: 'oslo', path: '/oslo', indexable: true, prerender: true, kind: 'city' },
  { key: 'bangkok', path: '/bangkok', indexable: true, prerender: true, kind: 'city' },
  { key: 'paris', path: '/paris', indexable: true, prerender: true, kind: 'city' },
  { key: 'kuala-lumpur', path: '/kuala-lumpur', indexable: true, prerender: true, kind: 'city' },
  { key: 'sunrise-sunset', path: '/sunrise-sunset', indexable: true, prerender: true, kind: 'core' },
  { key: 'week-number', path: '/week-number', indexable: true, prerender: true, kind: 'core' },
  { key: 'unix-time', path: '/unix-time', indexable: true, prerender: true, kind: 'core' },
  { key: 'prayer-times', path: '/prayer-times', indexable: true, prerender: true, kind: 'core' },
  { key: 'daylight-saving-time', path: '/daylight-saving-time', indexable: true, prerender: true, kind: 'core' },
  { key: 'hawaii-time', path: '/hawaii-time', indexable: true, prerender: true, kind: 'core' },
  { key: 'holidays', path: '/holidays', indexable: true, prerender: true, kind: 'core' },
  { key: 'moon-phase', path: '/moon-phase', indexable: true, prerender: true, kind: 'core' },
  { key: 'us-eastern-time', path: '/us/eastern-time', indexable: true, prerender: true, kind: 'core', props: { region: 'eastern' } },
  { key: 'us-central-time', path: '/us/central-time', indexable: true, prerender: true, kind: 'core', props: { region: 'central' } },
  { key: 'us-pacific-time', path: '/us/pacific-time', indexable: true, prerender: true, kind: 'core', props: { region: 'pacific' } },
  { key: 'ar-home', path: '/ar', indexable: true, prerender: true, kind: 'core', props: { lang: 'ar' } },
  { key: 'hi-home', path: '/hi', indexable: true, prerender: true, kind: 'core', props: { lang: 'hi' } },
  { key: 'es-home', path: '/es', indexable: true, prerender: true, kind: 'core', props: { lang: 'es' } },
  { key: 'es-hora-miami', path: '/es/hora-miami', indexable: true, prerender: true, kind: 'core' },
];

function uniqueRoutes(routes) {
  return [...new Set(routes)];
}

export function getPrerenderRoutes() {
  return uniqueRoutes(STATIC_ROUTES.filter(route => route.prerender).map(route => route.path)
    .concat(Object.keys(CITY_SEO_DATA).map(slug => `/${slug}`))
    .concat(Object.keys(TIMEZONE_DATA).map(slug => `/timezone/${slug}`))
    .concat([...INDEXABLE_PAIRS].map(slug => `/time-difference/${slug}`)));
}

export function getSitemapRoutes() {
  return uniqueRoutes(STATIC_ROUTES.filter(route => route.indexable).map(route => route.path)
    .concat(Object.keys(CITY_SEO_DATA).map(slug => `/${slug}`))
    .concat(Object.keys(TIMEZONE_DATA).map(slug => `/timezone/${slug}`))
    .concat([...INDEXABLE_PAIRS].map(slug => `/time-difference/${slug}`)))
    .map(path => ({ path }));
}

export function getKnownRoutes() {
  return getSitemapRoutes().map(route => route.path);
}
