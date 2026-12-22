/**
 * MyZoneTime — server.js (SEO-FIXED VERSION)
 *
 * SEO fixes applied:
 *  1. SSR meta tag injection per route (title, description, canonical, OG, JSON-LD)
 *  2. A single canonical link in each HTML document
 *  3. One generated sitemap.xml shared by the app and server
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
let TZ_DATA = null;
const TZ_DATA_READY = import(require("url").pathToFileURL(path.join(__dirname, "apps/web/src/data/timezoneData.js")).href)
  .then(m => { TZ_DATA = m; })
  .catch(err => { console.error("Could not load timezoneData.js:", err.message); });
let ROUTE_REGISTRY = null;
const ROUTE_REGISTRY_READY = import(require("url").pathToFileURL(path.join(__dirname, "apps/web/src/seo/routeRegistry.js")).href)
  .then(m => { ROUTE_REGISTRY = m; })
  .catch(err => { console.error("Could not load routeRegistry.js:", err.message); });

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

// ─── 4b. Noindex tool-state query URLs only ────────────────────────────────
const TOOL_STATE_PARAMS = new Set(['cities', 'date', 'hours', 'from', 'to']);
app.use((req, res, next) => {
  if (req.query && Object.keys(req.query).some(param => TOOL_STATE_PARAMS.has(param))) {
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
    /Sitemap: https:\/\/myzonetime\.com\/sitemap\.xml/g,
    `Sitemap: ${BASE}/sitemap.xml`,
  ));
});

// ─── One sitemap system: generated static sitemap.xml ─────────────────────
app.get('/sitemap.xml', (req, res) => {
  const sitemapPath = path.join(DIST, 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) return res.status(404).send('sitemap.xml not found');
  res.set('Content-Type', 'application/xml; charset=utf-8');
  res.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.sendFile(sitemapPath);
});
app.get([
  '/sitemap',
  '/sitemap-index.xml',
  '/sitemap-index',
  '/city-sitemap.xml',
  '/city-sitemap',
  '/timezone-sitemap.xml',
  '/timezone-sitemap',
  '/time-difference-sitemap.xml',
  '/time-difference-sitemap',
  '/pages-sitemap.xml',
  '/pages-sitemap',
], (req, res) => res.redirect(301, '/sitemap.xml'));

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
  "Results are daylight-saving aware. Indexable pages on " + BASE + " are also available as Markdown via 'Accept: text/markdown'.";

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

// Routes that have a generated Markdown twin (dist/<route>/index.md).
// Scanned once at startup; only indexable prerendered pages get one, so
// the alternate header below is never advertised for embed/404/noindex
// pair URLs.
const MARKDOWN_ROUTES = new Set();
(function scanMarkdownRoutes() {
  try {
    if (fs.existsSync(path.join(DIST, "index.md"))) MARKDOWN_ROUTES.add("/");
    const walk = (dir, rel) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        if (!e.isDirectory() || e.name === "assets" || e.name === "server") continue;
        const sub = path.join(dir, e.name), r = `${rel}/${e.name}`;
        if (!r.startsWith("/embed") && fs.existsSync(path.join(sub, "index.md"))) MARKDOWN_ROUTES.add(r);
        walk(sub, r);
      }
    };
    if (fs.existsSync(DIST)) walk(DIST, "");
  } catch (e) { console.error("markdown route scan failed:", e.message); }
})();

app.use((req, res, next) => {
  if (req.method === "GET" || req.method === "HEAD") {
    const p = req.path.replace(/\/+$/, "") || "/";
    if (MARKDOWN_ROUTES.has(p)) {
      res.append("Link", `<${BASE.replace(/\/+$/, "")}${p}>; rel="alternate"; type="text/markdown"`);
    }
    if (p === "/") {
      res.append("Link", `<${BASE}/llms.txt>; rel="describedby"; type="text/plain"`);
      res.append("Link", `<${BASE}/.well-known/ai-catalog.json>; rel="describedby"; type="application/ai-catalog+json"`);
      res.append("Link", `<${BASE}/.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"`);
    }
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

// Origin validation (MCP DNS-rebinding guidance). The endpoint is public,
// read-only and unauthenticated, so by default any well-formed http(s)
// Origin is accepted (browser-based MCP clients included) and requests
// without an Origin (non-browser agents) are allowed. Operators can lock
// it down with MCP_ALLOWED_ORIGINS=https://example.com,https://app.example
// — same-origin requests always pass.
function mcpOriginAllowed(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  let parsed;
  try { parsed = new URL(origin); } catch { return false; }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return false;
  const allowlist = (process.env.MCP_ALLOWED_ORIGINS || "")
    .split(",").map(o => o.trim().replace(/\/+$/, "")).filter(Boolean);
  if (!allowlist.length) return true;
  if (parsed.host === req.headers.host) return true;
  return allowlist.includes(origin.replace(/\/+$/, ""));
}

app.options(["/mcp", "/.well-known/mcp/server-card.json"], (req, res) => {
  agentCors(res);
  if (!mcpOriginAllowed(req)) return res.status(403).json({ error: "Origin not allowed" });
  res.status(204).end();
});

app.post("/mcp", (req, res) => {
  agentCors(res);
  if (!mcpOriginAllowed(req)) {
    return res.status(403).json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Origin not allowed" } });
  }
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

// ─── 9b. ARD AI catalog + RFC 9727 API catalog ─────────────────────────────
// Agentic Resource Discovery (ARD 1.0): one manifest at the well-known path
// listing the MCP server, so agents/registries can discover it. Entries must
// carry a urn:air identifier, displayName, an IANA media type, and url XOR data.
function aiCatalog() {
  return {
    specVersion: "1.0",
    host: { displayName: "MyZoneTime", identifier: "did:web:myzonetime.com" },
    entries: [
      {
        identifier: "urn:air:myzonetime.com:mcp:time-tools",
        displayName: "MyZoneTime Time Tools",
        type: "application/mcp-server-card+json",
        url: `${BASE}/.well-known/mcp/server-card.json`,
        description: "Read-only MCP server: current time in any city, time zone conversion and time difference. Daylight-saving aware, no authentication.",
        representativeQueries: [
          "What time is it in Dubai?",
          "Convert 2:30 PM New York time to Dubai time",
          "How many hours difference between London and India?",
        ],
        updatedAt: "2026-12-22T00:00:00Z",
      },
      {
        identifier: "urn:air:myzonetime.com:docs:llms",
        displayName: "MyZoneTime llms.txt",
        type: "text/plain",
        url: `${BASE}/llms.txt`,
        description: "Machine-readable guide to MyZoneTime tools and pages for AI agents.",
        representativeQueries: ["Find a world clock and meeting planner for global teams"],
        updatedAt: "2026-12-22T00:00:00Z",
      },
    ],
  };
}
app.options(["/.well-known/ai-catalog.json", "/.well-known/ard.json", "/.well-known/api-catalog"], (req, res) => {
  agentCors(res);
  res.status(204).end();
});
app.get(["/.well-known/ai-catalog.json", "/.well-known/ard.json"], (req, res) => {
  agentCors(res);
  res.set("Content-Type", "application/ai-catalog+json; charset=utf-8");
  res.set("Cache-Control", "public, max-age=3600");
  res.send(JSON.stringify(aiCatalog(), null, 2));
});
// RFC 9727 API catalog (linkset) pointing at the MCP endpoint + docs.
app.get("/.well-known/api-catalog", (req, res) => {
  agentCors(res);
  res.set("Content-Type", "application/linkset+json; charset=utf-8");
  res.set("Cache-Control", "public, max-age=3600");
  res.send(JSON.stringify({
    linkset: [{
      anchor: `${BASE}/mcp`,
      "service-desc": [{ href: `${BASE}/.well-known/mcp/server-card.json`, type: "application/mcp-server-card+json" }],
      "service-doc": [{ href: `${BASE}/llms.txt`, type: "text/plain" }],
      "service-meta": [{ href: `${BASE}/.well-known/ai-catalog.json`, type: "application/ai-catalog+json" }],
    }],
  }, null, 2));
});

// ─── 10. Health check (noindex) ────────────────────────────────────────────
let CORE_ROUTES = [];
let ROUTES = [];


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

// Server clock for client-side offset correction: browsers compare this
// timestamp with their own clock (accounting for round-trip time) so the
// live clocks stay right even when the visitor's device clock is wrong.
// Read-only, no-store; the /api/ prefix already carries X-Robots-Tag.
app.get("/api/server-time", (req, res) => {
  const now = Date.now();
  res.set("Cache-Control", "no-store");
  res.json({ serverTimeMs: now, iso: new Date(now).toISOString() });
});

// ─── 11. Per-route SEO metadata map ────────────────────────────────────────
const SITE_NAME = "MyZoneTime";

const META = {
  "/": {
    title: "World Clock Online — Exact Time Now | MyZoneTime",
    description: "Exact time now in 363 cities, free time zone converter and international meeting planner for global teams. DST-aware, no signup.",
    canonical: `${BASE}/`,
    h1: "World Clock & Time Zone Tools",
  },
  "/world-clock": {
    title: "World Clock – Live Time in 363 Cities with Seconds",
    description: "Live world clock for 363 cities: compare up to 8 clocks side by side with seconds, UTC offsets and daylight-saving status. Free, no signup.",
    canonical: `${BASE}/world-clock`,
    h1: "World Clock with Seconds — Live Time",
  },
  "/timezone-converter": {
    title: "Time Zone Converter – Convert Time Between Any Two Cities",
    description: "Free time zone converter to convert time between any two cities, DST-aware for the exact date you pick. See the hour difference and share the result.",
    canonical: `${BASE}/timezone-converter`,
    h1: "Time Zone Converter",
  },
  "/meeting-planner": {
    title: "International Meeting Planner – Find Overlapping Work Hours",
    description: "Plan meetings across up to 10 cities for free: see overlapping work hours on one grid, DST-aware for any date, with shareable links. No signup needed.",
    canonical: `${BASE}/meeting-planner`,
    h1: "Meeting Planner",
  },
  "/global-meeting-overlap-index": {
    title: "Global Meeting Overlap Index 2027: Shared Work Hours",
    description: "Which city pairs share the most 9\u20135 work hours in 2027? Ranked overlap data for 17 business cities, generated from IANA time zone rules with DST applied.",
    canonical: `${BASE}/global-meeting-overlap-index`,
    h1: "Global Meeting Overlap Index 2027",
  },
  "/ai-meeting-planner": {
    title: "AI Meeting Planner for Global Teams",
    description: "Describe a global meeting in plain English. IANA time-zone rules calculate local times and AI ranks valid DST-aware meeting slots.",
    canonical: `${BASE}/ai-meeting-planner`,
    h1: "AI Meeting Planner Worldwide",
  },
  "/time-difference-calculator": {
    title: "Time Difference Calculator — Hours Between Cities",
    description: "Find the time difference in hours between any two cities or countries. See who is ahead or behind, DST included, plus the best call times. Free.",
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
    description: "Learn about MyZoneTime and its founder: free world clock, time-zone converter, meeting planner and Hijri tools for 363 supported cities.",
    canonical: `${BASE}/about`,
    h1: "About MyZoneTime",
  },
  "/stopwatch": {
    title: "Online Stopwatch — Free Accurate Timer with Laps",
    description: "Free online stopwatch with millisecond precision and lap recording. Perfect for timing workouts, races, study sessions and productivity sprints.",
    canonical: `${BASE}/stopwatch`,
    h1: "Online Stopwatch",
  },
  "/timer": {
    title: "Online Timer — Set a Timer with Alarm",
    description: "Free online countdown timer with an audible alarm. Set hours, minutes and seconds for workouts, cooking, studying, presentations and more.",
    canonical: `${BASE}/timer`,
    h1: "Online Timer",
  },
  "/countdown": {
    title: "Countdown Timer to a Date — Days Until Any Event",
    description: "Free countdown timer to a date. Set an event, holiday or deadline and see the days, hours and minutes left until it. Track how many days are left.",
    canonical: `${BASE}/countdown`,
    h1: "Event Countdown",
  },
  "/date-calculator": {
    title: "Date Calculator: Days Between Two Dates",
    description: "Free date calculator to count calendar days, weeks, weekdays, and business days between any two dates. Both selected dates are included.",
    canonical: `${BASE}/date-calculator`,
    h1: "Date Calculator",
  },
  "/work-hours-calculator": {
    title: "Work Hours Calculator & Timesheet",
    description: "Calculate work hours, clock-in time and breaks with this free timesheet calculator. Find daily and weekly working hours for payroll or billable time.",
    canonical: `${BASE}/work-hours-calculator`,
    h1: "Work Hours Calculator",
  },
  // City pages — unique titles/descriptions per city (SEO FIX: prevents duplicate content)
  "/dubai": {
    title: "Dubai Time — Live Clock, GST UTC+4 | MyZoneTime",
    description: "Current local time in Dubai, UAE. Gulf Standard Time (GST, UTC+4). No daylight saving. Business hours, time differences to London, New York and India.",
    canonical: `${BASE}/dubai`,
    h1: "Current Time in Dubai",
    schema: citySchema("Dubai", "Dubai, UAE", "Asia/Dubai", "UAE"),
  },
  "/london": {
    title: "London Time — Live Clock, GMT/BST | MyZoneTime",
    description: "Current local time in London, UK. GMT (UTC+0) in winter, BST (UTC+1) in summer. DST dates, business hours, time differences.",
    canonical: `${BASE}/london`,
    h1: "Current Time in London",
    schema: citySchema("London", "London, UK", "Europe/London", "UK"),
  },
  "/new-york": {
    title: "New York Time Now — Live Clock | MyZoneTime",
    description: "Live time in New York: EST in winter and EDT in summer. Check the current clock, daylight saving, and local comparisons.",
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
    description: "Check current time in Singapore with live seconds. Asia/Singapore uses Singapore Time (SGT, UTC+8) year-round, with no daylight saving.",
    canonical: `${BASE}/singapore`,
    h1: "Current Time in Singapore",
    schema: citySchema("Singapore", "Singapore", "Asia/Singapore", "Singapore"),
  },
  "/sydney": {
    title: "Sydney Time Now — Live Clock, AEST/AEDT UTC+10/+11",
    description: "Current time in Sydney. AEST (UTC+10) winter, AEDT (UTC+11) summer. ASX hours, DST dates, time differences to London and New York.",
    canonical: `${BASE}/sydney`,
    h1: "Current Time in Sydney",
    schema: citySchema("Sydney", "Sydney, Australia", "Australia/Sydney", "Australia"),
  },
  "/riyadh": {
    title: "Riyadh Time Now — Live Saudi Arabia Clock | AST",
    description: "Check Riyadh time now live. Arabia Standard Time (AST, UTC+3) does not change for DST. Compare Riyadh time with Dubai, London and New York.",
    canonical: `${BASE}/riyadh`,
    h1: "Current Time in Riyadh",
    schema: citySchema("Riyadh", "Riyadh, Saudi Arabia", "Asia/Riyadh", "Saudi Arabia"),
  },
  "/abu-dhabi": {
    title: "Abu Dhabi Time Now — Live Clock | MyZoneTime",
    description: "Current time in Abu Dhabi, UAE. Gulf Standard Time (GST, UTC+4), no DST. ADX hours, time differences to London and New York.",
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
    title: "Chicago Time Now – Live Clock & Time Zone",
    description: "Current time in Chicago with live seconds — America/Chicago (UTC−6 / UTC−5 (CDT)), seasonal DST, time differences to major cities and best time to call.",
    canonical: `${BASE}/chicago`,
    h1: "Current Time in Chicago",
    schema: citySchema("Chicago", "Chicago, USA", "America/Chicago", "USA"),
  },
  "/privacy-policy": {
    title: "Privacy Policy & Data Practices | MyZoneTime",
    description: "Learn how MyZoneTime collects, uses and protects your data, including cookies, analytics and advertising, and the choices you have over your information.",
    canonical: `${BASE}/privacy-policy`,
    noindex: false,
  },
  "/terms-of-service": {
    title: "Terms of Service & Use | MyZoneTime",
    description: "Read the terms and conditions for using MyZoneTime world clock and time zone tools, including acceptable use, accuracy limits and your responsibilities.",
    canonical: `${BASE}/terms-of-service`,
    noindex: false,
  },
  "/contact-us": {
    title: "Contact Us — Queries & Suggestions | MyZoneTime",
    description: "Have a question, suggestion or found a bug? Contact the MyZoneTime team. We read every message and reply within 48 hours.",
    canonical: `${BASE}/contact-us`,
    noindex: false,
  },
  "/world-clock-widget": {
    title: "Embed a World Clock Widget Free on Your Website",
    description: "Free embeddable world clock for your site. Show live time for multiple cities with a simple copy-paste snippet. No coding needed.",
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

// Entity graph for non-prerendered fallback responses, mirroring
// src/components/EntitySchema.jsx (prerendered pages already carry it).
// Keep the two in sync: Organization / Person / WebSite, slash-form URL.
const ENTITY_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE}/#organization`,
      name: "MyZoneTime",
      url: `${BASE}/`,
      logo: { "@type": "ImageObject", "@id": `${BASE}/#logo`, url: `${BASE}/logo.png`, width: 512, height: 512 },
      founder: { "@id": `${BASE}/#founder` },
      email: "info@myzonetime.com",
      telephone: "+971561500773",
      address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
      contactPoint: { "@type": "ContactPoint", email: "info@myzonetime.com", telephone: "+971561500773", contactType: "customer support", url: `${BASE}/contact-us` },
      sameAs: ["https://www.facebook.com/myzonetime", "https://www.instagram.com/myzonetime"],
    },
    {
      "@type": "Person",
      "@id": `${BASE}/#founder`,
      name: "Saadat Ali",
      jobTitle: "Founder & Editor",
      description: "Based in the UAE; over a decade in accounting, business operations, administration, and coordinating people and activities across locations.",
      url: `${BASE}/about#founder`,
      worksFor: { "@id": `${BASE}/#organization` },
      address: { "@type": "PostalAddress", addressCountry: "AE" },
    },
    {
      "@type": "WebSite",
      "@id": `${BASE}/#website`,
      name: "MyZoneTime",
      url: `${BASE}/`,
      publisher: { "@id": `${BASE}/#organization` },
      inLanguage: ["en", "ar", "hi", "es"],
    },
  ],
});

const escapeAttr = (v) => String(v)
  .replace(/&/g, "&amp;").replace(/"/g, "&quot;")
  .replace(/</g, "&lt;").replace(/>/g, "&gt;");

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
        try {
          if (CITY_META && typeof CITY_META.getPairPageMeta === "function") {
            Object.assign(meta, CITY_META.getPairPageMeta(parts[0], parts[1]));
          }
        } catch (e) { console.error("pair meta failed:", e.message); }
        meta.canonical = `${BASE}${routePath}`;
      }
    } else if (routePath.startsWith('/timezone/')) {
      const tzSlug = routePath.replace('/timezone/', '');
      const tzName = formatSlug(tzSlug);
      // Abbreviation pages show the abbreviation's DEFINED offset
      // (MDT = UTC-6 even in winter), matching DynamicTimezonePage.
      const tzEntry = TZ_DATA?.getTimezoneData(tzSlug);
      if (tzEntry) {
        const defined = TZ_DATA.getDefinedOffset(tzEntry);
        meta.title = `${tzEntry.abbr} Time Now — ${defined.label} | ${SITE_NAME}`;
        meta.description = `${tzEntry.abbr} is ${tzEntry.fullName} (${defined.label}). Check the current ${tzEntry.abbr} time with live seconds, daylight saving rules, example cities, and conversion to UTC and other zones.`;
      } else {
        meta.title = `${tzName} — Time Zone Info & Current UTC Offset | ${SITE_NAME}`;
        meta.description = `Learn the current UTC offset for ${tzName}. See countries, cities, daylight saving rules, and conversion examples for this time zone.`;
      }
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
  try {
    if (!opts.notFound && !citySlug.includes('/') &&
        CITY_META && typeof CITY_META.isCityPageSlug === "function" &&
        CITY_META.isCityPageSlug(citySlug)) {
      Object.assign(meta, CITY_META.getCityPageMeta(citySlug));
    }
  } catch (e) { console.error("city meta failed:", e.message); }

  if (opts.noindex) meta.noindex = true;
  const ogImage = `${BASE}/og-image.png`;
  const robotsMeta = meta.noindex
    ? `<meta name="robots" content="noindex, follow" />`
    : `<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />`;

  const schemaTag = `<script type="application/ld+json">${ENTITY_JSONLD}</script>` +
    (meta.schema ? `\n    <script type="application/ld+json">${meta.schema}</script>` : "");

  const injected = `
    <title>${escapeAttr(meta.title)}</title>
    <meta name="description" content="${escapeAttr(meta.description)}" />
    ${meta.canonical ? `<link rel="canonical" href="${escapeAttr(meta.canonical)}" />` : ""}
    ${robotsMeta}
    <meta property="og:title" content="${escapeAttr(meta.title)}" />
    <meta property="og:description" content="${escapeAttr(meta.description)}" />
    ${meta.canonical ? `<meta property="og:url" content="${escapeAttr(meta.canonical)}" />` : ""}
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${SITE_NAME}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(meta.title)}" />
    <meta name="twitter:description" content="${escapeAttr(meta.description)}" />
    <meta name="twitter:image" content="${ogImage}" />
    ${schemaTag}`;

  const shellPath = fs.existsSync(SHELL_HTML_PATH) ? SHELL_HTML_PATH : INDEX_HTML_PATH;
  let html = stripDefaultHead(fs.readFileSync(shellPath, "utf8"));
  html = html.replace("<!--app-head-->", injected).replace("<!--app-html-->", "");
  if (routePath.startsWith("/embed/")) {
    // Chrome-less embed: normally served from the prerendered embed file;
    // this shell fallback must not leak GTM/WebMCP/webfonts into iframes.
    // (The AdSense loader is not in the shell at all — prerender injects
    // it only into pages with an ad unit.)
    html = html
      .replace(/<script id="gtm-loader">[\s\S]*?<\/script>\s*/, "")
      .replace(/<script id="webmcp-early">[\s\S]*?<\/script>\s*/, "")
      .replace(/<link[^>]+fonts\.(?:googleapis|gstatic)\.com[^>]*>\s*/g, "");
  }
  return html;
}

