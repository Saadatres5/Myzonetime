/**
 * embed-main.js — lightweight entry for /embed/world-clock.
 *
 * Vanilla DOM (no React, no app bundle, no GTM/AdSense/fonts): the
 * prerendered default clocks in embed.html are replaced with the
 * ?cities= selection and ticked every second. All text goes through
 * textContent and city names/zones come from the citiesData whitelist,
 * so the query parameter cannot inject markup.
 */
import { resolveEmbedCities, formatEmbedTime, formatEmbedDate } from './lib/embedCities.js';
import { correctedNow, syncServerTime } from './lib/serverTime.js';

syncServerTime();

const cities = resolveEmbedCities(window.location.search);
const root = document.getElementById('root');

const el = (tag, style, text) => {
  const node = document.createElement(tag);
  if (style) node.setAttribute('style', style);
  if (text) node.textContent = text;
  return node;
};

const S = {
  root: "box-sizing:border-box;width:100%;min-height:100vh;margin:0;padding:20px 24px;display:flex;flex-direction:column;background:#0a0f1c;color:#f1f5f9;font-family:'Geist','Segoe UI',system-ui,-apple-system,sans-serif;line-height:1.5",
  header: 'display:flex;align-items:center;gap:10px;margin-bottom:12px;padding-bottom:14px;border-bottom:1px solid rgba(148,163,184,0.25)',
  title: 'font-size:20px;font-weight:700;letter-spacing:-0.02em;margin:0',
  row: 'display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid rgba(148,163,184,0.16)',
  city: 'display:flex;flex-direction:column',
  name: 'font-weight:500',
  date: 'font-size:12px;color:#a9b8cc',
  time: "font-family:'Geist Mono',ui-monospace,'Courier New',monospace;font-variant-numeric:tabular-nums;font-weight:700;font-size:18px;letter-spacing:-0.02em;color:#38d6f5;white-space:nowrap",
  footer: 'margin-top:16px;padding-top:14px;border-top:1px solid rgba(148,163,184,0.25);text-align:center',
  poweredBy: 'font-size:12px;color:#a9b8cc;font-weight:500;text-decoration:none',
};

const wrap = el('div', S.root);
const header = el('div', S.header);
header.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#38d6f5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>';
header.appendChild(el('h1', S.title, 'World Clock'));
wrap.appendChild(header);

const list = el('div', 'flex:1');
const rows = cities.map(city => {
  const row = el('div', S.row);
  const left = el('div', S.city);
  left.appendChild(el('span', S.name, city.name));
  const date = el('span', S.date);
  left.appendChild(date);
  const time = el('span', S.time);
  row.append(left, time);
  list.appendChild(row);
  return { city, date, time };
});
wrap.appendChild(list);

const footer = el('div', S.footer);
const link = el('a', S.poweredBy, 'Powered by MyZoneTime');
link.href = 'https://myzonetime.com';
link.target = '_blank';
link.rel = 'noopener noreferrer';
footer.appendChild(link);
wrap.appendChild(footer);

function tick() {
  const now = correctedNow();
  for (const { city, date, time } of rows) {
    date.textContent = formatEmbedDate(now, city.timezone);
    time.textContent = formatEmbedTime(now, city.timezone);
  }
}
tick();
setInterval(tick, 1000);
root.replaceChildren(wrap);
