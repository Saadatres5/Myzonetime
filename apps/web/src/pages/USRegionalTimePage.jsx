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
    description: 'Pacific Time covers the US West Coast. It is PST in winter and PDT during daylight saving time. Vancouver has traditionally switched seasonally with the US Pacific zone, although the newest time zone rules keep it on UTC−7 year-round.',
    faq: [
      { question: 'What time is it in Pacific Time now?', answer: 'The live clock above shows current Pacific Time using America/Los_Angeles. It switches between PST (UTC−8) and PDT (UTC−7) according to daylight-saving rules.' },
      { question: 'What is PST time now?', answer: 'PST is Pacific Standard Time (UTC−8), used in winter. During daylight saving time, most of the same region uses PDT (UTC−7); the live clock shows the correct local time for today.' },
      { question: 'What is current California time?', answer: 'Most of California follows Pacific Time. The live clock on this page shows the current time in Los Angeles, including the correct standard or daylight offset.' },
      { question: 'What does PT time mean?', answer: 'PT means Pacific Time and is used year-round to cover both PST and PDT. It avoids ambiguity when arranging a meeting across the seasonal clock change.' },
      { question: 'What time is it in Pacific Standard Time?', answer: 'Pacific Standard Time is UTC−8. During daylight saving months, the region changes to Pacific Daylight Time at UTC−7.' },
      { question: 'Does all of California use Pacific Time?', answer: 'Yes. California uses Pacific Time. The US state of Arizona is mostly on Mountain Standard Time year-round, with the Navajo Nation observing daylight saving time.' },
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

  const title = `${data.name} Now — Live Clock, ${region === 'eastern' ? 'EST / EDT' : region === 'central' ? 'CST / CDT' : 'PST / PDT'} | MyZoneTime`;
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
            <p className="text-muted-foreground leading-relaxed">{data.examples} use this time zone. For year-round planning, use {region === 'eastern' ? 'ET' : region === 'central' ? 'CT' : 'PT'} rather than a seasonal abbreviation: EST, CST, or PST apply only during standard time.</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3">Daylight saving and seasonal clock changes</h2>
            <p className="text-muted-foreground leading-relaxed">
              Most US locations in {data.name} move clocks forward on the second Sunday in March and back on the first Sunday in November. The clock above uses the IANA time-zone database for America/{region === 'eastern' ? 'New_York' : region === 'central' ? 'Chicago' : 'Los_Angeles'}, so it automatically shows the right offset for the date. Local exceptions exist, so check the specific city when accuracy matters.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3">{data.name} abbreviations: standard vs daylight</h2>
            <p className="text-muted-foreground leading-relaxed">
              This page answers “what time is it in {data.name} now?”. For the abbreviation and UTC offset
              reference behind the live clock, see{' '}
              <Link to={`/timezone/${region === 'eastern' ? 'est' : region === 'central' ? 'cst' : 'pst'}`} className="text-primary hover:underline">
                {region === 'eastern' ? 'EST' : region === 'central' ? 'CST' : 'PST'} abbreviation and UTC offset
              </Link>{' '}
              and{' '}
              <Link to={`/timezone/${region === 'eastern' ? 'edt' : region === 'central' ? 'cdt' : 'pdt'}`} className="text-primary hover:underline">
                {region === 'eastern' ? 'EDT' : region === 'central' ? 'CDT' : 'PDT'} abbreviation and UTC offset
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
        <FAQSection faqs={data.faq} title={`${data.name} — Frequently Asked Questions`} alwaysVisible />
      </main>
    </>
  );
}