// ─── 12b. Duplicate static-file URLs ──────────────────────────────────────
// The prerendered files also exist on disk as /<route>/index.html and
// /<route>/index.md; serving them at those URLs creates duplicates of
// every page. Redirect to the canonical URL instead. Direct .md hits
// keep content negotiation: clients that accept Markdown get the file,
// everyone else is redirected to the HTML page. /_shell.html is the
// blank SPA shell and must never be indexable.
app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  const qs = req.originalUrl.includes("?") ? req.originalUrl.slice(req.originalUrl.indexOf("?")) : "";
  const lower = req.path.toLowerCase();
  if (lower === "/_shell.html") {
    res.set("X-Robots-Tag", "noindex, nofollow");
    res.set("Cache-Control", "no-store");
    return res.status(404).type("text/plain").send("Not found");
  }
  if (lower === "/index.html") return res.redirect(301, "/" + qs);
  let m = lower.match(/^(.+)\/index\.html$/);
  if (m) return res.redirect(301, m[1] + qs);
  if (lower === "/index.md" || (m = lower.match(/^(.+)\/index\.md$/))) {
    const route = lower === "/index.md" ? "/" : m[1];
    if (prefersMarkdown(req.headers.accept) && MARKDOWN_ROUTES.has(route)) {
      const file = route === "/" ? path.join(DIST, "index.md")
        : path.join(DIST, route.slice(1), "index.md");
      if (fs.existsSync(file)) {
        const md = fs.readFileSync(file, "utf8");
        res.vary("Accept");
        res.set("Content-Type", "text/markdown; charset=utf-8");
        res.set("Cache-Control", "public, s-maxage=300, stale-while-revalidate=86400");
        res.set("x-markdown-tokens", String(Math.ceil(md.length / 4)));
        res.set("Link", `<${BASE.replace(/\/+$/, "")}${route}>; rel="canonical"`);
        return res.send(md);
      }
    }
    return res.redirect(301, route + qs);
  }
  next();
});

