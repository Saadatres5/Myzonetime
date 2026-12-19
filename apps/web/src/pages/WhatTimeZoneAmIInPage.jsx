import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Clock, Globe2 } from 'lucide-react';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import { describeDeviceZone, dstStatusSentence } from '@/lib/deviceTimeZone.js';
import { getPageLastModified } from '@/data/pageDates.js';

/**
 * WhatTimeZoneAmIInPage — /what-time-zone-am-i-in
 * Detector: reads Intl.DateTimeFormat().resolvedOptions().timeZone in the
 * browser only. No geolocation permission, no IP lookup, nothing sent to a
 * server. The prerendered HTML is a generic explanation with a labelled
 * example; the visitor's own zone fills in after hydration.
 */
const FAQS = [
  { question: 'What time zone am I in?', answer: 'Your device time zone is shown at the top of this page once it loads. It is read from your device setting using the IANA time zone name, such as America/New_York or Europe/London, together with its current UTC offset.' },
  { question: 'How does this time zone detector work?', answer: 'It asks your browser for the time zone your device is set to, using Intl.DateTimeFormat().resolvedOptions().timeZone. The check runs entirely in your browser: it does not ask for location permission, look up your IP address, or send anything to a server.' },
  { question: 'Is my device time zone the same as my physical location?', answer: 'Not always. This page reads the time zone setting on your device, which can differ from where you physically are — for example if you travelled without updating it, set it manually, or use a device configured for another region.' },
  { question: 'Why does the detector show the wrong time zone?', answer: 'Usually because the device setting itself is wrong or set manually. Check your operating system date and time settings, enable automatic time zone if available, then reload this page.' },
  { question: 'What is my UTC offset?', answer: 'Your current UTC offset is shown with your detected zone at the top of this page. If your zone observes daylight saving time, the offset changes by an hour when the clocks move, and this page shows which offset applies today.' },
  { question: 'What is my time zone?', answer: 'Your time zone is the IANA zone your device is set to, shown at the top of this page with its abbreviation and UTC offset — for example Europe/London (GMT, UTC+0 in winter) or Asia/Dubai (GST, UTC+4). It comes from your device setting, not from your location, so check it after travelling.' },
  { question: 'What is my local time right now?', answer: 'Your local time is the live clock shown with your detected zone at the top of this page. It follows your device clock and zone setting; if either is set manually or has not updated after travel, the local time shown can differ from the place you are physically in.' },
  { question: 'How do I convert my time zone to another city?', answer: 'Use the time zone converter and select your detected zone as the source, or open the meeting planner to compare your working hours with other cities. Both apply daylight saving rules for the date you choose.' },
];

