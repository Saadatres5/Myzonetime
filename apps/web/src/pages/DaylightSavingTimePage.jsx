import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { CalendarClock } from 'lucide-react';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import StructuredData from '@/components/StructuredData.jsx';

function nthWeekday(year, month, weekday, occurrence) {
  const firstDay = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const day = 1 + ((weekday - firstDay + 7) % 7) + (occurrence - 1) * 7;
  return new Date(Date.UTC(year, month, day));
}

function lastWeekday(year, month, weekday) {
  const lastDay = new Date(Date.UTC(year, month + 1, 0));
  const day = lastDay.getUTCDate() - ((lastDay.getUTCDay() - weekday + 7) % 7);
  return new Date(Date.UTC(year, month, day));
}

function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

const FAQS = [
  { question: 'When does time change in the United States?', answer: 'Under current US federal rules, most participating areas move clocks forward on the second Sunday in March and back on the first Sunday in November. The year selector above calculates both dates.' },
  { question: 'When is daylight saving time?', answer: 'In most of the United States, daylight saving time begins on the second Sunday in March and ends on the first Sunday in November. The UK and many European countries use different dates, shown separately on this page.' },
  { question: 'When does the time change in the UK?', answer: 'The UK moves clocks forward on the last Sunday in March for British Summer Time and back on the last Sunday in October to Greenwich Mean Time.' },
  { question: 'Do all places observe daylight saving time?', answer: 'No. Hawaii and most of Arizona do not observe US daylight saving time. Many countries also keep the same clock year-round. Check the city or region rather than assuming a national rule.' },
];

export default function DaylightSavingTimePage() {
  const [year, setYear] = useState(new Date().getFullYear());
  const usStart = nthWeekday(year, 2, 0, 2);
  const usEnd = nthWeekday(year, 10, 0, 1);
  const ukStart = lastWeekday(year, 2, 0);
  const ukEnd = lastWeekday(year, 9, 0);

  const title = 'When Does Time Change? Daylight Saving Dates | MyZoneTime';
  const description = 'Find when clocks change for daylight saving time in the US and UK. Choose a year to see spring-forward and fall-back dates.';
  const schema = {
    '@type': 'WebPage',
    name: title,
    description,
    url: 'https://myzonetime.com/daylight-saving-time',
    inLanguage: 'en',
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
        <meta name="keywords" content="DST, daylight saving time, when does time change, when is daylight savings, when does the time change, when is daylight savings time, daylight saving time dates" />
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
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Look up the daylight saving clock-change dates for the United States and United Kingdom by year. Their transition dates differ, so check the region that applies to your schedule.</p>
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
            <article className="rounded-2xl border border-border/50 bg-card p-6 space-y-4">
              <h2 className="text-2xl font-bold">United States · {year}</h2>
              <p className="text-muted-foreground">Most participating areas start daylight saving time on the second Sunday in March and return to standard time on the first Sunday in November.</p>
              <p><strong>Clocks move forward:</strong> {formatDate(usStart)}</p>
              <p><strong>Clocks move back:</strong> {formatDate(usEnd)}</p>
            </article>
            <article className="rounded-2xl border border-border/50 bg-card p-6 space-y-4">
              <h2 className="text-2xl font-bold">United Kingdom · {year}</h2>
              <p className="text-muted-foreground">The UK starts British Summer Time on the last Sunday in March and returns to Greenwich Mean Time on the last Sunday in October.</p>
              <p><strong>Clocks move forward:</strong> {formatDate(ukStart)}</p>
              <p><strong>Clocks move back:</strong> {formatDate(ukEnd)}</p>
            </article>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3">What happens when the clocks change?</h2>
            <p className="text-muted-foreground leading-relaxed">In spring, clocks move forward by one hour, skipping a local hour. In autumn, clocks move back by one hour, repeating a local hour. Not every country observes daylight saving, and US territories, Hawaii, and most of Arizona do not follow the general US schedule. For a specific city and date, use the <Link to="/timezone-converter" className="text-primary hover:underline">time zone converter</Link> or its live city clock.</p>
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
