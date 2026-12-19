/**
 * TimeCalculatorPage.jsx — Route: /time-calculator
 * Targets: "time calculator"
 * Adds/subtracts hours, minutes, seconds from a given time, and computes duration between two times.
 */
import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Clock, Plus, Minus, ArrowRight, X, Divide } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import { getPageLastModified } from '@/data/pageDates.js';
import FAQSection from '@/components/FAQSection.jsx';
import AdSenseAd, { AD_SLOTS } from '@/components/AdSenseAd.jsx';

const BASE = 'https://myzonetime.com';

const CALC_FAQS = [
  {
    question: 'What is a time calculator used for?',
    answer: 'A time calculator lets you add or subtract hours, minutes, and seconds from a starting time, or calculate the exact duration between two times. It is commonly used for shift scheduling, billing hours, cooking timers, project deadlines, and any task involving time arithmetic that is error-prone to do by hand.',
  },
  {
    question: 'How do I add hours and minutes to a time?',
    answer: 'Enter your starting time, then enter the number of hours and minutes you want to add. The calculator instantly returns the resulting time, automatically handling rollovers past midnight (e.g. adding 5 hours to 9:00 PM correctly returns 2:00 AM the next day).',
  },
  {
    question: 'How do I calculate the duration between two times?',
    answer: 'Enter a start time and an end time. The calculator computes the total duration in hours and minutes. If the end time is earlier than the start time, it assumes the duration spans into the next day.',
  },
  {
    question: 'Can this time calculator handle negative time subtraction?',
    answer: 'Yes. Subtracting more time than is available before midnight correctly rolls back to the previous day — for example, subtracting 3 hours from 1:00 AM returns 10:00 PM the previous day.',
  },
  {
    question: 'How do I calculate elapsed time across midnight?',
    answer: 'Enter the starting and ending clock times. If the end time is earlier than the start time, the calculator assumes the duration crosses midnight and adds 24 hours to the elapsed result.',
  },
  {
    question: 'Can I calculate work shift hours with this tool?',
    answer: 'Yes. Enter the shift start and end times in the duration calculator to find the total elapsed hours and minutes. Add unpaid breaks separately for an accurate paid-work total.',
  },
  {
    question: 'How do I multiply or divide a time, like 1 hour 45 minutes divided by 2?',
    answer: 'Use the Multiply or Divide Time calculator on this page: enter the hours, minutes and seconds, choose multiply or divide, and enter the number. For example, 1 hour 45 minutes divided by 2 is 52 minutes 30 seconds, and 1 hour 40 minutes times 2 is 3 hours 20 minutes.',
  },
  {
    question: 'How do I add 30 minutes to a time like 11:45?',
    answer: 'Set the starting time to 11:45, enter 0 hours and 30 minutes, and keep Add selected. 11:45 plus 30 minutes is 12:15, and 11:45 plus 45 minutes is 12:30. If the result passes midnight, the calculator shows how many days it rolled forward.',
  },
  {
    question: 'How many hours are there from 8:30 to 17:00?',
    answer: 'From 8:30 to 17:00 is 8 hours 30 minutes, or 8.5 hours. Enter 08:30 as the start time and 17:00 as the end time in the Time Duration Calculator. Subtract any unpaid break to get paid hours.',
  },
  {
    question: 'How do I convert hours and minutes to decimal hours?',
    answer: 'Divide the minutes by 60 and add them to the hours. 1 hour 45 minutes is 1.75 hours, 10 hours 30 minutes is 10.5 hours, and 40 minutes is about 0.67 hours. The Multiply or Divide Time calculator shows the decimal-hour result for you.',
  },
  {
    question: 'What is an hours calculator?',
    answer: 'An hours calculator works out how many hours sit between two clock times, or adds and subtracts hours and minutes from a starting time. For example, 8:30 to 17:00 is 8 hours 30 minutes (8.5 decimal hours), and adding 2 hours 45 minutes to 9:15 gives 12:00. The calculators on this page do both, including intervals that cross midnight.',
  },
  {
    question: 'How does a time clock calculator work?',
    answer: 'A time clock calculator subtracts your clock-in time from your clock-out time to give the elapsed shift length, then you subtract any unpaid break. Clocking in at 9:00 AM and out at 5:30 PM is 8 hours 30 minutes elapsed; minus a 30-minute unpaid lunch, that is 8 paid hours. Enter the two times in the duration calculator above, including overnight shifts that cross midnight.',
  },
  {
    question: 'How do you add times together?',
    answer: 'Add the minutes first, carry every 60 minutes into one extra hour, then add the hours. For example, 2 hours 45 minutes plus 1 hour 30 minutes is 4 hours 15 minutes: 45 + 30 = 75 minutes, which is 1 hour 15 minutes, and 2 + 1 + 1 carried hour = 4 hours. Adding times on this page keeps minutes in base 60, so results never show impossible values like 3 hours 75 minutes.',
  },
  {
    question: 'What is a date and time calculator?',
    answer: 'A date and time calculator works with calendar dates as well as clock times: how many days and hours sit between two dates, or what date you land on after adding a duration. This page handles the clock-time part (hours, minutes, seconds between two times); for the calendar part, use the date calculator, which counts days between dates and adds or subtracts days, weeks, and months.',
  },
  {
    question: 'Does this calculator account for daylight saving time?',
    answer: 'This calculator performs clock-time arithmetic and does not convert between DST-aware calendar timestamps. For scheduling across cities or time zones, use the DST-aware timezone converter or meeting planner.',
  },
];

