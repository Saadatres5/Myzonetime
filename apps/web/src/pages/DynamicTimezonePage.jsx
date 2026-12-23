/**
 * DynamicTimezonePage.jsx
 * Route: /timezone/:tz  — e.g. /timezone/utc, /timezone/est, /timezone/gst
 */
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Clock, Globe, ArrowRight, MapPin } from 'lucide-react';
import { getTimezoneData, getDefinedOffset } from '@/data/timezoneData.js';
import { getCityData } from '@/data/cityPageData.js';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import { getPageLastModified } from '@/data/pageDates.js';
import FAQSection from '@/components/FAQSection.jsx';
import PageContentEnricher from '@/components/PageContentEnricher.jsx';
import { getZoneFacts, formatDuration } from '@/lib/zoneFacts.js';
import { correctedNow } from '@/lib/serverTime.js';

function utcConversionAnswer(data, defined) {
  const mins = defined.offset;
  if (mins === 0) return `${data.abbr} has the same time as UTC (${defined.label}), so no conversion is needed.`;
  const amount = formatDuration(mins);
  const utc = (((12 * 60 - mins) % 1440) + 1440) % 1440;
  const fmt = `${String(Math.floor(utc / 60)).padStart(2, '0')}:${String(utc % 60).padStart(2, '0')}`;
  return mins > 0
    ? `${data.abbr} is ${amount} ahead of UTC (${defined.label}). To convert ${data.abbr} to UTC, subtract ${amount} from the ${data.abbr} time. For example, 12:00 ${data.abbr} is ${fmt} UTC.`
    : `${data.abbr} is ${amount} behind UTC (${defined.label}). To convert ${data.abbr} to UTC, add ${amount} to the ${data.abbr} time. For example, 12:00 ${data.abbr} is ${fmt} UTC.`;
}

function LiveClock({ ianaTz }) {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => {
      try {
        setTime(new Intl.DateTimeFormat('en-US', {
          timeZone: ianaTz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true,
        }).format(correctedNow()));
      } catch { setTime('--:--:--'); }
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, [ianaTz]);
  return <span className="font-mono tabular-nums">{time}</span>;
}

