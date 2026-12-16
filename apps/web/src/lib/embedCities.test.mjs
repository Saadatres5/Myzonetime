import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveEmbedCities, EMBED_MAX_CITIES } from './embedCities.js';

test('embed defaults to the five cities with no query', () => {
  assert.deepEqual(
    resolveEmbedCities('').map(c => c.id),
    ['nyc', 'lon', 'dxb', 'tyo', 'syd'],
  );
});

test('embed resolves ?cities= ids in order', () => {
  const cities = resolveEmbedCities('?cities=lon,nyc');
  assert.deepEqual(cities.map(c => c.name), ['London', 'New York']);
  assert.equal(cities[0].timezone, 'Europe/London');
});

test('embed ignores unknown/duplicate ids and falls back when none valid', () => {
  assert.deepEqual(
    resolveEmbedCities('?cities=lon,lon,not-a-city,<script>').map(c => c.id),
    ['lon'],
  );
  assert.equal(resolveEmbedCities('?cities=../../etc').length, 5);
});

test('embed caps the city count', () => {
  const many = Array.from({ length: 40 }, (_, i) => `x${i}`).join(',');
  assert.ok(resolveEmbedCities(`?cities=lon,nyc,dxb,tyo,syd,par,ber,sin,bom,lax,yyz,ruh,${many}`).length <= EMBED_MAX_CITIES);
});