export default function WhatTimeZoneAmIInPage() {
  const [detected, setDetected] = useState(null);
  const [now, setNow] = useState(null);

  useEffect(() => {
    // Device setting only — no geolocation, no IP lookup, no server call.
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const update = () => {
      const current = new Date();
      setNow(current);
      setDetected(describeDeviceZone(timeZone, current));
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const title = 'What Time Zone Am I In? — Instant Detector | MyZoneTime';
  const description = 'Find out what time zone you are in instantly. This detector reads your device time zone, UTC offset and daylight saving status in your browser.';
  const schema = {
    '@type': 'WebPage',
    name: title,
    description,
    url: 'https://myzonetime.com/what-time-zone-am-i-in',
    inLanguage: 'en',
    dateModified: getPageLastModified('/what-time-zone-am-i-in'),
  };
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myzonetime.com/' },
      { '@type': 'ListItem', position: 2, name: 'What Time Zone Am I In?', item: 'https://myzonetime.com/what-time-zone-am-i-in' },
    ],
  };

  const localTime = detected && now
    ? new Intl.DateTimeFormat('en-US', {
        timeZone: detected.timeZone,
        hour: 'numeric', minute: '2-digit', second: '2-digit',
      }).format(now)
    : null;
  const localDate = detected && now
    ? new Intl.DateTimeFormat('en-US', {
        timeZone: detected.timeZone,
        weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
      }).format(now)
    : null;

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://myzonetime.com/what-time-zone-am-i-in" />
      </Helmet>
      <CanonicalTag pathname="/what-time-zone-am-i-in" />
      <StructuredData schemas={[schema, breadcrumb]} />
      <main className="flex-1 w-full bg-background text-foreground" id="main-content">
        <section className="py-16 md:py-20 border-b border-border/40 bg-gradient-to-b from-card/50 to-background">
          <div className="container max-w-4xl mx-auto px-4 text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm">
              <Globe2 className="w-4 h-4" aria-hidden="true" /> Device time zone detector
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">What Time Zone Am I In?</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              This page reads the time zone setting on your device and shows its IANA name, your current UTC offset
              and whether daylight saving time is in effect. The check runs in your browser — no location
              permission, no IP lookup, nothing sent to a server.
            </p>
            <div className="rounded-2xl border border-border/50 bg-card/70 p-8 max-w-xl mx-auto">
              <Clock className="w-7 h-7 text-primary mx-auto mb-3" aria-hidden="true" />
              {detected ? (
                <>
                  <p className="text-sm text-muted-foreground">Your device time zone is</p>
                  <p className="text-3xl md:text-4xl font-bold tracking-tight text-primary break-words">{detected.timeZone}</p>
                  <p className="mt-3 text-4xl font-mono font-bold tabular-nums" aria-live="off">{localTime}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{localDate}</p>
                  <p className="mt-2 text-sm font-medium">
                    {detected.abbreviation} · {detected.offsetLabel}
                    {detected.observesDst ? (detected.dstActive ? ' · Daylight saving time in effect' : ' · Standard time in effect') : ' · No daylight saving time'}
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground">{dstStatusSentence(detected)}</p>
                </>
              ) : (
                <>
                  <p className="text-sm text-muted-foreground">Detecting your device time zone…</p>
                  <p className="mt-3 text-base text-muted-foreground leading-relaxed">
                    Example: a device set to <strong className="text-foreground">America/New_York</strong> would show
                    EST (UTC−5) in winter and EDT (UTC−4) in summer, with a live clock for that zone. Your own
                    result replaces this example as soon as the page loads in your browser.
                  </p>
                </>
              )}
            </div>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              Important: this reads your <strong className="text-foreground">device setting</strong>, which can differ
              from your physical location — for example after travelling, or if the zone was set manually.
            </p>
          </div>
        </section>

        <section className="container max-w-3xl mx-auto px-4 py-12 space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-3">What time is it? Your local time and time zone</h2>
            <p className="text-muted-foreground leading-relaxed">
              “What time is it?” has two answers: your local time, the clock reading where you are, and
              my time zone, the rule that produces it. This page shows both from your device — the live
              local time, the IANA zone name behind it, and the UTC offset in effect today. Knowing the
              zone name matters when you share a time with someone elsewhere: “3 PM Europe/London” stays
              unambiguous across daylight saving changes, while “3 PM” alone does not. For the current
              time in other places, open the{' '}
              <Link to="/world-clock" className="text-primary hover:underline">world clock</Link>.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3">How the detector works</h2>
            <p className="text-muted-foreground leading-relaxed">
              Every modern browser knows the IANA time zone your device is configured with — names like
              Europe/London, Asia/Dubai or Australia/Sydney. This page asks the browser for that name with
              Intl.DateTimeFormat().resolvedOptions().timeZone, then calculates your current UTC offset and
              daylight saving status from the IANA rules for today&apos;s date, the same database operating systems
              use. Nothing about your location is requested or transmitted: there is no geolocation prompt, no IP
              address lookup and no server round-trip for the detection itself.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3">Device setting vs physical location</h2>
            <p className="text-muted-foreground leading-relaxed">
              A device time zone is a setting, not a measurement of where you are. Phones usually update it
              automatically when you travel, but laptops, tablets and manually configured devices may keep the old
              zone. If the result above does not match the place you are in, check your system date and time
              settings and turn on automatic time zone, then reload. If you need the time somewhere else rather
              than your own zone, the <Link to="/world-clock" className="text-primary hover:underline">world clock</Link>{' '}
              shows live clocks for cities worldwide.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3">What to do with your time zone</h2>
            <p className="text-muted-foreground leading-relaxed">
              Knowing your IANA zone name makes scheduling exact: quote it in meeting invitations instead of a bare
              abbreviation like CST, which can mean three different offsets. To convert a time from your zone to
              another city, use the <Link to="/timezone-converter" className="text-primary hover:underline">time zone converter</Link>{' '}
              and pick your zone as the source. To find a meeting time that works across several zones, open the{' '}
              <Link to="/meeting-planner" className="text-primary hover:underline">international meeting planner</Link>{' '}
              and add your city alongside the others — both tools apply daylight saving rules for the specific date,
              so a result that is right in January stays right in July.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3">UTC offset and daylight saving, explained</h2>
            <p className="text-muted-foreground leading-relaxed">
              Your UTC offset is how far your local clock sits from Coordinated Universal Time: UTC+4 is four hours
              ahead, UTC−5 is five hours behind. Zones that observe daylight saving time use two offsets a year —
              a standard offset in winter and an offset one hour higher in summer — and the detector shows which
              one applies on your device today. Zones without daylight saving time, such as Asia/Dubai or
              America/Bogota, keep a single offset all year, although their gap to daylight-saving cities still
              changes when those cities move their clocks. See the{' '}
              <Link to="/daylight-saving-time" className="text-primary hover:underline">daylight saving time calendar</Link>{' '}
              for the exact transition dates.
            </p>
          </div>
        </section>
        <FAQSection faqs={FAQS} title="What Time Zone Am I In? — Frequently Asked Questions" alwaysVisible />
      </main>
    </>
  );
}
