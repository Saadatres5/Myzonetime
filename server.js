/**
 * MyZoneTime — server.js (SEO-FIXED VERSION)
 *
 * SEO fixes applied:
 *  1. SSR meta tag injection per route (title, description, canonical, OG, JSON-LD)
 *  2. A single canonical link in each HTML document
 *  3. Dynamic sitemap.xml with all 21 routes (replaces static file)
 *  4. Corrected robots.txt with Sitemap declaration
 *  5. X-Robots-Tag header removed from normal pages (was accidentally blocking indexing)
 *  6. Proper 404 handler (prevents soft-404s)
 *  7. HSTS + security headers moved here (belt-and-suspenders with .htaccess)
 *  8. /health route excluded from sitemap and given X-Robots-Tag: noindex
 *  9. City pages now have unique, keyword-rich meta (not duplicates of home)
 *10. Rate-limiter kept; using a lightweight custom in-memory implementation
 */

"use strict";

const express    = require("express");
const path       = require("path");
const fs         = require("fs");
const helmet     = require("helmet");
const compression = require("compression");

const app  = express();
// Behind Hostinger's proxy: trust exactly one hop so req.ip is the real client and
// a visitor cannot dodge rate limits by forging X-Forwarded-For.
app.set("trust proxy", 1);
const PORT = process.env.PORT || 3000;
const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://myzonetime.com";
const DIST = path.join(__dirname, "apps/web/dist");

// Shared /time-difference/ URL rules (same module the React app, sitemap
// generator and pre-renderer use). Loaded once at startup; the server only
// begins listening after this resolves (see bottom of file).
let PAIRS = null;
const PAIRS_READY = import(require("url").pathToFileURL(path.join(__dirname, "apps/web/src/seo/timeDiffPairs.js")).href)
  .then(m => { PAIRS = m; })
  .catch(err => { console.error("Could not load timeDiffPairs.js:", err.message); });
let CITY_META = null;
const CITY_META_READY = import(require("url").pathToFileURL(path.join(__dirname, "apps/web/src/seo/cityMetadata.js")).href)
  .then(m => { CITY_META = m; })
  .catch(err => { console.error("Could not load cityMetadata.js:", err.message); });

// ─── 1. Compression ────────────────────────────────────────────────────────
app.use(compression({ level: 6 }));

// ─── 2. Security headers (helmet) ──────────────────────────────────────────
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc:  ["'self'"],
        scriptSrc:   ["'self'", "'unsafe-inline'", "https://pagead2.googlesyndication.com",
                      "https://*.googlesyndication.com", "https://partner.googleadservices.com",
                      "https://www.googletagservices.com", "https://fundingchoices.google.com",
                      "https://fundingchoicesmessages.google.com",
                      "https://*.adtrafficquality.google",
                      "https://www.googletagmanager.com", "https://www.google-analytics.com",
                      "https://adservice.google.com", "https://googleads.g.doubleclick.net"],
        styleSrc:    ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc:     ["'self'", "https://fonts.gstatic.com"],
        imgSrc:      ["'self'", "data:", "https:", "https://images.unsplash.com"],
        connectSrc:  ["'self'", "https://api.open-meteo.com", "https://www.google-analytics.com", "https://api.groq.com",
                      "https://pagead2.googlesyndication.com", "https://*.googlesyndication.com",
                      "https://googleads.g.doubleclick.net", "https://*.doubleclick.net",
                      "https://fundingchoices.google.com", "https://fundingchoicesmessages.google.com",
                      "https://*.adtrafficquality.google"],
        frameSrc:    ["https://googleads.g.doubleclick.net", "https://tpc.googlesyndication.com",
                      "https://*.googlesyndication.com", "https://*.doubleclick.net",
                      "https://fundingchoices.google.com", "https://fundingchoicesmessages.google.com",
                      "https://www.google.com",
                      "https://*.adtrafficquality.google"],
        frameAncestors: ["'self'"],          // prevents clickjacking
        objectSrc:   ["'none'"],
        baseUri:     ["'self'"],             // prevents base tag injection
        formAction:  ["'self'"],             // prevents form hijacking
        upgradeInsecureRequests: [],
      },
    },
    hsts:                 { maxAge: 31536000, includeSubDomains: true, preload: true },
    referrerPolicy:       { policy: "strict-origin-when-cross-origin" },
    crossOriginOpenerPolicy:   { policy: "same-origin-allow-popups" }, // needed for Google Sign-In/Ads popups
    crossOriginResourcePolicy: { policy: "cross-origin" },             // allows CDN assets
  })
);

// The world-clock widget (/embed/*) exists to be iframed on other people's sites.
// Everywhere else we keep clickjacking protection (frame-ancestors 'self').
app.use((req, res, next) => {
  if (req.path.startsWith("/embed/")) {
    res.removeHeader("X-Frame-Options");
    const csp = res.getHeader("Content-Security-Policy");
    if (csp) res.setHeader("Content-Security-Policy", String(csp).replace(/frame-ancestors [^;]*/, "frame-ancestors *"));
  }
  next();
});

// ─── 3. HTTPS + non-www redirect (defence-in-depth — .htaccess does this too) ─
app.use((req, res, next) => {
  if (process.env.NODE_ENV === "production") {
    const isHttp = req.headers["x-forwarded-proto"] === "http";
    const isWww = req.headers.host && req.headers.host.toLowerCase().startsWith("www.");
    if (isHttp || isWww) {
      return res.redirect(301, `${BASE.replace(/\/+$/, "")}${req.originalUrl}`);
    }
  }
  next();
});

// ─── 4. Rate limiting — EXEMPT Googlebot and major crawlers ──────────────
const rateLimitMap = new Map();
app.use((req, res, next) => {
  const ua = (req.headers['user-agent'] || '').toLowerCase();
  // Exempt all major search engine crawlers from rate limiting
  if (ua.includes('googlebot') || ua.includes('bingbot') || ua.includes('yandex') ||
      ua.includes('duckduckbot') || ua.includes('slurp') || ua.includes('facebookexternalhit') ||
      ua.includes('twitterbot') || ua.includes('linkedinbot') || ua.includes('applebot') ||
      // AI search / answer-engine crawlers
      ua.includes('gptbot') || ua.includes('oai-searchbot') || ua.includes('chatgpt-user') ||
      ua.includes('claudebot') || ua.includes('claude-searchbot') || ua.includes('claude-user') ||
      ua.includes('perplexitybot') || ua.includes('perplexity-user') || ua.includes('google-extended') ||
      ua.includes('bingpreview') || ua.includes('duckassistbot')) {
    return next();
  }
  const ip  = req.ip || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const win = rateLimitMap.get(ip) || { count: 0, reset: now + 60_000 };
  if (now > win.reset) { win.count = 0; win.reset = now + 60_000; }
  win.count++;
  rateLimitMap.set(ip, win);
  if (win.count > 300) {
    return res.status(429).set("Retry-After", "60").send("Too Many Requests");
  }
  next();
});

