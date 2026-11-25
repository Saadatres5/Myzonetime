/**
 * generate-markdown.mjs — writes dist/<route>/index.md next to every pre-rendered page.
 * server.js serves these when a client sends "Accept: text/markdown" (content negotiation),
 * which is far cheaper for AI agents than parsing HTML. Runs after prerender.mjs.
 * No dependencies: a small, purpose-built HTML → Markdown converter for our own markup.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '../dist');
const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://myzonetime.com';

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', hellip: '…', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', times: '×', middot: '·', copy: '©' };
const decode = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&([a-z]+);/gi, (m, n) => (ENT[n.toLowerCase()] ?? m));

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'));
  return m ? decode(m[1] ?? m[2]) : '';
}

function abs(href) {
  if (!href || href.startsWith('#') || /^(javascript|mailto|tel):/i.test(href)) return href;
  if (/^https?:\/\//i.test(href)) return href;
  return SITE + (href.startsWith('/') ? href : '/' + href);
}

function htmlToMarkdown(html) {
  let s = html;
  // Drop non-content
  s = s.replace(/<!--[\s\S]*?-->/g, '');
  // FAQ questions live inside <button><h3>…</h3></button>: keep the heading, drop other buttons.
  s = s.replace(/<button\b[^>]*>([\s\S]*?)<\/button>/gi, (_, inner) => (/<h[1-6]\b/i.test(inner) ? inner : ''));
  s = s.replace(/<(script|style|svg|noscript|template|iframe|canvas|select|textarea|button|ins|nav|form)\b[\s\S]*?<\/\1>/gi, '');
  s = s.replace(/<(input|img|hr|source|link|meta)\b[^>]*>/gi, (m, t) => (t.toLowerCase() === 'hr' ? '\n\n---\n\n' : ''));

  // Headings, emphasis, links
  s = s.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, n, t) => `\n\n${'#'.repeat(+n)} ${t.replace(/<[^>]+>/g, ' ')}\n\n`);
  s = s.replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, t) => (t.trim() ? `**${t.trim()}**` : ''));
  s = s.replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, t) => (t.trim() ? `*${t.trim()}*` : ''));
  s = s.replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, t) => `\`${t.replace(/<[^>]+>/g, '')}\``);
  s = s.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (_, a, t) => {
    const text = t.replace(/<[^>]+>/g, ' ').replace(/#{1,6}\s*/g, '').replace(/\s+/g, ' ').trim();
    const href = abs(attr(`<a ${a}>`, 'href'));
    return text ? (href && !href.startsWith('#') ? `[${text}](${href})` : text) : '';
  });

  // Tables
  s = s.replace(/<table\b[\s\S]*?<\/table>/gi, (tbl) => {
    const rows = [...tbl.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map((r) =>
      [...r[1].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((c) =>
        c[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/\|/g, '\\|').trim()));
    const good = rows.filter((r) => r.length);
    if (!good.length) return '';
    const w = Math.max(...good.map((r) => r.length));
    const line = (r) => `| ${Array.from({ length: w }, (_, i) => r[i] ?? '').join(' | ')} |`;
    return `\n\n${line(good[0])}\n| ${Array(w).fill('---').join(' | ')} |\n${good.slice(1).map(line).join('\n')}\n\n`;
  });

  // Lists & blocks
  s = s.replace(/<li\b[^>]*>/gi, '\n- ').replace(/<\/li>/gi, '');
  s = s.replace(/<br\s*\/?>/gi, '\n');
  s = s.replace(/<\/(p|div|section|article|header|footer|main|ul|ol|dl|dd|dt|blockquote|figure|details|summary|aside)>/gi, '\n\n');
  s = s.replace(/<(p|div|section|article|header|main|ul|ol|dl|blockquote|figure|details|summary|aside)\b[^>]*>/gi, '\n\n');
  s = s.replace(/<[^>]+>/g, '');
  s = decode(s);

  // Keep consecutive links on separate lines
  s = s.replace(/\)\[/g, ')\n[');

  // Tidy whitespace
  s = s.split('\n').map((l) => l.replace(/[ \t]+/g, ' ').trim()).join('\n');
  s = s.replace(/\n{3,}/g, '\n\n').trim();
  return s;
}

function convertPage(file, route) {
  const html = fs.readFileSync(file, 'utf8');
  const title = decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || 'MyZoneTime').trim());
  const descTag = html.match(/<meta\b[^>]*name="description"[^>]*>/i)?.[0] || '';
  const description = attr(descTag, 'content');
  const mainHtml = html.match(/<main\b[\s\S]*<\/main>/i)?.[0] || html.match(/<div id="root">([\s\S]*)<\/div>\s*<\/body>/i)?.[1] || '';
  const body = htmlToMarkdown(mainHtml);
  if (body.length < 200) return null;      // nothing useful: let the server fall back to HTML
  const url = SITE + (route === '/' ? '/' : route);
  const built = new Date().toISOString();
  const note = '> Note: clock readings on this page were captured when the site was built and are not live. For the current time use the get_current_time tool of the MyZoneTime MCP server (' + SITE + '/mcp) or open the page in a browser.';
  return `---\ntitle: ${JSON.stringify(title)}\n${description ? `description: ${JSON.stringify(description)}\n` : ''}url: ${url}\ngenerated: ${built}\n---\n\n${note}\n\n${body}\n`;
}

let count = 0;
function walk(dir, rel) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === 'assets' || e.name === 'server') continue;
    walk(path.join(dir, e.name), `${rel}/${e.name}`);
  }
  const idx = path.join(dir, 'index.html');
  if (fs.existsSync(idx)) {
    const md = convertPage(idx, rel || '/');
    if (md) { fs.writeFileSync(path.join(dir, 'index.md'), md, 'utf8'); count++; }
  }
}
walk(DIST, '');
console.log(`📝  Markdown generated for ${count} pages`);
