/**
 * generate-sitemap.mjs
 * Builds public/sitemap.xml and public/robots.txt from the single source of
 * truth: the ROUTES list in prerender.mjs, plus dynamic data files.
 *
 * Run BEFORE `vite build` so sitemap.xml ships in dist/.
 * Wired into package.json as part of `npm run build:ssg`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getSitemapRoutes } from '../src/seo/routeRegistry.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE = 'https://myzonetime.com';
// Honest lastmod: date of the last substantive sitewide change
// (2026-12-16: Phases 6-7 plus audit-fix batches 1-3 — meta
// descriptions, footer language switcher, internal linking, embed,
// content expansions and schema dateModified changed across
// effectively every page; Push A the same day added footer US
// time-zone links to every page and substantively changed the
// money/city pages it touched, so the uniform date stays honest).
// Bump ONLY when page content substantively changes; never set it
// to the build date.
const SITE_LAST_MODIFIED = '2026-12-16';
const LANGUAGE_HOME_PAGES = {
  '/': 'en',
  '/ar': 'ar',
  '/hi': 'hi',
  '/es': 'es',
};

function urlEntry({ url }) {
  const alternates = LANGUAGE_HOME_PAGES[url]
    ? Object.entries(LANGUAGE_HOME_PAGES).map(([path, lang]) =>
        `    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE}${path}" />`
      ).join('\n')
    : '';
  return `  <url>
    <loc>${SITE}${url}</loc>
    <lastmod>${SITE_LAST_MODIFIED}</lastmod>
${alternates ? `${alternates}\n` : ''}  </url>`;
}

async function generate() {
  const entries = getSitemapRoutes().map(route => urlEntry({ url: route.path }));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

  const outPath = path.resolve(__dirname, '../public/sitemap.xml');
  fs.writeFileSync(outPath, xml, 'utf-8');
  console.log(`✅  sitemap.xml written — ${entries.length} URLs → ${outPath}`);

  // ── robots.txt ──────────────────────────────────────────────────────────
  const robots = `User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

# Tool-state parameters remain indexable through canonical URLs
Disallow: /api/
Disallow: /embed/
Disallow: /health
Disallow: /_next/

Sitemap: ${SITE}/sitemap.xml
Agentmap: ${SITE}/.well-known/ai-catalog.json
`;
  const robotsPath = path.resolve(__dirname, '../public/robots.txt');
  fs.writeFileSync(robotsPath, robots, 'utf-8');
  console.log(`✅  robots.txt written → ${robotsPath}`);
}

generate().catch(err => {
  console.error('Sitemap generation failed:', err);
  process.exit(1);
});
