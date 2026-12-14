import assert from 'node:assert/strict';
import test from 'node:test';
import { getCityPageMeta, getCityPlannerUrl, getPairPageMeta } from './cityMetadata.js';
import { INDEXABLE_PAIRS } from './timeDiffPairs.js';

test('city metadata uses the IANA timezone and maintained offset data', () => {
  const london = getCityPageMeta('london');

  assert.match(london.description, /Europe\/London \(UTC\+0 \/ UTC\+1 \(BST\)\)/);
  assert.match(london.description, /seasonal DST/);
});

test('pair metadata handles seasonal and half-hour differences', () => {
  const transition = getPairPageMeta('london', 'new-york', new Date('2026-03-15T12:00:00Z'));
  const halfHour = getPairPageMeta('london', 'mumbai', new Date('2026-01-15T12:00:00Z'));

  assert.match(transition.description, /New York is currently 4 hours behind London/);
  assert.match(halfHour.description, /Mumbai is currently 5 hours 30 minutes ahead of London/);
});

test('indexable city-pair metadata stays within title and description length targets year-round', () => {
  const dates = [new Date('2026-01-15T12:00:00Z'), new Date('2026-07-15T12:00:00Z')];

  for (const pair of INDEXABLE_PAIRS) {
    const [slug1, slug2] = pair.split('-and-');
    for (const date of dates) {
      const { title, description } = getPairPageMeta(slug1, slug2, date);
      assert.ok(title.length >= 30 && title.length <= 60, `${pair} title length ${title.length}`);
      assert.ok(description.length >= 70 && description.length <= 155, `${pair} description length ${description.length}`);
    }
  }
});

test('city planner links preload the city and up to two related cities', () => {
  const url = new URL(getCityPlannerUrl('london'), 'https://myzonetime.com');
  const cities = url.searchParams.get('cities').split(',');

  assert.equal(cities.length, 3);
  assert.equal(cities[0], 'lon');
});
