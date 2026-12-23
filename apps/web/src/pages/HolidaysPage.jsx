import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { CalendarDays } from 'lucide-react';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import StructuredData from '@/components/StructuredData.jsx';

function nthWeekday(year, month, weekday, occurrence) {
  const firstDay = new Date(Date.UTC(year, month, 1)).getUTCDay();
  return new Date(Date.UTC(year, month, 1 + ((weekday - firstDay + 7) % 7) + (occurrence - 1) * 7));
}

function lastWeekday(year, month, weekday) {
  const lastDay = new Date(Date.UTC(year, month + 1, 0));
  return new Date(Date.UTC(year, month + 1, lastDay.getUTCDate() - ((lastDay.getUTCDay() - weekday + 7) % 7)));
}

function observedDate(year, month, day) {
  const date = new Date(Date.UTC(year, month, day));
  if (date.getUTCDay() === 6) date.setUTCDate(date.getUTCDate() - 1);
  if (date.getUTCDay() === 0) date.setUTCDate(date.getUTCDate() + 1);
  return date;
}

function dateKey(date) {
  return date.toISOString().slice(0, 10);
}

function localDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function getUSHolidays(year) {
  const items = [];
  for (const sourceYear of [year - 1, year, year + 1]) {
    const fixed = [
      ['New Year’s Day', 0, 1],
      ['Juneteenth National Independence Day', 5, 19],
      ['Independence Day', 6, 4],
      ['Veterans Day', 10, 11],
      ['Christmas Day', 11, 25],
    ];
    fixed.forEach(([name, month, day]) => items.push({
      name,
      date: observedDate(sourceYear, month, day),
      category: 'US federal holiday (observed)',
    }));
    items.push(
      { name: 'Martin Luther King Jr. Day', date: nthWeekday(sourceYear, 0, 1, 3), category: 'US federal holiday' },
      { name: 'Presidents Day', date: nthWeekday(sourceYear, 1, 1, 3), category: 'US federal holiday' },
      { name: 'Memorial Day', date: lastWeekday(sourceYear, 4, 1), category: 'US federal holiday' },
      { name: 'Labor Day', date: nthWeekday(sourceYear, 8, 1, 1), category: 'US federal holiday' },
      { name: 'Columbus Day', date: nthWeekday(sourceYear, 9, 1, 2), category: 'US federal holiday' },
      { name: 'Thanksgiving Day', date: nthWeekday(sourceYear, 10, 4, 4), category: 'US federal holiday' },
      { name: 'Father’s Day', date: nthWeekday(sourceYear, 5, 0, 3), category: 'US observance' },
      { name: 'Administrative Professionals Day', date: nthWeekday(sourceYear, 3, 3, 4), category: 'US observance' },
    );
  }
  const start = `${year}-01-01`;
  const end = `${year}-12-31`;
  return items
    .filter(item => dateKey(item.date) >= start && dateKey(item.date) <= end)
    .sort((a, b) => a.date - b.date);
}

const FAQS = [
  { question: 'Is today a holiday?', answer: 'This page checks today against US federal holidays and selected observances. If a date is listed for today it is shown at the top of the calendar; state, local, religious, school and employer holidays can differ.' },
  { question: 'Is today a US holiday?', answer: 'The calendar checks today against the US federal holidays and observances listed on this page. Holiday observance can differ by state, employer, school, and organization, and this calendar does not include every religious or local holiday.' },
  { question: 'When is Thanksgiving?', answer: 'US Thanksgiving is observed on the fourth Thursday in November. Choose a year above to see the exact date in the holiday calendar.' },
  { question: 'When is Father’s Day?', answer: 'In the United States, Father’s Day is observed on the third Sunday in June. The date changes each year and is listed in the calendar above.' },
  { question: 'When is Administrative Professionals Day in 2026?', answer: 'Administrative Professionals Day in 2026 is Wednesday, April 22. It is observed on the Wednesday of Administrative Professionals Week, typically the fourth Wednesday in April.' },
  { question: 'Does this calendar include every holiday?', answer: 'No. This is a US-focused list of federal holidays and selected observances, including Father’s Day and Administrative Professionals Day. State, local, religious, school, and employer calendars may include additional dates.' },
];

