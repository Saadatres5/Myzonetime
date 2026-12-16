/**
 * embedCities.js — city selection for the embeddable world-clock widget.
 *
 * Shared by the React EmbedPage (SPA route) and the lightweight vanilla
 * embed entry (src/embed-main.js) so both resolve ?cities= identically.
 *
 * ?cities= takes comma-separated city ids from citiesData.js, e.g.
 *   /embed/world-clock?cities=lon,nyc,dxb
 * Unknown ids are ignored (whitelist lookup only — the parameter can
 * never inject names/zones), duplicates collapse, and the list is
 * capped so a crafted URL cannot render hundreds of clocks. With no
 * valid ids the default five cities are shown.
 */
import { citiesData } from '../data/citiesData.js';

export const EMBED_DEFAULT_CITY_IDS = ['nyc', 'lon', 'dxb', 'tyo', 'syd'];
export const EMBED_MAX_CITIES = 12;

const BY_ID = new Map(citiesData.map(city => [city.id, city]));

export function resolveEmbedCities(search = '') {
  let ids = [];
  try {
    const raw = new URLSearchParams(search).get('cities') || '';
    ids = raw.split(',').map(id => id.trim().toLowerCase()).filter(Boolean);
  } catch {
    ids = [];
  }
  const seen = new Set();
  const cities = [];
  for (const id of ids) {
    if (seen.has(id) || !BY_ID.has(id)) continue;
    seen.add(id);
    const { name, timezone } = BY_ID.get(id);
    cities.push({ id, name, timezone });
    if (cities.length >= EMBED_MAX_CITIES) break;
  }
  if (cities.length === 0) {
    return EMBED_DEFAULT_CITY_IDS.map(id => {
      const { name, timezone } = BY_ID.get(id);
      return { id, name, timezone };
    });
  }
  return cities;
}

export function formatEmbedTime(date, timezone) {
  return date.toLocaleTimeString('en-US', {
    timeZone: timezone,
    hour12: true,
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function formatEmbedDate(date, timezone) {
  return date.toLocaleDateString('en-US', {
    timeZone: timezone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}
