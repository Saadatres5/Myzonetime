import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Clock, Globe2 } from 'lucide-react';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import { correctedNow } from '@/lib/serverTime.js';
import { getPageLastModified } from '@/data/pageDates.js';

const REGIONS = {
  eastern: {
    name: 'Eastern Time',
    timezone: 'America/New_York',
    standard: 'Eastern Standard Time (EST, UTC−5)',
    daylight: 'Eastern Daylight Time (EDT, UTC−4)',
    examples: 'New York, Miami, Atlanta, Washington, D.C., and Toronto',
    cityLinks: [['/new-york', 'New York time'], ['/boston', 'Boston time'], ['/washington-dc', 'Washington, D.C. time'], ['/miami', 'Miami time'], ['/toronto', 'Toronto time'], ['/florida-time', 'Florida time (Eastern and Central)']],
    description: 'Eastern Time covers the US East Coast and parts of eastern Canada. It is EST in winter and EDT during daylight saving time.',
    faq: [
      { question: 'What time is it in Eastern Time right now?', answer: 'The live clock above shows the current Eastern Time for the selected date and automatically switches between EST (UTC−5) and EDT (UTC−4) under current daylight-saving rules.' },
      { question: 'What is EST time now?', answer: 'EST means Eastern Standard Time (UTC−5), used in winter. In summer, most places in the Eastern Time zone use EDT (UTC−4). The live clock shows the correct current Eastern Time, including its seasonal abbreviation.' },
      { question: 'What is current Eastern time?', answer: 'Current Eastern time is the local time in the America/New_York time zone. The offset is UTC−5 during EST and UTC−4 during EDT.' },
      { question: 'What time is it EST, and what does ET mean?', answer: 'ET means Eastern Time and covers both EST and EDT. Use ET for year-round scheduling because EST specifically refers to the standard-time part of the year.' },
      { question: 'What time is it in Eastern Standard Time?', answer: 'Eastern Standard Time is UTC−5. During daylight saving months, the same region changes to Eastern Daylight Time (UTC−4); this page displays the local clock for the current date.' },
      { question: 'What is East Coast time?', answer: 'East Coast time commonly refers to Eastern Time in cities such as New York, Miami, and Washington, D.C. Always confirm the city because some states span more than one time zone.' },
    ],
  },
  central: {
    name: 'Central Time',
    timezone: 'America/Chicago',
    standard: 'Central Standard Time (CST, UTC−6)',
    daylight: 'Central Daylight Time (CDT, UTC−5)',
    examples: 'Chicago, Dallas, Houston, Minneapolis, and New Orleans',
    cityLinks: [['/chicago', 'Chicago time'], ['/houston', 'Houston time'], ['/dallas', 'Dallas time'], ['/florida-time', 'Florida Panhandle time (Central)']],
    description: 'US Central Time covers much of the central United States. It is CST in winter and CDT during daylight saving time; some regions outside the US use CST year-round.',
    faq: [
      { question: 'What is Central Time now?', answer: 'The live clock above shows current US Central Time using America/Chicago. It switches between CST (UTC−6) and CDT (UTC−5) according to US daylight-saving rules.' },
      { question: 'What does CT time mean?', answer: 'CT means Central Time and is a year-round label for the US Central zone. Depending on the date, the local abbreviation is CST or CDT.' },
      { question: 'What is current Central Time?', answer: 'Current Central Time is the live local time in the America/Chicago time zone. This page updates every second and applies the correct seasonal offset.' },
      { question: 'What time is it in Central Time right now?', answer: 'Read the live clock at the top of this page. US Central Time is UTC−6 during CST and UTC−5 during CDT.' },
      { question: 'Is Central Standard Time the same everywhere?', answer: 'No. CST can refer to Central Standard Time in North America or China Standard Time in China. This page is specifically for US Central Time; China uses UTC+8 year-round.' },
    ],
  },
  pacific: {
    name: 'Pacific Time',
    timezone: 'America/Los_Angeles',
    standard: 'Pacific Standard Time (PST, UTC−8)',
    daylight: 'Pacific Daylight Time (PDT, UTC−7)',
    examples: 'Los Angeles, San Francisco, Seattle, and Portland',
    cityLinks: [['/los-angeles', 'Los Angeles time'], ['/san-francisco', 'San Francisco time'], ['/las-vegas', 'Las Vegas time'], ['/seattle', 'Seattle time']],
    description: 'Pacific Time covers the US West Coast. It is PST in winter and PDT during daylight saving time. Vancouver has traditionally switched seasonally with the US Pacific zone, although the newest time zone rules keep it on UTC−7 year-round.',
    faq: [
      { question: 'What time is it in Pacific Time now?', answer: 'The live clock above shows current Pacific Time using America/Los_Angeles. It switches between PST (UTC−8) and PDT (UTC−7) according to daylight-saving rules.' },
      { question: 'What is PST time now?', answer: 'PST is Pacific Standard Time (UTC−8), used in winter. During daylight saving time, most of the same region uses PDT (UTC−7); the live clock shows the correct local time for today.' },
      { question: 'What is current California time?', answer: 'Most of California follows Pacific Time. The live clock on this page shows the current time in Los Angeles, including the correct standard or daylight offset.' },
      { question: 'What time is it in California right now?', answer: 'California time is Pacific Time: PST (UTC−8) in winter and PDT (UTC−7) during daylight saving time. Los Angeles, San Francisco and San Diego all read the same clock, shown live at the top of this page.' },
      { question: 'What is California time compared with New York?', answer: 'California (Pacific Time) is 3 hours behind New York (Eastern Time) all year: PST vs EST in winter and PDT vs EDT in summer. When it is 12:00 PM in New York, it is 9:00 AM in California.' },
      { question: 'What does PT time mean?', answer: 'PT means Pacific Time and is used year-round to cover both PST and PDT. It avoids ambiguity when arranging a meeting across the seasonal clock change.' },
      { question: 'What time is it in Pacific Standard Time?', answer: 'Pacific Standard Time is UTC−8. During daylight saving months, the region changes to Pacific Daylight Time at UTC−7.' },
      { question: 'Does all of California use Pacific Time?', answer: 'Yes. California uses Pacific Time. The US state of Arizona is mostly on Mountain Standard Time year-round, with the Navajo Nation observing daylight saving time.' },
    ],
  },
  mountain: {
    name: 'Mountain Time',
    timezone: 'America/Denver',
    standard: 'Mountain Standard Time (MST, UTC−7)',
    daylight: 'Mountain Daylight Time (MDT, UTC−6)',
    examples: 'Denver, Salt Lake City, Albuquerque, Boise, and El Paso',
    cityLinks: [['/denver', 'Denver time'], ['/las-vegas', 'Las Vegas time (Pacific)'], ['/houston', 'Houston time (Central)']],
    description: 'Mountain Time covers the Rocky Mountain states. It is MST in winter and MDT during daylight saving time; most of Arizona stays on MST year-round.',
    faq: [
      { question: 'What time is it in Mountain Time right now?', answer: 'The live clock above shows current Mountain Time using America/Denver. It switches between MST (UTC−7) and MDT (UTC−6) according to US daylight-saving rules.' },
      { question: 'What is MST time now?', answer: 'MST is Mountain Standard Time (UTC−7), used in winter. During daylight saving time, most of the same region uses MDT (UTC−6); the live clock shows the correct local time for today.' },
      { question: 'What does MT time mean?', answer: 'MT means Mountain Time and is a year-round label for the US Mountain zone. Depending on the date, the local abbreviation is MST or MDT.' },
      { question: 'What time is it in Mountain Standard Time?', answer: 'Mountain Standard Time is UTC−7. During daylight saving months, most of the region changes to Mountain Daylight Time at UTC−6.' },
      { question: 'Does Arizona use Mountain Time?', answer: 'Most of Arizona stays on Mountain Standard Time (MST, UTC−7) year-round and does not observe daylight saving time, while the Navajo Nation does observe it. Denver and most other Mountain cities move to MDT in summer.' },
      { question: 'What is the time difference between Mountain Time and Pacific Time?', answer: 'Mountain Time is 1 hour ahead of Pacific Time all year, in both winter (MST vs PST) and summer (MDT vs PDT).' },
    ],
  },
};

