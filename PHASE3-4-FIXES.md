# Phase 3 leftover + Phase 4 fixes (2026-12-15, by Lapis)
Apply by copying these files over the repo at the same paths, then build/prerender + run tests (node --test apps/web/src/lib/zoneFacts.test.mjs) before deploy.

Note: founder section, Person/Organization entity graph, methodology section and llms.txt author/methodology links were already present in the uploaded zip — kept as-is.

Changed:
- apps/web/src/pages/cities/NewYork.jsx — London/Paris table rows now explicit-subject generated sentences ("London is 5 hours ahead of New York...").
- apps/web/src/lib/zoneFacts.js — no DST-transition caveat when neither zone observes DST; fixed missing "of" in seasonal gap sentences.
- apps/web/src/lib/zoneFacts.test.mjs — direction assertions (London/Paris ahead of NY, Mumbai ahead of Dubai no-caveat, Sydney ahead of India).
- apps/web/src/pages/AboutPage.jsx — planner up to 10 cities; removed "under 2 seconds" and "collect no personal data" claims (consent-managed cookies wording); pair count computed from INDEXABLE_PAIRS; Hijri methodology corrected to Umm al-Qura (was Kuwaiti algorithm, contradicting the tool); device-clock basis disclosed.
- apps/web/src/pages/HomePage.jsx — "load instantly" -> "load fast"; "every continent" -> "worldwide".
- apps/web/src/components/Footer.jsx — Methodology link added.
- apps/web/src/seo/cityMetadata.js — getPairPageMeta no longer throws for valid pairs whose cities lack SEO pages (berlin-and-warsaw etc. were HTTP 500 in Hostinger logs); returns generic pair meta. Fixes the 500s on /time-difference/* non-indexable pairs.
