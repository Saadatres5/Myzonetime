# MyZoneTime SEO Change Log

Permanent record of SEO, content, performance and accuracy changes.
Each entry records date, affected URLs, change, reason, tests and result.
Production deployment requires owner approval for the specific change;
entries marked "branch only" are not live until merged and deployed.

## 2026-12-23 — branch `semrush-fixes-2026-12-23` (branch only, not deployed)

- **URLs:** sitewide robots/schema; `/time-difference/*`; `/dubai`;
  `/ar`, `/es`, `/hi`, `/bangkok`, `/istanbul`, `/kuala-lumpur`,
  `/holidays`, `/timezone/mdt`, `/timezone/mst`, `/us/central-time`,
  `/week-number`, `/work-hours-calculator`, `/world-clock-widget`
- **Change:** Semrush audit (100 pages, 2026-12-23) fixes: removed
  non-standard `Content-Signal` and `Agentmap` robots.txt directives
  (generator + public file + check guard; AI catalog remains discoverable
  via Link headers/llms.txt, content-signal preference is lost);
  converted all `WebApplication` JSON-LD nodes to `WebPage` and removed
  app-only properties (69 pages flagged: Google software-app rich results
  require a real aggregateRating/review, which must not be invented);
  pair-page H1 changed to "City vs City: Time Difference" so it no longer
  duplicates the title; related-pair blocks now interleave both cities
  and surface rare extra pairs first (the six flagged Dubai pair pages
  gain multiple related inbound links; Dubai city page already linked
  them); added genuine explanatory sections to the 13 low text-to-HTML
  ratio pages/templates.
- **Reason:** Owner asked to fix everything Semrush pointed out; no fake
  ratings, no paid anything, money-page titles unchanged.
- **Tests:** unit tests 62/62 pass (one new related-links regression
  test); full build 336 pages, check:pages 0 errors / 0 warnings,
  orphans 0 (2026-12-23).
- **Result:** Pending owner approval to merge/deploy. Semrush re-audit
  needed after deploy to confirm counts clear.

## 2026-12-23 — branch `converter-optimize` (branch only, not deployed)

- **URLs:** `/timezone-converter`
- **Change:** Added dynamic IANA examples (9:00 AM today Dubai–London,
  New York–London, Mumbai–Dubai, Sydney–Singapore; tap to load in
  converter), contextual links to `/world-clock` and
  `/time-difference-calculator`. Title/meta/canonical unchanged.
- **Reason:** GSC query "time zone converter" ~6,152 imp/1 click;
  competitor page is short/tool-only — practical examples add usefulness
  without pushing converter down.
- **Tests:** see commit; unit + full build run before push.
- **Result:** Pending owner approval to merge/deploy.

## 2026-12-23 — branch `seo-changelog` (branch only, not deployed)

- **URLs:** repository root; `/timezone/pst`
- **Change:** Added this permanent `SEO_CHANGELOG.md`. Removed Vancouver
  from the PST entry's `relatedCities` data in
  `apps/web/src/data/timezoneData.js` (the rendered "Major Cities in PST"
  list already excluded Vancouver; this removes the remaining data-level
  association).
- **Reason:** Under the newest IANA time zone rules Vancouver stays on
  UTC−7 year-round, so it should not be associated with PST (UTC−8).
  The PST FAQs already explain the traditional/new-rules distinction and
  were left unchanged. Vancouver remains listed under PDT (UTC−7), which
  matches its year-round offset.
- **Tests:** Unit tests 61/61 pass; full build 336 pages, 0 failed,
  check:pages 0 errors / 0 warnings, orphans 0 (2026-12-23).
- **Result:** Pending owner approval to merge/deploy. No production change.

## 2026-12-22

- **URLs:** `/timezone-converter`
- **Change:** Meta description now starts "Free time zone converter…"
  (exact target keyword, 149 chars); four natural exact-keyword mentions
  added (intro, how-to, DST, chart sections). Title unchanged.
  Commit `10c653d`.
- **Reason:** Page analyzer vs timeanddate: keyword missing from meta
  description; density diluted by city dropdowns. Owner approved
  meta + keyword only.
- **Tests:** Tests 61/61; build 336 pages, 0 errors, orphans 0;
  validator expectations updated in same change.
- **Result:** Deployed and verified live 2026-12-22. Reindexing submitted
  manually by owner (Google submit had errored once; live test passed).

- **URLs:** `/timezone-converter`
- **Change:** Readability rewrite — intro, guide, chart text and all
  15 FAQ answers in short sentences, simpler words, transition words.
  Title/meta unchanged; all offsets/gaps/DST facts kept exact.
  Commit `27cb184`.
- **Reason:** Analyzer flagged sentence length, word complexity and
  transition words; owner asked to fix them too.
- **Tests:** Tests 61/61; build 336 pages, 0 errors, orphans 0.
- **Result:** Deployed and verified live 2026-12-22.

