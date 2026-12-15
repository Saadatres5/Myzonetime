import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import CityPage from '../CityPage.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import LiveZoneStatus from '@/components/LiveZoneStatus.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import RelatedTools from '@/components/RelatedTools.jsx';
import { formatGapSentence } from '@/lib/zoneFacts.js';

const COMPARE_CITIES = [
  { name: 'New York', tz: 'America/New_York', label: 'EST/EDT' },
  { name: 'Dubai', tz: 'Asia/Dubai', label: 'GST' },
  { name: 'Mumbai / Delhi', tz: 'Asia/Kolkata', label: 'IST' },
  { name: 'Singapore', tz: 'Asia/Singapore', label: 'SGT' },
  { name: 'Tokyo', tz: 'Asia/Tokyo', label: 'JST' },
  { name: 'Sydney', tz: 'Australia/Sydney', label: 'AEST/AEDT' },
  { name: 'Los Angeles', tz: 'America/Los_Angeles', label: 'PST/PDT' },
  { name: 'Paris / Berlin', tz: 'Europe/Paris', label: 'CET/CEST' },
];

function DiffRow({ city, tz, label }) {
  const sentence = formatGapSentence('Europe/London', tz, 'London', city);
  return (
    <tr className="border-b border-border/50">
      <td className="py-2 pr-4">{city}</td>
      <td className="py-2 pr-4">{label}</td>
      <td className="py-2">{sentence}</td>
    </tr>
  );
}