// ─── 13. Static files from dist/ ──────────────────────────────────────────
app.use(express.static(DIST, {
  maxAge: "1h",
  index: false,      // We handle index.html ourselves below
  redirect: false,   // never bounce /dubai -> /dubai/ (we serve one URL: no trailing slash)
  setHeaders: (res, filePath) => {
    if (/\/assets\/[^/]+-[A-Za-z0-9_-]{8,}\.(?:js|css)$/.test(filePath)) {
      // Content-hashed Vite assets: immutable, cache 1 year (Lighthouse
      // cache-lifetime audit; a new deploy gets new filenames)
      res.set("Cache-Control", "public, max-age=31536000, immutable");
    } else if (filePath.endsWith(".xml") || filePath.endsWith(".txt")) {
      res.set("Cache-Control", "public, max-age=3600");
    } else if (/\.(?:png|jpe?g|svg|ico|webp|avif|woff2?)$/i.test(filePath)) {
      // Stable brand/icon assets (logo, favicon, og-image): long cache,
      // revalidate after 30d so a logo change still propagates.
      res.set("Cache-Control", "public, max-age=2592000, stale-while-revalidate=86400");
    }
  },
}));

// ─── 14. SPA catch-all — real status codes, one canonical URL per page ─────
const KNOWN_ROUTES = new Set();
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
Promise.all([PAIRS_READY, CITY_META_READY, TZ_DATA_READY, ROUTE_REGISTRY_READY, TT_READY]).then(() => {
  // If routeRegistry.js failed to import, fall back to the prerendered
  // routes scanned from dist/ above instead of crashing before listen.
  try {
    if (ROUTE_REGISTRY && Array.isArray(ROUTE_REGISTRY.STATIC_ROUTES) &&
        typeof ROUTE_REGISTRY.getKnownRoutes === "function") {
      CORE_ROUTES = ROUTE_REGISTRY.STATIC_ROUTES.filter(route => route.kind === 'core').map(route => ({ path: route.path }));
      const corePaths = new Set(CORE_ROUTES.map(route => route.path));
      ROUTES = [
        ...CORE_ROUTES,
        ...ROUTE_REGISTRY.getKnownRoutes()
          .filter(path => !corePaths.has(path))
          .map(path => ({ path })),
      ];
    } else {
      console.error("routeRegistry unavailable; serving prerendered routes only");
    }
  } catch (e) {
    console.error("route registry setup failed:", e.message);
    CORE_ROUTES = []; ROUTES = [];
  }
  for (const route of ROUTES) KNOWN_ROUTES.add(route.path);
  KNOWN_ROUTES.add('/embed/world-clock');
  app.listen(PORT, "0.0.0.0", () => {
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
  });
});

module.exports = app;
