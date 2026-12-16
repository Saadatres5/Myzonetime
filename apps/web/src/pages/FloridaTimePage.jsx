import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Clock, MapPin } from 'lucide-react';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import { correctedNow } from '@/lib/serverTime.js';
import { getPageLastModified } from '@/data/pageDates.js';

/**
 * FloridaTimePage — /florida-time
 * Florida is NOT single-zone: most of the state (Miami, Orlando, Tampa,
 * Jacksonville, Tallahassee) is Eastern; the western Panhandle (Pensacola,
 * Destin, Panama City) is Central. Both clocks are always shown.
 */
const ZONES = [
  {
    key: 'eastern',
    label: 'Eastern Time — most of Florida',
    timezone: 'America/New_York',
    abbreviations: 'EST (UTC−5) in winter · EDT (UTC−4) in summer',
    examples: 'Miami, Orlando, Tampa, Jacksonville, Tallahassee, Key West',
    regionalPath: '/us/eastern-time',
    regionalLabel: 'Eastern Time (ET) now',
  },
  {
    key: 'central',
    label: 'Central Time — western Panhandle',
    timezone: 'America/Chicago',
    abbreviations: 'CST (UTC−6) in winter · CDT (UTC−5) in summer',
    examples: 'Pensacola, Destin, Fort Walton Beach, Panama City',
    regionalPath: '/us/central-time',
    regionalLabel: 'Central Time (CT) now',
  },
];

const FAQS = [
  { question: 'What time is it in Florida right now?', answer: 'It depends which part of Florida you mean. Most of Florida, including Miami and Orlando, uses Eastern Time, while the western Panhandle around Pensacola uses Central Time, one hour behind. The two live clocks above show both.' },
  { question: 'Is all of Florida on Eastern Time?', answer: 'No. Most of Florida is on Eastern Time, but the western Panhandle — Pensacola, Destin, Fort Walton Beach and Panama City — is on Central Time. Florida is one of the US states split between two time zones.' },
  { question: 'What time zone is Miami, Florida in?', answer: 'Miami uses Eastern Time: EST (UTC−5) in winter and EDT (UTC−4) during daylight saving time, the same clock as New York.' },
  { question: 'What time zone is Pensacola, Florida in?', answer: 'Pensacola uses Central Time: CST (UTC−6) in winter and CDT (UTC−5) during daylight saving time, the same clock as Chicago and Houston.' },
  { question: 'Where is the time zone boundary in Florida?', answer: 'The boundary runs through the Panhandle, roughly along the Apalachicola River. Places west of it, including Pensacola and Panama City, use Central Time; Tallahassee and everything further east and south use Eastern Time.' },
  { question: 'Does Florida observe daylight saving time?', answer: 'Yes. Both Florida time zones observe daylight saving time on the US dates: clocks move forward on the second Sunday in March and back on the first Sunday in November, in the Eastern and Central parts alike.' },
  { question: 'How far behind Miami is Pensacola?', answer: 'Pensacola is 1 hour behind Miami all year, because Central Time stays one hour behind Eastern Time in both winter and summer.' },
];

function formatInZone(now, timezone, options) {
  return new Intl.DateTimeFormat('en-US', { timeZone: timezone, ...options }).format(now);
}