export default function London() {
  const [timeStr, setTimeStr] = useState('');
  useEffect(() => {
    const update = () => setTimeStr(new Date().toLocaleTimeString('en-US', { timeZone: 'Europe/London', hour12: true, hour: 'numeric', minute: '2-digit' }));
    update();
    const t = setInterval(update, 60000);
    return () => clearInterval(t);
  }, []);

  const faqs = [
    { question: 'What time zone is London in?', answer: 'London uses GMT (Greenwich Mean Time, UTC+0) in winter and BST (British Summer Time, UTC+1) in summer. Clocks go forward in late March and back in late October.' },
    { question: 'When does London change clocks?', answer: 'London clocks go forward by 1 hour at 1:00 AM on the last Sunday of March (start of BST) and go back at 2:00 AM on the last Sunday of October (return to GMT).' },
    { question: 'What are business hours in London?', answer: 'Standard London business hours are Monday to Friday, 9:00 AM to 5:30 PM GMT/BST. The London Stock Exchange (LSE) operates from 8:00 AM to 4:30 PM GMT.' },
    { question: 'What is the time difference between London and New York?', answer: formatGapSentence('Europe/London', 'America/New_York', 'London', 'New York') },
    { question: 'What is the time difference between London and Los Angeles?', answer: formatGapSentence('Europe/London', 'America/Los_Angeles', 'London', 'Los Angeles') },
    { question: 'What is the time difference between London and Dubai?', answer: 'Dubai (UTC+4) is 4 hours ahead of London in winter (GMT) and 3 hours ahead in summer (BST, UTC+1).' },
    { question: 'What is the time difference between London and Sydney?', answer: 'Sydney is typically 10–11 hours ahead of London, depending on whether the UK and Australia are both observing summer time. The gap varies between 9 and 11 hours throughout the year.' },
    { question: 'Does London observe daylight saving time?', answer: 'Yes. The UK observes British Summer Time (BST, UTC+1) from the last Sunday of March to the last Sunday of October each year.' },
    { question: 'What is GMT?', answer: 'GMT stands for Greenwich Mean Time — the time at the Royal Observatory in Greenwich, London. It is UTC+0 and serves as the baseline from which all world time zones are measured.' },
    { question: 'What is the current time in the UK?', answer: 'The whole of the United Kingdom follows London time: GMT (UTC+0) in winter and BST (UTC+1) in summer. The live clock at the top of this page shows the current UK time.' },
    { question: 'Is the UK on GMT or BST right now?', answer: 'The UK is on GMT (UTC+0) from the last Sunday in October to the last Sunday in March, and on BST (UTC+1) from the last Sunday in March to the last Sunday in October. The status line on this page shows which one applies today.' },
    { question: 'What is British time called?', answer: 'British time is Greenwich Mean Time (GMT) in winter and British Summer Time (BST) in summer. BST is simply GMT plus one hour, so it is the same as UTC+1.' },
  ];

  const BASE = 'https://myzonetime.com';
  const TODAY = new Date().toISOString().split('T')[0];

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['City', 'Place'],
        '@id': BASE + '/london#city',
        name: 'London',
        url: BASE + '/london',
        containedInPlace: { '@type': 'Country', name: 'United Kingdom' },
        geo: { '@type': 'GeoCoordinates', latitude: 51.5074, longitude: -0.1278 },
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'IANA Time Zone', value: 'Europe/London' },
          { '@type': 'PropertyValue', name: 'UTC Offset (Winter)', value: 'UTC+0' },
          { '@type': 'PropertyValue', name: 'UTC Offset (Summer)', value: 'UTC+1' },
          { '@type': 'PropertyValue', name: 'Time Zone Abbreviation', value: 'GMT/BST' },
          { '@type': 'PropertyValue', name: 'Observes DST', value: 'Yes' },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': BASE + '/london#webpage',
        url: BASE + '/london',
        name: 'London Time — Live Clock, GMT/BST | MyZoneTime',
        description: 'Current local time in London, UK. GMT (UTC+0) in winter, BST (UTC+1) in summer. DST dates, business hours, time differences.',
        isPartOf: { '@id': BASE + '/#website' },
        publisher: { '@id': BASE + '/#organization' },
        about: { '@id': BASE + '/london#city' },
        dateModified: TODAY,
        inLanguage: 'en',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
            { '@type': 'ListItem', position: 2, name: 'London Time', item: BASE + '/london' },
          ],
        },
      },
    ],
  };

  return (
    <>
      <CanonicalTag pathname="/london" />
      <Helmet>
        <title>London Time — Live Clock, GMT/BST | MyZoneTime</title>
        <meta name="description" content="Current local time in London, UK. GMT (UTC+0) in winter, BST (UTC+1) in summer. DST dates, business hours, time differences." />
        <meta property="og:title" content="London Time — Live Clock, GMT/BST | MyZoneTime" />
        <meta property="og:description" content="Current local time in London, UK. GMT (UTC+0) in winter, BST (UTC+1) in summer. DST dates, business hours, time differences." />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="London Time — Live Clock, GMT/BST | MyZoneTime" />
        <meta name="twitter:description" content="Current local time in London, UK. GMT (UTC+0) in winter, BST (UTC+1) in summer. DST dates, business hours, time differences." />
        <meta name="twitter:image" content="https://myzonetime.com/og-image.png" />
      </Helmet>
      <StructuredData schemas={[schema]} />

      <CityPage>
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">London Time</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Live clock showing current time in London, UK. GMT in winter, BST in summer. Includes DST dates, business hours, and time differences to major cities worldwide.</p>
        </div>

        <section className="mb-10">
          <div className="premium-card p-8 text-center space-y-4">
            <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">United Kingdom</div>
            <div className="text-3xl font-bold">London</div>
            <div className="text-5xl md:text-6xl font-mono font-semibold text-primary tabular-nums">{timeStr}</div>
            <div className="text-lg text-muted-foreground">
              {new Date().toLocaleDateString('en-US', { timeZone: 'Europe/London', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
            <LiveZoneStatus city={{ name: 'London', timezone: 'Europe/London' }} />
          </div>
        </section>

        <section className="py-10 border-t border-border/40">
          <div className="container max-w-3xl mx-auto space-y-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">London Time Zone: GMT and BST</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                London is the reference point for world time. The city uses Greenwich Mean Time (GMT, UTC+0) during winter and British Summer Time (BST, UTC+1) during summer. The switch occurs at 1:00 AM on the last Sunday of March (clocks forward) and 2:00 AM on the last Sunday of October (clocks back).
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                This biannual clock change affects the time difference between London and cities that do not observe DST — such as Dubai, Singapore, Mumbai, and Tokyo — as well as cities that change on different dates, like New York and Los Angeles.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                All times on this page are calculated from the IANA Time Zone Database (Europe/London), ensuring accuracy for every date, including historical transitions and future DST rule changes.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">London Business Hours and the Financial District</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Standard business hours in London are Monday to Friday, 9:00 AM to 5:30 PM GMT/BST. The City of London — London's financial district — often starts earlier, with many traders and bankers at their desks by 7:00 or 8:00 AM.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The London Stock Exchange (LSE) opens at 8:00 AM and closes at 4:30 PM GMT. This makes London's morning session the critical overlap period where European, Middle Eastern, and early American markets are all active simultaneously. London's afternoon session (2:00–4:30 PM GMT) coincides with the New York market open (9:30 AM EST), creating the world's highest-volume trading window.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">Time Differences: London to Major World Cities</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 pr-4 font-semibold">City</th>
                      <th className="text-left py-2 pr-4 font-semibold">Time Zone</th>
                      <th className="text-left py-2 font-semibold">Time Difference</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    {COMPARE_CITIES.map(c => <DiffRow key={c.name} {...c} />)}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">Best Times to Schedule Calls with London</h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 leading-relaxed">
                <li><strong className="text-foreground">London ↔ New York:</strong> 2:00–5:00 PM London time = 9:00 AM–12:00 PM New York (EST). This is the prime transatlantic window used by most financial and tech firms.</li>
                <li><strong className="text-foreground">London ↔ Dubai:</strong> 9:00 AM–1:00 PM London = 1:00–5:00 PM Dubai. Morning London sessions align well with Dubai afternoons.</li>
                <li><strong className="text-foreground">London ↔ Singapore:</strong> 8:00–10:00 AM London = 4:00–6:00 PM Singapore. The window is narrow but usable at the start of the London day.</li>
                <li><strong className="text-foreground">London ↔ Los Angeles:</strong> 4:00–6:00 PM London = 8:00–10:00 AM Los Angeles (PST). Late afternoon London aligns with early morning Pacific Time.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">About London</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                London is the capital and largest city of England and the United Kingdom. With a population of over 9 million in the city proper and around 14 million in the greater metropolitan area, it is one of the world's most populous cities. London is a global centre of finance, culture, media, education, and government.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                As the home of Greenwich and the prime meridian, London has a unique historical claim as the anchor of world timekeeping. The concept of time zones itself was formalised at the International Meridian Conference held in Washington D.C. in 1884, where Greenwich was chosen as the prime meridian — making London's local time the global reference point still used today.
              </p>
            </div>
          </div>
        </section>

        <div className="container max-w-3xl mx-auto px-4 pb-6">
          <LiveZoneStatus city={{ name: 'London', timezone: 'Europe/London' }} />
        </div>
        <FAQSection faqs={faqs} />
        <RelatedTools city="London" relatedCity="New York" />
      </CityPage>
    </>
  );
}