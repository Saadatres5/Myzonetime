/**
 * Oslo.jsx — Current Time in Oslo, Norway
 * Turkey stopped DST in 2016; Oslo/Norway still observes EU DST rules.
 * CET (UTC+1) in winter, CEST (UTC+2) in summer.
 */

import NoCrawlLink from '@/components/NoCrawlLink.jsx';
import { getCityPageMeta, getCityPlannerUrl } from '@/seo/cityMetadata.js';
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import RelatedTools from '@/components/RelatedTools.jsx';
import LiveZoneStatus from '@/components/LiveZoneStatus.jsx';
import AdSenseAd, { AD_SLOTS } from '@/components/AdSenseAd.jsx';
import { useLocalTime } from '@/hooks/useLocalTime.js';
import { Globe2, ArrowRightLeft, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TIMEZONE  = 'Europe/Oslo';
const CITY      = 'Oslo';
const COUNTRY   = 'Norway';
const UTC_LABEL = 'UTC+1/+2 (CET/CEST)';
const FLAG      = '🇳🇴';
const CITY_META = getCityPageMeta('oslo');

const relatedCities = [
  { name: 'London',   path: '/london',    tz: 'Europe/London',    utc: 'UTC+0/+1' },
  { name: 'Paris',    path: '/paris',     tz: 'Europe/Paris',     utc: 'UTC+1/+2' },
  { name: 'Dubai',    path: '/dubai',     tz: 'Asia/Dubai',       utc: 'UTC+4' },
  { name: 'New York', path: '/new-york',  tz: 'America/New_York', utc: 'UTC-5/-4' },
];

const timeDiffLinks = [
  { label: 'Oslo vs London',   path: '/time-difference/london-and-oslo'   },
  { label: 'Oslo vs New York', path: '/time-difference/new-york-and-oslo' },
];

const faqs = [
  {
    question: 'What time zone is Oslo in?',
    answer: 'Oslo uses Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) from the last Sunday in March to the last Sunday in October.',
  },
  {
    question: 'Does Norway observe daylight saving time?',
    answer: 'Yes. Norway follows EU daylight saving rules. Clocks go forward 1 hour on the last Sunday in March (to CEST, UTC+2) and back on the last Sunday in October (to CET, UTC+1).',
  },
  {
    question: 'What is the time difference between Oslo and London?',
    answer: 'Oslo is always exactly 1 hour ahead of London. Both Norway and the UK change their clocks on the same dates, so the 1-hour gap between CET/GMT and CEST/BST is constant all year.',
  },
  {
    question: 'What is the time difference between Oslo and New York?',
    answer: 'Oslo is 6 hours ahead of New York for most of the year, in both winter (CET, UTC+1 vs EST, UTC-5) and summer (CEST, UTC+2 vs EDT, UTC-4). For a few weeks in March and late October, when the US and Europe change clocks on different dates, the gap briefly narrows to 5 hours.',
  },
  {
    question: 'What is the time difference between Oslo and Dubai?',
    answer: 'Dubai (UTC+4) is 3 hours ahead of Oslo in winter (CET, UTC+1) and 2 hours ahead during summer (CEST, UTC+2). Dubai does not observe DST.',
  },
  {
    question: 'What are business hours in Oslo?',
    answer: 'Standard business hours in Oslo are Monday to Friday, 8 AM to 4 PM or 9 AM to 5 PM CET/CEST. Norway has a reputation for strict work-life balance and most offices close by 4–5 PM.',
  },
  {
    question: 'What is the best time to call Oslo from London?',
    answer: 'Any time during London business hours works — Oslo is only 1 hour ahead. An 8 AM start in London equals 9 AM in Oslo; a 5 PM close in London equals 6 PM in Oslo.',
  },
    { question: 'What is the time difference between Norway and Japan?', answer: 'Japan (JST, UTC+9) is 8 hours ahead of Norway in winter, when Oslo is on CET (UTC+1), and 7 hours ahead in summer, when Oslo is on CEST (UTC+2). Japan does not observe daylight saving time. For example, 9:00 AM in Oslo is 5:00 PM in Tokyo in winter and 4:00 PM in summer.' },
    { question: 'What is the current time in Norway?', answer: 'Across mainland Norway the clock follows Oslo time: Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) in summer. The live clock at the top of this page shows the current time in Norway.' },
];

const BASE = 'https://myzonetime.com';
const TODAY = '2026-12-19'; // last substantive change (audit batches 1-3); not the build date

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['City', 'Place'],
      '@id': BASE + '/oslo#city',
      name: 'Oslo',
      url: BASE + '/oslo',
      containedInPlace: { '@type': 'Country', name: 'Norway' },
      geo: { '@type': 'GeoCoordinates', latitude: 59.9139, longitude: 10.7522 },
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'IANA Time Zone', value: 'Europe/Oslo' },
        { '@type': 'PropertyValue', name: 'UTC Offset', value: 'UTC+1/UTC+2' },
        { '@type': 'PropertyValue', name: 'Time Zone Abbreviation', value: 'CET/CEST' },
        { '@type': 'PropertyValue', name: 'Observes DST', value: 'Yes' },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': BASE + '/oslo#webpage',
      url: BASE + '/oslo',
      name: CITY_META.title,
      description: CITY_META.description,
      isPartOf: { '@id': BASE + '/#website' },
      publisher: { '@id': BASE + '/#organization' },
      about: { '@id': BASE + '/oslo#city' },
      dateModified: TODAY,
      inLanguage: 'en',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
          { '@type': 'ListItem', position: 2, name: 'Oslo Time', item: BASE + '/oslo' },
        ],
      },
    },
    {
      '@type': 'WebApplication',
      '@id': BASE + '/oslo#webapp',
      name: 'Oslo World Clock',
      url: BASE + '/oslo',
      description: CITY_META.description,
      applicationCategory: 'UtilitiesApplication',
      applicationSubCategory: 'World Clock',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      provider: { '@id': BASE + '/#organization' },
      isPartOf: { '@id': BASE + '/#website' },
    },
  ],
};

