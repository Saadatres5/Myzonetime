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
import { getPrerenderRoutes } from './src/seo/routeRegistry.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir   = path.resolve(__dirname, 'dist');
// Prefer the clean shell saved by a previous run: after a prerender, dist/index.html
// is the rendered homepage, and using it as the template would stamp the homepage's
// title/canonical onto every page. A fresh `vite build` empties dist, so a stale
// shell can never survive a rebuild.
const shellPath = path.join(distDir, '_shell.html');
const template  = fs.readFileSync(
  fs.existsSync(shellPath) ? shellPath : path.join(distDir, 'index.html'),
  'utf-8'
);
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

const ALL_ROUTES = getPrerenderRoutes();


// ── Social-tag safety net ────────────────────────────────────────────────────
// Some pages' Helmet blocks omit og:* / twitter:* tags. Fill any gap from the
// page's own title / description / canonical so every page has a full set.
function ensureSocialTags(page) {
  const esc = v => String(v).replace(/&(?!(?:amp|lt|gt|quot|#\d+);)/g, '&amp;').replace(/"/g, '&quot;');
  const title = (page.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim();
  const descTag = page.match(/<meta[^>]+name="description"[^>]*>/i)?.[0] || '';
  const desc = (descTag.match(/content="([^"]*)"/i) || [])[1];
  const canonical = (page.match(/<link[^>]+rel="canonical"[^>]*href="([^"]*)"/i) || [])[1]
    || (page.match(/<link[^>]+href="([^"]*)"[^>]*rel="canonical"/i) || [])[1];
  const IMG = 'https://myzonetime.com/og-image.png';
  const wanted = [
    ['property', 'og:title', title],
    ['property', 'og:description', desc],
    ['property', 'og:url', canonical],
    ['property', 'og:type', 'website'],
    ['property', 'og:image', IMG],
    ['property', 'og:site_name', 'MyZoneTime'],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', desc],
    ['name', 'twitter:image', IMG],
  ];
  const missing = wanted
    .filter(([attr, key, val]) => val && !new RegExp(`<meta[^>]+${attr}="${key}"`, 'i').test(page))
    .map(([attr, key, val]) => `<meta ${attr}="${key}" content="${esc(val)}" />`);
  return missing.length ? page.replace('</head>', `    ${missing.join('\n    ')}\n  </head>`) : page;
}


// ── Per-page third-party gating ──────────────────────────────────────────────
// The shell (index.html) no longer loads AdSense or preconnects Unsplash on
// every page. AdSense loader + ad preconnects are injected only into pages
// that actually render an ad unit (<ins class="adsbygoogle">); the Unsplash
// preconnect only into pages that reference an Unsplash image. The loader
// stays deferred to window load, as before. Client-side navigation to an
// ad page from an ad-less page is covered by AdSenseAd injecting the
// loader itself when it is missing.
const ADSENSE_HEAD = [
  '<link rel="preconnect" href="https://pagead2.googlesyndication.com" />',
  '<link rel="dns-prefetch" href="//googleads.g.doubleclick.net" />',
  '<link rel="dns-prefetch" href="//adservice.google.com" />',
  `<script id="adsense-loader">
    window.addEventListener('load', function() { var done=false; var load=function(){ if(done) return; done=true;
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5444446255342320';
      s.crossOrigin = 'anonymous';
      document.head.appendChild(s); }; ['pointerdown','keydown','touchstart','scroll'].forEach(function(e){window.addEventListener(e,load,{once:true,passive:true});}); if('requestIdleCallback' in window) requestIdleCallback(load,{timeout:5000}); else setTimeout(load,0);
    });
  </script>`,
].join('\n    ');

function gateThirdParty(page) {
  const extras = [];
  if (page.includes('class="adsbygoogle"')) extras.push(ADSENSE_HEAD);
  if (page.includes('images.unsplash.com')) {
    extras.push('<link rel="preconnect" href="https://images.unsplash.com" />');
  }
  return extras.length
    ? page.replace('</head>', `    ${extras.join('\n    ')}\n  </head>`)
    : page;
}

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

      page = gateThirdParty(ensureSocialTags(page));
      // React serialises hreflang as `hrefLang`. HTML attribute names are case-insensitive, but
      // stricter crawlers (e.g. Ahrefs) only recognise the lowercase form, so normalise it.
      page = page.replace(/(<link\b[^>]*?\s)hrefLang=/g, '$1hreflang=');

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

  // ── Embed widget (utility, noindex — not one of the indexable pages) ────
  // Written from the chrome-less embed.html shell: no header/footer/
  // Popular-tools, no GTM/AdSense/fonts. ?cities= is resolved client-side
  // by the lightweight embed entry; the prerendered body shows defaults.
  try {
    const { renderEmbed } = await import(`./dist/server/assets/${serverEntry}`);
    const embedShellPath = path.join(distDir, 'embed.html');
    const embedPage = fs.readFileSync(embedShellPath, 'utf-8')
      .replace('<!--app-html-->', renderEmbed());
    const embedPath = path.join(distDir, 'embed', 'world-clock', 'index.html');
    fs.mkdirSync(path.dirname(embedPath), { recursive: true });
    fs.writeFileSync(embedPath, embedPage, 'utf-8');
    fs.rmSync(embedShellPath); // avoid a duplicate /embed.html URL
    console.log('✅  /embed/world-clock (chrome-less embed)');
  } catch (err) {
    console.error(`❌  /embed/world-clock — ${err.message}`);
    failed++;
  }

  console.log(`\n📦  Pre-render complete: ${success} pages built, ${failed} failed.`);
}

prerender().catch(err => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