export default function HolidaysPage() {
  const [year, setYear] = useState(new Date().getFullYear());
  const holidays = useMemo(() => getUSHolidays(year), [year]);
  const todayKey = localDateKey(new Date());
  const todayHoliday = holidays.find(item => dateKey(item.date) === todayKey);
  const title = 'US Holidays & Calendar — Dates by Year';
  const description = 'Browse US federal holidays, Thanksgiving, Father’s Day, and Administrative Professionals Day by year. Check whether today is a listed US holiday.';
  const schema = {
    '@type': 'WebPage',
    name: title,
    description,
    url: 'https://myzonetime.com/holidays',
    inLanguage: 'en',
  };
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myzonetime.com/' },
      { '@type': 'ListItem', position: 2, name: 'US Holidays', item: 'https://myzonetime.com/holidays' },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://myzonetime.com/holidays" />
      </Helmet>
      <CanonicalTag pathname="/holidays" />
      <StructuredData schemas={[schema, breadcrumb]} />
      <main className="flex-1 w-full bg-background text-foreground" id="main-content">
        <section className="py-16 md:py-20 border-b border-border/40 bg-gradient-to-b from-card/50 to-background">
          <div className="container max-w-4xl mx-auto px-4 text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm">
              <CalendarDays className="w-4 h-4" aria-hidden="true" /> US Holiday Calendar
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">US Holidays by Year</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Find dates for US federal holidays and selected observances. Choose a year to check Thanksgiving, Father’s Day, and Administrative Professionals Day.</p>
            <label className="inline-flex items-center gap-3 text-sm font-medium">
              Calendar year
              <select value={year} onChange={event => setYear(Number(event.target.value))} className="rounded-lg border border-border bg-background px-3 py-2">
                {Array.from({ length: 10 }, (_, index) => new Date().getFullYear() - 2 + index).map(item => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className="container max-w-4xl mx-auto px-4 py-12 space-y-8">
          <div className={`rounded-xl border p-5 ${todayHoliday ? 'border-primary/40 bg-primary/10' : 'border-border/50 bg-card/60'}`}>
            <h2 className="font-semibold">Is today a holiday?</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {todayHoliday
                ? `Today is ${todayHoliday.name} (${todayHoliday.category}).`
                : 'Today is not listed as a US federal holiday or selected observance in this calendar.'}
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-border/50">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left">
                <tr>
                  <th scope="col" className="px-4 py-3">Date</th>
                  <th scope="col" className="px-4 py-3">Holiday or observance</th>
                  <th scope="col" className="px-4 py-3">Type</th>
                </tr>
              </thead>
              <tbody>
                {holidays.map(item => (
                  <tr key={`${dateKey(item.date)}-${item.name}`} className="border-t border-border/40">
                    <td className="px-4 py-3 whitespace-nowrap">{new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', weekday: 'long' }).format(item.date)}</td>
                    <th scope="row" className="px-4 py-3 text-left font-medium">{item.name}</th>
                    <td className="px-4 py-3 text-muted-foreground">{item.category}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground">This US calendar includes federal holidays and selected observances. It is not a guarantee of closures and does not include every state, local, religious, school, or employer holiday.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/date-calculator" className="text-primary hover:underline">Calculate days between dates</Link>
            <Link to="/countdown" className="text-primary hover:underline">Start a countdown to a holiday</Link>
          </div>
        </section>
        <section className="py-10 border-t border-border/40">
          <div className="container max-w-3xl mx-auto px-4 space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">Planning around US holidays</h2>
            <p className="text-muted-foreground leading-relaxed">Federal holidays affect far more than office closures. Banks, postal services, schools, courts and many delivery networks reduce or stop service, while retail and hospitality businesses often stay open with holiday hours. When a federal holiday falls on a weekend, federal employees usually observe it on the nearest weekday, which can move the practical closure to Friday or Monday even though the calendar date stays the same.</p>
            <p className="text-muted-foreground leading-relaxed">For international teams, the safest approach is to confirm the exact observance date for the year you are planning, then check whether the people you need follow the federal schedule or a state, school or company calendar. Adding the holiday to a shared calendar with the city and time zone attached prevents the common mistake of assuming a meeting is cancelled, or still on, in another country.</p>
          </div>
        </section>
        <FAQSection faqs={FAQS} title="Holidays — Frequently Asked Questions" alwaysVisible />
      </main>
    </>
  );
}