export default function DynamicTimezonePage() {
  const { tz } = useParams();
  const tzKey = tz?.toLowerCase();
  const data = getTimezoneData(tzKey);

  if (!data) return <Navigate to="/404" replace />;

  const facts = getZoneFacts(data.ianaTz);
  // The abbreviation's defined offset (MDT = UTC-6 year-round), which may
  // differ from the zone's current offset when the other seasonal
  // abbreviation is in effect. Title/hero/cards/conversions use defined;
  // only the live clock shows the zone's actual current time.
  const defined = getDefinedOffset(data, facts);
  const currentPhrase = defined.counterpartAbbr
    ? `${defined.counterpartAbbr} (${facts.currentLabel})`
    : `${defined.type === 'daylight' ? 'standard time' : 'daylight saving time'} (${facts.currentLabel})`;
  const notInEffectNote = defined.inEffect ? null
    : `${data.abbr} is ${defined.label} and is not currently in effect in ${data.cities[0]} — ${data.cities[0]} is currently on ${currentPhrase}. The live clock above shows ${data.cities[0]}'s current local time.`;
  // US abbreviation pages are the offset/abbreviation reference; the
  // /us/*-time pages own the "what time is it there now" intent.
  const usRegion = { EST: 'eastern', EDT: 'eastern', CST: 'central', CDT: 'central', PST: 'pacific', PDT: 'pacific' }[data.abbr];
  const existingRelatedTz = (data.relatedTimezones || []).filter(k => !!getTimezoneData(k));

  const faqsRaw = [
    ...data.faqs.map(f => ({ question: f.q, answer: f.a })),
    {
      question: `What does ${data.abbr} stand for?`,
      answer: `${data.abbr} stands for ${data.fullName}. It is ${defined.label}.${defined.inEffect ? '' : ` It is not currently in effect in ${data.cities[0]}, which is on ${currentPhrase} right now.`}`,
    },
    {
      question: `What time is it in ${data.abbr} now?`,
      answer: defined.inEffect
        ? `The live clock at the top of this page shows the current time in ${data.abbr} (${data.fullName}, ${defined.label}).`
        : `${data.abbr} (${defined.label}) is not currently in effect in ${data.cities[0]}. The live clock at the top of this page shows ${data.cities[0]}'s current local time on ${currentPhrase}.`,
    },
    ...(data.abbr === 'UTC' ? [] : [{
      question: `How do I convert ${data.abbr} to UTC?`,
      answer: utcConversionAnswer(data, defined),
    }]),
    {
      question: `How do I convert ${data.abbr} to another timezone?`,
      answer: `Add or subtract the UTC offsets of the two locations for the selected date. ${data.abbr} is ${defined.label}; use MyZoneTime's DST-aware converter for an exact result when daylight saving time may apply.`,
    },
  ];
  const seenQuestions = new Set();
  const faqs = faqsRaw.filter(f => {
    const key = f.question.trim().toLowerCase();
    if (seenQuestions.has(key)) return false;
    seenQuestions.add(key);
    return true;
  });
  const canonicalUrl = `https://myzonetime.com/timezone/${tzKey}`;
  // Keep the timezone and offset visible while leaving room for the snippet to display.
  const { abbr, fullName } = data;
  const utcLabel = defined.label;
  const titleOptions = [
    `${abbr} Time Now — ${utcLabel} | MyZoneTime`,
    `${abbr} Time Zone — ${utcLabel} | MyZoneTime`,
    `${abbr} Time Now | MyZoneTime`,
  ];
  const title = titleOptions[0];
  const descCandidates = abbr === 'UTC' ? [
    `UTC is ${fullName} (${utcLabel}), the global time reference. Live UTC clock with seconds, places using UTC, and conversions to other zones.`,
  ] : [
    `${abbr} is ${fullName} (${utcLabel}). Check the current ${abbr} time with live seconds, daylight saving rules, example cities, and conversion to UTC and other zones.`,
    `${abbr} is ${fullName} (${utcLabel}). Check the current time with live seconds, daylight saving rules, and conversion to UTC and other time zones.`,
    `${fullName} (${abbr}, ${utcLabel}): current time with live seconds, daylight saving rules, and UTC conversion.`,
  ];
  const description = descCandidates.find(c => c.length >= 120 && c.length <= 155)
    || descCandidates.find(c => c.length <= 155)
    || descCandidates.at(-1);

  const BASE = 'https://myzonetime.com';
  const lastModified = getPageLastModified(`/timezone/${tzKey}`);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        '@id': canonicalUrl + '#faq',
        mainEntity: faqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
      {
        '@type': 'DefinedTerm',
        '@id': canonicalUrl + '#timezone',
        name: data.abbr,
        description: `${data.fullName} (${data.abbr}) is a time zone at ${defined.label}.`,
        url: canonicalUrl,
        inDefinedTermSet: {
          '@type': 'DefinedTermSet',
          name: 'IANA Time Zone Database',
          url: 'https://www.iana.org/time-zones',
        },
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'UTC Offset', value: defined.label },
          { '@type': 'PropertyValue', name: 'Full Name', value: data.fullName },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': canonicalUrl + '#webpage',
        url: canonicalUrl,
        name: title,
        description: description,
        isPartOf: { '@id': BASE + '/#website' },
        publisher: { '@id': BASE + '/#organization' },
        about: { '@id': canonicalUrl + '#timezone' },
        dateModified: lastModified,
        inLanguage: 'en',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
            { '@type': 'ListItem', position: 2, name: 'Time Zones', item: BASE + '/timezone' },
            { '@type': 'ListItem', position: 3, name: data.abbr, item: canonicalUrl },
          ],
        },
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="MyZoneTime" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content="https://myzonetime.com/og-image.png" />
      </Helmet>
      <CanonicalTag pathname={`/timezone/${tzKey}`} />
      <StructuredData schema={schema} />

      <main className="flex-1 w-full bg-background text-foreground" id="main-content">
        {/* Hero */}
        <section className="relative w-full py-20 md:py-28 overflow-hidden bg-gradient-to-b from-card/50 to-background border-b border-border/40">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-3xl bg-primary/10 rounded-full blur-[120px] pointer-events-none" aria-hidden="true" />
          <div className="container relative z-10 max-w-4xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              Time Zone · {defined.label} · {facts.observesDst ? 'DST Observed' : 'No DST'}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{data.abbr} Time Now — {data.fullName}</h1>
            <div className="text-4xl font-mono font-bold text-primary tabular-nums">
              <LiveClock ianaTz={data.ianaTz} />
            </div>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">{defined.label} — {facts.observesDst ? 'Observes daylight saving time' : 'No daylight saving time'}</p>
            {notInEffectNote && (
              <p className="text-sm text-muted-foreground max-w-2xl mx-auto">{notInEffectNote}</p>
            )}
            {usRegion && (
              <p className="text-sm text-muted-foreground">
                Looking for the live US clock instead of the {data.abbr} reference?{' '}
                <Link to={`/us/${usRegion}-time`} className="text-primary hover:underline">
                  {usRegion[0].toUpperCase() + usRegion.slice(1)} Time now — live clock
                </Link>
              </p>
            )}
          </div>
        </section>

        <section className="container max-w-4xl mx-auto px-4 py-12 space-y-14">

          {/* Quick facts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Abbreviation', value: data.abbr },
              { label: 'UTC Offset', value: defined.label },
              { label: 'Full Name', value: data.fullName },
              { label: 'DST', value: facts.observesDst ? 'Yes' : 'No' },
            ].map(item => (
              <div key={item.label} className="rounded-xl bg-card border border-border/50 p-4 text-center">
                <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                <p className="font-bold text-sm">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          <section>
            <h2 className="text-2xl font-bold mb-4">About {data.abbr} — {data.fullName}</h2>
            <p className="text-muted-foreground leading-relaxed">{data.description}</p>
          </section>

          {/* Countries */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Countries Using {data.abbr}</h2>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {data.countries.map(c => (
                <li key={c} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Globe className="w-4 h-4 text-primary shrink-0" /> {c}
                </li>
              ))}
            </ul>
          </section>

          {/* Cities */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Major Cities in {data.abbr}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {data.cities.map(cityName => {
                const slug = cityName.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '');
                const cityData = getCityData(slug);
                return cityData ? (
                  <Link key={cityName} to={`/${slug}`}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl bg-card border border-border/50 hover:border-primary/40 hover:bg-primary/5 transition-colors text-sm font-medium">
                    <MapPin className="w-4 h-4 text-primary shrink-0" /> {cityName}
                  </Link>
                ) : (
                  <div key={cityName} className="flex items-center gap-2 px-4 py-3 rounded-xl bg-card border border-border/50 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-muted-foreground shrink-0" /> {cityName}
                  </div>
                );
              })}
            </div>
          </section>

          {/* UTC conversion examples */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Conversion Examples for {data.abbr}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-border/50 rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-muted/40">
                    <th className="text-left px-4 py-3 font-semibold">UTC Time</th>
                    <th className="text-left px-4 py-3 font-semibold">{data.abbr} ({defined.label})</th>
                  </tr>
                </thead>
                <tbody>
                  {['00:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'].map((utcTime, i) => {
                    const [h, m] = utcTime.split(':').map(Number);
                    const totalMin = h * 60 + m + defined.offset;
                    const normMin = ((totalMin % 1440) + 1440) % 1440;
                    const lh = String(Math.floor(normMin / 60)).padStart(2, '0');
                    const lm = String(normMin % 60).padStart(2, '0');
                    return (
                      <tr key={utcTime} className={i % 2 === 0 ? 'bg-background' : 'bg-muted/20'}>
                        <td className="px-4 py-3 text-muted-foreground">{utcTime} UTC</td>
                        <td className="px-4 py-3 font-mono font-medium">{lh}:{lm} {data.abbr}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Related timezones */}
          {existingRelatedTz.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-4">Related Time Zones</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {existingRelatedTz.map(relKey => (
                  <Link key={relKey} to={`/timezone/${relKey}`}
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-card border border-border/50 hover:border-primary/40 hover:bg-primary/5 transition-colors text-sm font-medium uppercase tracking-wide">
                    {relKey}
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Tools */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Tools</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link to="/timezone-converter" className="flex items-center gap-3 px-5 py-4 rounded-xl bg-card border border-border/50 hover:border-primary/40 hover:bg-primary/5 transition-colors">
                <Globe className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <p className="font-semibold text-sm">Timezone Converter</p>
                  <p className="text-xs text-muted-foreground">Convert {data.abbr} to any city</p>
                </div>
              </Link>
              <Link to="/meeting-planner" className="flex items-center gap-3 px-5 py-4 rounded-xl bg-card border border-border/50 hover:border-primary/40 hover:bg-primary/5 transition-colors">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <p className="font-semibold text-sm">Meeting Planner</p>
                  <p className="text-xs text-muted-foreground">Schedule across {data.abbr} and other zones</p>
                </div>
              </Link>
            </div>
          </section>

          <div className="border-t border-border/40 mt-8">
            <PageContentEnricher
              variant="timezone"
              data={{
                abbr: data.abbr,
                fullName: data.name,
                utcOffset: defined.label,
                countries: data.countries || [],
              }}
            />
          </div>

          <section className="py-10 border-t border-border/40">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">Reading {data.abbr} correctly</h2>
              <p className="text-muted-foreground leading-relaxed">An abbreviation on its own is not a complete time reference. The same letters are reused in different countries, and places that observe daylight saving time switch between a standard and a daylight abbreviation during the year. Pair {data.abbr} with a city name and a date, or use the UTC offset shown on this page, so the reader knows exactly which clock you mean.</p>
              <p className="text-muted-foreground leading-relaxed">When you convert a meeting time, always convert for the date of the meeting rather than today. Around the spring and autumn clock changes, the difference between two zones can shift by an hour for a few weeks, and a conversion that was correct last month can send people to a call an hour early or late. The converter and meeting planner linked above apply the IANA rules for the date you pick.</p>
            </div>
          </section>
          <FAQSection faqs={faqs} includeSchema={false} title={`${data.abbr} — Frequently Asked Questions`} />
        </section>
      </main>
    </>
  );
}
