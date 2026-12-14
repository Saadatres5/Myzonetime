# Website development and SEO instructions

- First inspect the existing framework, routing, build scripts, deployment process, and conventions. Do not assume the site uses a particular framework.
- Preserve existing URLs, functionality, analytics, ads, consent controls, and design unless the user explicitly approves a change.
- SEO work must prioritize search usefulness, correct indexing signals, crawlability, relevance, and user experience—not arbitrary keyword density or a target SEO score.
- Never create doorway pages, spun content, keyword-stuffed copy, fake reviews, fake author credentials, or misleading structured data.
- Never add noindex, remove URLs, change canonical URLs, alter redirects, rewrite robots.txt, or replace a sitemap without explaining the impact and obtaining approval.
- Do not change production code during an audit-only task. Produce evidence and recommendations first.
- Every reported issue should include the affected URL(s), evidence, severity, likely impact, proposed fix, and verification method.
- Distinguish observed facts from hypotheses. Do not claim a page is indexed merely because it is present in a sitemap or crawler output.
- Use Google Search Console data when provided or connected. Do not invent clicks, impressions, CTR, positions, or indexing status.
- For performance, distinguish Lighthouse lab results from real-user Core Web Vitals data.
- Before edits, inspect git status and preserve unrelated user changes. Prefer a new branch.
- Make small, reversible changes. Add or update tests where relevant, run the site's build/test commands, and summarize changed files.
- Never deploy, push, submit sitemaps, request indexing, or modify external services without explicit approval.
