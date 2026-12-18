import React, { useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Globe2, ArrowRight } from 'lucide-react';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import NoCrawlLink from '@/components/NoCrawlLink.jsx';
import {
  INDEX_YEAR, INDEX_CITIES, rankedPairs, rankedTriples,
  formatWindowUtc, formatWindowLocal, indexRow,
} from '@/lib/overlapIndex.js';

/**
 * Global Meeting Overlap Index — citable dataset page.
 * Every number is generated at render/prerender time from IANA offsets
 * (lib/overlapIndex.js); check-pages.mjs re-derives sampled rows from
 * the same functions so published values cannot drift from the data.
 */
const fmtHours = h => (Number.isInteger(h) ? `${h}` : h.toFixed(2).replace(/0$/, ''));

function RowTable({ rows, caption, showRank = true }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border/50">
      <table className="w-full text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-muted/50 text-left">
          <tr>
            {showRank && <th scope="col" className="px-4 py-3 font-semibold">#</th>}
            <th scope="col" className="px-4 py-3 font-semibold">Cities</th>
            <th scope="col" className="px-4 py-3 font-semibold">Mean overlap</th>
            <th scope="col" className="px-4 py-3 font-semibold">Range across {INDEX_YEAR}</th>
            <th scope="col" className="px-4 py-3 font-semibold">January window</th>
            <th scope="col" className="px-4 py-3 font-semibold">July window</th>
            <th scope="col" className="px-4 py-3 font-semibold">Plan it</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.label} className="border-t border-border/40">
              {showRank && <td className="px-4 py-3 text-muted-foreground">{i + 1}</td>}
              <th scope="row" className="px-4 py-3 font-medium text-left">{row.label}</th>
              <td className="px-4 py-3 font-semibold">{fmtHours(row.meanHours)} hrs</td>
              <td className="px-4 py-3 text-muted-foreground">{fmtHours(row.minHours)}–{fmtHours(row.maxHours)} hrs</td>
              <td className="px-4 py-3 text-muted-foreground">{formatWindowUtc(row.january.windowUtc)}</td>
              <td className="px-4 py-3 text-muted-foreground">{formatWindowUtc(row.july.windowUtc)}</td>
              <td className="px-4 py-3">
                <NoCrawlLink to={row.plannerUrl} className="inline-flex items-center gap-1 text-primary font-medium hover:underline whitespace-nowrap">
                  Open in planner <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </NoCrawlLink>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function GlobalMeetingOverlapIndexPage() {
  const pairs = useMemo(() => rankedPairs(), []);
  const triples = useMemo(() => rankedTriples(), []);
  const topPairs = pairs.slice(0, 15);
  const bottomPairs = pairs.slice(-10).reverse();
  const londonNewYork = useMemo(() => indexRow(['lon', 'nyc']), []);
  const zeroPairs = pairs.filter(r => r.meanHours === 0).length;

  const title = `Global Meeting Overlap Index ${INDEX_YEAR}: Shared Work Hours`;
  const description = `Which city pairs share the most 9–5 work hours in ${INDEX_YEAR}? Ranked overlap data for ${INDEX_CITIES.length} business cities, generated from IANA time zone rules with DST applied.`;
  const faqs = [
    {
      question: 'What is the Global Meeting Overlap Index?',
      answer: `It ranks combinations of ${INDEX_CITIES.length} major business cities by how many hours of the day fall inside 9 AM–5 PM local time in every city at once, averaged over monthly samples across ${INDEX_YEAR}. Higher means easier recurring meetings; zero means no slot keeps everyone inside standard work hours.`,
    },
    {
      question: 'How is the overlap calculated?',
      answer: 'For the 15th of each month, each city\'s UTC offset is read from the IANA time zone database (so daylight saving rules for that date apply), the 9 AM–5 PM local window is converted to UTC, and the intersection across cities is measured in minutes. The index reports the mean, minimum and maximum of the 12 monthly samples. Sampling mid-month avoids clock-change weekends, so values describe typical weeks.',
    },
    {
      question: 'Which cities are hardest to schedule together?',
      answer: `In ${INDEX_YEAR}, ${zeroPairs} of the ${pairs.length} ranked pairs share no 9–5 overlap at all on the sampled dates — mostly trans-Pacific and Americas–Asia combinations such as Toronto–Tokyo. For those teams the honest options are rotating early/late calls or asynchronous updates; the meeting planner ranks the least-bad alternatives.`,
    },
    {
      question: `How much overlap do London and New York share in ${INDEX_YEAR}?`,
      answer: `London and New York share ${fmtHours(londonNewYork.meanHours)} hours on average across the ${INDEX_YEAR} samples (${fmtHours(londonNewYork.minHours)}–${fmtHours(londonNewYork.maxHours)} hours depending on the month). In January the shared window is ${formatWindowUtc(londonNewYork.january.windowUtc)} (${formatWindowLocal('Europe/London', `${INDEX_YEAR}-01-15`, londonNewYork.january.windowUtc)} in London); in July it moves to ${formatWindowUtc(londonNewYork.july.windowUtc)} because both cities are on daylight saving time.`,
    },
    {
      question: 'Why does the overlap change during the year?',
      answer: 'Daylight saving transitions happen on different dates in different regions — North America and Europe change clocks weeks apart, and Australia and New Zealand move in the opposite season. Each transition shifts a city\'s UTC offset by an hour, which grows or shrinks the shared window until the next transition.',
    },
    {
      question: 'Can I cite this data?',
      answer: 'Yes. This dataset is available under the Creative Commons Attribution 4.0 International licence (CC BY 4.0). Please link to this page and state the index year and the 9 AM–5 PM definition. The underlying offsets come from the IANA time zone database; if a government changes its clock rules, the next index edition will reflect the new rules.',
    },
  ];

  const datasetSchema = {
    '@type': 'Dataset',
    name: `Global Meeting Overlap Index ${INDEX_YEAR}`,
    description,
    url: 'https://myzonetime.com/global-meeting-overlap-index',
    inLanguage: 'en',
    dateModified: '2026-12-16',
    creator: { '@id': 'https://myzonetime.com/#organization' },
    license: 'https://creativecommons.org/licenses/by/4.0/',
    isAccessibleForFree: true,
    variableMeasured: 'Shared 09:00–17:00 local work hours between city combinations',
    measurementTechnique: 'Intersection of local work windows converted to UTC with IANA offsets sampled on the 15th of each month',
  };
  const webPageSchema = {
    '@type': 'WebPage',
    name: title,
    description,
    url: 'https://myzonetime.com/global-meeting-overlap-index',
    inLanguage: 'en',
    dateModified: '2026-12-16',
  };
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myzonetime.com/' },
      { '@type': 'ListItem', position: 2, name: 'Meeting Planner', item: 'https://myzonetime.com/meeting-planner' },
      { '@type': 'ListItem', position: 3, name: 'Global Meeting Overlap Index', item: 'https://myzonetime.com/global-meeting-overlap-index' },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://myzonetime.com/global-meeting-overlap-index" />
      </Helmet>
      <CanonicalTag pathname="/global-meeting-overlap-index" />
      <StructuredData schemas={[datasetSchema, webPageSchema, breadcrumb]} />
      <main className="flex-1 w-full bg-background text-foreground" id="main-content">
        <section className="py-16 md:py-20 border-b border-border/40 bg-gradient-to-b from-card/50 to-background">
          <div className="container max-w-4xl mx-auto px-4 text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm">
              <Globe2 className="w-4 h-4" aria-hidden="true" /> Meeting Overlap Data · {INDEX_YEAR} Edition
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Global Meeting Overlap Index {INDEX_YEAR}</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              How many hours of the day are inside 9 AM–5 PM in two or three cities at once?
              Ranked for {INDEX_CITIES.length} major business cities, generated from IANA time zone
              rules with daylight saving applied month by month.
            </p>
          </div>
        </section>

        <section className="container max-w-5xl mx-auto px-4 py-12 space-y-14">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">City pairs with the most shared work hours</h2>
            <p className="text-muted-foreground leading-relaxed">
              Neighbouring time zones dominate the top of the index, but the useful signal is in the
              range column: pairs whose overlap swings across the year are the ones whose recurring
              meetings drift when clocks change. Every row opens in the{' '}
              <Link to="/meeting-planner" className="text-primary hover:underline">world meeting planner</Link>{' '}
              pre-loaded with those cities.
            </p>
            <RowTable rows={topPairs} caption={`Top 15 city pairs by mean shared 9–5 work hours in ${INDEX_YEAR}`} />
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Three-city combinations distributed teams actually run</h2>
            <p className="text-muted-foreground leading-relaxed">
              Adding a third city is where overlap collapses. Even famous combinations such as
              New York–London–Dubai share no hour that is inside 9–5 everywhere on the sampled
              dates — someone always starts early or finishes late, which is why rotating the slot
              matters more than finding a perfect one.
            </p>
            <RowTable rows={triples} caption={`Curated three-city combinations ranked by mean shared work hours in ${INDEX_YEAR}`} />
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Hardest pairs: no shared 9–5 window</h2>
            <p className="text-muted-foreground leading-relaxed">
              {zeroPairs} of the {pairs.length} ranked pairs average zero shared work hours in {INDEX_YEAR}.
              These are not scheduling failures to optimise away; they are geography. The planner
              link on each row ranks the least-bad alternatives by fewest out-of-hours participants.
            </p>
            <RowTable rows={bottomPairs} caption={`City pairs with the least shared 9–5 work hours in ${INDEX_YEAR}`} showRank={false} />
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Methodology</h2>
            <div className="text-muted-foreground leading-relaxed space-y-3">
              <p>
                <strong className="text-foreground">Definition.</strong> Overlap is the number of
                minutes in a UTC day that fall inside 09:00–17:00 local time in every city in the
                combination. Work hours are fixed at 9–5 for comparability; the meeting planner
                lets you change them per city.
              </p>
              <p>
                <strong className="text-foreground">Data.</strong> Each city&apos;s UTC offset is read
                from the IANA time zone database via the same Intl rules the site&apos;s clocks use,
                sampled at 12:00 UTC on the 15th of each month of {INDEX_YEAR}. Daylight saving is
                therefore applied exactly as it will be on those dates, including half-hour zones
                such as Mumbai (UTC+5:30).
              </p>
              <p>
                <strong className="text-foreground">Aggregation.</strong> The headline figure is the
                mean of the 12 monthly samples; the range shows the minimum and maximum sample.
                Mid-month sampling deliberately avoids transition weekends — for the exact
                clock-change dates and divergence weeks, see the{' '}
                <Link to="/daylight-saving-time" className="text-primary hover:underline">daylight saving calendar</Link>.
              </p>
              <p>
                <strong className="text-foreground">Scope.</strong> {INDEX_CITIES.length} business
                cities ({INDEX_CITIES.map(c => c.name).join(', ')}); same-time-zone pairs are
                excluded because their 8-hour overlap is trivial. Public holidays and local
                working-week differences are out of scope.
              </p>
              <p>
                <strong className="text-foreground">Reproducibility.</strong> Every value on this page
                is generated from the offset data at build time and re-derived by the site&apos;s
                page validator; nothing is typed by hand. Edition: {INDEX_YEAR}, published
                16 December 2026.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link to="/meeting-planner" className="text-primary hover:underline">Time and date meeting planner</Link>
            <Link to="/daylight-saving-time" className="text-primary hover:underline">Daylight saving dates {INDEX_YEAR}</Link>
            <Link to="/timezone-converter" className="text-primary hover:underline">Time zone converter</Link>
          </div>
        </section>
        <FAQSection faqs={faqs} title="Global Meeting Overlap Index — Frequently Asked Questions" alwaysVisible />
      </main>
    </>
  );
}
