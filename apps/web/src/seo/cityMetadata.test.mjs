import assert from 'node:assert/strict';
import test from 'node:test';
import { getCityPageMeta, getCityPlannerUrl, getPairPageMeta } from './cityMetadata.js';
import { INDEXABLE_PAIRS, relatedIndexablePairs } from './timeDiffPairs.js';
import { CITY_SEO_DATA } from '../data/cityPageData.js';

test('city metadata uses the IANA timezone and maintained offset data', () => {
  const london = getCityPageMeta('london');

  assert.match(london.description, /Europe\/London \(UTC\+0 \/ UTC\+1 \(BST\)\)/);
  assert.match(london.description, /seasonal DST/);
});

test('pair metadata uses seasonally qualified annual differences', () => {
  const transition = getPairPageMeta('london', 'new-york', new Date('2026-03-15T12:00:00Z'));
  const halfHour = getPairPageMeta('london', 'mumbai', new Date('2026-01-15T12:00:00Z'));

  // Not the frozen transition-week gap: the annual sentence holds all year.
  assert.match(transition.description, /New York is 5 hours behind London year-round except during DST transition weeks/);
  assert.match(halfHour.description, /Mumbai is 4 hours 30 minutes or 5 hours 30 minutes ahead of London, depending on the DST season/);
  assert.doesNotMatch(transition.description, /currently/);
});

test('indexable city-pair metadata stays within title and description length targets year-round', () => {
  const dates = [new Date('2026-01-15T12:00:00Z'), new Date('2026-07-15T12:00:00Z')];

  for (const pair of INDEXABLE_PAIRS) {
    const [slug1, slug2] = pair.split('-and-');
    for (const date of dates) {
      const { title, description } = getPairPageMeta(slug1, slug2, date);
      assert.ok(title.length >= 30 && title.length <= 60, `${pair} title length ${title.length}`);
      assert.ok(description.length >= 120 && description.length <= 155, `${pair} description length ${description.length}`);
    }
  }
});

test('pair title uses Between form with brand suffix only under 45 chars', () => {
  assert.equal(
    getPairPageMeta('oslo', 'dubai').title,
    'Time Difference Between Oslo and Dubai | MyZoneTime',
  );
  const long = getPairPageMeta('abu-dhabi', 'kuala-lumpur').title;
  assert.equal(long, 'Time Difference Between Abu Dhabi and Kuala Lumpur');
  assert.ok(long.length <= 65);
});

test('ambiguous city titles include the country', () => {
  assert.match(getCityPageMeta('paris').title, /^Paris, France Time Now/);
  assert.match(getCityPageMeta('san-jose').title, /^San José, Costa Rica Time Now/);
  assert.match(getCityPageMeta('perth').title, /^Perth, Australia Time Now/);
  assert.doesNotMatch(getCityPageMeta('london').title, /United Kingdom/);
});

test('city planner links preload the city and up to two related cities', () => {
  const url = new URL(getCityPlannerUrl('london'), 'https://myzonetime.com');
  const cities = url.searchParams.get('cities').split(',');

  assert.equal(cities.length, 3);
  assert.equal(cities[0], 'lon');
});

test('every city meta description lands in the 120-155 char range and is unique', () => {
  const seen = new Set();
  for (const slug of Object.keys(CITY_SEO_DATA)) {
    const { description } = getCityPageMeta(slug);
    assert.ok(description.length >= 120 && description.length <= 155,
      `${slug} description length ${description.length}`);
    assert.ok(!seen.has(description), `${slug} duplicate description`);
    seen.add(description);
  }
});

test('related pair links surface rare extra pairs, not only hub pairs', () => {
  const inbound = new Map([...INDEXABLE_PAIRS].map(pair => [pair, 0]));
  for (const pair of INDEXABLE_PAIRS) {
    for (const related of relatedIndexablePairs(pair)) {
      inbound.set(related, inbound.get(related) + 1);
    }
  }
  // Semrush 2026-12-23 flagged these six as single-internal-link pages.
  for (const pair of [
    'dubai-and-dhaka', 'dubai-and-kuwait-city', 'dubai-and-madrid',
    'dubai-and-manila', 'dubai-and-muscat', 'dubai-and-nairobi',
  ]) {
    assert.ok(inbound.get(pair) >= 4, `${pair} related inbound ${inbound.get(pair)}`);
  }
});