// ─── 4b. Noindex all query-parameter URLs ────────────────────────────────────
// URLs like /meeting-planner?cities=dxb,lon are shared tool states, not pages.
// Even though robots.txt blocks crawling, add X-Robots-Tag as belt-and-suspenders
// so if Google somehow accesses them, they are never indexed.
app.use((req, res, next) => {
  if (req.query && Object.keys(req.query).length > 0) {
    res.set("X-Robots-Tag", "noindex, nofollow");
  }
  next();
});
app.use((req, res, next) => {
  if (req.path.startsWith("/api/") || req.path === "/api" ||
      req.path.startsWith("/embed/") || req.path === "/health") {
    res.set("X-Robots-Tag", "noindex, nofollow");
  }
  next();
});
app.use(express.json({ limit: '16kb' }));

// ─── 5b. Anthropic API proxy (/api/ai-meeting) ─────────────────────────────
// Keeps the Anthropic API key server-side; browser calls /api/ai-meeting.
const AI_RATE = new Map(); // simple per-IP rate limit: 20 req/min
app.post('/api/ai-meeting', async (req, res) => {
  const ip  = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const ai  = AI_RATE.get(ip) || { count: 0, reset: now + 60_000 };
  if (now > ai.reset) { ai.count = 0; ai.reset = now + 60_000; }
  ai.count++;
  AI_RATE.set(ip, ai);
  if (ai.count > 20) return res.status(429).json({ error: 'Too many requests. Please wait a minute.' });

  const { messages, system } = req.body;
  if (!Array.isArray(messages) || !messages.length) {
    return res.status(400).json({ error: 'Invalid request.' });
  }

  const apiKey = process.env.SDT_API_KEY;
  if (!apiKey) return res.status(503).json({ error: 'AI service not configured.' });

  try {
    const upstream = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        // llama-3.3-70b-versatile was shut down by Groq on 2026-08-16. Override with AI_MODEL if Groq retires this one too.
        model:      process.env.AI_MODEL || 'openai/gpt-oss-120b',
        max_tokens: 2048,                 // reasoning models spend part of this on thinking
        reasoning_effort: 'low',          // fast answers for scheduling questions
        messages:   [{ role: 'system', content: system || '' }, ...messages],
      }),
    });
    const data = await upstream.json();
    if (!upstream.ok) {
      console.error('AI upstream error', upstream.status, data?.error?.message || '');   // visible in your host logs
      return res.status(upstream.status === 401 ? 503 : upstream.status).json({ error: data?.error?.message || 'AI error.' });
    }
    // Normalise to Anthropic-style response shape the frontend expects
    res.json({ content: [{ text: data.choices?.[0]?.message?.content || '' }] });
  } catch (err) {
    res.status(502).json({ error: 'Could not reach AI service.' });
  }
});

// ─── 5. Static assets (1-year cache for hashed filenames) ──────────────────
app.use("/assets", express.static(path.join(DIST, "assets"), {
  maxAge: "365d",
  immutable: true,
}));

// ─── 6. robots.txt ──────────────────────────────────────────────────────────
app.get("/robots.txt", (req, res) => {
  res.set("Content-Type", "text/plain");
  res.set("Cache-Control", "public, max-age=86400"); // cache 24h
  const publicRobots = path.join(__dirname, "apps/web/public/robots.txt");
  const distRobots = path.join(DIST, "robots.txt");
  const robotsPath = fs.existsSync(publicRobots) ? publicRobots : distRobots;
  if (!fs.existsSync(robotsPath)) {
    return res.status(404).send("robots.txt not found");
  }
  res.send(fs.readFileSync(robotsPath, "utf8").replace(
    /Sitemap: https:\/\/myzonetime\.com\/sitemap-index\.xml/g,
    `Sitemap: ${BASE}/sitemap-index.xml`,
  ).replace(
    /Sitemap: https:\/\/myzonetime\.com\/sitemap\.xml/g,
    `Sitemap: ${BASE}/sitemap.xml`,
  ));
});

// ─── Sitemap cache (1 hour) — prevents slow generation causing 403 timeouts ─
const DEPLOY_DATE = new Date().toISOString().split('T')[0]; // lastmod = last deploy, not 'now'
const _sitemapCache = new Map();
function getCached(key, buildFn) {
  const hit = _sitemapCache.get(key);
  if (hit && Date.now() - hit.t < 3600000) return hit.xml;
  const xml = buildFn();
  _sitemapCache.set(key, { xml, t: Date.now() });
  return xml;
}

// ─── Fallback paths (used if file-parsing fails) ──────────────────────────
const FALLBACK_CITY_PATHS = [
  '/dubai','/abu-dhabi','/london','/new-york','/paris','/tokyo',
  '/singapore','/sydney','/bangkok','/istanbul','/kuala-lumpur','/oslo','/riyadh',
];
const FALLBACK_TZ_PATHS = [
  '/timezone/utc','/timezone/gmt','/timezone/est','/timezone/edt','/timezone/cst',
  '/timezone/pst','/timezone/ist','/timezone/gst','/timezone/cet','/timezone/eet',
  '/timezone/jst','/timezone/sgt','/timezone/aest','/timezone/msk',
];

// ─── Sitemap helpers ───────────────────────────────────────────────────────
function xmlUrl(loc, lastmod, changefreq, priority) {
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
}
function sitemapHeader() {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;
}
function sitemapFooter() { return `</urlset>`; }
function sendXml(res, body) {
  res.set('Content-Type', 'application/xml; charset=utf-8');
  res.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  // NOTE: Do NOT add X-Robots-Tag: noindex to sitemaps — that blocks Google from reading them!
  res.send(body);
}

