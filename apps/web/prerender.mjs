/**
 * prerender.mjs
 * Generates static HTML files for all routes using React's renderToString.
 * Run after `vite build` with: node prerender.mjs
 *
 * Output: dist/ directory gets one index.html per route path.
 * The hosting server (Netlify/Vercel/GitHub Pages) serves these static files
 * to crawlers, while the client-side JS hydrates the app for users.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir   = path.resolve(__dirname, 'dist');
const template  = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
// Keep the untouched Vite output: server.js uses it as the shell for routes that are not pre-rendered.
fs.writeFileSync(path.join(distDir, '_shell.html'), template, 'utf-8');

// Find the entry-server output file (filename has hash)
const serverAssetsDir = path.join(distDir, 'server', 'assets');
const serverEntry = fs.readdirSync(serverAssetsDir)
  .find(f => f.startsWith('entry-server') && f.endsWith('.js'));

if (!serverEntry) {
  console.error('❌  Could not find entry-server*.js in dist/server/assets/');
  process.exit(1);
}

// ── All routes to pre-render ─────────────────────────────────────────────────
// Static routes
const STATIC_ROUTES = [
  '/',
  '/world-clock',
  '/timezone-converter',
  '/stopwatch',
  '/timer',
  '/countdown',
  '/date-calculator',
  '/work-hours-calculator',
  '/meeting-planner',
  '/ai-meeting-planner',
  '/hijri-calendar',
  '/india-time',
  '/time-calculator',
  '/time-management-tips',
  '/windows-time-settings',
  '/time-difference-calculator',
  '/world-clock-widget',
  '/about',
  '/privacy-policy',
  '/terms-of-service',
  '/contact-us',
  '/timezone',
  // Tier-1 city pages
  '/london',
  '/dubai',
  '/new-york',
  '/tokyo',
  '/singapore',
  '/sydney',
  '/riyadh',
  '/abu-dhabi',
  '/istanbul',
  '/oslo',
  '/bangkok',
  '/paris',
  '/kuala-lumpur',
  // New competitive pages
  '/sunrise-sunset',
  '/week-number',
  '/unix-time',
  '/prayer-times',
  // Multilingual pages
  '/ar',
  '/hi',
  '/es',
];

// Dynamic routes come straight from the data files, so we never pre-render
// a slug that has no page (that used to produce empty "not found" HTML files).
const { CITY_SEO_DATA } = await import('./src/data/cityPageData.js');
const { TIMEZONE_DATA } = await import('./src/data/timezoneData.js');
const { INDEXABLE_PAIRS } = await import('./src/seo/timeDiffPairs.js');

const CITY_SLUGS = Object.keys(CITY_SEO_DATA);
const TZ_SLUGS   = Object.keys(TIMEZONE_DATA);
const TD_PAIRS   = [...INDEXABLE_PAIRS];

const ALL_ROUTES = [
  ...STATIC_ROUTES,
  ...CITY_SLUGS.map(s => `/${s}`),
  ...TZ_SLUGS.map(s => `/timezone/${s}`),
  ...TD_PAIRS.map(s => `/time-difference/${s}`),
  // deduplicate
].filter((v, i, a) => a.indexOf(v) === i);

// ── Write static HTML for each route ─────────────────────────────────────────
async function prerender() {
  // Load the SSR build (filename is hashed by Vite)
  const { render } = await import(`./dist/server/assets/${serverEntry}`);

  let success = 0;
  let failed  = 0;

  for (const url of ALL_ROUTES) {
    try {
      const helmetContext = {};
      const { html, helmetContext: ctx } = await render(url, helmetContext);

      // Extract helmet tags
      const { helmet } = ctx;
      const headTags = helmet
        ? [
            helmet.title?.toString()       || '',
            helmet.meta?.toString()        || '',
            helmet.link?.toString()        || '',
            helmet.script?.toString()      || '',
          ].join('\n    ')
        : '';

      // Inject rendered HTML + head tags into template
      // The template carries default (homepage) title/description/robots/canonical/
      // og/twitter tags. Strip them first so each page only has its OWN tags —
      // otherwise every page ships two canonicals and the first one points at "/".
      const stripped = template
        .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
        .replace(/<meta\s+name="(?:description|robots|keywords)"[^>]*>\s*/gi, '')
        .replace(/<meta\s+(?:property="og:[^"]*"|name="twitter:[^"]*")[^>]*>\s*/gi, '')
        .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '');

      let page = stripped
        .replace('<!--app-head-->', headTags)
        .replace('<!--app-html-->', html);

      // Carry <html lang/dir> from Helmet (e.g. /ar, /hi, /es) into the static file.
      const htmlAttrs = helmet?.htmlAttributes?.toString()?.trim();
      if (htmlAttrs) {
        page = page.replace(/<html[^>]*>/i, `<html ${htmlAttrs}>`);
      }

      // Write to dist directory
      const filePath = url === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, url.slice(1), 'index.html');

      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      fs.writeFileSync(filePath, page, 'utf-8');

      console.log(`✅  ${url}`);
      success++;
    } catch (err) {
      console.error(`❌  ${url} — ${err.message}`);
      failed++;
    }
  }

  console.log(`\n📦  Pre-render complete: ${success} pages built, ${failed} failed.`);
}

prerender().catch(err => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
