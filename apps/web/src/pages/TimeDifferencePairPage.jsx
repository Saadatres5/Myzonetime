/**
 * TimeDifferencePairPage.jsx
 * ──────────────────────────
 * Dynamic city-pair page: /time-difference/:city1-:city2
 *
 * Examples:
 *   /time-difference/new-york-london
 *   /time-difference/dubai-london
 *   /time-difference/sydney-new-york
 *
 * Purpose (SEO):
 *   Each URL is a unique, indexable page targeting a specific long-tail
 *   query like "time difference new york london" — low competition,
 *   high purchase/schedule intent. These pages unlock hundreds of
 *   city-pair keyword targets from a single component.
 *
 * Purpose (AEO):
 *   Structured content with FAQPage + BreadcrumbList schema, a
 *   direct TL;DR answer paragraph, and DST-aware facts make this
 *   ideal for AI answer engine citation.
 */

import NoCrawlLink from '@/components/NoCrawlLink.jsx';
import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { countryLabel } from '@/data/countryLabels.js';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowRightLeft, Clock, Globe, CalendarDays, Users } from 'lucide-react';
import { citiesData } from '@/data/citiesData.js';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import PageContentEnricher from '@/components/PageContentEnricher.jsx';

import {
  SLUG_TO_ID,
  splitPair,
  canonicalOrder,
  pairPath,
  isIndexablePair,
} from '@/seo/timeDiffPairs.js';

// ── Time helpers ──────────────────────────────────────────────────────────────

function getLiveTime(timezone) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour:   '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch { return '--:--:--'; }
}

function getUTCOffset(timezone) {
  try {
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      timeZoneName: 'shortOffset',
    });
    const parts = fmt.formatToParts(new Date());
    const tz = parts.find(p => p.type === 'timeZoneName');
    return tz ? tz.value : '';
  } catch { return ''; }
}

function getTimezoneName(timezone) {
  try {
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      timeZoneName: 'long',
    });
    const parts = fmt.formatToParts(new Date());
    const tz = parts.find(p => p.type === 'timeZoneName');
    return tz ? tz.value : timezone;
  } catch { return timezone; }
}

function getHoursDiff(tz1, tz2) {
  try {
    const now = new Date();
    const d1 = new Date(now.toLocaleString('en-US', { timeZone: tz1 }));
    const d2 = new Date(now.toLocaleString('en-US', { timeZone: tz2 }));
    return (d2 - d1) / 3600000; // hours
  } catch { return 0; }
}


// Gap in hours (city2 minus city1) sampled every week of the year, so meta tags stay correct
// all year instead of freezing whatever the gap was on the day the site was built.
// Weekly (not monthly) sampling matters for pairs such as New York-London, whose clocks change
// on different dates: the gap is 5h for most of the year but 4h for a few weeks.
function weeklyGapInfo(tz1, tz2) {
  const off = (tz, date) => {
    try {
      const v = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'longOffset' })
        .formatToParts(date).find(x => x.type === 'timeZoneName')?.value || 'GMT';
      const m = v.match(/GMT([+-])(\d{1,2}):?(\d{2})?/);
      return m ? (m[1] === '-' ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3] || 0)) : 0;
    } catch { return 0; }
  };
  const y = new Date().getUTCFullYear();
  const counts = new Map();
  let total = 0;
  for (let day = 0; day < 364; day += 7) {
    const d = new Date(Date.UTC(y, 0, 1 + day, 12));
    const g = (off(tz2, d) - off(tz1, d)) / 60;
    counts.set(g, (counts.get(g) || 0) + 1);
    total++;
  }
  const values = [...counts.keys()].sort((a, b) => a - b);
  let mode = values[0];
  for (const v of values) if (counts.get(v) > counts.get(mode)) mode = v;
  return { values, mode, share: counts.get(mode) / total };
}

function fmtDiff(diff) {
  const abs = Math.abs(diff);
  const h = Math.floor(abs);
  const m = Math.round((abs - h) * 60);
  if (m === 0) return `${h} hour${h !== 1 ? 's' : ''}`;
  return `${h}h ${m}m`;
}

// ── Meeting overlap analysis ─────────────────────────────────────────────────

