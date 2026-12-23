import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import NoCrawlLink from '@/components/NoCrawlLink.jsx';
import { ArrowRightLeft, Share2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { citiesData } from '@/data/citiesData.js';
import { SUPPORTED_CITY_COUNT } from '@/data/cityCount.js';
import StructuredData from '@/components/StructuredData.jsx';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import { wallToInstant, todayInZone, zoneOffsetMinutes } from '@/lib/wallTime.js';
import { getPageLastModified } from '@/data/pageDates.js';
import { Link } from 'react-router-dom';
import { formatGapSentence } from '@/lib/zoneFacts.js';
import AdSenseAd, { AD_SLOTS } from '@/components/AdSenseAd.jsx';

/* ─── helpers ───────────────────────────────────────────────────────────────── */
function getCityById(id) {
  return citiesData.find(c => c.id === id) || citiesData[0];
}

function formatTime(tz, date) {
  try {
    return date.toLocaleTimeString('en-US', {
      timeZone: tz, hour12: true,
      hour: 'numeric', minute: '2-digit', second: '2-digit',
    });
  } catch { return '--:--'; }
}

function formatDate(tz, date) {
  try {
    return date.toLocaleDateString('en-US', {
      timeZone: tz, weekday: 'short', month: 'short', day: 'numeric',
    });
  } catch { return ''; }
}

function getUTCOffsetLabel(tz, at = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz, timeZoneName: 'shortOffset',
    }).formatToParts(at);
    return parts.find(p => p.type === 'timeZoneName')?.value || '';
  } catch { return ''; }
}

function getHoursDiff(tz1, tz2, at = new Date()) {
  try {
    const now = at;
    const t1 = new Date(now.toLocaleString('en-US', { timeZone: tz1 }));
    const t2 = new Date(now.toLocaleString('en-US', { timeZone: tz2 }));
    return (t2 - t1) / 3_600_000;
  } catch { return 0; }
}