- **URLs:** sitewide (homepage headers/catalogs)
- **Change:** WebMCP registration moved to `document.modelContext`
  (navigator fallback); ARD catalogs `/.well-known/ai-catalog.json`,
  `/.well-known/ard.json`, `/.well-known/api-catalog`; Link headers,
  robots Agentmap, llms.txt updated. Commit `e0b301c`.
- **Reason:** Owner asked to reach WebMCP/ARD 6/6; spec had moved from
  `navigator.modelContext` to `document.modelContext`.
- **Tests:** Tests 61/61; build 336 pages; local catalog 200.
- **Result:** Live; owner's checker showed WebMCP 6/6 (4 tools) and
  Lighthouse Agentic Browsing 4/4. Remaining checker "blocked" items
  were Hostinger bot protection, not site code.

- **URLs:** sitewide
- **Change:** Performance — lazy Radix header menus, vendor-radix chunk
  excluded from modulepreload, immutable 1-year cache for hashed assets,
  GTM/AdSense on first interaction or 5s idle. Commit `6b62cd0`.
- **Reason:** PageSpeed desktop 87 (TBT 290ms, unused JS).
- **Tests:** Tests pass; build 336 pages, 0 errors.
- **Result:** Live; owner PageSpeed desktop 95, Accessibility 100,
  SEO 100, Agentic Browsing 4/4.

## 2026-12-21

- **URLs:** pair pages, `/paris`
- **Change:** Accuracy cleanup — constant-gap pair footnote/qualifier
  wording, year-round label, Paris converter link. Commit `60e3c1e`.
- **Reason:** Residual wording from 2026-12-20 DST fix.
- **Tests:** Validator/zoneFacts updated; build passed.
- **Result:** Verified live 2026-12-21.

- **URLs:** sitewide
- **Change:** PageSpeed — async font stylesheet, AdSense idle load,
  long image cache, duplicate hints removed. No content/title/meta
  change. Commit `8395048`.
- **Reason:** Homepage mobile 72 (LCP 7.2s); owner: fix mobile+desktop,
  don't hurt SEO.
- **Tests:** Build 336 pages.
- **Result:** Live; mobile 99 (LCP 1.1s, CLS 0), desktop 100, SEO 100.
  Field CWV data still insufficient.

- **URLs:** GitHub repository only
- **Change:** README with live tool links; repo description/homepage/
  topics set. Commit `b152501`.
- **Reason:** Owner asked for GitHub repo presence for backlink/brand.
- **Result:** Live on GitHub; no site deployment impact.

## 2026-12-20

- **URLs:** `/paris`, `/meeting-planner`, `/riyadh`, `/bangkok`,
  `/world-clock-widget`, `/timezone-converter`, time-difference pages
- **Change:** Moz phase 1 — ranking keyword clusters (rank 1–30 useful
  set mapped to existing pages). Commit `92d6493`.
- **Reason:** Owner-supplied 78k Moz keyword-gap files; only 55 useful
  rank 1–30 keywords; authority, not page count, is the constraint.
- **Tests:** Tests 61/61; build 336 pages, orphans 0.
- **Result:** Verified live. Measure positions over 2–4 weeks.

- **URLs:** `/sunrise-sunset` (14 cities), homepage, `/moon-phase`,
  Hawaii pages, timer presets
- **Change:** Moz phase 2 — low-difficulty keywords. Commit `ae336b2`.
- **Tests/Result:** Build passed; verified live.

- **URLs:** `/timezone/utc`, `/timezone/pst`, `/timezone/gmt`,
  `/timezone/est`, `/timezone/cst`, California pair pages
- **Change:** Moz phase 3 — abbreviation conversion FAQs, pair-gap FAQs,
  per-page dates. Commit `4174e62`.
- **Tests/Result:** Build passed; verified live. Known minor residual:
  PST/Vancouver association (addressed 2026-12-23 branch above).

- **URLs:** constant-gap pair pages (e.g. London–Lisbon)
- **Change:** DST copy fix for pairs whose gap never changes.
  Commit `f188ecb`.
- **Reason:** IANA-validated accuracy; footnote residual fixed 2026-12-21.
- **Result:** Verified live.

## 2026-12-19

- **URLs:** `/india-time`
- **Change:** India page improvement — 10-city table, Doha/Toronto/
  Los Angeles/Hong Kong sections, H2s, internal links, QuickFacts,
  FAQ. Title unchanged. Commit `b36b5e1`.
- **Reason:** Position collapsed ~9.6 → ~33; impressions 85,550 → 410.
- **Tests:** Build/tests passed.
- **Result:** Verified live.

- **URLs:** existing pages sitewide; new `/time-zone-map`
- **Change:** Keyword batches A–F (~346 P1 keywords from GSC/Trends/
  competitor pool of 3,000 candidates) on existing pages; new
  interactive time zone map (SVG, UTC−12…+14, fractional zones).
  Commits `4265681`, `600ce2a`, `68ef94d`, `3d0e639`, `399ae86`,
  `df5ed68`.