function getBestMeetingWindow(tz1, tz2) {
  const overlaps = [];
  for (let utcH = 0; utcH < 24; utcH++) {
    const d = new Date();
    d.setUTCHours(utcH, 0, 0, 0);
    const h1 = parseInt(
      new Intl.DateTimeFormat('en-US', { timeZone: tz1, hour: 'numeric', hour12: false }).format(d)
    ) % 24;
    const h2 = parseInt(
      new Intl.DateTimeFormat('en-US', { timeZone: tz2, hour: 'numeric', hour12: false }).format(d)
    ) % 24;
    if (h1 >= 9 && h1 < 17 && h2 >= 9 && h2 < 17) overlaps.push(utcH);
  }
  return overlaps;
}

function formatUTCHour(utcH, tz) {
  const d = new Date();
  d.setUTCHours(utcH, 0, 0, 0);
  return new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(d);
}

// ── DST + conversion helpers ─────────────────────────────────────────────────

function offsetMinutes(timezone, date) {
  try {
    const part = new Intl.DateTimeFormat('en-US', { timeZone: timezone, timeZoneName: 'longOffset' })
      .formatToParts(date).find(p => p.type === 'timeZoneName')?.value || 'GMT';
    const m = part.match(/GMT([+-])(\d{2}):?(\d{2})?/);
    if (!m) return 0;
    return (m[1] === '-' ? -1 : 1) * (parseInt(m[2], 10) * 60 + parseInt(m[3] || '0', 10));
  } catch { return 0; }
}

/** true when the zone's UTC offset differs between January and July. */
function observesDst(timezone) {
  const y = new Date().getUTCFullYear();
  return offsetMinutes(timezone, new Date(Date.UTC(y, 0, 15))) !== offsetMinutes(timezone, new Date(Date.UTC(y, 6, 15)));
}

const TABLE_HOURS = [6, 9, 12, 15, 18, 21];

