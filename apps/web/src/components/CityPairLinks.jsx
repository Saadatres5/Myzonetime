import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { indexablePairsForCity } from '@/seo/timeDiffPairs.js';

const titleCase = (slug) => slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

/**
 * Links from a city page to every indexable time-difference pair involving
 * that city, so pair pages have real inbound internal links from both of
 * their city pages instead of relying on the sitemap alone.
 */
export default function CityPairLinks({ slug }) {
  const pairs = indexablePairsForCity(slug);
  if (pairs.length === 0) return null;
  const cityName = titleCase(slug);
  return (
    <section className="py-10 border-t border-border/40">
      <div className="container max-w-3xl mx-auto px-4">
        <h2 className="text-2xl font-bold tracking-tight mb-6">Time difference pages for {cityName}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {pairs.map(({ pair, other }) => (
            <Link
              key={pair}
              to={`/time-difference/${pair}`}
              className="flex items-center justify-between px-4 py-3 rounded-xl bg-card border border-border/50 hover:border-primary/40 hover:bg-primary/5 transition-colors text-sm"
            >
              <span>{cityName}–{titleCase(other)} time difference</span>
              <ArrowRight className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