export default function Oslo() {
  const { time, formatTime } = useLocalTime(TIMEZONE);

  return (
    <main id="main-content" className="flex-1 w-full bg-background text-foreground">
      <Helmet>
        <title>{CITY_META.title}</title>
        <meta name="description" content={CITY_META.description} />
        <meta property="og:title" content={CITY_META.title} />
        <meta property="og:description" content={CITY_META.description} />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={CITY_META.title} />
        <meta name="twitter:description" content={CITY_META.description} />
        <meta name="geo.region" content="NO-03" />
        <meta name="geo.placename" content="Oslo, Norway" />
        <meta name="geo.position" content="59.9139;10.7522" />
        <meta name="ICBM" content="59.9139, 10.7522" />
      </Helmet>
      <CanonicalTag pathname="/oslo" />
      <StructuredData schema={schema} />

      {/* ── Hero ── */}
      <section className="relative w-full py-20 flex flex-col items-center justify-center text-center overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-background via-card/30 to-background" aria-hidden="true" />
        <div className="relative z-10 container max-w-3xl mx-auto space-y-6 px-4">
          <div className="flex items-center justify-center gap-3 text-muted-foreground text-sm">
            <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
            <span>{FLAG} {CITY}, {COUNTRY} — {UTC_LABEL}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Current Time in <span className="text-primary">Oslo</span>
          </h1>
          <div className="premium-card inline-flex flex-col items-center gap-2 px-10 py-6 rounded-3xl mx-auto" aria-live="polite" aria-label="Current time in Oslo">
            <time dateTime={time?.toISOString()} className="font-mono-time text-6xl md:text-8xl font-bold text-primary tabular-nums tracking-tight">
              {formatTime(time, TIMEZONE, false, false)}
            </time>
            <p className="text-muted-foreground text-lg font-medium">
              {time ? time.toLocaleDateString('en-US', { timeZone: TIMEZONE, weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : ''}
            </p>
            <span className="text-xs text-muted-foreground bg-secondary/20 px-3 py-1 rounded-full mt-1">
              Central European Time · CET (UTC+1) / CEST (UTC+2)
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button asChild className="rounded-full px-6">
              <NoCrawlLink to="/timezone-converter?from=Europe/Oslo"><ArrowRightLeft className="w-4 h-4 mr-2" />Convert Oslo Time</NoCrawlLink>
            </Button>
            <Button asChild variant="outline" className="rounded-full px-6">
              <NoCrawlLink to={getCityPlannerUrl('oslo')}><Globe2 className="w-4 h-4 mr-2" />International Meeting Planner</NoCrawlLink>
            </Button>
          </div>
        </div>
      </section>

      <div className="container max-w-4xl mx-auto px-4 py-4">
        <AdSenseAd slot={AD_SLOTS.CITY_BANNER} format="horizontal" minHeight={90} />
      </div>

      {/* ── Time Zone Info ── */}
      <section className="py-16 border-b border-border/40">
        <div className="container max-w-4xl mx-auto px-4 space-y-8">
          <h2 className="text-2xl md:text-3xl font-bold">Oslo Time Zone Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Time Zone Name',   value: 'Central European Time (CET)' },
              { label: 'Winter UTC Offset', value: 'UTC+1 (CET) — late Oct to late Mar' },
              { label: 'Summer UTC Offset', value: 'UTC+2 (CEST) — late Mar to late Oct' },
              { label: 'DST Change',        value: 'Last Sunday in March / Last Sunday in October' },
              { label: 'IANA Identifier',   value: 'Europe/Oslo' },
              { label: 'Same offset as',    value: 'Paris, Berlin, Amsterdam, Stockholm, Copenhagen' },
              { label: 'Business Hours',    value: 'Mon–Fri, 8:00 AM – 4:00/5:00 PM CET/CEST' },
              { label: 'Currency',          value: 'Norwegian Krone (NOK)' },
            ].map(({ label, value }) => (
              <div key={label} className="premium-card p-4 rounded-xl flex flex-col gap-1">
                <span className="text-xs text-muted-foreground uppercase tracking-wide font-medium">{label}</span>
                <span className="font-semibold text-foreground">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Compare ── */}
      <section className="py-16 border-b border-border/40">
        <div className="container max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="text-2xl font-bold">Compare Oslo Time with Other Cities</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {relatedCities.map((city) => (
              <Link key={city.name} to={city.path} className="premium-card p-4 rounded-xl text-center hover:border-primary/40 transition-colors group">
                <p className="font-semibold group-hover:text-primary transition-colors">{city.name}</p>
                <p className="font-mono text-primary text-lg font-bold mt-1">
                  {new Date().toLocaleTimeString('en-US', { timeZone: city.tz, hour: '2-digit', minute: '2-digit' })}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{city.utc}</p>
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            {timeDiffLinks.map((link) => (
              <Button key={link.path} asChild variant="outline" size="sm" className="rounded-full">
                <Link to={link.path}>{link.label}</Link>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="py-16 border-b border-border/40">
        <div className="container max-w-4xl mx-auto px-4 space-y-6 text-muted-foreground leading-relaxed">
          <h2 className="text-2xl font-bold text-foreground">About Oslo's Time Zone</h2>
          <p>Oslo, the capital of Norway, uses <strong className="text-foreground">Central European Time (CET, UTC+1)</strong> in winter and <strong className="text-foreground">Central European Summer Time (CEST, UTC+2)</strong> in summer, following the same DST rules as the rest of the European Union. Clocks change on the last Sunday in March and October.</p>
          <p>Oslo is always <strong className="text-foreground">exactly 1 hour ahead of London</strong>, making it one of the easiest European cities to schedule meetings with from the UK. Oslo shares its time zone with Paris, Berlin, Amsterdam, Stockholm, and Copenhagen — providing excellent business connectivity across Western and Northern Europe.</p>
          <p>The Oslo Stock Exchange (Oslo Børs) trades <strong className="text-foreground">9 AM to 4:30 PM CET/CEST</strong>. Norwegian business culture typically runs 8 AM to 4 PM, with an early start and early finish compared to many Southern European counterparts.</p>
        </div>
      </section>

      <div className="container max-w-4xl mx-auto px-4 py-4">
        <AdSenseAd slot={AD_SLOTS.TOOL_INLINE} format="auto" minHeight={90} />
      </div>

      <div className="container max-w-3xl mx-auto px-4 pb-6">
        <LiveZoneStatus city={{ name: 'Oslo', timezone: 'Europe/Oslo' }} />
      </div>
      <FAQSection faqs={faqs} alwaysVisible />

      <div className="container max-w-4xl mx-auto px-4">
        <RelatedTools city="Oslo" relatedCity="London" />
      </div>

      <section className="py-12 border-t border-border/40">
        <div className="container max-w-4xl mx-auto px-4 space-y-4">
          <h2 className="text-xl font-semibold">More Time Zone Tools</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: 'World Clock', path: '/world-clock' },
              { label: 'Time Zone Converter', path: '/timezone-converter' },
              { label: 'Meeting Planner', path: '/meeting-planner' },
              { label: 'London and Oslo time difference', path: '/time-difference/london-and-oslo' },
            ].map((link) => (
              <Button key={link.path} asChild variant="outline" size="sm" className="rounded-full">
                <Link to={link.path}>{link.label}</Link>
              </Button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
