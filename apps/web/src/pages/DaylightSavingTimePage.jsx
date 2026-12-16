import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { CalendarClock } from 'lucide-react';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import { getZoneTransitions, transitionLocalDate } from '@/lib/dstTransitions.js';

// Transition dates are generated from Intl/IANA rules for the selected
// year (see lib/dstTransitions.js), never hardcoded, so they stay in
// step with the offsets the site's clocks actually use.
const REGIONS = [
  {
    name: 'United States',
    zone: 'America/New_York',
    example: 'New York (Eastern Time)',
    rule: 'Most participating areas start daylight saving time on the second Sunday in March and return to standard time on the first Sunday in November. Hawaii and most of Arizona do not observe it.',
  },
  {
    name: 'United Kingdom',
    zone: 'Europe/London',
    example: 'London (GMT/BST)',
    rule: 'The UK starts British Summer Time on the last Sunday in March and returns to Greenwich Mean Time on the last Sunday in October.',
  },
  {
    name: 'European Union',
    zone: 'Europe/Berlin',
    example: 'Berlin (CET/CEST)',
    rule: 'EU countries change clocks together on the last Sunday in March and the last Sunday in October (01:00 UTC), even though they sit on different base offsets — Berlin and Paris on CET/CEST, Lisbon and Dublin an hour behind.',
  },
  {
    name: 'Canada',
    zone: 'America/Toronto',
    example: 'Toronto (Eastern Time)',
    rule: 'Most of Canada follows the same transition dates as the United States, province by province. Saskatchewan generally stays on standard time year-round, and some regions differ, so check the specific city.',
  },
  {
    name: 'Australia',
    zone: 'Australia/Sydney',
    example: 'Sydney (AEST/AEDT)',
    rule: 'New South Wales, Victoria, the ACT, South Australia and Tasmania start daylight saving on the first Sunday in October and end it on the first Sunday in April. Queensland, Western Australia and the Northern Territory do not observe it.',
  },
  {
    name: 'New Zealand',
    zone: 'Pacific/Auckland',
    example: 'Auckland (NZST/NZDT)',
    rule: 'New Zealand starts daylight saving on the last Sunday in September and ends it on the first Sunday in April — the opposite season to the northern hemisphere.',
  },
];

const FAQS = [
  { question: 'When does time change in the United States?', answer: 'Under current US federal rules, most participating areas move clocks forward on the second Sunday in March and back on the first Sunday in November. The year selector above calculates both dates.' },
  { question: 'When is daylight saving time?', answer: 'In most of the United States, daylight saving time begins on the second Sunday in March and ends on the first Sunday in November. The UK, Europe, Canada, Australia and New Zealand use different dates, shown separately on this page.' },
  { question: 'When does the time change in the UK and Europe?', answer: 'The UK and EU countries move clocks forward on the last Sunday in March and back on the last Sunday in October. That is two to three weeks after the US spring change, which temporarily shrinks the transatlantic time gap by an hour.' },
  { question: 'When does daylight saving start and end in Australia and New Zealand?', answer: 'In the southern hemisphere the seasons are reversed: Sydney ends daylight saving on the first Sunday in April and starts it again on the first Sunday in October; Auckland ends it on the first Sunday in April and starts it on the last Sunday in September. Queensland, Western Australia and the Northern Territory do not observe daylight saving.' },
  { question: 'Do all places observe daylight saving time?', answer: 'No. Hawaii and most of Arizona do not observe US daylight saving time, and many countries — including the UAE, India, Japan and most of Africa — keep the same clock year-round. Check the city or region rather than assuming a national rule.' },
  { question: 'Why does my recurring meeting move by an hour in March?', answer: 'Because the US, Canada, the UK and Europe change clocks on different Sundays. For the weeks between their transitions, the gap between (for example) New York and London is one hour smaller than usual, so a meeting fixed in one city lands an hour earlier or later in the other. The divergence weeks above show exactly when this happens.' },
];

function shortDate(zone, instantMs) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: zone, month: 'long', day: 'numeric',
  }).format(new Date(instantMs));
}

