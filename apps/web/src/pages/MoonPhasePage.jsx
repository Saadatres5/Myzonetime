import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import StructuredData from '@/components/StructuredData.jsx';

const SYNODIC_MONTH_DAYS = 29.530588853;
const NEW_MOON_EPOCH = Date.UTC(2000, 0, 6, 18, 14);

function localDateValue() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function getMoonDetails(dateValue) {
  const date = new Date(`${dateValue}T12:00:00Z`);
  const elapsedDays = (date.getTime() - NEW_MOON_EPOCH) / 86_400_000;
  const phase = ((elapsedDays / SYNODIC_MONTH_DAYS) % 1 + 1) % 1;
  const illumination = (1 - Math.cos(phase * 2 * Math.PI)) / 2;
  const phaseName = phase < 0.0625 || phase >= 0.9375 ? 'New Moon'
    : phase < 0.1875 ? 'Waxing Crescent'
      : phase < 0.3125 ? 'First Quarter'
        : phase < 0.4375 ? 'Waxing Gibbous'
          : phase < 0.5625 ? 'Full Moon'
            : phase < 0.6875 ? 'Waning Gibbous'
              : phase < 0.8125 ? 'Last Quarter'
                : 'Waning Crescent';
  const fullMoonNumber = Math.ceil(elapsedDays / SYNODIC_MONTH_DAYS - 0.5);
  const nextFullMoon = new Date(NEW_MOON_EPOCH + (fullMoonNumber + 0.5) * SYNODIC_MONTH_DAYS * 86_400_000);
  return { phaseName, illumination, nextFullMoon };
}

const FAQS = [
  { question: 'What is the moon phase today?', answer: 'Choose today’s date or another date in the selector. The calculator estimates the lunar phase and illuminated fraction; the Moon’s phase is effectively the same worldwide at a given moment.' },
  { question: 'When is the next full moon?', answer: 'The page estimates the next full moon from the average synodic month. Because the lunar orbit is not perfectly uniform, treat the displayed date as an estimate rather than an official astronomical ephemeris.' },
  { question: 'How often does the Moon have a full phase?', answer: 'A complete cycle from one new moon to the next averages about 29.53 days. The full moon occurs approximately halfway through that cycle.' },
  { question: 'Is the moon phase the same everywhere in the world?', answer: 'Yes — at any given moment the Moon shows the same phase to everyone on Earth. What changes with location is the orientation: observers in the southern hemisphere see the lit portion mirrored compared with the northern hemisphere, and moonrise and moonset clock times differ by time zone.' },
  { question: 'What is the difference between waxing and waning?', answer: 'Waxing means the illuminated portion is growing, from new moon toward full moon. Waning means it is shrinking, from full moon back toward new. Crescent phases are less than half lit; gibbous phases are more than half lit.' },
  { question: 'Is it a full moon tonight?', answer: 'Check the phase shown for today’s date above: if it reads Full Moon and illumination is near 100%, tonight is at or very near full moon. The exact full-moon moment can fall on the neighbouring calendar date in some time zones.' },
  { question: 'How do I use this as a moon phase calendar?', answer: 'Pick any date in the selector to see that day’s estimated phase and illumination, then step through dates to build a simple moon phase calendar. The eight-phase table below shows the order and approximate age of each phase.' },
  { question: 'What time is moonrise tonight?', answer: 'This page estimates phase and illumination, not moonrise or moonset clock times, which depend on your exact location. As a guide, a full moon rises around sunset, a first-quarter moon is up in the afternoon, and moonrise shifts roughly 50 minutes later each day.' },
  { question: 'Why is the moon phase date approximate?', answer: 'This lightweight browser calculator uses the average synodic month, not a high-precision astronomical model. Actual phase times vary with the Moon’s orbit, so dates near a phase boundary can differ by about a day.' },
];