- **Reason:** Owner direction: ≥3,000 ranking keywords inserted in
  appropriate places — implemented as prioritized batches, not stuffing.
- **Tests:** Tests 61/61; build 336 pages.
- **Result:** Verified live. Remaining ~2,654 lower-priority keywords
  held until P1 measured.

## 2026-12-18

- **URLs:** `/global-meeting-overlap-index`
- **Change:** CC BY 4.0 license added to Dataset schema. Commit `a68d1f2`.
- **Result:** Live; dataset validation passed (email 2026-12-19).

- **URLs:** `/pages-sitemap.xml` → `/sitemap.xml`
- **Change:** Legacy sitemap 301 redirect; single sitemap.xml.
  Commit `174ca32`.
- **Result:** Verified live.

## 2026-12-16

- **URLs:** sitewide
- **Change:** Phase 6 AEO — visible FAQs matching schema, QuickFacts,
  markdown without frozen clocks (`5fa137c`). Phase 7 performance —
  GTM deferred, ad space reserved, CSS −38%, AA contrast (`5e5ce41`).
  AdSense placements mapped to responsive units, Auto ads OFF
  (`74bf089`, owner-authorized).
- **Tests/Result:** Build passed; verified live.

- **URLs:** city/timezone/pair pages
- **Change:** Audit batches 1–3 — seasonal FAQ facts, Vancouver/
  Casablanca prose, orphans 64 → 0, embed, meta lengths, duplicate
  URLs, canonical slash, i18n, thin pages, deterministic validation
  across Node/tzdata; Node 22 pinned. Commits `6a7c4ab`, `f10346c`,
  `1c8bb6e`, `466e23d`, `7e97e17`.
- **Reason:** Hostinger Node 18 tzdata differed; validation must be
  deterministic.
- **Result:** Verified live.

- **URLs:** `/daylight-saving-time`, `/global-meeting-overlap-index`,
  `/meeting-planner`
- **Change:** Flagship assets — DST Transition Calendar 2027
  (`c9d485c`); Global Meeting Overlap Index 2027, 17 cities, 9–5
  overlap, methodology, Dataset CC BY (`ab487d4`); planner calendar
  export .ics + Google Calendar (`5e478ab`).
- **Result:** Verified live; overlap index is a main deep-link target.

- **URLs:** +52 pages, then 335 pages total
- **Change:** Keyword expansion batch 1 (+40 pairs, +12 timezone pages,
  304 pages, `6464ce9`); abbreviation defined-offset display
  (`33cdba9`); Push A synonym FAQs/conversion chart (`fe97bd8`);
  Push B Florida, detector, Spanish, Mountain Time, +26 cities
  (335 pages, `bb18f1a`).
- **Tests/Result:** Build passed; verified live. 90-day zero-impression
  rollback-to-noindex rule applies to expansion pages.

## 2026-12-15

- **URLs:** top pages (`/time-calculator`, `/india-time`,
  `/meeting-planner`, `/timezone-converter`, `/hijri-calendar`),
  homepage unchanged
- **Change:** Title/meta rewrite pack for CTR (top-5 titles exact;
  money-page titles then frozen until ~2027-01-12 CTR comparison;
  converter meta exception approved 2026-12-22).
- **Reason:** Baseline CTR 0.097% on 363,980 impressions
  (2026-09-13–12-12 export); CTR/snippet is the biggest lever.
- **Result:** Verified live 2026-12-15; indexing requested 2026-12-16.

- **URLs:** sitewide
- **Change:** Fix phases 1–5 + agent readiness — IANA-validated factual
  fixes, bare planner/converter URLs, Popular time tools sitewide,
  sitemap, pair-page 500s, About founder + Methodology, Organization
  schema (Dubai, AE locality only — no invented street/postal),
  footer contact, WebMCP early registration, honest lastmod.
  Commits incl. `3adb60f`, `e42660e`, `fb2d8f6`.
- **Tests:** Full build before push; `check-pages.mjs` exact-fact
  expectations updated with copy changes (build gate).
- **Result:** Deployed/verified live 2026-12-15–16.

## Measurement notes

- Search Console baseline (export 2026-12-14): 363,980 impressions,
  352 clicks, CTR 0.097%, position ~12.5.
- Latest checked 2026-12-22 (data to 2026-12-20): 28d 53 clicks,
  68,216 impressions, CTR ~0.1%, position 17.8; indexed 247;
  no manual action/security issue. Impressions fell sharply
  2026-12-17–20, coinciding with December core-update rollout and
  recrawl after large 2026-12-15–16 changes (likely, not proven).
  No rollback; recovery check scheduled 2026-12-26.
- Moz 2026-12-16: DA 7, PA 22, 213 ranking keywords.
- Clicks target: 1,000–2,000/month; checkpoints 150 → 300 → 500 →
  1,000 → 2,000 rolling-28-day clicks.
