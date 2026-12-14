#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import { URL } from "node:url";
import * as cheerio from "cheerio";
import robotsParser from "robots-parser";

const startArg = process.argv[2];
const maxPages = Math.max(1, Math.min(Number(process.argv[3] || 100), 5000));
if (!startArg) {
  console.error("Usage: npm run seo:audit -- https://example.com [maxPages]");
  process.exit(1);
}

let startUrl;
try {
  startUrl = new URL(startArg);
  if (!["http:", "https:"].includes(startUrl.protocol)) throw new Error("Only HTTP(S) URLs are supported.");
} catch (e) {
  console.error(`Invalid URL: ${e.message}`);
  process.exit(1);
}

const origin = startUrl.origin;
const host = startUrl.hostname;
const userAgent = "CopilotSEOAuditBot";
const queue = [startUrl.href];
const seen = new Set();
const rows = [];
const errors = [];
const startedAt = new Date().toISOString();

let robots;
try {
  const r = await fetch(new URL("/robots.txt", origin), { headers: { "user-agent": userAgent }, signal: AbortSignal.timeout(15000) });
  robots = robotsParser(new URL("/robots.txt", origin).href, r.ok ? await r.text() : "");
} catch {
  robots = robotsParser(new URL("/robots.txt", origin).href, "");
  errors.push("Could not retrieve robots.txt; crawler proceeded with parser's empty rules. Verify robots.txt manually.");
}

function normalize(raw, base) {
  try {
    const u = new URL(raw, base);
    if (!["http:", "https:"].includes(u.protocol)) return null;
    u.hash = "";
    if (u.origin !== origin) return null;
    // Remove common tracking parameters only for crawl deduplication; preserve other query strings.
    for (const key of [...u.searchParams.keys()]) {
      if (/^(utm_.+|gclid|fbclid)$/i.test(key)) u.searchParams.delete(key);
    }
    return u.href;
  } catch { return null; }
}

function csvEscape(value) {
  const s = String(value ?? "");
  return `"${s.replaceAll('"', '""')}"`;
}

while (queue.length && rows.length < maxPages) {
  const current = queue.shift();
  if (!current || seen.has(current)) continue;
  seen.add(current);

  if (robots && !robots.isAllowed(current, userAgent)) {
    rows.push({ url: current, status: "ROBOTS_BLOCKED", contentType: "", title: "", titleLength: 0, description: "", descriptionLength: 0, h1Count: 0, h1: "", canonical: "", metaRobots: "", noindex: "", images: 0, imagesMissingAlt: 0, internalLinks: 0, brokenInternalLinks: "", structuredDataBlocks: 0, notes: "Skipped due to robots.txt" });
    continue;
  }

  try {
    const response = await fetch(current, {
      redirect: "follow",
      headers: { "user-agent": userAgent, "accept": "text/html,application/xhtml+xml" },
      signal: AbortSignal.timeout(20000)
    });
    const contentType = response.headers.get("content-type") || "";
    const finalUrl = response.url;
    if (!contentType.includes("text/html")) {
      rows.push({ url: current, status: response.status, contentType, title: "", titleLength: 0, description: "", descriptionLength: 0, h1Count: 0, h1: "", canonical: "", metaRobots: "", noindex: "", images: 0, imagesMissingAlt: 0, internalLinks: 0, brokenInternalLinks: "", structuredDataBlocks: 0, notes: "Non-HTML response; not parsed" });
      continue;
    }

    const html = await response.text();
    const $ = cheerio.load(html);
    const title = $("title").first().text().trim();
    const description = $('meta[name="description" i]').attr("content")?.trim() || "";
    const h1s = $("h1").map((_, el) => $(el).text().trim()).get().filter(Boolean);
    const canonicalRaw = $('link[rel~="canonical" i]').first().attr("href") || "";
    const canonical = canonicalRaw ? normalize(canonicalRaw, finalUrl) || new URL(canonicalRaw, finalUrl).href : "";
    const metaRobots = $('meta[name="robots" i]').attr("content") || $('meta[name="googlebot" i]').attr("content") || "";
    const noindex = /\bnoindex\b/i.test(metaRobots) ? "yes" : "no";
    const images = $("img").length;
    const imagesMissingAlt = $("img").filter((_, el) => !$(el).attr("alt")?.trim()).length;
    const links = new Set();
    for (const el of $("a[href]").toArray()) {
      const href = $(el).attr("href");
      const target = normalize(href, finalUrl);
      if (target) links.add(target);
    }
    const jsonLd = $('script[type="application/ld+json"]').length;

    rows.push({
      url: current, status: response.status, contentType, title, titleLength: title.length,
      description, descriptionLength: description.length, h1Count: h1s.length, h1: h1s.join(" | "),
      canonical, metaRobots, noindex, images, imagesMissingAlt, internalLinks: links.size,
      brokenInternalLinks: "", structuredDataBlocks: jsonLd,
      notes: finalUrl !== current ? `Redirected to ${finalUrl}` : ""
    });

    for (const link of links) {
      if (!seen.has(link) && queue.length + rows.length < maxPages * 3) queue.push(link);
    }
  } catch (e) {
    rows.push({ url: current, status: "FETCH_ERROR", contentType: "", title: "", titleLength: 0, description: "", descriptionLength: 0, h1Count: 0, h1: "", canonical: "", metaRobots: "", noindex: "", images: 0, imagesMissingAlt: 0, internalLinks: 0, brokenInternalLinks: "", structuredDataBlocks: 0, notes: e.message });
  }

  // A small delay to avoid hammering the origin.
  await new Promise(resolve => setTimeout(resolve, 250));
}