export default function MoonPhasePage() {
  const [date, setDate] = useState(localDateValue);
  const details = getMoonDetails(date);
  const title = 'Moon Phase Today & Next Full Moon';
  const description = 'Check the estimated moon phase today, lunar illumination, and next full moon date. Choose a date to view the Moon’s approximate phase.';
  const schema = {
    '@type': 'WebPage',
    name: title,
    description,
    url: 'https://myzonetime.com/moon-phase',
    inLanguage: 'en',
  };
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myzonetime.com/' },
      { '@type': 'ListItem', position: 2, name: 'Moon Phase', item: 'https://myzonetime.com/moon-phase' },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://myzonetime.com/moon-phase" />
      </Helmet>
      <CanonicalTag pathname="/moon-phase" />
      <StructuredData schemas={[schema, breadcrumb]} />
      <main className="flex-1 w-full bg-background text-foreground" id="main-content">
        <section className="py-16 md:py-20 border-b border-border/40 bg-gradient-to-b from-card/50 to-background">
          <div className="container max-w-4xl mx-auto px-4 text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm">
              <Moon className="w-4 h-4" aria-hidden="true" /> Lunar Calendar
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Moon Phase Today</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">See the estimated lunar phase, illumination, and next full moon. Select a date to explore the Moon’s approximate position in its monthly cycle.</p>
            <label className="inline-flex items-center gap-3 text-sm font-medium">
              Date
              <input type="date" value={date} onChange={event => setDate(event.target.value)} className="rounded-lg border border-border bg-background px-3 py-2" />
            </label>
          </div>
        </section>
        <section className="container max-w-3xl mx-auto px-4 py-12 space-y-8">
          <div className="rounded-2xl border border-border/50 bg-card/70 p-8 text-center space-y-4">
            <Moon className="w-10 h-10 text-primary mx-auto" aria-hidden="true" />
            <h2 className="text-3xl font-bold">{details.phaseName}</h2>
            <p className="text-lg text-muted-foreground">{Math.round(details.illumination * 100)}% illuminated</p>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm">
              <Sun className="w-4 h-4 text-primary" aria-hidden="true" />
              Estimated next full moon: {new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(details.nextFullMoon)}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3">The eight phases of the Moon</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The phase you see depends on the angle between the Sun, Earth and Moon. As the Moon orbits Earth over about 29.53 days, the sunlit half we can see grows (waxing) from new moon to full moon, then shrinks (waning) back to new. The four primary phases — new, first quarter, full and last quarter — are each about a week apart; the crescent and gibbous phases fill the weeks between them.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/60 text-left">
                    <th className="py-2 pr-4 font-semibold">Phase</th>
                    <th className="py-2 pr-4 font-semibold">Approx. age</th>
                    <th className="py-2 font-semibold">What you see</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr className="border-b border-border/40"><td className="py-2 pr-4">New Moon</td><td className="py-2 pr-4">0 days</td><td className="py-2">The dark side faces Earth; the Moon is lost in the Sun&apos;s glare.</td></tr>
                  <tr className="border-b border-border/40"><td className="py-2 pr-4">Waxing Crescent</td><td className="py-2 pr-4">1–6 days</td><td className="py-2">A thin sliver appears in the evening sky, lit on the side facing the setting Sun.</td></tr>
                  <tr className="border-b border-border/40"><td className="py-2 pr-4">First Quarter</td><td className="py-2 pr-4">~7 days</td><td className="py-2">Half the face is lit; the Moon is high in the sky at sunset.</td></tr>
                  <tr className="border-b border-border/40"><td className="py-2 pr-4">Waxing Gibbous</td><td className="py-2 pr-4">8–13 days</td><td className="py-2">More than half lit and growing toward full.</td></tr>
                  <tr className="border-b border-border/40"><td className="py-2 pr-4">Full Moon</td><td className="py-2 pr-4">~15 days</td><td className="py-2">The whole face is lit; the Moon rises around sunset and sets around sunrise.</td></tr>
                  <tr className="border-b border-border/40"><td className="py-2 pr-4">Waning Gibbous</td><td className="py-2 pr-4">16–21 days</td><td className="py-2">Still mostly lit, but the lit portion is shrinking.</td></tr>
                  <tr className="border-b border-border/40"><td className="py-2 pr-4">Last Quarter</td><td className="py-2 pr-4">~22 days</td><td className="py-2">Half lit again, on the opposite side; high in the sky at sunrise.</td></tr>
                  <tr><td className="py-2 pr-4">Waning Crescent</td><td className="py-2 pr-4">23–28 days</td><td className="py-2">A thinning sliver in the dawn sky before the next new moon.</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Two things surprise many people. First, the phase is the same everywhere on Earth at a given moment — only the viewing angle changes, so in the southern hemisphere the lit side appears mirrored compared with the north. Second, moonrise shifts by roughly 50 minutes later each day, which is why a full moon (opposite the Sun) rises near sunset while a first-quarter moon is already up in the afternoon. The Hijri calendar is built on this same cycle: each Islamic month begins near the new moon, which is why its dates move about 11 days earlier each Gregorian year. See the <Link to="/hijri-calendar" className="text-primary hover:underline">Hijri calendar</Link> for today&apos;s Islamic date.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3">How the Moon phase is estimated</h2>
            <p className="text-muted-foreground leading-relaxed">The lunar phase repeats on an average synodic cycle of about 29.53 days, measured from new moon to new moon. This page uses that average to estimate the selected date’s phase, illumination, and next full moon. It is an informational estimate, not a precision ephemeris; phase timing can vary slightly from the calculated date.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/sunrise-sunset" className="text-primary hover:underline">Check today’s sunrise and sunset</Link>
            <Link to="/hijri-calendar" className="text-primary hover:underline">Explore the Hijri lunar calendar</Link>
          </div>
        </section>
        <FAQSection faqs={FAQS} title="Moon Phase — Frequently Asked Questions" alwaysVisible />
      </main>
    </>
  );
}