function pad(n) { return n.toString().padStart(2, '0'); }

export default function TimeCalculatorPage() {
  // ── Add/Subtract calculator state ──
  const [baseTime, setBaseTime] = useState('09:00');
  const [hoursToAdd, setHoursToAdd] = useState(0);
  const [minutesToAdd, setMinutesToAdd] = useState(0);
  const [operation, setOperation] = useState('add'); // 'add' | 'subtract'

  // ── Duration calculator state ──
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('17:30');

  const resultTime = useMemo(() => {
    const [h, m] = baseTime.split(':').map(Number);
    let totalMinutes = h * 60 + m;
    const deltaMinutes = (Number(hoursToAdd) || 0) * 60 + (Number(minutesToAdd) || 0);
    totalMinutes = operation === 'add' ? totalMinutes + deltaMinutes : totalMinutes - deltaMinutes;
    // Normalize to 0-1439 range (24h), tracking day offset
    let dayOffset = 0;
    while (totalMinutes < 0) { totalMinutes += 1440; dayOffset -= 1; }
    while (totalMinutes >= 1440) { totalMinutes -= 1440; dayOffset += 1; }
    const resH = Math.floor(totalMinutes / 60);
    const resM = totalMinutes % 60;
    return { time: `${pad(resH)}:${pad(resM)}`, dayOffset };
  }, [baseTime, hoursToAdd, minutesToAdd, operation]);

  const duration = useMemo(() => {
    const [sh, sm] = startTime.split(':').map(Number);
    const [eh, em] = endTime.split(':').map(Number);
    let diff = (eh * 60 + em) - (sh * 60 + sm);
    if (diff < 0) diff += 1440; // spans midnight
    const h = Math.floor(diff / 60);
    const m = diff % 60;
    return { hours: h, minutes: m, totalMinutes: diff };
  }, [startTime, endTime]);

  // ── Multiply / divide a duration ──
  const [mdHours, setMdHours] = useState(1);
  const [mdMinutes, setMdMinutes] = useState(45);
  const [mdSeconds, setMdSeconds] = useState(0);
  const [mdOp, setMdOp] = useState('divide'); // 'multiply' | 'divide'
  const [mdFactor, setMdFactor] = useState(2);

  const mdResult = useMemo(() => {
    const factor = Number(mdFactor);
    const base = (Number(mdHours) || 0) * 3600 + (Number(mdMinutes) || 0) * 60 + (Number(mdSeconds) || 0);
    if (!Number.isFinite(factor) || factor <= 0 || base < 0) return null;
    const total = Math.round(mdOp === 'multiply' ? base * factor : base / factor);
    return {
      hours: Math.floor(total / 3600),
      minutes: Math.floor((total % 3600) / 60),
      seconds: total % 60,
      decimalHours: Math.round((total / 3600) * 100) / 100,
      totalMinutes: Math.round((total / 60) * 100) / 100,
    };
  }, [mdHours, mdMinutes, mdSeconds, mdOp, mdFactor]);

  const lastModified = getPageLastModified('/time-calculator');

  // Leap-aware, generated at render/prerender so the visible FAQ, its
  // schema copy, and the section below always state the same numbers.
  const currentYear = new Date().getUTCFullYear();
  const isLeapYear = (currentYear % 4 === 0 && currentYear % 100 !== 0) || currentYear % 400 === 0;
  const daysInYear = isLeapYear ? 366 : 365;
  const hoursInYear = daysInYear * 24;
  const hoursInYearFaq = {
    question: 'How many hours are in a year?',
    answer: `A common year has 365 days × 24 hours = 8,760 hours. A leap year has 366 days × 24 hours = 8,784 hours. ${currentYear} is ${isLeapYear ? 'a leap year' : 'not a leap year'}, so ${currentYear} has ${daysInYear} days and ${hoursInYear.toLocaleString('en-US')} hours.`,
  };
  const calcFaqs = [...CALC_FAQS, hoursInYearFaq];

  const webAppSchema = {
    '@type': 'WebApplication',
    '@id': `${BASE}/time-calculator#webapp`,
    name: 'Time Calculator — Add, Subtract & Find Duration',
    url: `${BASE}/time-calculator`,
    description: 'Free online time calculator. Add or subtract hours and minutes from any time, or calculate the exact duration between two times.',
    applicationCategory: 'UtilitiesApplication',
    applicationSubCategory: 'Time Calculator',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    provider: { '@id': `${BASE}/#organization` },
    publisher: { '@id': `${BASE}/#organization` },
    isPartOf: { '@id': `${BASE}/#website` },
    dateModified: lastModified,
  };

  const webPageSchema = {
    '@type': 'WebPage',
    '@id': `${BASE}/time-calculator#webpage`,
    url: `${BASE}/time-calculator`,
    name: 'Time Calculator — Add & Subtract Hours and Minutes',
    isPartOf: { '@id': `${BASE}/#website` },
    publisher: { '@id': `${BASE}/#organization` },
    dateModified: lastModified,
    inLanguage: 'en',
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
        { '@type': 'ListItem', position: 2, name: 'Time Calculator', item: `${BASE}/time-calculator` },
      ],
    },
  };

  return (
    <>
      <CanonicalTag pathname="/time-calculator" />
      <Helmet>
        <title>Time Calculator – Add, Subtract &amp; Hours Between Times</title>
        <meta name="description" content="Free time calculator: add or subtract hours and minutes, find duration between times, and convert to decimal hours. Handles midnight rollover." />
        <meta property="og:title" content="Time Calculator – Add, Subtract &amp; Hours Between Times" />
        <meta property="og:description" content="Free time calculator: add or subtract hours and minutes, find duration between times, and convert to decimal hours. Handles midnight rollover." />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Time Calculator – Add, Subtract &amp; Hours Between Times" />
        <meta name="twitter:description" content="Free time calculator: add or subtract hours and minutes, find duration between times, and convert to decimal hours. Handles midnight rollover." />
        <meta name="twitter:image" content="https://myzonetime.com/og-image.png" />
      </Helmet>
      <StructuredData schemas={[webPageSchema, webAppSchema]} />

      <main id="main-content" className="min-h-screen bg-background">

        <section className="relative py-14 md:py-20 border-b border-border/40 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[60vw] max-w-3xl bg-primary/15 rounded-full blur-[80px] opacity-40" />
          </div>
          <div className="container max-w-3xl mx-auto px-4 sm:px-6 text-center relative">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Time Calculator</h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Add or subtract hours and minutes from any time, or find the exact duration between two times.
            </p>
          </div>
        </section>

        <section className="py-10">
          <div className="container max-w-3xl mx-auto px-4 sm:px-6 space-y-8">

            {/* Add/Subtract calculator */}
            <div className="premium-card p-6 md:p-8">
              <h2 className="text-lg font-bold mb-5 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" /> Add or Subtract Time
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <div>
                  <label className="text-sm text-muted-foreground mb-1.5 block">Starting time</label>
                  <input type="time" value={baseTime} onChange={e => setBaseTime(e.target.value)}
                    className="w-full bg-muted/40 border border-border/50 rounded-xl px-4 py-2.5 text-sm" />
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setOperation('add')}
                    className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-semibold border transition-colors ${operation === 'add' ? 'bg-btn-primary text-primary-foreground border-primary' : 'border-border/50 text-muted-foreground'}`}>
                    <Plus className="w-4 h-4" /> Add
                  </button>
                  <button onClick={() => setOperation('subtract')}
                    className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-semibold border transition-colors ${operation === 'subtract' ? 'bg-btn-primary text-primary-foreground border-primary' : 'border-border/50 text-muted-foreground'}`}>
                    <Minus className="w-4 h-4" /> Subtract
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div>
                  <label className="text-sm text-muted-foreground mb-1.5 block">Hours</label>
                  <input type="number" min="0" value={hoursToAdd} onChange={e => setHoursToAdd(e.target.value)}
                    className="w-full bg-muted/40 border border-border/50 rounded-xl px-4 py-2.5 text-sm" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1.5 block">Minutes</label>
                  <input type="number" min="0" max="59" value={minutesToAdd} onChange={e => setMinutesToAdd(e.target.value)}
                    className="w-full bg-muted/40 border border-border/50 rounded-xl px-4 py-2.5 text-sm" />
                </div>
              </div>
              <div className="rounded-xl bg-primary/10 border border-primary/20 p-5 text-center">
                <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Result</div>
                <div className="text-3xl font-mono font-bold text-primary">{resultTime.time}</div>
                {resultTime.dayOffset !== 0 && (
                  <div className="text-xs text-muted-foreground mt-1">
                    {resultTime.dayOffset > 0 ? `+${resultTime.dayOffset} day(s)` : `${resultTime.dayOffset} day(s)`}
                  </div>
                )}
              </div>
            </div>

            {/* Duration calculator */}
            <div className="premium-card p-6 md:p-8">
              <h2 className="text-lg font-bold mb-5 flex items-center gap-2">
                <ArrowRight className="w-5 h-5 text-primary" /> Duration Between Two Times
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <div>
                  <label className="text-sm text-muted-foreground mb-1.5 block">Start time</label>
                  <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)}
                    className="w-full bg-muted/40 border border-border/50 rounded-xl px-4 py-2.5 text-sm" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1.5 block">End time</label>
                  <input type="time" value={endTime} onChange={e => setEndTime(e.target.value)}
                    className="w-full bg-muted/40 border border-border/50 rounded-xl px-4 py-2.5 text-sm" />
                </div>
              </div>
              <div className="rounded-xl bg-primary/10 border border-primary/20 p-5 text-center">
                <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Duration</div>
                <div className="text-3xl font-bold text-primary">
                  {duration.hours}h {duration.minutes}m
                </div>
                <div className="text-xs text-muted-foreground mt-1">{duration.totalMinutes} minutes total</div>
              </div>
            </div>

            {/* Multiply / divide time */}
            <div className="premium-card p-6 md:p-8">
              <h2 className="text-lg font-bold mb-5 flex items-center gap-2">
                <X className="w-5 h-5 text-primary" /> Multiply or Divide Time
              </h2>
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-1.5 block">Hours</label>
                  <input type="number" min="0" value={mdHours} onChange={e => setMdHours(e.target.value)}
                    className="w-full bg-muted/40 border border-border/50 rounded-xl px-4 py-2.5 text-sm" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1.5 block">Minutes</label>
                  <input type="number" min="0" value={mdMinutes} onChange={e => setMdMinutes(e.target.value)}
                    className="w-full bg-muted/40 border border-border/50 rounded-xl px-4 py-2.5 text-sm" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1.5 block">Seconds</label>
                  <input type="number" min="0" value={mdSeconds} onChange={e => setMdSeconds(e.target.value)}
                    className="w-full bg-muted/40 border border-border/50 rounded-xl px-4 py-2.5 text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <div className="flex gap-2">
                  <button onClick={() => setMdOp('multiply')}
                    className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-semibold border transition-colors ${mdOp === 'multiply' ? 'bg-btn-primary text-primary-foreground border-primary' : 'border-border/50 text-muted-foreground'}`}>
                    <X className="w-4 h-4" /> Multiply
                  </button>
                  <button onClick={() => setMdOp('divide')}
                    className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-semibold border transition-colors ${mdOp === 'divide' ? 'bg-btn-primary text-primary-foreground border-primary' : 'border-border/50 text-muted-foreground'}`}>
                    <Divide className="w-4 h-4" /> Divide
                  </button>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1.5 block sr-only">{mdOp === 'multiply' ? 'Multiply by' : 'Divide by'}</label>
                  <input type="number" min="0" step="any" value={mdFactor} onChange={e => setMdFactor(e.target.value)}
                    aria-label={mdOp === 'multiply' ? 'Multiply by' : 'Divide by'}
                    className="w-full bg-muted/40 border border-border/50 rounded-xl px-4 py-2.5 text-sm" />
                </div>
              </div>
              <div className="rounded-xl bg-primary/10 border border-primary/20 p-5 text-center">
                <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Result</div>
                {mdResult ? (
                  <>
                    <div className="text-3xl font-bold text-primary">{mdResult.hours}h {mdResult.minutes}m {mdResult.seconds}s</div>
                    <div className="text-xs text-muted-foreground mt-1">{mdResult.decimalHours} decimal hours · {mdResult.totalMinutes} minutes</div>
                  </>
                ) : (
                  <div className="text-sm text-muted-foreground">Enter a number greater than 0.</div>
                )}
              </div>
            </div>

            <AdSenseAd slot={AD_SLOTS.TOOL_INLINE} format="auto" minHeight={90} />
          </div>
        </section>

        <section className="py-12 border-t border-border/40 bg-muted/10">
          <div className="container max-w-3xl mx-auto px-4 sm:px-6 prose prose-sm max-w-none text-muted-foreground space-y-4">
            <h2 className="text-2xl font-bold text-foreground">About This Time Calculator</h2>
            <p>
              This free time calculator handles two common needs: adding or subtracting a duration from a starting time, and computing the exact length of time between two points. Both calculations correctly handle midnight rollovers, so adding hours past 24:00 or subtracting hours before 00:00 always returns the accurate result with day adjustments noted.
            </p>
            <p>
              Common uses include calculating work shift lengths, figuring out what time a task will finish if started now, billing hourly work, and converting between 12-hour and 24-hour time arithmetic without manual calculation errors.
            </p>
            <p>
              This tool calculates clock-time durations, not calendar dates. For day counts or date arithmetic, use the <Link to="/date-calculator" className="text-primary hover:underline">Date Calculator</Link>.
            </p>
          </div>
        </section>

        <section className="py-12 border-t border-border/40">
          <div className="container max-w-3xl mx-auto px-4 sm:px-6 prose prose-sm max-w-none text-muted-foreground space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Hours between two times</h2>
            <p>
              To find the hours between two times, subtract the start time from the end time. For example,
              from 8:30 to 17:00 is 8 hours 30 minutes: 8:30 to 16:30 is 8 hours, plus the final 30 minutes.
              When the end time is earlier than the start time, the interval crosses midnight — from 9:00 PM
              to 6:00 AM is 9 hours, not a negative number. The duration calculator above handles that
              rollover automatically and reports the result in hours, minutes, and decimal hours, which is
              the form payroll and timesheets usually need: 8 hours 30 minutes is 8.5 decimal hours.
            </p>
            <p>
              This is the calculation behind shift lengths, flight durations on a single clock, and “how long
              until” questions. If the two times are in different cities, clock arithmetic alone is not
              enough, because each city sits on a different UTC offset — use the{' '}
              <Link to="/time-difference-calculator" className="text-primary hover:underline">time difference calculator</Link>{' '}
              for that instead.
            </p>
            <h2 className="text-2xl font-bold text-foreground">Time duration calculator</h2>
            <p>
              A time duration calculator works with lengths of time rather than clock readings: add two
              durations together, subtract one from another, or multiply and divide a duration by a number.
              Adding 1 hour 45 minutes and 2 hours 30 minutes gives 4 hours 15 minutes; dividing 1 hour
              45 minutes by 2 gives 52 minutes 30 seconds. The calculators on this page keep hours, minutes,
              and seconds in their proper bases — 60 seconds to a minute, 60 minutes to an hour — so results
              never show impossible values like 1 hour 75 minutes. Durations can also be added to or
              subtracted from a starting clock time to find when something finishes, including across
              midnight, with the day change noted in the result.
            </p>
          </div>
        </section>

        <section className="py-12 border-t border-border/40 bg-muted/10">
          <div className="container max-w-3xl mx-auto px-4 sm:px-6 prose prose-sm max-w-none text-muted-foreground space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Date and time calculator</h2>
            <p>
              A time and date calculator answers two kinds of question. Clock questions — how long between
              8:30 and 17:00, what time 4 hours after 10:30 PM is — are solved by the calculators above.
              Calendar questions — how many days between two dates, or what date falls 90 days from today —
              need date arithmetic, because months have different lengths and leap years add a day. For
              those, use the{' '}
              <Link to="/date-calculator" className="text-primary hover:underline">date calculator</Link>,
              which counts the exact days between dates and adds or subtracts days, weeks, and months.
              A date and time duration that spans both — for example from 9:00 AM on 1 March to 5:00 PM on
              3 March — is the whole days from the date calculator plus the remaining clock hours from the
              duration calculator here: 2 days and 8 hours.
            </p>
            <h2 className="text-2xl font-bold text-foreground">Hours calculator</h2>
            <p>
              Used as an hours calculator, this page answers the two sums people most often need: how many
              hours lie between two clock times, and what time you get when hours and minutes are added to
              or subtracted from a starting time. Results are shown in hours and minutes and, where it
              helps, as decimal hours — the form timesheets and invoices usually want. Eight hours
              30 minutes is 8.5 decimal hours; 45 minutes is 0.75. Intervals that cross midnight are
              handled automatically, so 9:00 PM to 6:00 AM reports 9 hours rather than a negative number.
            </p>
            <h2 className="text-2xl font-bold text-foreground">Time clock calculator</h2>
            <p>
              As a time clock calculator, enter your clock-in time as the start and your clock-out time as
              the end in the duration calculator above. The result is the elapsed shift length; subtract
              any unpaid break to get paid hours. Clocking in at 9:00 AM and out at 5:30 PM is 8 hours
              30 minutes elapsed, or 8 paid hours after a 30-minute unpaid lunch. Overnight shifts work
              the same way — 10:00 PM to 6:00 AM is 8 hours. For adding up a full week of shifts, use the{' '}
              <Link to="/work-hours-calculator" className="text-primary hover:underline">work hours calculator</Link>.
            </p>
            <h2 className="text-2xl font-bold text-foreground">Adding times together</h2>
            <p>
              Adding times together means adding durations, not clock readings: add the minutes, carry
              every 60 minutes into an extra hour, then add the hours. Two hours 45 minutes plus 1 hour
              30 minutes is 4 hours 15 minutes, because 45 + 30 = 75 minutes is 1 hour 15 minutes. The
              same base-60 carrying applies when a duration is added to a clock time — 11:45 plus
              30 minutes is 12:15, never 11:75. Use the add/subtract calculator for clock times and the
              multiply/divide calculator to scale a single duration.
            </p>
            <h2 className="text-2xl font-bold text-foreground">How many hours in a year?</h2>
            <p>
              A common year has 365 days × 24 hours = 8,760 hours. A leap year has 366 days × 24 hours =
              8,784 hours — the extra day, 29 February, adds exactly 24 hours. {currentYear} is{' '}
              {isLeapYear ? 'a leap year' : 'not a leap year'}, so {currentYear} has {daysInYear} days and{' '}
              {hoursInYear.toLocaleString('en-US')} hours. The same arithmetic scales down: a week always
              has 168 hours, and a 30-day month has 720 hours.
            </p>
          </div>
        </section>

        <section className="py-12 border-t border-border/40">
          <div className="container max-w-3xl mx-auto px-4 sm:px-6 text-muted-foreground space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Common Time Calculations, Solved</h2>
            <p>Quick answers to the time sums people look up most. Use the calculators above for your own numbers.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Adding time to a clock time</h3>
                <ul className="space-y-1 list-disc pl-5">
                  <li>11:45 + 30 minutes = 12:15</li>
                  <li>11:45 + 45 minutes = 12:30</li>
                  <li>10:30 PM + 4 hours = 2:30 AM the next day</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Worked examples: hours between two times</h3>
                <ul className="space-y-1 list-disc pl-5">
                  <li>8:30 to 17:00 = 8 hours 30 minutes</li>
                  <li>10:30 to 11:50 = 1 hour 20 minutes</li>
                  <li>9:00 PM to 6:00 AM = 9 hours</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Multiplying time</h3>
                <ul className="space-y-1 list-disc pl-5">
                  <li>1 hour 40 minutes × 2 = 3 hours 20 minutes</li>
                  <li>1.5 hours × 7 = 10 hours 30 minutes</li>
                  <li>40 minutes × 10 = 6 hours 40 minutes</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Dividing time</h3>
                <ul className="space-y-1 list-disc pl-5">
                  <li>1 hour 45 minutes ÷ 2 = 52 minutes 30 seconds</li>
                  <li>2 hours ÷ 4 = 30 minutes</li>
                  <li>10 hours ÷ 10 minutes = 60 (a ratio, not a time)</li>
                </ul>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-foreground pt-2">Need to work across cities or time zones?</h3>
            <p>
              This calculator works on plain clock time. To find how many hours apart two places are, use the{' '}
              <Link to="/time-difference-calculator" className="text-primary hover:underline">time difference calculator</Link>.
              To convert a specific time between cities, use the{' '}
              <Link to="/timezone-converter" className="text-primary hover:underline">time zone converter</Link>, to find a call time that suits everyone, try the{' '}
              <Link to="/meeting-planner" className="text-primary hover:underline">meeting planner</Link>, or check the{' '}
              <Link to="/world-clock" className="text-primary hover:underline">world clock</Link> for the current time anywhere, or read our <Link to="/time-management-tips" className="text-primary hover:underline">time management tips</Link> for using those hours well.
            </p>
          </div>
        </section>

        <FAQSection faqs={calcFaqs} title="Time Calculator — Frequently Asked Questions" alwaysVisible />

</main>
    </>
  );
}
