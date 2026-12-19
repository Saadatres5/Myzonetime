/**
 * IndiaTimePage.jsx — Route: /india-time
 * Targets: "india time", "indian time", "time in india", "ist time"
 */
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Clock, Globe2, MapPin, ArrowRight, Calendar } from 'lucide-react';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import { getPageLastModified } from '@/data/pageDates.js';
import FAQSection from '@/components/FAQSection.jsx';
import AdSenseAd, { AD_SLOTS } from '@/components/AdSenseAd.jsx';
import { formatGapRange, formatGapSentence } from '@/lib/zoneFacts.js';
import { correctedNow } from '@/lib/serverTime.js';

const BASE = 'https://myzonetime.com';
const INDIA_TITLE = 'India Time Now – Live IST Clock & Time Difference';
const INDIA_DESCRIPTION = 'Current time in India right now (IST, UTC+5:30) with live seconds, plus time difference to London, New York, Dubai, Singapore, Tokyo and Sydney.';
const IST_CITIES = [
  { name: 'Mumbai', href: '/mumbai' },
  { name: 'New Delhi', href: '/delhi' },
  { name: 'Bengaluru' }, { name: 'Chennai' }, { name: 'Hyderabad' },
  { name: 'Kolkata' }, { name: 'Pune' }, { name: 'Ahmedabad' },
];

const COMPARE_CITIES = [
  { name: 'London', tz: 'Europe/London' },
  { name: 'New York', tz: 'America/New_York' },
  { name: 'Dubai', tz: 'Asia/Dubai' },
  { name: 'Singapore', tz: 'Asia/Singapore' },
  { name: 'Tokyo', tz: 'Asia/Tokyo' },
  { name: 'Sydney', tz: 'Australia/Sydney', label: 'AEST/AEDT', subject: 'Sydney', comparisonZone: 'Asia/Kolkata' },
  { name: 'Doha', tz: 'Asia/Qatar' },
  { name: 'Toronto', tz: 'America/Toronto' },
  { name: 'Los Angeles', tz: 'America/Los_Angeles' },
  { name: 'Hong Kong', tz: 'Asia/Hong_Kong' },
].map(city => ({
  ...city,
  gaps: formatGapRange(city.subject === 'Sydney' ? city.tz : 'Asia/Kolkata', city.subject === 'Sydney' ? city.comparisonZone : city.tz),
}));

function useISTClock() {
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');
  useEffect(() => {
    const update = () => {
      try {
        const now = correctedNow();
        setTime(new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true,
        }).format(now));
        setDate(new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
        }).format(now));
      } catch { setTime('--:--:--'); }
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);
  return { time, date };
}

const INDIA_FAQS = [
  {
    question: 'What is the time difference between India and Doha?',
    answer: 'India Standard Time (UTC+5:30) is 2 hours 30 minutes ahead of Doha, Qatar (AST, UTC+3). When it is 10:00 AM in Doha, it is 12:30 PM in India. Neither India nor Qatar observes daylight saving time, so this difference stays the same all year.',
  },
  {
    question: 'What is IST time?',
    answer: 'IST stands for India Standard Time, fixed at UTC+5:30 — five hours and thirty minutes ahead of Coordinated Universal Time. It is one of only a handful of time zones in the world that uses a half-hour offset instead of a full hour. IST was officially adopted in 1947 and applies uniformly across all of India.',
  },
  {
    question: 'Why is Indian time 30 minutes off from other time zones?',
    answer: 'India spans roughly 30 degrees of longitude — wide enough to naturally cover two time zones. Instead of splitting the country, India adopted a single time zone at UTC+5:30, a compromise between the calculations for Mumbai in the west and Kolkata in the east. This half-hour offset (UTC+5:30 rather than UTC+5 or UTC+6) balances daylight hours across the country.',
  },
  {
    question: 'Does India observe daylight saving time?',
    answer: 'No. India does not observe daylight saving time (DST). Indian Standard Time remains fixed at UTC+5:30 throughout the entire year, with no seasonal clock changes. This makes calculating the time difference between India and other countries simpler in some ways, since only the other country\'s DST status changes the gap.',
  },
  {
    question: 'What is the time difference between India and the United States?',
    answer: 'India Standard Time (UTC+5:30) is 10 hours and 30 minutes ahead of US Eastern Time (EST, UTC-5) in winter, and 9 hours 30 minutes ahead during Eastern Daylight Time (EDT, UTC-4) in summer. For US Pacific Time, the gap is 13 hours 30 minutes in winter and 12 hours 30 minutes in summer.',
  },
  {
    question: 'What is the time difference between India and the UK?',
    answer: 'India Standard Time is 5 hours 30 minutes ahead of GMT (UK winter time) and 4 hours 30 minutes ahead of BST (UK summer time). When it is 12:00 PM in London during winter, it is 5:30 PM in India.',
  },
  {
    question: 'What is the time difference between India and Dubai?',
    answer: 'India Standard Time (UTC+5:30) is 1 hour 30 minutes ahead of Gulf Standard Time in Dubai (UTC+4). When it is 10:00 AM in Dubai, it is 11:30 AM in India. This offset stays constant year-round since neither India nor the UAE observes daylight saving time.',
  },
  {
    question: 'What is the current time in India with seconds?',
    answer: 'The live clock at the top of this page shows the current time in India with seconds, in hours, minutes, and seconds (HH:MM:SS) on India Standard Time (IST, UTC+5:30), updating every second. Because all of India uses one time zone, that reading is the same in Delhi, Mumbai, Kolkata, Chennai, and every other Indian city.',
  },
  {
    question: 'What is India time in 12-hour format?',
    answer: 'The clock on this page shows India time in 12-hour format with AM/PM — for example, 5:30 PM IST is 17:30 in 24-hour format, and 12:00 AM IST is midnight (00:00). The instant is identical either way; only the display differs, and IST stays at UTC+5:30 in both formats.',
  },
  {
    question: 'How many time zones are in India?',
    answer: 'India has exactly one time zone: India Standard Time (IST, UTC+5:30), used across the whole country all year with no daylight saving time. Despite spanning roughly 30 degrees of longitude, India keeps a single national clock, so there is never a time difference between two Indian cities.',
  },
  {
    question: 'What time zone do Mumbai and Delhi use?',
    answer: 'Both Mumbai and Delhi use India Standard Time (IST, UTC+5:30) — the single time zone used across all of India. There is no time difference between any two cities within India, regardless of how far apart they are geographically.',
  },
];

