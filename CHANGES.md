# Fix pass — what changed and why

## Indexing / SEO (from the Search Console export)
- **One canonical URL per city pair.** New `apps/web/src/seo/timeDiffPairs.js` is the single source of truth (React page, sitemap generator, pre-renderer and server.js all import it). `/time-difference/dubai-and-london`, `/dubai-london` and the reversed forms now **301 on the server** to `/time-difference/london-and-dubai`. Before, they were 200 pages that redirected only in JavaScript, so Google indexed ~25 duplicates.
- **Thin-page pruning without deleting anything.** 104 pairs stay indexable (all pairs among the 13 hub cities + 26 pairs with proven search demand). Every other pair still works for visitors but is `noindex, follow` (meta + `X-Robots-Tag`) and out of the sitemap.
- **Real 404s.** Unknown slugs (`/foo`, `/timezone/mst`, `/time-difference/dubai-and-india`) returned 200 + client-side redirect (soft 404). They now return HTTP 404 + noindex.
- **Pair pages are no longer thin:** a per-pair conversion table and computed DST status (replacing generic DST text).
- **Sitemaps** list only canonical, indexable URLs and only slugs that exist (removed `dubai-and-india`, `/timezone/mst`, non-canonical pairs). `lastmod` is the deploy date, not "now" on every request.
- **robots.txt** was being overwritten at every build by the generator (it dropped the Disallow rules and the sitemap index). Fixed; generator and server now agree.
- **Prerendering:** `npm run build` now actually pre-renders (210 pages). Pre-rendered HTML previously carried two titles/canonicals per page, the first being the homepage's. Fixed. A clean `_shell.html` is kept so the server's fallback pages get correct meta (the old injection markers never existed in the template).
- Beijing pairs 404'd (wrong city id `bej`→`bjs`). "India" pair links in translations now point to Mumbai/Delhi.
- Static server no longer bounces `/dubai` → `/dubai/` (it fought the no-trailing-slash redirect).
- `og:image` pointed to a missing `.jpg` / unsupported `.svg`; now a real 1200x630 `og-image.png`.

## Bugs
- `TimeDifferencePairPage`: hooks ran after early returns (Rules of Hooks violation, crash when navigating between pairs); schema used undefined `city.tz`.
- All internal pair links (footer, city pages, translations, calculator page, related pairs) now use canonical URLs.
- `fetchPriority` React warning in HomePage.

## Housekeeping
- Removed debug scripts/logs. Verified: `npm run build` OK, 210 pages pre-rendered, 0 failed; server tested for 301/404/noindex/sitemaps.

## After deploying
1. Run `npm install` (root), then restart the Node app.
2. Search Console: resubmit `https://myzonetime.com/sitemap-index.xml`; use "Validate fix" on the duplicate/soft-404 reports.
3. Give it 2-4 weeks before judging results.

# Audit pass (Dec 2026)
- **Prerender no longer breaks on re-run.** `prerender.mjs` used `dist/index.html` as its template, which after the first run is the rendered homepage, so running `npm run prerender` twice stamped the homepage title/canonical onto all 242 pages. It now prefers the clean `_shell.html`.
- **Complete social tags on every page.** 141 pages lacked `og:url`, 14 lacked `twitter:card`, 9 lacked `og:image`, and the privacy/terms pages lacked `og:title`/`og:description`. `prerender.mjs` now fills any missing og:/twitter: tag from the page's own title, description and canonical.
- Removed the five leftover debug scripts/logs from `scripts/` (listed as removed above but still committed).
- Verified: build OK (242 pages, 0 failed), no duplicate titles/descriptions, one canonical and one h1 per page, all 242 sitemap URLs return 200, 0 broken internal links, 301/404/noindex rules behave as documented.

# GSC Wizard pass (Dec 2026)
Data: Search Console `sc-domain:myzonetime.com`, 2026-11-02 to 2026-11-29 vs 2026-10-05 to 2026-11-01.
- Clicks 147 (+10), impressions 112,099 (+13,396), CTR 0.13%, avg position 12.97 (was 11.13). Almost all impressions sit at positions 4-10 and 21+ with very low CTR, so snippets are the main lever.
- **Snippet rewrites (CTR):** `/time-calculator` (51,946 impressions, 30 clicks, 0.06% CTR at pos 10.3), `/timezone-converter` ("time zone converter": 9,818 impressions at pos 6.8, 0.23% CTR) and `/time-difference-calculator`. Titles and descriptions changed in the page Helmet blocks and mirrored in `seoConfig.js`. Judge after 2-4 weeks.
- **Cannibalization:** `/time-calculator` and `/time-difference-calculator` both ranked for "time difference calculator"; descriptions now separate the intents (add/subtract vs hours between cities).
- **Share images:** 10 pages (home, world clock, timers, calendars...) used `favicon.svg` as og:image/twitter:image, which social platforms don't render. All now use `og-image.png`.
- Not fixable in code, to watch: clicks per day fell from 7.1 to 3.4 between the first and second half of November while avg position drifted from ~10.6 to ~16.5; `/london` fell from position 36 to 49.7; `/meeting-planner` clicks -29% vs Aug-Sep; "what time is it" splits across /paris, /world-clock, /oslo (low volume).