export default function DaylightSavingTimePage() {
  const [year, setYear] = useState(new Date().getFullYear());

  const regionTransitions = useMemo(
    () => REGIONS.map(region => ({ ...region, transitions: getZoneTransitions(region.zone, year) })),
    [year],
  );

  // Divergence windows: US/Canada vs UK/EU change on different Sundays,
  // so for a few weeks each spring and autumn the transatlantic gap is
  // one hour smaller than its usual value.
  const divergence = useMemo(() => {
    const us = getZoneTransitions('America/New_York', year);
    const eu = getZoneTransitions('Europe/London', year);
    const usFwd = us.find(t => t.direction === 'forward');
    const euFwd = eu.find(t => t.direction === 'forward');
    const usBack = us.find(t => t.direction === 'back');
    const euBack = eu.find(t => t.direction === 'back');
    if (!usFwd || !euFwd || !usBack || !euBack) return null;
    return { usFwd, euFwd, usBack, euBack };
  }, [year]);

  const title = 'When Does Time Change? Daylight Saving Dates';
  const description = 'Find when clocks change for daylight saving time in the US, UK, Europe, Canada, Australia and New Zealand, plus the weeks when time gaps shift.';
  const schema = {
    '@type': 'WebPage',
    name: title,
    description,
    url: 'https://myzonetime.com/daylight-saving-time',
    inLanguage: 'en',
    dateModified: '2026-12-16',
  };
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myzonetime.com/' },
      { '@type': 'ListItem', position: 2, name: 'Daylight Saving Time', item: 'https://myzonetime.com/daylight-saving-time' },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://myzonetime.com/daylight-saving-time" />
      </Helmet>
      <CanonicalTag pathname="/daylight-saving-time" />
      <StructuredData schemas={[schema, breadcrumb]} />
      <main className="flex-1 w-full bg-background text-foreground" id="main-content">
        <section className="py-16 md:py-20 border-b border-border/40 bg-gradient-to-b from-card/50 to-background">
          <div className="container max-w-4xl mx-auto px-4 text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm">
              <CalendarClock className="w-4 h-4" aria-hidden="true" /> Daylight Saving Time Dates
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">When Does Time Change?</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Look up the daylight saving clock-change dates for the United States, United Kingdom, European Union, Canada, Australia and New Zealand by year. Their transition dates differ, so check the region that applies to your schedule.</p>
            <label className="inline-flex items-center gap-3 text-sm font-medium">
              Year
              <select value={year} onChange={event => setYear(Number(event.target.value))} className="rounded-lg border border-border bg-background px-3 py-2">
                {Array.from({ length: 11 }, (_, index) => new Date().getFullYear() - 3 + index).map(item => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className="container max-w-4xl mx-auto px-4 py-12 space-y-8">
          <div className="grid gap-5 md:grid-cols-2">
            {regionTransitions.map(region => (
              <article key={region.name} className="rounded-2xl border border-border/50 bg-card p-6 space-y-4">
                <h2 className="text-2xl font-bold">{region.name} · {year}</h2>
                <p className="text-muted-foreground">{region.rule}</p>
                {region.transitions.length ? region.transitions.map(t => (
                  <p key={t.instantMs}>
                    <strong>{t.direction === 'forward' ? 'Clocks move forward (DST starts):' : 'Clocks move back (DST ends):'}</strong>{' '}
                    {transitionLocalDate(region.zone, t.instantMs)} <span className="text-muted-foreground">({region.example})</span>
                  </p>
                )) : (
                  <p>No clock changes in {region.example} in {year} under current IANA rules.</p>
                )}
              </article>
            ))}
          </div>

          {divergence && (
            <div>
              <h2 className="text-2xl font-bold mb-3">The {year} divergence weeks: when the transatlantic gap shrinks</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The United States and Canada change clocks before Europe in spring and after Europe in autumn. In {year}, North America springs forward on {shortDate('America/New_York', divergence.usFwd.instantMs)}, but the UK and EU do not follow until {shortDate('Europe/London', divergence.euFwd.instantMs)}. Between those dates the New York–London gap is 4 hours instead of the usual 5, and every recurring meeting fixed in one city lands an hour differently in the other. The same squeeze happens in autumn: Europe falls back on {shortDate('Europe/London', divergence.euBack.instantMs)}, North America not until {shortDate('America/New_York', divergence.usBack.instantMs)}, and the gap is again 4 hours for that week. Teams with standing transatlantic calls should expect the shift in both windows — it is the single most common cause of &ldquo;the meeting moved&rdquo; confusion each March and October/November.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The southern hemisphere adds a second layer: Sydney and Auckland end daylight saving in early April, just after Europe starts it, so gaps between Australia/New Zealand and Europe or North America change twice within a few weeks. A fixed offset memorised in January is rarely still right in April.
              </p>
            </div>
          )}

          <div>
            <h2 className="text-2xl font-bold mb-3">Meeting checklist for clock-change weeks</h2>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground leading-relaxed">
              <li><strong className="text-foreground">Anchor recurring meetings to one city</strong> and tell participants the local time will shift for a few weeks, rather than letting each calendar guess.</li>
              <li><strong className="text-foreground">Re-check standing calls</strong> in the divergence windows above — especially US–Europe calls in March and late October/early November.</li>
              <li><strong className="text-foreground">Send invitations with the time zone named</strong> (for example &ldquo;14:00 London time&rdquo;), not just a bare clock time, so calendar apps convert correctly.</li>
              <li><strong className="text-foreground">Verify the specific date, not today&apos;s offset</strong>, in the <Link to="/timezone-converter" className="text-primary hover:underline">time zone converter</Link> or <Link to="/meeting-planner" className="text-primary hover:underline">meeting planner</Link> — both apply the IANA rules for the date you pick.</li>
              <li><strong className="text-foreground">Watch the skipped and repeated hours:</strong> on spring-forward night a local hour does not exist, and on fall-back night one hour happens twice. Avoid scheduling jobs, flights or deadlines inside those hours.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-3">What happens when the clocks change?</h2>
            <p className="text-muted-foreground leading-relaxed">In spring, clocks move forward by one hour, skipping a local hour. In autumn, clocks move back by one hour, repeating a local hour. Not every country observes daylight saving, and US territories, Hawaii, and most of Arizona do not follow the general US schedule. Dates on this page are generated from the IANA time zone database for the selected year; if a government changes its rules, the database — and therefore this page and the site&apos;s clocks — updates with it. For a specific city and date, use the <Link to="/timezone-converter" className="text-primary hover:underline">time zone converter</Link> or its live city clock.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/hawaii-time" className="text-primary hover:underline">Hawaii time (no daylight saving)</Link>
            <Link to="/timezone" className="text-primary hover:underline">Browse time zones and offsets</Link>
          </div>
        </section>
        <FAQSection faqs={FAQS} title="Daylight Saving Time — Frequently Asked Questions" alwaysVisible />
      </main>
    </>
  );
}
