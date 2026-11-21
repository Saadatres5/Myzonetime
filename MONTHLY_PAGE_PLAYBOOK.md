# MyZoneTime — Monthly Page-Addition Playbook

Goal: add pages that Google will actually **index** — not just pages that exist.
Rule of thumb: **10–20 genuinely useful pages a month beats 200 thin ones.**
Your own Search Console data proves it: hundreds of near-duplicate pages were
"Crawled – currently not indexed" or deliberately noindexed.

## Monthly routine (about 1–2 hours of work)

1. **Review last month (Search Console → Pages).** Note how many of last month's
   new URLs are "Indexed". If fewer than ~70% indexed after 3–4 weeks, add *fewer,
   richer* pages this month and improve the stuck ones first.
2. **Pick the batch** from the backlog below (or from Search Console → Performance →
   queries with impressions but no page). Prefer topics people really search
   ("time in X", "what is XYZ time zone").
3. **Write the data** in `apps/web/src/data/cityPageData.js` (cities) or
   `timezoneData.js` (time zones). Copy the newest "BATCH" block as a template.
4. **Build and run the quality gate:**
   ```
   npm run build --prefix apps/web
   npm run check:pages --prefix apps/web      # must show 0 errors
   ```
5. **Deploy**, then in Search Console: resubmit `/sitemap-index.xml` and use
   *URL Inspection → Request indexing* for the 5–10 most important new URLs
   (daily quota is small; don't spam it).
6. **Record** the batch (date, URLs) at the bottom of this file so next month's
   review knows what to measure.

## Page requirements (every new page must pass all of these)

**Content (what Google decides on)**
- Unique, hand-written overview of 60+ words (the gate enforces it; aim for 80–120) that says
  something specific: what the city/zone is known for, DST rules, weekend/working days, typical business hours.
- 5+ FAQs with *specific* answers (numbers, dates, rules). Never copy an answer from another page.
- Every fact must be correct — verify offsets and DST rules (timeanddate.com, IANA tzdata)
  before publishing. Wrong time facts on a time site destroy trust.
- Don't add pages for places you can't write something distinct about.

**Technical (the gate checks these automatically)**
- Returns HTTP 200, is in the sitemap, one canonical tag equal to its own URL.
- Indexable (no noindex), unique `<title>` (≤ ~65 chars) and unique meta description (70–160 chars).
- Exactly one `<h1>`, 250+ words of rendered body text, JSON-LD present.
- 3+ internal links out, and **at least one other page links in** (add it to a
  neighbour's `relatedCities` / `relatedTimezones`) — orphan pages are rarely indexed.
- Never link to a page that doesn't exist (the site now hides such links, but fix the data too).

**Do NOT**
- Bulk-generate pages from a template with only the city name swapped.
- Make parameter URLs (`?from=`, `?cities=`) crawlable — they stay noindex + blocked on purpose.
- Add city-pair pages unless there is search demand; pairs are indexable only when listed
  in `EXTRA_PAIRS` in `apps/web/src/seo/timeDiffPairs.js`.

## Backlog (ready-made, already linked from existing pages)

Time zones: `hkt`, `ict`, `eat`, `wet`, `trt`, `sast`, `myt`
Cities: `boston`, `houston`, `dublin`, `brisbane`, `sharjah`, `san-francisco`,
`bangalore`, `copenhagen`, `osaka`, `kyiv`, `reykjavik`, `saint-petersburg`

Suggested cadence: Month 2 → `hkt, ict, eat, sast` + `houston, boston, dublin, brisbane`;
Month 3 → `wet, trt, myt` + `san-francisco, bangalore, copenhagen, osaka`; then new ideas from Search Console.

## Also fix over time (quality of existing pages)
Many older city pages have fewer than 5 FAQs and some FAQ answers are shared
between pages (the gate lists them as WARN). Rewriting 3–5 of these a month
improves the pages Google already crawled-but-didn't-index.

## Batch log
- 2026-11: Batch 1 — time zones `aedt ast bst cdt cest kst mst nzst pdt pkt`;
  cities `baghdad islamabad frankfurt seattle dallas montreal`.