function getLocalTime(timezone, options) {
  return new Intl.DateTimeFormat('en-US', { timeZone: timezone, ...options }).format(new Date());
}

export default function USRegionalTimePage({ region }) {
  const data = REGIONS[region];
  const [now, setNow] = useState(null);

  useEffect(() => {
    const update = () => setNow(correctedNow());
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!data) return null;

  const REGION_ABBR = { eastern: ['EST', 'EDT'], central: ['CST', 'CDT'], mountain: ['MST', 'MDT'], pacific: ['PST', 'PDT'] };
  const [standardAbbr, daylightAbbr] = REGION_ABBR[region];
  const title = `${data.name} Now — Live Clock, ${standardAbbr} / ${daylightAbbr} | MyZoneTime`;
  const description = `See current ${data.name} on a live clock. Check ${data.standard} or ${data.daylight} and daylight-saving details.`;
  const abbreviation = now
    ? getLocalTime(data.timezone, { timeZoneName: 'short' }).split(' ').pop()
    : '';
  const schema = {
    '@type': 'WebPage',
    name: title,
    description,
    url: `https://myzonetime.com/us/${region}-time`,
    inLanguage: 'en',
    dateModified: getPageLastModified(`/us/${region}-time`),
  };
  const otherRegions = [
    ['eastern', 'Eastern Time (ET) now'],
    ['central', 'Central Time (CT) now'],
    ['mountain', 'Mountain Time (MT) now'],
    ['pacific', 'Pacific Time (PT) now'],
  ].filter(([key]) => key !== region);
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myzonetime.com/' },
      { '@type': 'ListItem', position: 2, name: 'US Time Zones', item: 'https://myzonetime.com/timezone' },
      { '@type': 'ListItem', position: 3, name: data.name, item: `https://myzonetime.com/us/${region}-time` },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={`https://myzonetime.com/us/${region}-time`} />
      </Helmet>
      <CanonicalTag pathname={`/us/${region}-time`} />
      <StructuredData schemas={[schema, breadcrumb]} />
      <main className="flex-1 w-full bg-background text-foreground" id="main-content">
        <section className="py-16 md:py-24 border-b border-border/40 bg-gradient-to-b from-card/50 to-background">
          <div className="container max-w-4xl mx-auto px-4 text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm">
              <Globe2 className="w-4 h-4" aria-hidden="true" /> US Time Zone · DST-aware
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{data.name} Now</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{data.description}</p>
            <div className="rounded-2xl border border-border/50 bg-card/70 p-8 max-w-xl mx-auto">
              <Clock className="w-7 h-7 text-primary mx-auto mb-3" aria-hidden="true" />
              <p className="text-5xl md:text-6xl font-mono font-bold tabular-nums text-primary" aria-live="off">
                {now ? getLocalTime(data.timezone, { hour: 'numeric', minute: '2-digit', second: '2-digit' }) : '--:--:--'}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {now ? `${getLocalTime(data.timezone, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} · ${abbreviation}` : 'Loading local time'}
              </p>
            </div>
            <p className="text-sm text-muted-foreground">{data.standard} · {data.daylight}</p>
          </div>
        </section>

        <section className="container max-w-3xl mx-auto px-4 py-12 space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-3">Cities in {data.name}</h2>
            <p className="text-muted-foreground leading-relaxed">{data.examples} use this time zone. For year-round planning, use {region === 'eastern' ? 'ET' : region === 'central' ? 'CT' : region === 'mountain' ? 'MT' : 'PT'} rather than a seasonal abbreviation: {standardAbbr} applies only during standard time.</p>
            <div className="flex flex-wrap gap-4 mt-3">
              {data.cityLinks.map(([path, label]) => (
                <Link key={path} to={path} className="text-primary hover:underline">{label}</Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3">Daylight saving and seasonal clock changes</h2>
            <p className="text-muted-foreground leading-relaxed">
              Most US locations in {data.name} move clocks forward on the second Sunday in March and back on the first Sunday in November. The clock above uses the IANA time-zone database for America/{region === 'eastern' ? 'New_York' : region === 'central' ? 'Chicago' : region === 'mountain' ? 'Denver' : 'Los_Angeles'}, so it automatically shows the right offset for the date. Local exceptions exist, so check the specific city when accuracy matters.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3">{data.name} abbreviations: standard vs daylight</h2>
            <p className="text-muted-foreground leading-relaxed">
              This page answers “what time is it in {data.name} now?”. For the abbreviation and UTC offset
              reference behind the live clock, see{' '}
              <Link to={`/timezone/${standardAbbr.toLowerCase()}`} className="text-primary hover:underline">
                {standardAbbr} abbreviation and UTC offset
              </Link>{' '}
              and{' '}
              <Link to={`/timezone/${daylightAbbr.toLowerCase()}`} className="text-primary hover:underline">
                {daylightAbbr} abbreviation and UTC offset
              </Link>.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3">Other US time zones</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">
              Compare {data.name} with the other US regional clocks, each with a live,
              daylight-saving-aware time:
            </p>
            <div className="flex flex-wrap gap-4">
              {otherRegions.map(([key, label]) => (
                <Link key={key} to={`/us/${key}-time`} className="text-primary hover:underline">{label}</Link>
              ))}
              <Link to="/timezone" className="text-primary hover:underline">All time zone abbreviations</Link>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/timezone-converter" className="text-primary hover:underline">Convert {data.name} to another time zone</Link>
            <Link to="/meeting-planner" className="text-primary hover:underline">Find a meeting time across cities</Link>
            <Link to="/daylight-saving-time" className="text-primary hover:underline">See when clocks change</Link>
          </div>
        </section>
        <section className="py-10 border-t border-border/40">
          <div className="container max-w-3xl mx-auto px-4 space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">Using {data.name} in invitations</h2>
            <p className="text-muted-foreground leading-relaxed">Write the full zone name and the date in every invitation, not just the abbreviation. Abbreviations change with daylight saving time, and the same letters can mean a different offset in another country. A line such as “9:00 AM {data.name} on Tuesday” plus the equivalent time for the other city removes the guesswork for everyone receiving it.</p>
            <p className="text-muted-foreground leading-relaxed">Most of the United States moves clocks forward in spring and back in autumn, but a few places stay on standard time all year. That means the gap between this region and Arizona, Hawaii or an overseas office is not fixed across the year. Converting for the exact meeting date, rather than copying last month’s difference, is the reliable way to avoid a one-hour mistake.</p>
          </div>
        </section>
        <FAQSection faqs={data.faq} title={`${data.name} — Frequently Asked Questions`} alwaysVisible />
      </main>
    </>
  );
}