export default function FloridaTimePage() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const update = () => setNow(correctedNow());
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const title = 'Florida Time Now — Eastern & Central Clocks | MyZoneTime';
  const description = 'What time is it in Florida? Live Eastern and Central clocks: Miami and Orlando use Eastern Time, while the Pensacola Panhandle uses Central Time.';
  const schema = {
    '@type': 'WebPage',
    name: title,
    description,
    url: 'https://myzonetime.com/florida-time',
    inLanguage: 'en',
    dateModified: getPageLastModified('/florida-time'),
  };
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myzonetime.com/' },
      { '@type': 'ListItem', position: 2, name: 'Florida Time', item: 'https://myzonetime.com/florida-time' },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://myzonetime.com/florida-time" />
      </Helmet>
      <CanonicalTag pathname="/florida-time" />
      <StructuredData schemas={[schema, breadcrumb]} />
      <main className="flex-1 w-full bg-background text-foreground" id="main-content">
        <section className="py-16 md:py-20 border-b border-border/40 bg-gradient-to-b from-card/50 to-background">
          <div className="container max-w-4xl mx-auto px-4 text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm">
              <MapPin className="w-4 h-4" aria-hidden="true" /> Florida · Two time zones
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Florida Time Now</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Florida is split between two time zones. Most of the state — Miami, Orlando, Tampa and Jacksonville —
              uses Eastern Time. The western Panhandle around Pensacola uses Central Time, one hour behind.
              Both live clocks are below, so check the one for your part of Florida.
            </p>
            <div className="grid gap-4 md:grid-cols-2 text-left">
              {ZONES.map(zone => (
                <article key={zone.key} className="rounded-2xl border border-border/50 bg-card/70 p-6 text-center">
                  <Clock className="w-6 h-6 text-primary mx-auto mb-2" aria-hidden="true" />
                  <h2 className="text-xl font-bold">{zone.label}</h2>
                  <p className="text-xs text-muted-foreground">{zone.examples}</p>
                  <p className="mt-4 text-4xl font-mono font-bold tabular-nums text-primary" aria-live="off">
                    {now ? formatInZone(now, zone.timezone, { hour: 'numeric', minute: '2-digit', second: '2-digit' }) : '--:--:--'}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {now ? formatInZone(now, zone.timezone, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) : 'Loading local time'}
                  </p>
                  <p className="mt-1 text-sm font-medium">{zone.abbreviations}</p>
                  <p className="mt-3 text-sm">
                    <Link to={zone.regionalPath} className="text-primary hover:underline">{zone.regionalLabel}</Link>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="container max-w-3xl mx-auto px-4 py-12 space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-3">Eastern Florida: Miami, Orlando, Tampa and Jacksonville</h2>
            <p className="text-muted-foreground leading-relaxed">
              The peninsula and the eastern Panhandle, including the state capital Tallahassee, follow Eastern Time —
              EST (UTC−5) in winter and EDT (UTC−4) during daylight saving time. That is the same clock as New York,
              Boston and Toronto, which is why Florida business hours line up with the rest of the US East Coast.
              For the city clock itself, see <Link to="/miami" className="text-primary hover:underline">Miami time now</Link>,
              and for the whole zone see <Link to="/us/eastern-time" className="text-primary hover:underline">Eastern Time (ET) now</Link>.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3">Central Florida Panhandle: Pensacola to Panama City</h2>
            <p className="text-muted-foreground leading-relaxed">
              West of roughly the Apalachicola River, the Panhandle follows Central Time — CST (UTC−6) in winter and
              CDT (UTC−5) in summer — the same clock as Chicago, Houston and New Orleans. Pensacola, Destin,
              Fort Walton Beach and Panama City are all on Central Time, one hour behind Miami all year. Travellers
              driving west on Interstate 10 cross the boundary in the Panhandle and gain an hour; driving east, they
              lose one. For the regional clock, see <Link to="/us/central-time" className="text-primary hover:underline">Central Time (CT) now</Link>.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3">Daylight saving time in Florida</h2>
            <p className="text-muted-foreground leading-relaxed">
              Both parts of Florida observe daylight saving time on the standard US dates: clocks move forward one
              hour on the second Sunday in March and back on the first Sunday in November. Because the Eastern and
              Central parts change on the same dates, the one-hour difference between Miami and Pensacola never
              changes. The exact transition dates are listed on the{' '}
              <Link to="/daylight-saving-time" className="text-primary hover:underline">daylight saving time calendar</Link>,
              and the <Link to="/timezone-converter" className="text-primary hover:underline">time zone converter</Link>{' '}
              applies them automatically for any date you choose. To plan a call across both Florida zones and other
              cities, use the <Link to="/meeting-planner" className="text-primary hover:underline">international meeting planner</Link>.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3">Which Florida clock should you use?</h2>
            <p className="text-muted-foreground leading-relaxed">
              If your destination is Miami, Orlando, Tampa, Jacksonville, Tallahassee, Naples, Key West or anywhere
              on the peninsula, use the Eastern clock. If it is Pensacola, Destin, Panama City or anywhere in the
              western Panhandle, use the Central clock. When an invitation just says “Florida time” without a city,
              it usually means Eastern Time, because that is where most of the population lives — but for Panhandle
              addresses that assumption is wrong by a full hour, so confirm the city before you commit to a time.
            </p>
          </div>
        </section>
        <FAQSection faqs={FAQS} title="Florida Time — Frequently Asked Questions" alwaysVisible />
      </main>
    </>
  );
}
