import { CITY_SEO_DATA } from '../data/cityPageData.js';
import { TIMEZONE_DATA } from '../data/timezoneData.js';
import { INDEXABLE_PAIRS } from './timeDiffPairs.js';
import { STATIC_ROUTES } from './clientRoutes.js';

export { STATIC_ROUTES };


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