/** Rows like: 9:00 AM in city1 = 2:00 PM in city2 (+0 day). */
function getConversionRows(tz1, tz2) {
  const rows = [];
  const base = new Date();
  for (let utcH = 0; utcH < 24; utcH++) {
    const d = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate(), utcH, 0, 0));
    const parts1 = new Intl.DateTimeFormat('en-US', { timeZone: tz1, hour: 'numeric', minute: 'numeric', hour12: false, day: 'numeric' }).formatToParts(d);
    const h1 = parseInt(parts1.find(p => p.type === 'hour').value, 10) % 24;
    const min1 = parseInt(parts1.find(p => p.type === 'minute').value, 10);
    if (min1 !== 0 || !TABLE_HOURS.includes(h1)) continue;
    const day1 = parts1.find(p => p.type === 'day').value;
    const day2 = new Intl.DateTimeFormat('en-US', { timeZone: tz2, day: 'numeric' }).format(d);
    const fmt = tz => new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true }).format(d);
    const dayShift = Number(day2) === Number(day1) ? '' : (Number(day2) > Number(day1) || Number(day1) - Number(day2) > 20 ? ' (next day)' : ' (previous day)');
    rows.push({ h1, left: fmt(tz1), right: fmt(tz2) + dayShift });
  }
  return rows.sort((a, b) => a.h1 - b.h1);
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function TimeDifferencePairPage() {
  const { pair } = useParams(); // canonical "london-and-dubai"; legacy/reversed forms are redirected

  // Resolve once. Every hook below runs unconditionally (before any early
  // return) so the component obeys the Rules of Hooks when the route param changes.
  const resolved = useMemo(() => {
    const parts = splitPair(pair);
    if (!parts) return null;
    const [a, b] = canonicalOrder(parts[0], parts[1]);
    const c1 = citiesData.find(c => c.id === SLUG_TO_ID[a]);
    const c2 = citiesData.find(c => c.id === SLUG_TO_ID[b]);
    if (!c1 || !c2) return null;
    return { slug1: a, slug2: b, city1: c1, city2: c2, canonicalSlug: `${a}-and-${b}` };
  }, [pair]);

  const tz1 = resolved?.city1.timezone || 'UTC';
  const tz2 = resolved?.city2.timezone || 'UTC';

  const [times, setTimes] = useState(() => ({ t1: getLiveTime(tz1), t2: getLiveTime(tz2) }));
  const [diff, setDiff] = useState(() => getHoursDiff(tz1, tz2));

  useEffect(() => {
    const tick = () => {
      setTimes({ t1: getLiveTime(tz1), t2: getLiveTime(tz2) });
      setDiff(getHoursDiff(tz1, tz2));
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [tz1, tz2]);

  // Unknown pair: real "not found" page, kept out of the index.
  if (!resolved) {
    return (
      <main className="flex-1 container mx-auto px-4 py-20 text-center max-w-2xl">
        <Helmet>
          <title>City pair not found | MyZoneTime</title>
          <meta name="robots" content="noindex, follow" />
        </Helmet>
        <h1 className="text-3xl font-bold mb-4">City pair not found</h1>
        <p className="text-muted-foreground mb-8">
          We don't have a page for this pair of cities. Use the{' '}
          <Link to="/time-difference-calculator" className="text-primary underline">
            Time Difference Calculator
          </Link>{' '}
          to look up any two cities.
        </p>
        <Link to="/" className="text-primary underline">← Back to home</Link>
      </main>
    );
  }

  // Legacy ("city1-city2") and reversed URLs go to the one canonical URL.
  if (pair !== resolved.canonicalSlug) {
    return <Navigate to={`/time-difference/${resolved.canonicalSlug}`} replace />;
  }

  const { slug1, slug2, city1, city2, canonicalSlug } = resolved;
  const indexable = isIndexablePair(canonicalSlug);
  const overlapHours = getBestMeetingWindow(city1.timezone, city2.timezone);
  const conversionRows = getConversionRows(city1.timezone, city2.timezone);
  const dst1 = observesDst(city1.timezone);
  const dst2 = observesDst(city2.timezone);

  const offset1 = getUTCOffset(city1.timezone);
  const offset2 = getUTCOffset(city2.timezone);
  const tzName1 = getTimezoneName(city1.timezone);
  const tzName2 = getTimezoneName(city2.timezone);
  const diffAbs = Math.abs(diff);
  const ahead = diff > 0 ? city2.name : city1.name;
  const behind = diff > 0 ? city1.name : city2.name;
  const canonicalUrl = `https://myzonetime.com/time-difference/${canonicalSlug}`;

  // ── Meta strings ──
  // Title leads with the answer (hours ahead/behind) since that's what searchers
  // scan the results page for, while keeping "Time Difference" for query match.
  const gapInfo = weeklyGapInfo(city1.timezone, city2.timezone);
  const absGaps = gapInfo.values.map(Math.abs);
  // "briefly": one gap holds for >= 80% of the year and the rest are short windows around clock changes
  const briefly = gapInfo.values.length > 1 && gapInfo.share >= 0.8;
  const lo = briefly ? Math.abs(gapInfo.mode) : Math.min(...absGaps);
  const hi = briefly ? Math.abs(gapInfo.mode) : Math.max(...absGaps);
  const varies = lo !== hi;
  const otherGaps = [...new Set(absGaps.filter(g => g !== Math.abs(gapInfo.mode)))];
  const num = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1).replace(/\.0$/, ''));
  const unit = (n) => (n === 1 ? 'hour' : 'hours');
  const annualGapText = varies
    ? `The time difference ranges from ${num(lo)} to ${num(hi)} hours during the year as the cities' UTC offsets change.`
    : briefly
      ? `The time difference is ${num(lo)} ${unit(lo)} for most of the year, and ${otherGaps.map(num).join(' or ')} hours for a few weeks when the two places change their clocks on different dates.`
      : `The time difference stays at ${num(lo)} ${unit(lo)} throughout the year.`;
  const yearWord = briefly ? 'for most of the year' : 'all year';
  const dir = diff > 0 ? 'ahead of' : 'behind';
  const titleCore = diff === 0 && !varies
    ? `${city1.name} to ${city2.name} Time Difference: Same Time`
    : varies
      ? `${city1.name} to ${city2.name} Time Difference: ${num(lo)}–${num(hi)} Hours`
      : `${city1.name} to ${city2.name} Time Difference: ${num(lo)} ${unit(lo)} ${diff > 0 ? 'Ahead' : 'Behind'}`;
  const pageTitle = titleCore.length <= 46 ? `${titleCore} | MyZoneTime` : titleCore;
  const gapText = diff === 0 && !varies
    ? 'currently have the same local time — no time difference'
    : varies
      ? `is ${num(lo)}–${num(hi)} hours ${dir} ${city1.name} depending on daylight saving`
      : `is ${num(lo)} ${unit(lo)} ${dir} ${city1.name} ${yearWord}`;
  // People search "UK", "Saudi Arabia", "KSA" rather than city names, so add the country in
  // brackets when it is unambiguous (single-time-zone countries only) and the cross-country case.
  const c1 = city1.country !== city2.country ? countryLabel(city1.country) : null;
  const c2 = city1.country !== city2.country ? countryLabel(city2.country) : null;
  const withCountry = (name, c) => (c && c.plain !== name ? `${name} (${c.plain})` : name);
  const buildDesc = (l1, l2, tail) => {
    const gap = diff === 0 && !varies
      ? `${l1} and ${l2} currently have the same local time — no time difference.`
      : varies
        ? `${l2} is ${num(lo)}–${num(hi)} hours ${dir} ${l1} depending on daylight saving.`
        : `${l2} is ${num(lo)} ${unit(lo)} ${dir} ${l1} ${yearWord}.`;
    return `${gap} ${tail}`.trim();
  };
  const L1 = withCountry(city1.name, c1), L2 = withCountry(city2.name, c2);
  const TAILS = [
    'See live clocks, the best overlapping meeting hours and a handy conversion table.',
    'See live clocks, meeting hours and a conversion table.',
    '',
  ];
  const pageDesc = (L1 !== city1.name || L2 !== city2.name)
    ? (TAILS.map(t => buildDesc(L1, L2, t)).find(d => d.length <= 160) || buildDesc(city1.name, city2.name, TAILS[0]))
    : buildDesc(city1.name, city2.name, TAILS[0]);

  // ── FAQ data ──
  const faqs = [
    {
      question: `What is the time difference between ${city1.name} and ${city2.name}?`,
      answer: diff === 0
        ? `${city1.name} and ${city2.name} currently have the same local time at ${offset1}. ${annualGapText}`
        : `${city2.name} (${offset2}) is currently ${fmtDiff(diffAbs)} ${diff > 0 ? 'ahead of' : 'behind'} ${city1.name} (${offset1}). ${annualGapText}`,
    },
    ...(c1 && c2 ? [{
      question: diff === 0 && !varies
        ? `Is ${c2.inSentence} time the same as ${c1.inSentence} time?`
        : `How many hours ${diff > 0 ? 'ahead' : 'behind'} is ${c2.inSentence} from ${c1.inSentence}?`,
      answer: diff === 0
        ? `Yes, right now. ${c2.plain} (${city2.name}) and ${c1.plain} (${city1.name}) are both at ${offset1}. ${annualGapText}`
        : `${c2.plain} (${city2.name}, ${offset2}) is currently ${fmtDiff(diffAbs)} ${diff > 0 ? 'ahead of' : 'behind'} ${c1.plain} (${city1.name}, ${offset1}). ${annualGapText}`,
    }] : []),
    {
      question: `What is the best time to schedule a meeting between ${city1.name} and ${city2.name}?`,
      answer: overlapHours.length > 0
        ? `The best meeting window is ${formatUTCHour(overlapHours[0], city1.timezone)} in ${city1.name} / ${formatUTCHour(overlapHours[0], city2.timezone)} in ${city2.name}${overlapHours.length > 1 ? `, running until ${formatUTCHour(overlapHours[overlapHours.length - 1], city1.timezone)} / ${formatUTCHour(overlapHours[overlapHours.length - 1], city2.timezone)}` : ''}. These hours fall within standard business hours (9 AM–5 PM) for both cities.`
        : `There is no overlapping business hours window between ${city1.name} and ${city2.name}. The time difference of ${fmtDiff(diffAbs)} means that when one city is in business hours, the other is typically outside them. Consider early morning or late evening calls, or use asynchronous communication.`,
    },
    {
      question: `Is ${city1.name} ahead of or behind ${city2.name}?`,
      answer: diff === 0
        ? `${city1.name} and ${city2.name} currently have the same local time, so neither is ahead or behind the other.`
        : `${ahead} is ${fmtDiff(diffAbs)} ahead of ${behind} right now.`,
    },
    {
      question: `What timezone does ${city1.name} use?`,
      answer: `${city1.name} uses the ${city1.timezone} timezone (${tzName1}), currently at ${offset1} UTC.`,
    },
    {
      question: `What timezone does ${city2.name} use?`,
      answer: `${city2.name} uses the ${city2.timezone} timezone (${tzName2}), currently at ${offset2} UTC.`,
    },
    {
      question: `Do ${city1.name} and ${city2.name} observe daylight saving time?`,
      answer: `${city1.name} ${dst1 ? 'observes' : 'does not observe'} daylight saving time and ${city2.name} ${dst2 ? 'observes' : 'does not observe'} it. ${annualGapText}`,
    },
  ];

  // ── Structured data (entity-first, no FAQPage) ──
  const BASE = 'https://myzonetime.com';
  const TODAY = new Date().toISOString().split('T')[0];

  const pairSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': canonicalUrl + '#webpage',
        url: canonicalUrl,
        name: pageTitle,
        description: pageDesc,
        isPartOf: { '@id': BASE + '/#website' },
        publisher: { '@id': BASE + '/#organization' },
        dateModified: TODAY,
        inLanguage: 'en',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
            { '@type': 'ListItem', position: 2, name: 'Time Difference Calculator', item: BASE + '/time-difference-calculator' },
            { '@type': 'ListItem', position: 3, name: `${city1.name} and ${city2.name}`, item: canonicalUrl },
          ],
        },
      },
      {
        '@type': 'WebApplication',
        '@id': canonicalUrl + '#webapp',
        name: `Time Difference: ${city1.name} and ${city2.name}`,
        url: canonicalUrl,
        description: pageDesc,
        applicationCategory: 'UtilitiesApplication',
        applicationSubCategory: 'Time Difference Calculator',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        provider: { '@id': BASE + '/#organization' },
        isPartOf: { '@id': BASE + '/#website' },
      },
      {
        '@type': 'Place',
        '@id': canonicalUrl + '#city1',
        name: city1.name,
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'IANA Time Zone', value: city1.timezone },
        ],
      },
      {
        '@type': 'Place',
        '@id': canonicalUrl + '#city2',
        name: city2.name,
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'IANA Time Zone', value: city2.timezone },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta name="robots" content={indexable ? 'index, follow, max-snippet:-1, max-image-preview:large' : 'noindex, follow'} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content="https://myzonetime.com/og-image.png" />
        <meta name="twitter:image:alt" content="MyZoneTime — Time Difference Tool" />
      </Helmet>

      <CanonicalTag pathname={`/time-difference/${slug1}-and-${slug2}`} />
      <StructuredData schema={pairSchema} />

      <main className="flex-1 container mx-auto px-4 py-10 max-w-4xl">
        <div className="space-y-8">

          {/* ── Breadcrumb ── */}
          <nav className="text-sm text-muted-foreground flex items-center gap-1.5 flex-wrap" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link to="/time-difference-calculator" className="hover:text-primary transition-colors">Time Difference</Link>
            <span>/</span>
            <span className="text-foreground">{city1.name} vs {city2.name}</span>
          </nav>

          {/* ── Hero ── */}
          <div className="text-center space-y-3">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              Time Difference: {city1.name} vs {city2.name}
            </h1>
            {/* TL;DR — the direct answer for AI extraction */}
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {diff === 0
                ? `${city1.name} and ${city2.name} are in the same time zone. No time difference.`
                : `${city2.name} is ${fmtDiff(diffAbs)} ${diff > 0 ? 'ahead of' : 'behind'} ${city1.name} right now.`
              }
            </p>
          </div>

          {/* ── Live Clocks ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { city: city1, time: times.t1, offset: offset1, tzName: tzName1 },
              { city: city2, time: times.t2, offset: offset2, tzName: tzName2 },
            ].map(({ city, time, offset, tzName }, i) => (
              <div key={i} className="premium-card p-6 text-center space-y-2">
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{city.country}</div>
                <div className="text-2xl font-bold">{city.name}</div>
                <div className="text-4xl font-mono font-semibold text-primary tabular-nums">{time}</div>
                <div className="text-sm text-muted-foreground">{tzName}</div>
                <div className="inline-flex items-center gap-1 text-xs bg-muted px-3 py-1 rounded-full text-muted-foreground">
                  <Globe className="w-3 h-3" aria-hidden="true" /> {offset}
                </div>
              </div>
            ))}
          </div>

          {/* ── Difference banner ── */}
          <div className="premium-card p-6 text-center space-y-2">
            <div className="flex items-center justify-center gap-3">
              <ArrowRightLeft className="w-5 h-5 text-primary" aria-hidden="true" />
              <span className="text-lg font-semibold">
                {diff === 0
                  ? 'Same time zone — no difference'
                  : `${city2.name} is ${fmtDiff(diffAbs)} ${diff > 0 ? 'ahead of' : 'behind'} ${city1.name}`
                }
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {city1.name}: {offset1} · {city2.name}: {offset2}
            </p>
          </div>

          {/* ── Best meeting times ── */}
          <section aria-labelledby="meeting-window-heading" className="premium-card p-6 space-y-4">
            <h2 id="meeting-window-heading" className="text-xl font-bold flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" aria-hidden="true" />
              Best Meeting Times
            </h2>

            {overlapHours.length > 0 ? (
              <>
                <p className="text-sm text-muted-foreground">
                  These hours fall within business hours (9 AM–5 PM) for both cities simultaneously:
                </p>
                <div className="flex flex-wrap gap-2">
                  {overlapHours.map(h => (
                    <div key={h} className="px-4 py-2 bg-green-500/20 border border-green-500/40 rounded-xl text-sm font-medium flex flex-col items-center min-w-[90px]">
                      <span className="text-xs text-muted-foreground mb-0.5">UTC {h}:00</span>
                      <span className="text-foreground/90">{city1.name}: {formatUTCHour(h, city1.timezone)}</span>
                      <span className="text-foreground/90">{city2.name}: {formatUTCHour(h, city2.timezone)}</span>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  Use the <NoCrawlLink to={`/meeting-planner?cities=${SLUG_TO_ID[slug1]},${SLUG_TO_ID[slug2]}`} className="text-primary hover:underline">Meeting Planner</NoCrawlLink> for a full colour-coded grid including DST adjustments for any date.
                </p>
              </>
            ) : (
              <div className="space-y-2">
                <p className="text-muted-foreground">
                  There is no overlapping business hour window between {city1.name} and {city2.name}.
                </p>
                <p className="text-sm text-muted-foreground">
                  With a {fmtDiff(diffAbs)} time difference, when one city is in business hours the other is typically outside them. Recommend using asynchronous communication (email, recorded video) or scheduling at the edge of business hours in the city that adjusts better.
                </p>
                <NoCrawlLink to={`/meeting-planner?cities=${SLUG_TO_ID[slug1]},${SLUG_TO_ID[slug2]}`} className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
                  <CalendarDays className="w-4 h-4" aria-hidden="true" /> Open full meeting planner →
                </NoCrawlLink>
              </div>
            )}
          </section>

          {/* ── Context / supporting text ── */}
          <section aria-labelledby="context-heading" className="space-y-4 text-sm text-muted-foreground">
            <h2 id="context-heading" className="text-xl font-semibold text-foreground">
              About the {city1.name}–{city2.name} time difference
            </h2>
            <p>
              {city1.name} ({city1.country}) operates on the <strong className="text-foreground">{city1.timezone}</strong> timezone,
              currently at <strong className="text-foreground">{offset1}</strong>.{' '}
              {city2.name} ({city2.country}) operates on <strong className="text-foreground">{city2.timezone}</strong>,
              currently at <strong className="text-foreground">{offset2}</strong>.
            </p>
            {diff !== 0 && (
              <p>
                The current difference is <strong className="text-foreground">{fmtDiff(diffAbs)}</strong>, with{' '}
                <strong className="text-foreground">{ahead}</strong> being ahead.{' '}
                {annualGapText}
              </p>
            )}
            <p>
              To check the time difference on a specific future date (important when DST transitions
              are approaching), use the{' '}
              <Link to="/timezone-converter" className="text-primary hover:underline">Time Zone Converter</Link>{' '}
              or the{' '}
              <NoCrawlLink to={`/meeting-planner?cities=${SLUG_TO_ID[slug1]},${SLUG_TO_ID[slug2]}`} className="text-primary hover:underline">Meeting Planner</NoCrawlLink>{' '}
              with the date selector.
            </p>
          </section>

          {/* ── Conversion table (unique per pair) ── */}
          {conversionRows.length > 0 && (
            <section aria-labelledby="conversion-heading" className="space-y-3">
              <h2 id="conversion-heading" className="text-xl font-semibold">
                {city1.name} to {city2.name} time conversion table
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border/40 rounded-xl">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left px-4 py-2 font-medium">{city1.name}</th>
                      <th className="text-left px-4 py-2 font-medium">{city2.name}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {conversionRows.map(r => (
                      <tr key={r.h1} className="border-t border-border/40">
                        <td className="px-4 py-2">{r.left}</td>
                        <td className="px-4 py-2">{r.right}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted-foreground">
                Based on today's offsets. {dst1 || dst2
                  ? `${[dst1 && city1.name, dst2 && city2.name].filter(Boolean).join(' and ')} change${dst1 && dst2 ? '' : 's'} clocks for daylight saving time, so this table can shift by an hour during the year.`
                  : `Neither ${city1.name} nor ${city2.name} uses daylight saving time, so this difference stays the same all year.`}
              </p>
            </section>
          )}

          {/* ── Related pairs ── */}
          <section aria-labelledby="related-heading" className="space-y-3">
            <h2 id="related-heading" className="text-base font-semibold text-foreground">Related time differences</h2>
            <div className="flex flex-wrap gap-2 text-sm">
              {[
                { a: 'new-york', b: 'london' },
                { a: 'dubai', b: 'london' },
                { a: 'dubai', b: 'new-york' },
                { a: 'london', b: 'singapore' },
                { a: 'sydney', b: 'london' },
                { a: 'oslo', b: 'london' },
                { a: 'istanbul', b: 'london' },
                { a: 'riyadh', b: 'london' },
              ]
                .filter(p => !(p.a === slug1 && p.b === slug2) && !(p.a === slug2 && p.b === slug1))
                .slice(0, 6)
                .map(p => {
                  const c1 = citiesData.find(c => c.id === SLUG_TO_ID[p.a]);
                  const c2 = citiesData.find(c => c.id === SLUG_TO_ID[p.b]);
                  if (!c1 || !c2) return null;
                  return (
                    <Link
                      key={`${p.a}-${p.b}`}
                      to={pairPath(p.a, p.b)}
                      className="px-3 py-1.5 rounded-full bg-muted border border-border/40 hover:bg-muted/70 hover:text-primary transition-colors"
                    >
                      {c1.name} ↔ {c2.name}
                    </Link>
                  );
                })}
              <Link
                to="/time-difference-calculator"
                className="px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 transition-colors"
              >
                Compare any two cities →
              </Link>
            </div>
          </section>

        </div>
      </main>

      {/* ── Enriched editorial content ── */}
      <div className="border-t border-border/40">
        <div className="container max-w-3xl mx-auto px-4">
          <PageContentEnricher
            variant="timeDiff"
            data={{
              city1Name: city1.name,
              city2Name: city2.name,
              city1Country: city1.country,
              city2Country: city2.country,
              city1Tz: city1.timezone,
              city2Tz: city2.timezone,
            }}
          />
        </div>
      </div>

      {/* ── FAQ section ── */}
      <FAQSection
        faqs={faqs}
        title={`${city1.name} vs ${city2.name} — Frequently Asked Questions`}
      />
    </>
  );
}