export default function IndiaTimePage() {
  const { time, date } = useISTClock();
  const lastModified = getPageLastModified('/india-time');

  const webPageSchema = {
    '@type': 'WebPage',
    '@id': `${BASE}/india-time#webpage`,
    url: `${BASE}/india-time`,
    name: INDIA_TITLE,
    description: INDIA_DESCRIPTION,
    isPartOf: { '@id': `${BASE}/#website` },
    publisher: { '@id': `${BASE}/#organization` },
    dateModified: lastModified,
    inLanguage: 'en',
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
        { '@type': 'ListItem', position: 2, name: 'India Time', item: `${BASE}/india-time` },
      ],
    },
  };

  const webAppSchema = {
    '@type': 'WebApplication',
    '@id': `${BASE}/india-time#webapp`,
    name: 'India Time — Live IST Clock',
    url: `${BASE}/india-time`,
    description: 'Live current time in India (IST, UTC+5:30). Time difference calculator to major world cities.',
    applicationCategory: 'UtilitiesApplication',
    applicationSubCategory: 'World Clock',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    provider: { '@id': `${BASE}/#organization` },
    isPartOf: { '@id': `${BASE}/#website` },
  };

  const placeSchema = {
    '@type': ['Country', 'Place'],
    '@id': `${BASE}/india-time#place`,
    name: 'India',
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'IANA Time Zone', value: 'Asia/Kolkata' },
      { '@type': 'PropertyValue', name: 'UTC Offset', value: 'UTC+5:30' },
      { '@type': 'PropertyValue', name: 'Time Zone Abbreviation', value: 'IST' },
      { '@type': 'PropertyValue', name: 'Observes DST', value: 'No' },
    ],
  };

  return (
    <>
      <CanonicalTag pathname="/india-time" />
      <Helmet>
        <title>{INDIA_TITLE}</title>
        <meta name="description" content={INDIA_DESCRIPTION} />
        <meta property="og:title" content={INDIA_TITLE} />
        <meta property="og:description" content={INDIA_DESCRIPTION} />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={INDIA_TITLE} />
        <meta name="twitter:description" content={INDIA_DESCRIPTION} />
        <meta name="twitter:image" content="https://myzonetime.com/og-image.png" />
      </Helmet>
      <StructuredData schemas={[webPageSchema, webAppSchema, placeSchema]} />

      <main id="main-content" className="min-h-screen bg-background">

        {/* Hero — live clock */}
        <section className="relative py-14 md:py-20 border-b border-border/40 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[60vw] max-w-3xl bg-primary/15 rounded-full blur-[80px] opacity-40" />
          </div>
          <div className="container max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/15 border border-primary/25 text-sm font-medium text-primary mb-6">
              <MapPin className="w-4 h-4" /> India · IST · UTC+5:30
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
              India Time Now – Current Time in India
            </h1>
            <div className="text-6xl md:text-7xl font-mono font-bold tabular-nums text-primary mb-3">
              {time || '--:--:--'}
            </div>
            <p className="text-lg text-muted-foreground mb-2">{date}</p>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              India Standard Time (IST) — UTC+5:30, used uniformly across the entire country with no daylight saving time.
            </p>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto mt-3">
              Quick facts: India has one time zone, Asia/Kolkata (IST, UTC+5:30), with no daylight saving
              time — so the time in India is the same in Mumbai, Delhi, Bengaluru, Chennai and Kolkata.
            </p>
          </div>
        </section>

        <section className="py-10">
          <div className="container max-w-4xl mx-auto px-4 sm:px-6">
            <AdSenseAd slot={AD_SLOTS.HOME_BANNER} format="horizontal" minHeight={90} />
          </div>
        </section>

        {/* Major Indian cities */}
        <section className="py-12 border-t border-border/40">
          <div className="container max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl font-bold mb-6">Indian Time Across Major Cities</h2>
            <p className="text-muted-foreground mb-6">
              All Indian cities share the exact same time — India Standard Time (IST). Unlike large countries such as the US or Russia, India uses a single time zone nationwide.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {IST_CITIES.map(city => city.href ? (
                <Link key={city.name} to={city.href} className="premium-card p-4 text-center hover:border-primary/40 transition-colors">
                  <div className="font-semibold text-sm text-primary">{city.name} time</div>
                  <div className="text-xs text-muted-foreground mt-1">IST · UTC+5:30</div>
                </Link>
              ) : (
                <div key={city.name} className="premium-card p-4 text-center">
                  <div className="font-semibold text-sm">{city.name}</div>
                  <div className="text-xs text-muted-foreground mt-1">IST · UTC+5:30</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Time difference table */}
        <section className="py-12 border-t border-border/40 bg-muted/10">
          <div className="container max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl font-bold mb-6">Indian Time Difference to Major Cities</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="text-left py-3 px-3 font-semibold">City</th>
                    <th className="text-left py-3 px-3 font-semibold">Time difference</th>
                    <th className="text-left py-3 px-3 font-semibold">Seasonal alternative</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_CITIES.map(c => (
                    <tr key={c.name} className="border-b border-border/30">
                      <td className="py-3 px-3 font-medium">{c.name}{c.label ? ` (${c.label})` : ''}</td>
                      <td className="py-3 px-3 text-muted-foreground">{c.subject || 'India'} is {c.gaps[0]}{c.subject ? ' of India' : ''}</td>
                      <td className="py-3 px-3 text-muted-foreground">{c.gaps[1] ? `${c.subject || 'India'} is ${c.gaps[1]}${c.subject ? ' of India' : ''}` : 'No seasonal change'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              India does not observe daylight saving time, so any seasonal change in the difference is caused entirely by the other country's DST transition, not India's.
            </p>
          </div>
        </section>

        {/* About IST */}
        <section className="py-12 border-t border-border/40">
          <div className="container max-w-4xl mx-auto px-4 sm:px-6 prose prose-sm max-w-none text-muted-foreground space-y-4">
            <h2 className="text-2xl font-bold text-foreground">About India Standard Time (IST)</h2>
            <p>
              India Standard Time is the single time zone observed across the entire Republic of India, set at UTC+5:30 — five hours and thirty minutes ahead of Coordinated Universal Time. It is one of the few time zones in the world that uses a half-hour offset rather than a full hour, alongside places like Iran, Afghanistan, and parts of Australia.
            </p>
            <p>
              The unusual half-hour offset exists because India spans approximately 30 degrees of longitude — wide enough to naturally justify two separate time zones. Rather than splitting the country, India adopted a single compromise time in 1947, balancing the needs of the easternmost region (closer to UTC+6) and the westernmost region (closer to UTC+5).
            </p>
            <p>
              India has not observed daylight saving time since 1945. IST remains fixed at UTC+5:30 throughout the calendar year, providing a predictable reference point when scheduling calls with Indian colleagues, clients, or family.
            </p>
          </div>
        </section>


        {/* India time to major cities */}
        <section className="py-12 border-t border-border/40 bg-muted/10">
          <div className="container max-w-4xl mx-auto px-4 sm:px-6 space-y-8 text-muted-foreground leading-relaxed">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">India time to London</h2>
              <p>
                {formatGapSentence('Asia/Kolkata', 'Europe/London', 'India', 'London')} London is on GMT
                (UTC+0) in winter and British Summer Time (BST, UTC+1) in summer, while India stays on IST
                (UTC+5:30) all year, so the gap narrows by an hour when the UK clocks go forward. A 9:00 AM
                start in London is 2:30 PM in India in winter and 1:30 PM in summer, which makes the London
                morning and India afternoon the natural overlap for calls. See the{' '}
                <Link to="/time-difference/london-and-delhi" className="text-primary hover:underline">London–New Delhi time difference</Link>{' '}
                page for live clocks and a conversion table.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">India time to Dubai</h2>
              <p>
                {formatGapSentence('Asia/Kolkata', 'Asia/Dubai', 'India', 'Dubai')} Dubai uses Gulf Standard
                Time (GST, UTC+4) and neither India nor the UAE observes daylight saving time, so this
                difference never changes. When it is 10:00 AM in Dubai it is 11:30 AM in India, and the two
                working days overlap almost completely. See the{' '}
                <Link to="/time-difference/dubai-and-mumbai" className="text-primary hover:underline">Dubai–Mumbai time difference</Link>{' '}
                page for live clocks and a conversion table.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">India time to New York</h2>
              <p>
                {formatGapSentence('Asia/Kolkata', 'America/New_York', 'India', 'New York')} New York is on
                Eastern Standard Time (EST, UTC−5) in winter and Eastern Daylight Time (EDT, UTC−4) in
                summer, while India never changes its offset, so the gap shifts by an hour with the US clock
                changes. A 9:00 AM start in New York is 7:30 PM in India in winter and 6:30 PM in summer,
                which is why India–US East Coast calls usually sit at the start of the US day and the end of
                the India day. See the{' '}
                <Link to="/time-difference/new-york-and-mumbai" className="text-primary hover:underline">New York–Mumbai time difference</Link>{' '}
                page for live clocks and a conversion table.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">India time to Doha</h2>
              <p>
                {formatGapSentence('Asia/Kolkata', 'Asia/Qatar', 'India', 'Doha')} Doha uses Arabia Standard
                Time (AST, UTC+3) and neither Qatar nor India observes daylight saving time, so the
                difference between Doha and India time never changes. When it is 10:00 AM in Doha it is
                12:30 PM in India, and a 9:00 AM–5:00 PM Doha working day overlaps India from 11:30 AM to
                5:00 PM IST. See the{' '}
                <Link to="/time-difference/doha-and-mumbai" className="text-primary hover:underline">Doha–Mumbai time difference</Link>{' '}
                page for live clocks and a conversion table.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">India time to Singapore</h2>
              <p>
                {formatGapSentence('Asia/Kolkata', 'Asia/Singapore', 'India', 'Singapore')} Singapore uses
                Singapore Time (SGT, UTC+8) with no daylight saving time, so the gap is fixed all year.
                When it is 10:00 AM in India it is 12:30 PM in Singapore, and the two 9:00 AM–5:00 PM
                working days overlap from 9:00 AM to 2:30 PM IST. See the{' '}
                <Link to="/time-difference/singapore-and-delhi" className="text-primary hover:underline">Singapore–New Delhi time difference</Link>{' '}
                page for live clocks and a conversion table.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">India time to Tokyo</h2>
              <p>
                {formatGapSentence('Asia/Kolkata', 'Asia/Tokyo', 'India', 'Tokyo')} Tokyo uses Japan
                Standard Time (JST, UTC+9) with no daylight saving time, so the gap is fixed all year.
                When it is 10:00 AM in India it is 1:30 PM in Tokyo, and the two 9:00 AM–5:00 PM working
                days overlap from 9:00 AM to 1:30 PM IST. See the{' '}
                <Link to="/time-difference/mumbai-and-tokyo" className="text-primary hover:underline">Mumbai–Tokyo time difference</Link>{' '}
                page for live clocks and a conversion table.
              </p>
            </div>
          </div>
        </section>

        <section className="container max-w-4xl mx-auto px-4 py-10">
          <h2 className="text-xl font-semibold mb-3">More ways to check global time</h2>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link to="/world-clock" className="text-primary hover:underline">Compare India with the World Clock</Link>
            <Link to="/timezone-converter" className="text-primary hover:underline">Convert India time to another city</Link>
            <Link to="/time-difference-calculator" className="text-primary hover:underline">Calculate an India time difference</Link>
            <Link to="/meeting-planner" className="text-primary hover:underline">Schedule a meeting with India</Link>
            <Link to="/time-difference/london-and-delhi" className="text-primary hover:underline">India time versus London</Link>
            <Link to="/time-difference/dubai-and-mumbai" className="text-primary hover:underline">India time versus Dubai</Link>
            <Link to="/time-difference/new-york-and-mumbai" className="text-primary hover:underline">India time versus New York</Link>
            <Link to="/time-difference/doha-and-mumbai" className="text-primary hover:underline">India time versus Doha</Link>
            <Link to="/time-difference/toronto-and-mumbai" className="text-primary hover:underline">India time versus Toronto</Link>
            <Link to="/hijri-calendar" className="text-primary hover:underline">Check today&apos;s Hijri date</Link>
          </div>
        </section>

        <FAQSection faqs={INDIA_FAQS} title="India Time — Frequently Asked Questions" alwaysVisible />

</main>
    </>
  );
}
