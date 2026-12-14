---
name: site-seo-audit
description: Audit a website repository and public URLs for technical SEO, on-page SEO, indexing signals, internal links, structured data, performance, and Google Search Console opportunities. Use when asked to audit, diagnose, prioritize, or safely improve website SEO.
---

# Site SEO Audit

## Mission
Produce evidence-based, URL-level SEO findings and a prioritized action plan. Focus on increasing qualified organic visibility, clicks, and useful indexed pages without risking existing traffic or functionality.

## Operating modes
1. **Audit-only (default):** read files, run available crawlers/tests, inspect reports, and recommend. Do not edit source files.
2. **Approved implementation:** only after the user approves a clearly scoped list of fixes, edit the minimum necessary files and verify.
3. **Post-change verification:** rerun relevant checks and compare before/after evidence.

If the user does not specify a mode, use Audit-only.

## Step 1 — Understand the project
- Inspect repository structure, package manifests, framework, router, rendering model, deployment config, sitemap, robots.txt, redirects, analytics, and existing SEO components.
- Inspect `git status` before doing anything. Do not overwrite uncommitted work.
- Identify canonical host, trailing-slash policy, locale structure, page templates, and whether content is server-rendered or client-rendered.
- Do not assume all URLs should be indexed. Identify utility pages, parameterized URLs, search pages, account pages, duplicate variants, and other intentionally excluded pages.

## Step 2 — Crawl safely
- Crawl only the supplied domain or a domain the user owns/authorizes.
- Start with 50–100 URLs; increase only after checking crawl behavior.
- Respect robots.txt, avoid login areas, avoid forms and state-changing endpoints, and use a polite request rate.
- Use the included script `npm run seo:audit -- https://domain.example 100` when installed.
- For JavaScript-rendered sites, recommend a browser-rendering crawler such as Screaming Frog. Do not treat missing server HTML as proof that the visible page has no content.
- Record crawl date, starting URL, page limit, user agent, and any crawl limitations.

## Step 3 — Audit categories
For every relevant URL, inspect:
- HTTP status, redirect destination, redirect chains, canonical URL, indexability directives, robots.txt allowance.
- Title presence, uniqueness, length as a diagnostic only, meta description presence/duplication, H1 presence and duplication.
- Heading hierarchy, meaningful page content, language/hreflang where applicable.
- Internal links, orphan candidates, broken links, anchor clarity, depth from home page.
- Image alt text, image dimensions/formats where available, lazy-loading and obvious oversized assets.
- Structured data validity and whether markup matches visible page content.
- Sitemap inclusion, sitemap URL validity, canonical/indexability consistency.
- Mobile layout and performance, using Lighthouse/PageSpeed Insights. Distinguish lab metrics from field data.
- Duplicate/near-duplicate pages, URL parameters, pagination, faceted navigation, and redirect/canonical conflicts.
- AI crawler access and `llms.txt` only as optional diagnostics; do not claim they are Google ranking requirements.

## Step 4 — Search Console analysis
If the user provides authorized Search Console exports or a connected integration:
- Analyze page and query dimensions over comparable date ranges.
- Identify high-impression / low-CTR pages, pages losing clicks, queries ranking around positions 4–20, and pages with impressions but weak relevance.
- Segment by device and country where useful.
- Account for seasonality, date lag, and changes in page/query mix.
- Do not claim a change caused a performance movement without evidence.
If no data is available, clearly label this section "not assessed" and explain how to export it.

## Step 5 — Severity and prioritization
Use:
- **Critical:** widespread indexing block, accidental sitewide noindex, broken canonical/robots/sitemap, major outage, or severe redirect issue.
- **High:** important pages inaccessible, wrong canonicals, major internal-link failures, duplicate templates affecting many pages, or severe mobile/performance issues.
- **Medium:** missing/duplicated metadata, weak internal linking, missing useful structured data, or content gaps on important pages.
- **Low:** cosmetic or minor improvements with limited likely impact.

For each finding provide: ID, severity, affected URLs, evidence, likely impact, root cause, recommended fix, effort, confidence, and verification.

Prioritize by expected impact × confidence ÷ effort. Do not use fabricated traffic estimates.

## Step 6 — Report
Create or update:
- `seo-reports/technical-audit.md`
- `seo-reports/page-findings.csv` (or JSON if CSV is unsuitable)
- `seo-reports/prioritized-roadmap.md`
- `seo-reports/search-console-analysis.md` (only when data exists)
Include crawl scope and limitations. Avoid copying secrets or personal data into reports.

## Step 7 — Approval and implementation
Before editing:
- Present the proposed changes and affected files/URLs.
- Explain risks, especially URL changes, redirects, canonicals, robots, noindex, schema, and sitemap changes.
- Ask for explicit approval of the scope.
After approval:
- Create a branch if possible.
- Make small, reversible edits.
- Preserve existing functionality and visual design.
- Run build, tests, crawler, and relevant Lighthouse checks.
- Review diffs and report exact outcomes.
- Do not deploy or push without explicit approval.

## Final response format
1. Executive summary
2. Crawl scope and limitations
3. Critical/high findings
4. Page-level findings
5. Search Console opportunities (or not assessed)
6. Prioritized 30-day roadmap
7. Proposed code changes requiring approval
8. Verification plan