// ─── sitemap-index — dual routes (.xml + extension-less WAF bypass) ─────────
app.get(['/sitemap-index.xml', '/sitemap-index'], (req, res) => {
  const xml = getCached('index', () => {
    const today = DEPLOY_DATE;
    return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${BASE}/sitemap.xml</loc><lastmod>${today}</lastmod></sitemap>
  <sitemap><loc>${BASE}/city-sitemap.xml</loc><lastmod>${today}</lastmod></sitemap>
  <sitemap><loc>${BASE}/timezone-sitemap.xml</loc><lastmod>${today}</lastmod></sitemap>
  <sitemap><loc>${BASE}/time-difference-sitemap.xml</loc><lastmod>${today}</lastmod></sitemap>
</sitemapindex>`;
  });
  sendXml(res, xml);
});

// ─── sitemap.xml — core tool pages ─────────────────────────────────────────
app.get(['/sitemap.xml', '/sitemap'], (req, res) => {
  const xml = getCached('sitemap', () => {
  const today = DEPLOY_DATE;
  const urls = CORE_ROUTES
    .concat([
      { path: '/privacy-policy',     priority: '0.3', changefreq: 'yearly'  },
      { path: '/terms-of-service',   priority: '0.3', changefreq: 'yearly'  },
      { path: '/contact-us',         priority: '0.4', changefreq: 'yearly'  },
      { path: '/world-clock-widget', priority: '0.5', changefreq: 'monthly' },
    ])
    .map(r => xmlUrl(`${BASE}${r.path}`, today, r.changefreq, r.priority))
    .join('\n');
  return `${sitemapHeader()}\n${urls}\n${sitemapFooter()}`;
  });
  sendXml(res, xml);
});

// ─── city-sitemap — dual routes, cached, with fallback ───────────────────
app.get(['/city-sitemap.xml', '/city-sitemap'], (req, res) => {
  const xml = getCached('city', () => {
    const today = DEPLOY_DATE;
    try {
      const paths = getCityRoutePaths();
      const list = paths.length > 0 ? paths : FALLBACK_CITY_PATHS;
      return `${sitemapHeader()}\n${list.map(p => xmlUrl(`${BASE}${p}`, today, 'weekly', '0.8')).join('\n')}\n${sitemapFooter()}`;
    } catch(e) {
      return `${sitemapHeader()}\n${FALLBACK_CITY_PATHS.map(p => xmlUrl(`${BASE}${p}`, today, 'weekly', '0.8')).join('\n')}\n${sitemapFooter()}`;
    }
  });
  sendXml(res, xml);
});

// ─── timezone-sitemap — dual routes, cached, with fallback ─────────────────
app.get(['/timezone-sitemap.xml', '/timezone-sitemap'], (req, res) => {
  const xml = getCached('timezone', () => {
    const today = DEPLOY_DATE;
    const indexUrl = '';
    try {
      const paths = getTimezoneRoutePaths().filter(p => p !== '@timezone-index@');
      const list = paths.length > 0 ? paths : FALLBACK_TZ_PATHS;
      return `${sitemapHeader()}\n${list.map(p => xmlUrl(`${BASE}${p}`, today, 'weekly', '0.7')).join('\n')}\n${sitemapFooter()}`;
    } catch(e) {
      return `${sitemapHeader()}\n${FALLBACK_TZ_PATHS.map(p => xmlUrl(`${BASE}${p}`, today, 'weekly', '0.7')).join('\n')}\n${sitemapFooter()}`;
    }
  });
  sendXml(res, xml);
});

// ─── time-difference-sitemap — dual routes, CACHED (canonical, indexable pairs only) ───────────────
app.get(['/time-difference-sitemap.xml', '/time-difference-sitemap'], (req, res) => {
  const xml = getCached('timediff', () => {
    const today = DEPLOY_DATE;
    const urls = getTimeDifferenceRoutes()
      .map(r => xmlUrl(`${BASE}${r.path}`, today, r.changefreq, r.priority))
      .join('\n');
    return `${sitemapHeader()}\n${urls}\n${sitemapFooter()}`;
  });
  sendXml(res, xml);
});

// ─── 7. ads.txt ────────────────────────────────────────────────────────────
app.get("/ads.txt", (req, res) => {
  res.set("Content-Type", "text/plain");
  res.send("google.com, pub-5444446255342320, DIRECT, f08c47fec0942fa0\n");
});

// ─── 8. llms.txt ───────────────────────────────────────────────────────────
// Served from the built file (apps/web/public/llms.txt) so it can be edited as plain Markdown.
app.get("/llms.txt", (req, res) => {
  res.set("Content-Type", "text/plain; charset=utf-8");
  res.set("Cache-Control", "public, max-age=3600");
  const file = path.join(DIST, "llms.txt");
  if (fs.existsSync(file)) return res.send(fs.readFileSync(file, "utf8"));
  res.send(
`# MyZoneTime

> Free world clock and time zone tools: live time in 363 supported cities, time zone converter, meeting planner and time difference calculator.

## Tools
- [World Clock](${BASE}/world-clock): live clocks for 363 supported cities
- [Time Zone Converter](${BASE}/timezone-converter): convert a time between places
- [Meeting Planner](${BASE}/meeting-planner): find the best meeting time across time zones
`
  );
});

// ─── 9. Agent-ready endpoints: Markdown negotiation, MCP server, server card ──
// timeTools.js is shared with the browser (WebMCP) so both expose identical tools.
let TT = null;
const TT_READY = import(require("url").pathToFileURL(path.join(__dirname, "apps/web/src/lib/timeTools.js")).href)
  .then(m => { TT = m; })
  .catch(err => { console.error("Could not load timeTools.js:", err.message); });

const MCP_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const MCP_INFO = { name: "myzonetime", title: "MyZoneTime", version: "1.0.0" };
const MCP_INSTRUCTIONS =
  "Read-only time zone tools. Use city names (e.g. 'Dubai') or IANA zones (e.g. 'Asia/Dubai'). " +
  "Results are daylight-saving aware. Pages on " + BASE + " are also available as Markdown via 'Accept: text/markdown'.";

function agentCors(res) {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.set("Access-Control-Allow-Headers", "Content-Type, Accept, Authorization, MCP-Protocol-Version, Mcp-Session-Id");
  res.set("Cross-Origin-Resource-Policy", "cross-origin");   // helmet default would block cross-origin readers
}

// Does the client prefer Markdown over HTML? (explicit "text/markdown" only; browsers never send it)
function prefersMarkdown(accept) {
  if (!accept || !/text\/markdown/i.test(accept)) return false;
  let md = -1, html = -1;
  accept.split(",").forEach((part, i) => {
    const [type, ...params] = part.trim().toLowerCase().split(";");
    const qp = params.map(p => p.trim()).find(p => p.startsWith("q="));
    const q = qp ? parseFloat(qp.slice(2)) : 1;
    if (type === "text/markdown" && md < 0) md = q > 0 ? q + (1 - i / 1000) * 0.0001 : 0;
    if (type === "text/html" && html < 0) html = q > 0 ? q + (1 - i / 1000) * 0.0001 : 0;
  });
  return md > 0 && md >= html;
}

app.use((req, res, next) => {
  if ((req.method === "GET" || req.method === "HEAD") && req.path === "/") {
    res.append("Link", `<${BASE.replace(/\/+$/, "")}/>; rel="alternate"; type="text/markdown"`);
    res.append("Link", `<${BASE}/llms.txt>; rel="describedby"; type="text/plain"`);
  }
  next();
});

app.use((req, res, next) => {
  if ((req.method !== "GET" && req.method !== "HEAD") || !prefersMarkdown(req.headers.accept)) return next();
  const p = req.path.replace(/\/+$/, "") || "/";
  if (p !== p.toLowerCase() || p.includes("..") || /\.[a-z0-9]+$/i.test(p) ||
      p.startsWith("/api") || p.startsWith("/mcp") || p.startsWith("/.well-known") || p === "/health") return next();
  const file = p === "/" ? path.join(DIST, "index.md") : path.join(DIST, p.slice(1), "index.md");
  if (!fs.existsSync(file)) return next();           // no Markdown for this route → normal HTML flow
  const md = fs.readFileSync(file, "utf8");
  res.vary("Accept");
  res.set("Content-Type", "text/markdown; charset=utf-8");
  res.set("Cache-Control", "public, s-maxage=300, stale-while-revalidate=86400");
  res.set("x-markdown-tokens", String(Math.ceil(md.length / 4)));
  res.set("Link", `<${BASE}${p === "/" ? "/" : p}>; rel="canonical"`);
  res.send(md);
});

function mcpHandle(msg) {
  const isObj = msg && typeof msg === "object" && !Array.isArray(msg);
  if (!isObj || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return { jsonrpc: "2.0", id: isObj && msg.id !== undefined ? msg.id : null, error: { code: -32600, message: "Invalid Request" } };
  }
  const hasId = msg.id !== undefined && msg.id !== null;
  if (!hasId) return null;                                   // notification: no response
  const ok = result => ({ jsonrpc: "2.0", id: msg.id, result });
  const err = (code, message) => ({ jsonrpc: "2.0", id: msg.id, error: { code, message } });
  const params = msg.params && typeof msg.params === "object" ? msg.params : {};
  switch (msg.method) {
    case "initialize": {
      const v = MCP_VERSIONS.includes(params.protocolVersion) ? params.protocolVersion : MCP_VERSIONS[0];
      return ok({ protocolVersion: v, capabilities: { tools: { listChanged: false } }, serverInfo: MCP_INFO, instructions: MCP_INSTRUCTIONS });
    }
    case "ping": return ok({});
    case "tools/list": return TT ? ok({ tools: TT.TOOL_DEFS }) : err(-32603, "Tools unavailable");
    case "tools/call": {
      if (!TT) return err(-32603, "Tools unavailable");
      if (typeof params.name !== "string" || !TT.TOOL_DEFS.some(t => t.name === params.name)) return err(-32602, "Unknown tool");
      return ok(TT.runTool(params.name, params.arguments));
    }
    default: return err(-32601, "Method not found");
  }
}

app.options(["/mcp", "/.well-known/mcp/server-card.json"], (req, res) => { agentCors(res); res.status(204).end(); });

app.post("/mcp", (req, res) => {
  agentCors(res);
  res.set("Cache-Control", "no-store");
  const body = req.body;
  if (body === undefined || body === null || typeof body !== "object" || (Array.isArray(body) && body.length === 0)) {
    return res.status(400).json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Send a JSON-RPC 2.0 message with Content-Type: application/json" } });
  }
  if (Array.isArray(body)) {
    const out = body.slice(0, 20).map(mcpHandle).filter(Boolean);
    return out.length ? res.json(out) : res.status(202).end();
  }
  const out = mcpHandle(body);
  return out ? res.json(out) : res.status(202).end();
});

// Streamable HTTP allows a server to decline the optional SSE stream with 405.
app.all("/mcp", (req, res) => {
  agentCors(res);
  res.set("Allow", "POST, OPTIONS").status(405).json({ error: "Use POST with a JSON-RPC 2.0 body. See " + BASE + "/.well-known/mcp/server-card.json" });
});
app.use("/mcp", (err, req, res, next) => {                   // malformed JSON body
  agentCors(res);
  res.status(400).json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
});

app.get("/.well-known/mcp/server-card.json", (req, res) => {
  agentCors(res);
  res.set("Cache-Control", "public, max-age=3600");
  res.json({
    name: MCP_INFO.name,
    version: MCP_INFO.version,
    description: "Free world clock and time zone tools: current time in any city, time zone conversion and time difference. Read-only, no authentication.",
    endpoint: `${BASE}/mcp`,
    serverInfo: MCP_INFO,
    protocolVersion: MCP_VERSIONS[0],
    transport: { type: "streamable-http", endpoint: `${BASE}/mcp` },
    capabilities: { tools: { listChanged: false } },
    authentication: { required: false },
    websiteUrl: BASE,
    documentationUrl: `${BASE}/llms.txt`,
    instructions: MCP_INSTRUCTIONS,
    tools: TT ? TT.TOOL_DEFS.map(t => ({ name: t.name, description: t.description, inputSchema: t.inputSchema })) : [],
  });
});

// ─── 10. Health check (noindex) ────────────────────────────────────────────
function parseTopLevelObjectKeys(filePath, exportName) {
  if (!fs.existsSync(filePath)) return [];
  const text = fs.readFileSync(filePath, 'utf8');
  const marker = `export const ${exportName}`;
  const start = text.indexOf(marker);
  if (start === -1) return [];
  const braceStart = text.indexOf('{', start);
  if (braceStart === -1) return [];

  // Walk the top-level keys of the exported object
  const objectBody = text.slice(braceStart + 1);
  const keys = [];
  let depth = 0;
  let j = 0;
  while (j < objectBody.length) {
    const ch = objectBody[j];
    if (depth === 0) {
      // Keys may be bare (dubai:) or quoted ('abu-dhabi':). Quoted keys were
      // previously skipped, so every hyphenated city/timezone 404'd.
      if (ch === "'" || ch === '"') {
        const q = ch;
        let k = j + 1, key = '';
        while (k < objectBody.length && objectBody[k] !== q && objectBody[k] !== '\n') { key += objectBody[k]; k++; }
        if (objectBody[k] === q) {
          let m = k + 1;
          while (m < objectBody.length && /\s/.test(objectBody[m])) m++;
          if (objectBody[m] === ':' && /^[A-Za-z0-9_\-\/]+$/.test(key)) { keys.push(key); j = m + 1; continue; }
        }
        j++;
        continue;
      }
      if (/[A-Za-z0-9_\-]/.test(ch)) {
        let key = '';
        while (j < objectBody.length && /[A-Za-z0-9_\-]/.test(objectBody[j])) {
          key += objectBody[j];
          j++;
        }
        while (j < objectBody.length && /\s/.test(objectBody[j])) j++;
        if (objectBody[j] === ':') {
          keys.push(key);
        }
        j++;
        continue;
      }
    }

    if (ch === '{') {
      depth++;
    } else if (ch === '}') {
      if (depth > 0) depth--;
    }
    j++;
  }

  return keys;
}

function getCityRoutePaths() {
  const cityFile = path.join(__dirname, 'apps/web/src/data/cityPageData.js');
  const keys = parseTopLevelObjectKeys(cityFile, 'CITY_SEO_DATA');
  return keys.sort().map(key => `/${key}`);
}

function getTimezoneRoutePaths() {
  const tzFile = path.join(__dirname, 'apps/web/src/data/timezoneData.js');
  const keys = parseTopLevelObjectKeys(tzFile, 'TIMEZONE_DATA');
  return ['@timezone-index@', ...keys.sort().map(key => `/timezone/${key}`)];
}

function uniqueRoutes(routes) {
  const seen = new Set();
  return routes.filter(route => {
    if (seen.has(route.path)) return false;
    seen.add(route.path);
    return true;
  });
}

const CORE_ROUTES = [
  { path: "/",                           priority: "1.0", changefreq: "daily"   },
  { path: "/world-clock",                priority: "0.9", changefreq: "daily"   },
  { path: "/timezone-converter",         priority: "0.9", changefreq: "daily"   },
  { path: "/meeting-planner",            priority: "0.8", changefreq: "weekly"  },
  { path: "/ai-meeting-planner",         priority: "0.9", changefreq: "weekly"  },
  { path: "/time-difference-calculator", priority: "0.8", changefreq: "weekly"  },
  { path: "/hijri-calendar",             priority: "0.8", changefreq: "daily"   },
  { path: "/prayer-times",               priority: "0.8", changefreq: "daily"   },
  { path: "/sunrise-sunset",             priority: "0.7", changefreq: "daily"   },
  { path: "/week-number",                priority: "0.7", changefreq: "weekly"  },
  { path: "/unix-time",                  priority: "0.6", changefreq: "daily"   },
  { path: "/stopwatch",                  priority: "0.7", changefreq: "monthly" },
  { path: "/timer",                      priority: "0.7", changefreq: "monthly" },
  { path: "/countdown",                  priority: "0.7", changefreq: "monthly" },
  { path: "/date-calculator",            priority: "0.7", changefreq: "monthly" },
  { path: "/work-hours-calculator",      priority: "0.7", changefreq: "monthly" },
  { path: "/time-calculator",            priority: "0.7", changefreq: "monthly" },
  { path: "/india-time",                 priority: "0.7", changefreq: "daily"   },
  { path: "/time-management-tips",       priority: "0.5", changefreq: "monthly" },
  { path: "/windows-time-settings",      priority: "0.5", changefreq: "monthly" },
  { path: "/timezone",                   priority: "0.8", changefreq: "weekly"  },
  { path: "/about",                      priority: "0.4", changefreq: "yearly"  },
  { path: "/ar",                         priority: "0.8", changefreq: "daily"   },
  { path: "/hi",                         priority: "0.8", changefreq: "daily"   },
  { path: "/es",                         priority: "0.8", changefreq: "daily"   },
];

function getTimeDifferenceRoutes() {
  if (!PAIRS) return [];
  return [...PAIRS.INDEXABLE_PAIRS].sort().map(slug => ({
    path: `/time-difference/${slug}`, priority: '0.6', changefreq: 'weekly',
  }));
}

const ROUTES = uniqueRoutes([
  ...CORE_ROUTES,
  ...getCityRoutePaths().map(path => ({ path, priority: '0.7', changefreq: 'weekly' })),
  ...getTimezoneRoutePaths().map(path => ({
    path: path === '@timezone-index@' ? '/timezone' : path,
    priority: path === '@timezone-index@' ? '0.8' : '0.7',
    changefreq: 'weekly',
  })),
  { path: "/privacy-policy",    priority: "0.3", changefreq: "yearly"  },
  { path: "/terms-of-service",  priority: "0.3", changefreq: "yearly"  },
  { path: "/contact-us",        priority: "0.4", changefreq: "yearly"  },
  { path: "/world-clock-widget",priority: "0.5", changefreq: "monthly" },
]);


// ─── IndexNow key file ─────────────────────────────────────────────────────
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || '7e2f04f815104ea3a0f7af7c1ee2a3ed';
app.get(`/${INDEXNOW_KEY}.txt`, (req, res) => {
  res.set('Content-Type', 'text/plain');
  res.send(INDEXNOW_KEY);
});

// ─── 10. Health check (noindex) ────────────────────────────────────────────
app.get("/health", (req, res) => {
  res.set("X-Robots-Tag", "noindex, nofollow");
  res.json({ status: "ok", uptime: process.uptime() });
});

// ─── 11. Per-route SEO metadata map ────────────────────────────────────────
const SITE_NAME = "MyZoneTime";

const META = {
  "/": {
    title: "World Clock Online — Exact Time Now | MyZoneTime",
    description: "Exact time now in 363 cities, free time zone converter and international meeting planner for global teams. DST-aware, no signup.",
    canonical: `${BASE}/`,
    h1: "World Clock",
    schema: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": SITE_NAME,
      "url": BASE,
      "potentialAction": {
        "@type": "SearchAction",
        "target": { "@type": "EntryPoint", "urlTemplate": `${BASE}/timezone-converter?from={search_term_string}` },
        "query-input": "required name=search_term_string"
      }
    }),
  },
  "/world-clock": {
    title: "World Clock – Live Time in 363 Cities with Seconds",
    description: "Live world clock for 363 cities: compare up to 8 clocks side by side with seconds, UTC offsets and daylight-saving status. Free, no signup.",
    canonical: `${BASE}/world-clock`,
    h1: "World Clock with Seconds — Live Time",
  },
  "/timezone-converter": {
    title: "Time Zone Converter – Convert Time Between Any Two Cities",
    description: "Convert time between any two cities or time zones, DST-aware for the exact date you pick. See the hour difference and share the result with a link.",
    canonical: `${BASE}/timezone-converter`,
    h1: "Time Zone Converter",
  },
  "/meeting-planner": {
    title: "International Meeting Planner – Find Overlapping Work Hours",
    description: "Plan meetings across up to 10 cities for free: see overlapping work hours on one grid, DST-aware for any date, with shareable links. No signup needed.",
    canonical: `${BASE}/meeting-planner`,
    h1: "Meeting Planner",
  },
  "/ai-meeting-planner": {
    title: "AI Meeting Planner for Global Teams | MyZoneTime",
    description: "Describe a global meeting in plain English. IANA time-zone rules calculate local times and AI ranks valid DST-aware meeting slots.",
    canonical: `${BASE}/ai-meeting-planner`,
    h1: "AI Meeting Planner Worldwide",
  },
  "/time-difference-calculator": {
    title: "Time Difference Calculator — Hours Between Cities | MyZoneTime",
    description: "Calculate the exact time difference between any two cities or time zones. Ideal for international travel and remote work.",
    canonical: `${BASE}/time-difference-calculator`,
    h1: "Time Difference Calculator",
  },
  "/hijri-calendar": {
    title: "Hijri Calendar – Today's Islamic Date | MyZoneTime",
    description: "Today's calculated Hijri (Islamic) date alongside the Gregorian calendar. Local moon-sighting practices may differ by a day.",
    canonical: `${BASE}/hijri-calendar`,
    h1: "Hijri Calendar",
  },
  "/india-time": {
    title: "India Time Now – Live IST Clock & Time Difference",
    description: "Current time in India right now (IST, UTC+5:30) with live seconds, plus time difference to London, New York, Dubai, Singapore, Tokyo and Sydney.",
    canonical: `${BASE}/india-time`,
    h1: "India Time Now – Current Time in India",
  },
  "/time-calculator": {
    title: "Time Calculator – Add, Subtract & Hours Between Times",
    description: "Free time calculator: add or subtract hours and minutes, find duration between times, and convert to decimal hours. Handles midnight rollover.",
    canonical: `${BASE}/time-calculator`,
    h1: "Time Calculator",
  },
  "/about": {
    title: "About MyZoneTime — Free World Clock Tools",
    description: "Learn about MyZoneTime's free world clock and time-zone tools for 363 supported cities worldwide.",
    canonical: `${BASE}/about`,
    h1: "About MyZoneTime",
  },
  "/stopwatch": {
    title: "Online Stopwatch — Precision Timer with Lap Recording | MyZoneTime",
    description: "Free online stopwatch with millisecond precision and lap recording. Works in your browser, no download needed.",
    canonical: `${BASE}/stopwatch`,
    h1: "Online Stopwatch",
  },
  "/timer": {
    title: "Online Countdown Timer — Set Any Duration | MyZoneTime",
    description: "Free online countdown timer. Set hours, minutes, and seconds with an audible alert when it reaches zero.",
    canonical: `${BASE}/timer`,
    h1: "Online Timer",
  },
  "/countdown": {
    title: "Event Countdown Timer — Days Until Any Date | MyZoneTime",
    description: "Count down the days, hours, minutes, and seconds to any upcoming event or date.",
    canonical: `${BASE}/countdown`,
    h1: "Event Countdown",
  },
  "/date-calculator": {
    title: "Date Calculator — Days Between Dates | MyZoneTime",
    description: "Count inclusive calendar days, weeks, and weekdays between two dates, with business-day totals.",
    canonical: `${BASE}/date-calculator`,
    h1: "Date Calculator",
  },
  "/work-hours-calculator": {
    title: "Work Hours Calculator — Timesheet & Payroll Tool | MyZoneTime",
    description: "Calculate total work hours from clock-in/clock-out times. Free timesheet calculator for payroll and billing.",
    canonical: `${BASE}/work-hours-calculator`,
    h1: "Work Hours Calculator",
  },
  // City pages — unique titles/descriptions per city (SEO FIX: prevents duplicate content)
  "/dubai": {
    title: "Current Time in Dubai — Dubai Clock, UTC+4 | MyZoneTime",
    description: "What time is it in Dubai right now? Live clock for Dubai, UAE (UTC+4, GST). Convert Dubai time to any city.",
    canonical: `${BASE}/dubai`,
    h1: "Current Time in Dubai",
    schema: citySchema("Dubai", "Dubai, UAE", "Asia/Dubai", "UAE"),
  },
  "/london": {
    title: "Current Time in London — London Clock, GMT/BST | MyZoneTime",
    description: "What time is it in London right now? Live clock for London, UK (GMT/BST). Convert London time to any city.",
    canonical: `${BASE}/london`,
    h1: "Current Time in London",
    schema: citySchema("London", "London, UK", "Europe/London", "UK"),
  },
  "/new-york": {
    title: "Current Time in New York — New York Clock, EST/EDT | MyZoneTime",
    description: "What time is it in New York right now? Live clock for New York, USA (ET). Convert NYC time to any city.",
    canonical: `${BASE}/new-york`,
    h1: "Current Time in New York",
    schema: citySchema("New York", "New York, USA", "America/New_York", "USA"),
  },
  "/tokyo": {
    title: "Tokyo Time Now — Live JST Clock | MyZoneTime",
    description: "Check current time in Tokyo, Japan. Asia/Tokyo uses Japan Standard Time (JST, UTC+9) year-round; Japan does not observe daylight saving.",
    canonical: `${BASE}/tokyo`,
    h1: "Current Time in Tokyo",
    schema: citySchema("Tokyo", "Tokyo, Japan", "Asia/Tokyo", "Japan"),
  },
  "/singapore": {
    title: "Singapore Time Now — Live SGT Clock | MyZoneTime",
    description: "Check current time in Singapore. Asia/Singapore uses Singapore Time (SGT, UTC+8) year-round, with no daylight saving.",
    canonical: `${BASE}/singapore`,
    h1: "Current Time in Singapore",
    schema: citySchema("Singapore", "Singapore", "Asia/Singapore", "Singapore"),
  },
  "/sydney": {
    title: "Current Time in Sydney — Sydney Clock, AEST/AEDT | MyZoneTime",
    description: "What time is it in Sydney right now? Live clock for Sydney, Australia (AEST/AEDT). Convert Sydney time to any city.",
    canonical: `${BASE}/sydney`,
    h1: "Current Time in Sydney",
    schema: citySchema("Sydney", "Sydney, Australia", "Australia/Sydney", "Australia"),
  },
  "/riyadh": {
    title: "Current Time in Riyadh — Riyadh Clock, AST UTC+3 | MyZoneTime",
    description: "What time is it in Riyadh right now? Live clock for Riyadh, Saudi Arabia (AST, UTC+3). Convert Riyadh time instantly.",
    canonical: `${BASE}/riyadh`,
    h1: "Current Time in Riyadh",
    schema: citySchema("Riyadh", "Riyadh, Saudi Arabia", "Asia/Riyadh", "Saudi Arabia"),
  },
  "/abu-dhabi": {
    title: "Current Time in Abu Dhabi — Abu Dhabi Clock, GST UTC+4 | MyZoneTime",
    description: "What time is it in Abu Dhabi right now? Live clock for Abu Dhabi, UAE (GST, UTC+4). Convert Abu Dhabi time instantly.",
    canonical: `${BASE}/abu-dhabi`,
    h1: "Current Time in Abu Dhabi",
    schema: citySchema("Abu Dhabi", "Abu Dhabi, UAE", "Asia/Dubai", "UAE"),
  },
  "/bangkok": {
    title: "Bangkok Time Now — Live ICT Clock | MyZoneTime",
    description: "Check current time in Bangkok, Thailand. Asia/Bangkok uses Indochina Time (ICT, UTC+7) year-round, with no daylight saving.",
    canonical: `${BASE}/bangkok`,
    h1: "Current Time in Bangkok",
    schema: citySchema("Bangkok", "Bangkok, Thailand", "Asia/Bangkok", "Thailand"),
  },
  "/paris": {
    title: "Paris Time Now — France Clock (CET/CEST) | MyZoneTime",
    description: "Check current time in Paris, France. Mainland France uses Europe/Paris: CET (UTC+1) in winter and CEST (UTC+2) in summer; overseas territories differ.",
    canonical: `${BASE}/paris`,
    h1: "Current Time in Paris",
    schema: citySchema("Paris", "Paris, France", "Europe/Paris", "France"),
  },
  "/kuala-lumpur": {
    title: "Kuala Lumpur Time Now — Malaysia Time | MyZoneTime",
    description: "Check current time in Kuala Lumpur, Malaysia. Malaysia Time (MYT, UTC+8) is used nationwide, with no daylight saving time.",
    canonical: `${BASE}/kuala-lumpur`,
    h1: "Current Time in Kuala Lumpur",
    schema: citySchema("Kuala Lumpur", "Kuala Lumpur, Malaysia", "Asia/Kuala_Lumpur", "Malaysia"),
  },
  "/chicago": {
    title: "Chicago Time Now — Live Clock | MyZoneTime",
    description: "What time is it in Chicago right now? Live CST/CDT clock (UTC−6 / UTC−5), daylight saving dates and time differences to major cities.",
    canonical: `${BASE}/chicago`,
    h1: "Current Time in Chicago",
    schema: citySchema("Chicago", "Chicago, USA", "America/Chicago", "USA"),
  },
  "/privacy-policy": {
    title: "Privacy Policy | MyZoneTime",
    description: "Read MyZoneTime's privacy policy to understand how we collect, use, and protect your data.",
    canonical: `${BASE}/privacy-policy`,
    noindex: false,
  },
  "/terms-of-service": {
    title: "Terms of Service | MyZoneTime",
    description: "MyZoneTime terms of service and usage conditions.",
    canonical: `${BASE}/terms-of-service`,
    noindex: false,
  },
  "/contact-us": {
    title: "Contact Us | MyZoneTime",
    description: "Get in touch with the MyZoneTime team. We'd love to hear from you.",
    canonical: `${BASE}/contact-us`,
    noindex: false,
  },
  "/world-clock-widget": {
    title: "Free World Clock Widget — Embed on Any Website | MyZoneTime",
    description: "Free embeddable world clock widget for your website. Shows live time in multiple cities. Easy iframe embed, no signup required.",
    canonical: `${BASE}/world-clock-widget`,
    noindex: false,
  },
};

function citySchema(city, location, timezone, country) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": `Current Time in ${city}`,
    "description": `Live local time in ${location} (${timezone})`,
    "url": `${BASE}/${city.toLowerCase().replace(/\s+/g, "-")}`,
    "about": {
      "@type": "City",
      "name": city,
      "containedInPlace": { "@type": "Country", "name": country }
    }
  });
}

// ─── 12. SPA HTML with SSR meta injection ──────────────────────────────────
// SEO FIX: Google receives unique, crawlable meta tags for every route
// instead of the blank index.html shell.

const INDEX_HTML_PATH = path.join(DIST, "index.html");
// prerender.mjs saves a clean copy of the Vite output as _shell.html because
// it overwrites dist/index.html with the pre-rendered homepage.
const SHELL_HTML_PATH = path.join(DIST, "_shell.html");

// Remove the default (homepage) head tags so route-specific ones are the only ones.
function stripDefaultHead(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta\s+name="(?:description|robots|keywords)"[^>]*>\s*/gi, "")
    .replace(/<meta\s+(?:property="og:[^"]*"|name="twitter:[^"]*")[^>]*>\s*/gi, "")
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "");
}

function renderHtml(routePath, opts = {}) {
  if (!fs.existsSync(INDEX_HTML_PATH) && !fs.existsSync(SHELL_HTML_PATH)) {
    return "<html><body><h1>Build not found. Run npm run build.</h1></body></html>";
  }

  const meta  = { ...(META[routePath] || {
    title:       `${SITE_NAME} — World Clock & Time Zone Tools`,
    description: "Free online world clock, time zone converter, and time tools.",
    canonical:   `${BASE}${routePath}`,
  }) };
  // Dynamic meta generation for routes not present in the static META map
  if (opts.notFound) {
    meta.title = `Page Not Found | ${SITE_NAME}`;
    meta.description = "This page does not exist.";
    meta.canonical = null;
    meta.noindex = true;
  } else if (!META[routePath]) {
    // Helper: turn 'new-york' -> 'New York'
    const formatSlug = s => s.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

    if (routePath.startsWith('/time-difference/')) {
      const tail = routePath.replace('/time-difference/', '');
      const parts = tail.split('-and-');
      if (parts.length === 2) {
        Object.assign(meta, CITY_META.getPairPageMeta(parts[0], parts[1]));
        meta.canonical = `${BASE}${routePath}`;
      }
    } else if (routePath.startsWith('/timezone/')) {
      const tzSlug = routePath.replace('/timezone/', '');
      const tzName = formatSlug(tzSlug);
      meta.title = `${tzName} — Time Zone Info & Current UTC Offset | ${SITE_NAME}`;
      meta.description = `Learn the current UTC offset for ${tzName}. See countries, cities, daylight saving rules, and conversion examples for this time zone.`;
      meta.canonical = `${BASE}${routePath}`;
      meta.schema = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: meta.title,
        description: meta.description,
        url: meta.canonical,
      });
    } else if (/^\/[a-z0-9\-]+$/.test(routePath)) {
      // single city slug, e.g. /istanbul
      const slug = routePath.replace(/^\//, '');
      const cityName = formatSlug(slug);
      meta.title = `Current Time in ${cityName} — ${SITE_NAME}`;
      meta.description = `What time is it in ${cityName} right now? Live local time and timezone information for ${cityName}.`;
      meta.canonical = `${BASE}${routePath}`;
    }
  }

  const citySlug = routePath.replace(/^\//, '');
  if (!opts.notFound && !citySlug.includes('/') && CITY_META.isCityPageSlug(citySlug)) {
    Object.assign(meta, CITY_META.getCityPageMeta(citySlug));
  }

  if (opts.noindex) meta.noindex = true;
  const ogImage = `${BASE}/og-image.png`;
  const robotsMeta = meta.noindex
    ? `<meta name="robots" content="noindex, follow" />`
    : `<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />`;

  const schemaTag = meta.schema
    ? `<script type="application/ld+json">${meta.schema}</script>`
    : "";

  const injected = `
    <title>${meta.title}</title>
    <meta name="description" content="${meta.description}" />
    ${meta.canonical ? `<link rel="canonical" href="${meta.canonical}" />` : ""}
    ${robotsMeta}
    <meta property="og:title" content="${meta.title}" />
    <meta property="og:description" content="${meta.description}" />
    ${meta.canonical ? `<meta property="og:url" content="${meta.canonical}" />` : ""}
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${SITE_NAME}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${meta.title}" />
    <meta name="twitter:description" content="${meta.description}" />
    <meta name="twitter:image" content="${ogImage}" />
    ${schemaTag}`;

  const shellPath = fs.existsSync(SHELL_HTML_PATH) ? SHELL_HTML_PATH : INDEX_HTML_PATH;
  let html = stripDefaultHead(fs.readFileSync(shellPath, "utf8"));
  html = html.replace("<!--app-head-->", injected).replace("<!--app-html-->", "");
  return html;
}

// ─── 13. Static files from dist/ ──────────────────────────────────────────
app.use(express.static(DIST, {
  maxAge: "1h",
  index: false,      // We handle index.html ourselves below
  redirect: false,   // never bounce /dubai -> /dubai/ (we serve one URL: no trailing slash)
  setHeaders: (res, filePath) => {
    if (filePath.endsWith(".xml") || filePath.endsWith(".txt")) {
      res.set("Cache-Control", "public, max-age=3600");
    }
  },
}));

// ─── 14. SPA catch-all — real status codes, one canonical URL per page ─────
const KNOWN_ROUTES = new Set(ROUTES.map(r => r.path));
KNOWN_ROUTES.add("/embed/world-clock");
// Safety net: every pre-rendered page is, by definition, a real page. Never serve
// a 404 status for something that has a built index.html.
(function addPrerenderedRoutes() {
  try {
    const walk = (dir, rel) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        if (!e.isDirectory() || e.name === "assets") continue;
        const sub = path.join(dir, e.name), r = `${rel}/${e.name}`;
        if (fs.existsSync(path.join(sub, "index.html"))) KNOWN_ROUTES.add(r);
        walk(sub, r);
      }
    };
    if (fs.existsSync(DIST)) walk(DIST, "");
  } catch (e) { console.error("prerender route scan failed:", e.message); }
})();

// Old URLs → permanent (server-side) redirects, not client-side <Navigate> on a 200.
const REDIRECTS = {
  "/converter":   "/timezone-converter",
  "/time-difference": "/time-difference-calculator",
  "/newyork":     "/new-york",
  "/abudhabi":    "/abu-dhabi",
  "/world_clock": "/world-clock",
};

function isKnownRoute(pathname) {
  return KNOWN_ROUTES.has(pathname);
}

app.get("*", (req, res) => {
  const qs = req.originalUrl.includes("?") ? req.originalUrl.slice(req.originalUrl.indexOf("?")) : "";
  const rawPath = req.path;

  // Normalise: lowercase + no trailing slash (one URL per page)
  let routePath = rawPath.replace(/\/+$/, "") || "/";
  if (routePath !== routePath.toLowerCase()) routePath = routePath.toLowerCase();
  if (routePath !== rawPath) return res.redirect(301, routePath + qs);

  if (REDIRECTS[routePath]) return res.redirect(301, REDIRECTS[routePath] + qs);

  let isKnown;
  let noindex = false;
  if (routePath.startsWith("/time-difference/")) {
    const slug = routePath.slice("/time-difference/".length);
    if (!PAIRS) {
      isKnown = true;                       // module failed to load: don't hard-fail the site
    } else {
      const canon = PAIRS.canonicalPairSlug(slug);
      if (!canon) {
        isKnown = false;                    // unknown pair → real 404
      } else if (canon !== slug) {
        return res.redirect(301, `/time-difference/${canon}${qs}`);  // legacy / reversed order
      } else {
        isKnown = true;
        noindex = !PAIRS.isIndexablePair(canon);
      }
    }
  } else {
    isKnown = isKnownRoute(routePath);
  }

  if (!isKnown) res.status(404);

  res.vary("Accept");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.set("Cache-Control", isKnown ? "public, s-maxage=300, stale-while-revalidate=86400" : "no-store");
  if (!isKnown || noindex || routePath === "/embed/world-clock") res.set("X-Robots-Tag", "noindex, follow");

  // Pre-rendered HTML (known routes only)
  if (isKnown && !noindex) {
    const prerenderedPath = routePath === "/"
      ? path.join(DIST, "index.html")
      : path.join(DIST, routePath.replace(/^\//, ""), "index.html");
    if (fs.existsSync(prerenderedPath)) {
      return res.send(fs.readFileSync(prerenderedPath, "utf8"));
    }
  }

  // Fallback: SPA shell with route-specific meta
  res.send(renderHtml(routePath, { noindex, notFound: !isKnown }));
});

// ─── 15. Start server ──────────────────────────────────────────────────────
Promise.all([PAIRS_READY, CITY_META_READY, TT_READY]).then(() => app.listen(PORT, "0.0.0.0", () => {
  console.log(`MyZoneTime running on port ${PORT} [${process.env.NODE_ENV || "development"}]`);

  // ── IndexNow ping on every deploy ──────────────────────────────────────────
  if (process.env.NODE_ENV === 'production' && INDEXNOW_KEY) {
    const payload = {
      host: 'myzonetime.com',
      key: INDEXNOW_KEY,
      keyLocation: `${BASE}/${INDEXNOW_KEY}.txt`,
      urlList: [
        `${BASE}/`, `${BASE}/world-clock`, `${BASE}/meeting-planner`,
        `${BASE}/ai-meeting-planner`, `${BASE}/timezone-converter`,
        `${BASE}/time-difference-calculator`, `${BASE}/hijri-calendar`,
        `${BASE}/work-hours-calculator`, `${BASE}/dubai`, `${BASE}/abu-dhabi`,
        `${BASE}/london`, `${BASE}/new-york`, `${BASE}/paris`, `${BASE}/tokyo`,
        `${BASE}/singapore`, `${BASE}/riyadh`, `${BASE}/stopwatch`,
        `${BASE}/timer`, `${BASE}/countdown`,
      ],
    };
    ['https://api.indexnow.org/indexnow','https://www.bing.com/indexnow','https://yandex.com/indexnow'].forEach(engine => {
      fetch(engine, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
      })
      .then(r => console.log(`IndexNow [${engine.split('/')[2]}]: ${r.status}`))
      .catch(e => console.log(`IndexNow [${engine.split('/')[2]}] error: ${e.message}`));
    });
  }
}));

module.exports = app;
