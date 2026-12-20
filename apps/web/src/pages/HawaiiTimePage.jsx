import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Clock, MapPin } from 'lucide-react';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import { correctedNow } from '@/lib/serverTime.js';

const FAQS = [
  { question: 'What time is it in Hawaii right now?', answer: 'The live Hawaii clock above shows the current local time in Honolulu. Hawaii uses Hawaii-Aleutian Standard Time (HST, UTC−10) year-round.' },
  { question: 'What time zone does Hawaii use?', answer: 'Hawaii uses Hawaii-Aleutian Standard Time (HST), which is UTC−10. Hawaii does not observe daylight saving time.' },
  { question: 'Does Hawaii change its clocks for daylight saving time?', answer: 'No. Hawaii stays on HST (UTC−10) all year. When most of the mainland United States changes clocks, Hawaii does not.' },
  { question: 'Is the time the same across Hawaii?', answer: 'Yes. The Hawaiian Islands, including Oahu, Maui, Kauai, and Hawaii Island, use the same time zone: HST (UTC−10).' },
  { question: 'What is the time difference between California and Hawaii?', answer: 'California is 2 hours ahead of Hawaii in winter (PST, UTC−8 versus HST, UTC−10) and 3 hours ahead in summer (PDT, UTC−7). For example, 12:00 PM in Hawaii is 2:00 PM in California in winter and 3:00 PM in summer.' },
  { question: 'What is Eastern Time compared with Hawaii time?', answer: 'Eastern Time is 5 hours ahead of Hawaii in winter (EST, UTC−5) and 6 hours ahead in summer (EDT, UTC−4), because Hawaii does not change clocks. So 12:00 PM HST is 5:00 PM EST or 6:00 PM EDT.' },
  { question: 'How can I convert Hawaii time to another city?', answer: 'Use the time zone converter and select Honolulu or Pacific/Honolulu. The result uses the selected date, so seasonal clock changes in the other city are handled correctly.' },
];

export default function HawaiiTimePage() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const update = () => setNow(correctedNow());
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const title = 'Hawaii Time Now — Live HST Clock | MyZoneTime';
  const description = 'Check Hawaii time now with a live Honolulu clock. Hawaii uses HST (UTC−10) year-round and does not observe daylight saving time.';
  const time = now
    ? new Intl.DateTimeFormat('en-US', {
        timeZone: 'Pacific/Honolulu',
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
      }).format(now)
    : '--:--:--';
  const date = now
    ? new Intl.DateTimeFormat('en-US', {
        timeZone: 'Pacific/Honolulu',
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }).format(now)
    : '';

  const schema = {
    '@type': 'WebPage',
    name: title,
    description,
    url: 'https://myzonetime.com/hawaii-time',
    inLanguage: 'en',
  };
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myzonetime.com/' },
      { '@type': 'ListItem', position: 2, name: 'Hawaii Time', item: 'https://myzonetime.com/hawaii-time' },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://myzonetime.com/hawaii-time" />
      </Helmet>
      <CanonicalTag pathname="/hawaii-time" />
      <StructuredData schemas={[schema, breadcrumb]} />
      <main className="flex-1 w-full bg-background text-foreground" id="main-content">
        <section className="py-16 md:py-24 border-b border-border/40 bg-gradient-to-b from-card/50 to-background">
          <div className="container max-w-4xl mx-auto px-4 text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm">
              <MapPin className="w-4 h-4" aria-hidden="true" /> Honolulu · Hawaii-Aleutian Standard Time
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Hawaii Time Now</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">See the exact time in Hawaii with a live clock that updates every second. All main Hawaiian Islands use HST (UTC−10); there is no daylight saving clock change.</p>
            <div className="rounded-2xl border border-border/50 bg-card/70 p-8 max-w-xl mx-auto">
              <Clock className="w-7 h-7 text-primary mx-auto mb-3" aria-hidden="true" />
              <p className="text-5xl md:text-6xl font-mono font-bold tabular-nums text-primary" aria-live="off">{time}</p>
              <p className="mt-2 text-sm text-muted-foreground">{date}</p>
              <p className="mt-1 text-sm font-medium">HST · UTC−10</p>
            </div>
          </div>
        </section>
        <section className="container max-w-3xl mx-auto px-4 py-12 space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-3">Hawaii time zone and daylight saving</h2>
            <p className="text-muted-foreground leading-relaxed">Hawaii follows Hawaii-Aleutian Standard Time (HST), ten hours behind Coordinated Universal Time. The state does not observe daylight saving time, so its local clocks stay on UTC−10 throughout the year. This differs from most US states, where the clock usually shifts seasonally.</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3">Hawaii and mainland time differences</h2>
            <p className="text-muted-foreground leading-relaxed">The time difference between Hawaii and mainland cities changes when those cities observe daylight saving time, while Hawaii stays on HST. California is 2 hours ahead in winter and 3 in summer; Chicago (Central) is 4 hours ahead in winter and 5 in summer; New York (Eastern) is 5 hours ahead in winter and 6 in summer. Choose a date in the <Link to="/timezone-converter" className="text-primary hover:underline">time zone converter</Link> for an exact comparison.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/world-clock" className="text-primary hover:underline">Compare Hawaii with world clocks</Link>
            <Link to="/daylight-saving-time" className="text-primary hover:underline">See when US clocks change</Link>
          </div>
        </section>
        <FAQSection faqs={FAQS} title="Hawaii Time — Frequently Asked Questions" alwaysVisible />
      </main>
    </>
  );
}