// Read common sitemap location for a discovery snapshot.
let sitemapCount = 0;
let sitemapNote = "";
try {
  const sitemapUrl = new URL("/sitemap.xml", origin);
  const r = await fetch(sitemapUrl, { headers: { "user-agent": userAgent }, signal: AbortSignal.timeout(15000) });
  if (r.ok) {
    const xml = await r.text();
    sitemapCount = (xml.match(/<loc>/gi) || []).length;
    sitemapNote = `Found ${sitemapCount} <loc> entries in ${sitemapUrl.href}. Sitemap index files may list child sitemaps rather than page URLs.`;
  } else sitemapNote = `Could not fetch ${sitemapUrl.href} (HTTP ${r.status}). Check the actual sitemap location.`;
} catch (e) {
  sitemapNote = `Sitemap request failed: ${e.message}`;
}

const outDir = path.resolve("seo-reports");
await fs.mkdir(outDir, { recursive: true });
const stamp = new Date().toISOString().replaceAll(":", "-").replaceAll(".", "-");
const jsonPath = path.join(outDir, `crawl-${stamp}.json`);
const csvPath = path.join(outDir, `crawl-${stamp}.csv`);
const reportPath = path.join(outDir, `crawl-${stamp}.md`);

const payload = { startedAt, startUrl: startUrl.href, origin, host, maxPages, pagesProcessed: rows.length, sitemapCount, sitemapNote, errors, rows };
await fs.writeFile(jsonPath, JSON.stringify(payload, null, 2));

const columns = ["url","status","contentType","title","titleLength","description","descriptionLength","h1Count","h1","canonical","metaRobots","noindex","images","imagesMissingAlt","internalLinks","brokenInternalLinks","structuredDataBlocks","notes"];
const csv = [columns.join(","), ...rows.map(row => columns.map(key => csvEscape(row[key])).join(","))].join("\n");
await fs.writeFile(csvPath, csv);

const count = (fn) => rows.filter(fn).length;
const missingTitle = count(r => !r.title);
const missingDesc = count(r => !r.description);
const missingH1 = count(r => r.h1Count === 0);
const multipleH1 = count(r => r.h1Count > 1);
const badStatus = count(r => typeof r.status === "number" && r.status >= 400);
const noindexCount = count(r => r.noindex === "yes");
const noCanonical = count(r => !r.canonical && typeof r.status === "number" && r.status < 400);
const missingAltTotal = rows.reduce((n, r) => n + (r.imagesMissingAlt || 0), 0);

const md = `# SEO crawl summary

- Started: ${startedAt}
- Start URL: ${startUrl.href}
- Maximum pages: ${maxPages}
- Rows recorded: ${rows.length}
- Sitemap: ${sitemapNote}

## Initial diagnostics

| Check | Count |
|---|---:|
| Missing title | ${missingTitle} |
| Missing meta description | ${missingDesc} |
| Missing H1 | ${missingH1} |
| Multiple H1 elements | ${multipleH1} |
| HTTP errors (4xx/5xx) | ${badStatus} |
| Pages with noindex | ${noindexCount} |
| Pages without canonical | ${noCanonical} |
| Images missing alt text | ${missingAltTotal} |

## Limitations
- HTML-only parsing; JavaScript is not executed.
- Internal links are discovered from returned HTML.
- Broken internal links are not exhaustively tested as a separate link-validation pass.
- A missing canonical is a review item, not automatically an error.
- Multiple H1 elements are not automatically a Google penalty.
- Check robots.txt, sitemap index files, hreflang, structured data validity, and real-user Core Web Vitals separately.

## Files
- JSON: ${path.basename(jsonPath)}
- CSV: ${path.basename(csvPath)}

## Copilot review
Ask Copilot to inspect the JSON/CSV and the repository, then classify each finding with evidence and URL context. Do not implement fixes until approved.
`;
await fs.writeFile(reportPath, md);

console.log(`SEO crawl complete: ${rows.length} URLs recorded.`);
console.log(`JSON: ${jsonPath}`);
console.log(`CSV: ${csvPath}`);
console.log(`Summary: ${reportPath}`);
if (errors.length) console.warn(errors.join("\n"));