/* ─── CitySelect ─────────────────────────────────────────────────────────────── */
function CitySelect({ value, onChange, excludeId, label }) {
  const options = useMemo(
    () => citiesData.filter(c => c.id !== excludeId),
    [excludeId]
  );

  return (
    <div className="relative w-full">
      <label className="sr-only">{label}</label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full h-12 px-4 pr-8 rounded-xl border border-border/60 bg-background text-foreground text-sm font-medium appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50 truncate"
        aria-label={label}
      >
        {options.map(c => (
          <option key={c.id} value={c.id}>
            {c.name} — {c.country}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </span>
    </div>
  );
}

/* ─── ConversionTable ─────────────────────────────────────────────────────────── */
function ConversionTable({ tz1, tz2, city1Name, city2Name, utcDate }) {
  const rows = useMemo(() => {
    const result = [];
    for (let h = 0; h < 24; h += 3) {
      const [year, month, day] = utcDate.split('-').map(Number);
      const d = new Date(Date.UTC(year, month - 1, day, h));
      const fmt = (tz) => new Intl.DateTimeFormat('en-US', {
        timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true,
      }).format(d);
      result.push({ utc: `${String(h).padStart(2,'0')}:00`, t1: fmt(tz1), t2: fmt(tz2) });
    }
    return result;
  }, [tz1, tz2, utcDate]);

  return (
    <div className="overflow-x-auto rounded-xl border border-border/40">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-muted/40 text-left">
            <th className="px-4 py-3 font-semibold text-muted-foreground">UTC</th>
            <th className="px-4 py-3 font-semibold text-primary truncate max-w-[120px]">{city1Name}</th>
            <th className="px-4 py-3 font-semibold text-secondary truncate max-w-[120px]">{city2Name}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.utc} className={i % 2 === 0 ? 'bg-background' : 'bg-muted/10'}>
              <td className="px-4 py-2.5 text-muted-foreground font-mono">{row.utc}</td>
              <td className="px-4 py-2.5 font-mono text-primary">{row.t1}</td>
              <td className="px-4 py-2.5 font-mono text-secondary">{row.t2}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ─── Time conversion chart (generated from IANA offsets) ────────────────────── */
// January and July samples label each zone's standard/daylight offset for the
// current year; nothing here is typed by hand, so DST seasons stay correct.
// [label, IANA zone, standard abbreviation, daylight abbreviation]
const CHART_ZONES = [
  ['UTC', 'Etc/UTC', 'UTC', 'UTC'],
  ['London', 'Europe/London', 'GMT', 'BST'],
  ['Paris / Berlin', 'Europe/Paris', 'CET', 'CEST'],
  ['Dubai', 'Asia/Dubai', 'GST', 'GST'],
  ['Mumbai / Delhi', 'Asia/Kolkata', 'IST', 'IST'],
  ['Singapore', 'Asia/Singapore', 'SGT', 'SGT'],
  ['Tokyo', 'Asia/Tokyo', 'JST', 'JST'],
  ['Sydney', 'Australia/Sydney', 'AEST', 'AEDT'],
  ['Auckland', 'Pacific/Auckland', 'NZST', 'NZDT'],
  ['New York (Eastern)', 'America/New_York', 'EST', 'EDT'],
  ['Chicago (Central)', 'America/Chicago', 'CST', 'CDT'],
  ['Los Angeles (Pacific)', 'America/Los_Angeles', 'PST', 'PDT'],
];

function formatChartOffset(minutes) {
  if (minutes === 0) return 'UTC±0';
  const sign = minutes > 0 ? '+' : '−';
  const absolute = Math.abs(minutes);
  const hours = Math.floor(absolute / 60);
  const remainder = absolute % 60;
  return `UTC${sign}${hours}${remainder ? `:${String(remainder).padStart(2, '0')}` : ''}`;
}

function chartCell(timeZone, instant, abbr) {
  const offset = formatChartOffset(zoneOffsetMinutes(timeZone, instant.getTime()));
  const local = new Intl.DateTimeFormat('en-US', {
    timeZone, hour: 'numeric', minute: '2-digit', hour12: true,
  }).format(instant);
  return { offset, abbr, local };
}

function buildConversionChart(year) {
  const january = new Date(Date.UTC(year, 0, 15, 12));
  const july = new Date(Date.UTC(year, 6, 15, 12));
  return CHART_ZONES.map(([name, timeZone, standardAbbr, daylightAbbr]) => {
    const janOffset = zoneOffsetMinutes(timeZone, january.getTime());
    const julOffset = zoneOffsetMinutes(timeZone, july.getTime());
    // The larger offset is the daylight one (true in both hemispheres:
    // Sydney/Auckland are on daylight time in January, not July).
    const daylightOffset = Math.max(janOffset, julOffset);
    const abbrFor = (offset) => (offset === daylightOffset && janOffset !== julOffset
      ? daylightAbbr
      : standardAbbr);
    return {
      name,
      january: chartCell(timeZone, january, abbrFor(janOffset)),
      july: chartCell(timeZone, july, abbrFor(julOffset)),
    };
  });
}

/* Dynamic examples: 9:00 AM in the first city today, converted with IANA
   rules for that exact date — never hardcoded gaps, so DST stays correct. */
const EXAMPLE_PAIRS = [
  ['dxb', 'lon'], ['nyc', 'lon'], ['bom', 'dxb'], ['syd', 'sin'],
];
function exampleConversion(fromId, toId) {
  const from = getCityById(fromId); const to = getCityById(toId);
  const instant = wallToInstant(from.timezone, todayInZone(from.timezone), '09:00');
  const fmt = (tz) => new Intl.DateTimeFormat('en-US', {
    timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true,
    weekday: 'short', month: 'short', day: 'numeric',
  }).format(instant);
  return { from, to, fromText: fmt(from.timezone), toText: fmt(to.timezone) };
}

/* ─── Page ───────────────────────────────────────────────────────────────────── */

const TZ_CONVERTER_FAQS = [
  { question: 'What is a time zone converter?', answer: 'A time zone converter shows the same time in another city. It is also called a time converter. Also, it uses each place\'s UTC offset. It also applies daylight saving rules for you.' },
  { question: 'How do I convert a specific time between two time zones?', answer: 'First, choose your two cities. Then enter the date and time in the From city. Use the "Convert a specific time" box. Next, the converter shows the time in the To city. It also includes any daylight saving change. However, leave it empty to compare current times.' },
  { question: 'Does this converter account for daylight saving time?', answer: 'Yes. It uses the IANA time zone database in your browser. Therefore, it applies each city\'s daylight saving rules. It does this for the date you choose.' },
  { question: 'How many cities can I convert between?', answer: `Choose from ${SUPPORTED_CITY_COUNT} supported cities across all continents.` },
  { question: 'Why does the time conversion differ in summer vs winter?', answer: 'Many countries use daylight saving time (DST). For example, clocks move forward one hour in summer. Then they move back in winter. However, cities do not all change on the same dates. Some cities never change at all. Therefore, the gap between two cities can change. For example, London and Dubai differ by 4 hours in winter. In summer, however, the gap is 3 hours.' },
  { question: 'What does UTC+0 mean?', answer: 'UTC+0 means zero hours ahead of UTC. It also means zero hours behind UTC. For example, London uses UTC+0 in winter (GMT). Reykjavik uses UTC+0 all year. Therefore, UTC+0 is the base for all other zones.' },
  { question: 'What is the time difference between IST and EST?', answer: 'India (IST, UTC+5:30) is ahead of US Eastern time. In winter, the gap is 10 hours 30 minutes. EST is UTC-5 then. In summer, however, the gap is 9 hours 30 minutes. EDT is UTC-4 then. India does not use DST. Therefore, only the US clock change moves the gap.' },
  { question: 'What is the time difference between GST (Dubai) and GMT (London)?', answer: 'Dubai (GST, UTC+4) is ahead of London. In winter, the gap is 4 hours. London is on GMT (UTC+0) then. In summer, however, the gap is 3 hours. London is on BST (UTC+1) then. GST never changes. Therefore, London alone causes the change.' },
  { question: 'How do I convert UTC to EST?', answer: 'EST is UTC−5. Therefore, subtract 5 hours from UTC. For example, 17:00 UTC is 12:00 PM EST. Also, 14:00 UTC is 9:00 AM EST. However, EST is only for winter. In summer, the same area uses EDT (UTC−4). Then subtract 4 hours instead. For example, 17:00 UTC is 1:00 PM EDT. For plans all year, write ET. Then convert for your exact date.' },
  { question: 'How do I convert Eastern Time (ET) to Central Time (CT)?', answer: 'Central Time is 1 hour behind Eastern Time. For example, 9:00 AM ET is 8:00 AM CT. Also, 12:00 PM ET is 11:00 AM CT. Both zones change clocks on the same US dates. Therefore, the 1-hour gap stays all year. This holds in winter and summer. However, the brief clock-change hour is an exception.' },
  { question: 'What is UTC time right now?', answer: 'UTC is the world base time. It is set at 0\u00b0 longitude. It also has no daylight saving change. London shows UTC in winter (GMT). However, London is UTC+1 in summer (BST). Therefore, do not use London as UTC in summer. Instead, convert from a UTC offset. You can use the chart on this page.' },
  { question: 'How do I convert UTC to my local time?', answer: 'First, add your UTC offset to the UTC time. For example, at UTC+4, 12:00 UTC is 4:00 PM. At UTC-5, however, 12:00 UTC is 7:00 AM. If your zone uses DST, check the date first. Then use the offset for that date. Also, you can skip the maths. Pick a city in your zone as the To city. Or check your device time zone first.' },
  { question: 'What is 1400 UK time in 12-hour format?', answer: '1400 UK time is 2:00 PM. For example, 12:00 is 12:00 PM (noon). Also, 15:00 is 3:00 PM. And 23:00 is 11:00 PM. However, GMT or BST does not change this. You read the hour the same way.' },
  { question: 'How do I convert UK time to USA time?', answer: 'First, subtract the gap for the US zone. London is 5 hours ahead of New York. This holds for most of the year. For example, 2:00 PM in London is 9:00 AM in New York. London is also 8 hours ahead of Los Angeles. So 2:00 PM London is 6:00 AM there. However, gaps shrink for a few weeks. This happens in March and late October. Therefore, convert for your exact date above.' },
  { question: 'How do I read a time conversion chart?', answer: 'First, find the row for your city or zone. Then read across to your season. Each row shows the UTC offset. It also shows the short zone name. This is for January and for July. It also shows 12:00 UTC in each season. If the two offsets differ, DST is the reason.' },
];
export default function TimeZoneConverterPage() {
  const [fromId, setFromId] = useState('nyc');
  const [toId, setToId]     = useState('lon');
  const [now, setNow]       = useState(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // Optional: convert a specific date/time entered in the From city instead of showing the live clock.
  const [customDate, setCustomDate] = useState('');
  const [customTime, setCustomTime] = useState('');

  const fromCity = getCityById(fromId);
  const toCity   = getCityById(toId);
  const customInstant = useMemo(() => {
    if (!customTime) return null;
    return wallToInstant(fromCity.timezone, customDate || todayInZone(fromCity.timezone), customTime);
  }, [customDate, customTime, fromCity.timezone]);
  const shown    = customInstant || now;
  const diff     = shown ? getHoursDiff(fromCity.timezone, toCity.timezone, shown) : null;
  const absD     = Math.abs(diff);
  const h        = Math.floor(absD);
  const m        = Math.round((absD - h) * 60);
  const diffStr  = diff === null ? '—' : diff === 0 ? 'Same time'
    : `${h}${m > 0 ? `h ${m}m` : 'h'} ${diff > 0 ? 'ahead' : 'behind'}`;

  const fromOffset = shown ? getUTCOffsetLabel(fromCity.timezone, shown) : '—';
  const toOffset   = shown ? getUTCOffsetLabel(toCity.timezone, shown) : '—';

  const chartYear = new Date().getUTCFullYear();
  const conversionChart = useMemo(() => buildConversionChart(chartYear), [chartYear]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied!');
    } catch { toast.error('Could not copy link.'); }
  };

  const swap = () => { setFromId(toId); setToId(fromId); };

  const schema = {
    '@type': 'WebApplication',
    name: 'Time Zone Converter — MyZoneTime',
    url: 'https://myzonetime.com/timezone-converter',
    description: `Convert local time between cities with a world time zone converter. Check date-specific time differences and DST rules across ${SUPPORTED_CITY_COUNT} supported cities.`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    dateModified: getPageLastModified('/timezone-converter'),
  };
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',                item: 'https://myzonetime.com/' },
      { '@type': 'ListItem', position: 2, name: 'Time Zone Converter', item: 'https://myzonetime.com/timezone-converter' },
    ],
  };

  const pageTitle = 'Time Zone Converter – Convert Time Between Any Two Cities';
  const pageDesc = 'Free time zone converter to convert time between any two cities, DST-aware for the exact date you pick. See the hour difference and share the result.';

  return (
    <main className="flex-1 w-full" id="main-content">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta property="og:title"       content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:url"         content="https://myzonetime.com/timezone-converter" />
        <meta property="og:type"        content="website" />
        <meta property="og:image"       content="https://myzonetime.com/og-image.png" />
        <meta name="twitter:card"        content="summary_large_image" />
        <meta name="twitter:title"       content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image"       content="https://myzonetime.com/og-image.png" />
      </Helmet>
      <CanonicalTag pathname="/timezone-converter" />
      <StructuredData schema={schema} breadcrumbSchema={breadcrumb} />

      <div className="container max-w-4xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-2">
            <Clock className="w-3.5 h-3.5" /> Live · DST-Aware · {SUPPORTED_CITY_COUNT} Cities
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Time Zone Converter</h1>
          <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
            Use this time zone converter for any city pair. First, pick two cities. Then convert a date and time. You can also compare current local times.
          </p>
        </div>

        {/* Converter Card */}
        <div className="rounded-2xl border border-border/60 bg-card shadow-lg p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-stretch gap-6">

            {/* From city */}
            <div className="flex-1 space-y-4 min-w-0">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">From</p>
              <CitySelect value={fromId} onChange={setFromId} excludeId={toId} label="Select source city" />
              <div className="text-center rounded-xl bg-background border border-border/40 p-6">
                <div className="text-3xl md:text-4xl font-bold tabular-nums tracking-tight text-primary font-mono-time">
                  {shown ? formatTime(fromCity.timezone, shown) : '--:--:--'}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{shown ? formatDate(fromCity.timezone, shown) : '—'}</div>
                <div className="text-xs text-muted-foreground mt-1 font-mono">{fromOffset}</div>
              </div>
            </div>

            {/* Swap + diff */}
            <div className="flex md:flex-col items-center justify-center gap-3 py-2">
              <button
                onClick={swap}
                aria-label="Swap cities"
                className="p-3 rounded-full bg-secondary/10 hover:bg-secondary/20 transition-colors text-secondary"
              >
                <ArrowRightLeft className="w-5 h-5" />
              </button>
              <span className="text-xs font-semibold bg-background border border-border/40 px-3 py-1.5 rounded-full whitespace-nowrap text-foreground shadow-sm">
                {diffStr}
              </span>
            </div>

            {/* To city */}
            <div className="flex-1 space-y-4 min-w-0">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">To</p>
              <CitySelect value={toId} onChange={setToId} excludeId={fromId} label="Select target city" />
              <div className="text-center rounded-xl bg-background border border-border/40 p-6">
                <div className="text-3xl md:text-4xl font-bold tabular-nums tracking-tight text-secondary font-mono-time">
                  {shown ? formatTime(toCity.timezone, shown) : '--:--:--'}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{shown ? formatDate(toCity.timezone, shown) : '—'}</div>
                <div className="text-xs text-muted-foreground mt-1 font-mono">{toOffset}</div>
              </div>
            </div>
          </div>

          {/* Convert a specific time */}
          <div className="mt-6 rounded-xl border border-border/40 bg-background p-4 md:p-5">
            <h2 className="text-sm font-semibold">
              Convert a specific time{' '}
              <span className="font-normal text-muted-foreground">(enter the date and time in {fromCity.name})</span>
            </h2>
            <div className="mt-3 flex flex-col sm:flex-row gap-3 sm:items-end">
              <label className="flex-1 text-xs text-muted-foreground">
                Date
                <input type="date" value={customDate} onChange={e => setCustomDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border/50 bg-muted/40 px-3 py-2 text-sm text-foreground" />
              </label>
              <label className="flex-1 text-xs text-muted-foreground">
                Time
                <input type="time" value={customTime} onChange={e => setCustomTime(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border/50 bg-muted/40 px-3 py-2 text-sm text-foreground" />
              </label>
              <Button variant="outline" size="sm" className="rounded-full px-5"
                disabled={!customDate && !customTime}
                onClick={() => { setCustomDate(''); setCustomTime(''); }}>
                Use current time
              </Button>
            </div>
            {customInstant && (
              <p className="mt-3 text-xs text-muted-foreground">
                Showing the time you entered, converted for the chosen date, instead of the live clock.
              </p>
            )}
          </div>

          <div className="flex justify-center mt-6">
            <Button onClick={handleShare} variant="outline" size="sm" className="gap-2 rounded-full px-6">
              <Share2 className="w-4 h-4" />
              Share this conversion
            </Button>
          </div>
          <div className="mt-4 text-center text-sm">
            Planning a meeting across these cities?{' '}
            <NoCrawlLink
              to={`/meeting-planner?cities=${fromCity.id},${toCity.id}`}
              className="text-primary underline underline-offset-4"
            >
              Open the international meeting planner
            </NoCrawlLink>
          </div>
        </div>

        {/* Ad */}
        <div className="mt-6">
          <AdSenseAd slot={AD_SLOTS.CONVERTER_BANNER} format="banner" minHeight={90} />
        </div>

        {/* Conversion table */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-3">
            {fromCity.name} ↔ {toCity.name} — 24-Hour Conversion Table
          </h2>
          {shown && (
            <ConversionTable
              tz1={fromCity.timezone}
              tz2={toCity.timezone}
              city1Name={fromCity.name}
              city2Name={toCity.name}
              utcDate={shown.toISOString().slice(0, 10)}
            />
          )}
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          {[
            { label: 'From', city: fromCity, offset: fromOffset },
            { label: 'To',   city: toCity,   offset: toOffset },
          ].map(({ label, city, offset }) => (
            <div key={label} className="rounded-xl border border-border/40 bg-card p-4">
              <p className="text-xs text-muted-foreground mb-1">{label}</p>
              <p className="font-semibold text-sm truncate">{city.name}, {city.country}</p>
              <p className="text-xs text-muted-foreground font-mono">{city.timezone} · {offset}</p>
            </div>
          ))}
        </div>


        {/* Editorial depth: how conversion works */}
        <section className="mt-10 space-y-8 text-muted-foreground leading-relaxed">
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-3">How to convert time between time zones</h2>
            <p className="mb-3">
              First, pick the city you convert from. Then pick the city you convert to. Next, enter the
              date and time in the first city. Use the “Convert a specific time” box. The time zone converter reads
              each city's UTC offset for that date. It gets the offset from the IANA database. Then it shows
              the same time in the second city. However, you can leave the date empty. Then it compares
              current local times instead. The date matters a lot. Offsets change when daylight saving
              starts or ends. Therefore, convert for the day of your call. Do the same for a flight or
              deadline. Do not just use today. Also, the share button copies a link. The link opens the
              same result again. Therefore, the other person sees your exact time.
            </p>
            <p>
              However, short zone names can mislead you. For example, EST and EDT are not the same offset.
              They are for the same area, though. Also, CST is used in more than one country. Therefore,
              convert by city and date instead. The city sets the IANA rules. Then the date sets the offset
              for that day.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-3">Daylight saving time and time zone conversion</h2>
            <p className="mb-3">
              Daylight saving time (DST) moves clocks by one hour. Clocks go forward in spring. Then they
              go back in autumn. This changes the UTC offset. Therefore, the gap to other cities also
              changes. This happens twice a year. The United States changes clocks in March. It uses the
              second Sunday in March. Then it changes back in November. It uses the first Sunday in
              November. Most of Europe, however, uses other dates. It changes on the last Sunday in March.
              Then it changes back on the last Sunday in October. Therefore, gaps shrink for a few weeks.
              A US and European city differ by one hour less then. Some cities never use DST. For example,
              Dubai, Mumbai, Singapore, and Tokyo do not. Their offset never moves. Therefore, any change
              comes from the other city.
            </p>
            <p>
              Therefore, a January result can be wrong in July. It can be out by one hour. This time zone converter
              applies DST rules for your date. It also covers clock-change weekends. So a future meeting
              stays correct. It stays correct after clocks change. For exact 2027 dates by region, see the{' '}
              <Link to="/daylight-saving-time" className="text-primary hover:underline">DST Transition Calendar 2027</Link>.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-3">Convert UTC to local time</h2>
            <p className="mb-3">
              To convert UTC, first use your offset. Add it if you are ahead of UTC. Subtract it if you are
              behind. For example, 12:00 UTC is 4:00 PM in Dubai. Dubai is GST, UTC+4. It is also 5:30 PM
              in India. India is IST, UTC+5:30. In New York, it is 7:00 AM in winter. New York is EST,
              UTC−5 then. In summer, however, it is 8:00 AM. New York is EDT, UTC−4 then. GMT is the same
              as UTC (UTC+0). Therefore, GMT converts the same way. However, London is on GMT in winter
              only. In summer, London moves to BST (UTC+1). Therefore, convert by city and date. Do not
              rely on short names alone.
            </p>
            <p>
              Not sure which offset applies to you? The{' '}
              <Link to="/what-time-zone-am-i-in" className="text-primary hover:underline">what time zone am I in detector</Link>{' '}
              reads your device zone and offset. Also, the{' '}
              <Link to="/timezone/gst" className="text-primary hover:underline">GST time page</Link> and{' '}
              <Link to="/india-time" className="text-primary hover:underline">India time page</Link>{' '}
              show live clocks. These are two common offsets.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-3">Popular time zone conversions</h2>
            <p className="mb-3">
              These city pairs are converted most often. Each row links to its own page. That page has live
              clocks. It also has a conversion table. Also, it gives meeting-time tips for the pair.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-border/40 rounded-xl">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left px-4 py-2 font-medium">Conversion</th>
                    <th className="text-left px-4 py-2 font-medium">Time difference</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['London–Dubai time difference', '/time-difference/london-and-dubai', formatGapSentence('Asia/Dubai', 'Europe/London', 'Dubai', 'London')],
                    ['New York–London time difference', '/time-difference/new-york-and-london', formatGapSentence('Europe/London', 'America/New_York', 'London', 'New York')],
                    ['Dubai–Mumbai time difference', '/time-difference/dubai-and-mumbai', formatGapSentence('Asia/Kolkata', 'Asia/Dubai', 'Mumbai', 'Dubai')],
                    ['London–Singapore time difference', '/time-difference/london-and-singapore', formatGapSentence('Asia/Singapore', 'Europe/London', 'Singapore', 'London')],
                    ['New York–Dubai time difference', '/time-difference/new-york-and-dubai', formatGapSentence('Asia/Dubai', 'America/New_York', 'Dubai', 'New York')],
                    ['London–Sydney time difference', '/time-difference/london-and-sydney', formatGapSentence('Australia/Sydney', 'Europe/London', 'Sydney', 'London')],
                  ].map(([label, href, sentence]) => (
                    <tr key={href} className="border-t border-border/40">
                      <td className="px-4 py-2">
                        <Link to={href} className="text-primary hover:underline">{label}</Link>
                      </td>
                      <td className="px-4 py-2">{sentence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Dynamic examples */}
        <section className="mt-10 text-muted-foreground leading-relaxed">
          <h2 className="text-xl font-semibold text-foreground mb-3">Time zone conversion examples</h2>
          <p className="mb-3">
            Each example starts at 9:00 AM today. It uses the first city's date. Then the converter
            applies IANA rules for that date. Therefore, daylight saving is already included. Tap an
            example to load it above. Then change the date or time as needed.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {EXAMPLE_PAIRS.map(([fromId, toId]) => {
              const ex = now ? exampleConversion(fromId, toId) : null;
              const from = getCityById(fromId); const to = getCityById(toId);
              return (
                <button key={`${fromId}-${toId}`} type="button"
                  onClick={() => { setFromId(fromId); setToId(toId); setCustomDate(''); setCustomTime('09:00'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-left rounded-xl border border-border/40 bg-card p-4 hover:border-primary/50 transition-colors">
                  <span className="font-semibold text-foreground text-sm">{from.name} to {to.name}</span>
                  <span className="block mt-1 text-sm">
                    {ex ? `9:00 AM in ${from.name} (${ex.fromText}) is ${ex.toText} in ${to.name}.` : `Convert 9:00 AM in ${from.name} to ${to.name} time.`}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-3">
            For live clocks in many cities, see the{' '}
            <Link to="/world-clock" className="text-primary hover:underline">world clock</Link>.
            For the gap alone, use the{' '}
            <Link to="/time-difference-calculator" className="text-primary hover:underline">time difference calculator</Link>.
          </p>
        </section>

        {/* Time conversion chart */}
        <section className="mt-10 text-muted-foreground leading-relaxed">
          <h2 className="text-xl font-semibold text-foreground mb-3">Time conversion chart</h2>
          <p className="mb-3">
            This chart shows each zone's UTC offset. It also shows the short zone name. This is for
            January and July {chartYear}. The data comes from the IANA database. It also shows 12:00 UTC
            in each season. If January and July differ, DST is active. It is active in one season only.
            However, Sydney and Auckland work in reverse. Their daylight time is in January. To convert a
            time, first check your season. Then add or subtract that offset. Or use the time zone converter above
            for the exact day.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border/40 rounded-xl">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-4 py-2 font-medium">City / zone</th>
                  <th className="text-left px-4 py-2 font-medium">January {chartYear} offset</th>
                  <th className="text-left px-4 py-2 font-medium">12:00 UTC in January</th>
                  <th className="text-left px-4 py-2 font-medium">July {chartYear} offset</th>
                  <th className="text-left px-4 py-2 font-medium">12:00 UTC in July</th>
                </tr>
              </thead>
              <tbody>
                {conversionChart.map(row => (
                  <tr key={row.name} className="border-t border-border/40">
                    <td className="px-4 py-2 font-medium text-foreground">{row.name}</td>
                    <td className="px-4 py-2">{`${row.january.abbr} (${row.january.offset})`}</td>
                    <td className="px-4 py-2">{row.january.local}</td>
                    <td className="px-4 py-2">{`${row.july.abbr} (${row.july.offset})`}</td>
                    <td className="px-4 py-2">{row.july.local}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3">
            For live US regional clocks, see{' '}
            <Link to="/us/eastern-time" className="text-primary hover:underline">Eastern Time now</Link>,{' '}
            <Link to="/us/central-time" className="text-primary hover:underline">Central Time now</Link>{' '}
            and{' '}
            <Link to="/us/pacific-time" className="text-primary hover:underline">Pacific Time now</Link>.
            Planning a call across zones? Then open the{' '}
            <Link to="/meeting-planner" className="text-primary hover:underline">international meeting planner</Link>{' '}
            to compare work hours. It uses your exact date.
          </p>
        </section>

        {/* FAQ */}
        <FAQSection faqs={TZ_CONVERTER_FAQS} title="About Time Zone Conversion" alwaysVisible />
      </div>
    </main>
  );
}
