import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import CityPage from '../CityPage.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import LiveZoneStatus from '@/components/LiveZoneStatus.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import RelatedTools from '@/components/RelatedTools.jsx';
import { getCallWindow } from '@/lib/callWindow.js';
import { formatGapSentence } from '@/lib/zoneFacts.js';

const COMPARE_CITIES = [
  { name: 'London', tz: 'Europe/London', label: 'GMT/BST' },
  { name: 'New York', tz: 'America/New_York', label: 'EST/EDT' },
  { name: 'Mumbai / Delhi', tz: 'Asia/Kolkata', label: 'IST' },
  { name: 'Singapore', tz: 'Asia/Singapore', label: 'SGT' },
  { name: 'Tokyo', tz: 'Asia/Tokyo', label: 'JST' },
  { name: 'Sydney', tz: 'Australia/Sydney', label: 'AEST/AEDT' },
  { name: 'Paris / Berlin', tz: 'Europe/Paris', label: 'CET/CEST' },
];

function DiffRow({ city, tz, label }) {
  const sentence = formatGapSentence('Asia/Dubai', tz, 'Dubai', city);
  return (
    <tr className="border-b border-border/50">
      <td className="py-2 pr-4">{city}</td>
      <td className="py-2 pr-4">{label}</td>
      <td className="py-2">{sentence}</td>
    </tr>
  );
}

export default function Dubai() {
  const [timeStr, setTimeStr] = useState('');
  useEffect(() => {
    const update = () => setTimeStr(new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Dubai', hour12: true, hour: 'numeric', minute: '2-digit' }));
    update();
    const t = setInterval(update, 60000);
    return () => clearInterval(t);
  }, []);

  const indiaCallWindow = getCallWindow('Asia/Dubai', 'Asia/Kolkata');
  const faqs = [
    { question: 'What time zone is Dubai in?', answer: 'Dubai is in the Gulf Standard Time (GST) zone, which is UTC+4. It is 4 hours ahead of Coordinated Universal Time (UTC) and does not shift for any season.' },
    { question: 'Does Dubai observe daylight saving time?', answer: 'No. Dubai does not observe daylight saving time. The UAE permanently stays on GST (UTC+4) year-round, so the offset never changes regardless of the season.' },
    { question: 'What are standard business hours in Dubai?', answer: 'The UAE workweek is Monday to Friday, with Friday treated as a half-day for federal employees since 2022. Private-sector hours vary, and many international businesses operate 9:00 AM to 6:00 PM GST.' },
    { question: 'What is the time difference between Dubai and London?', answer: formatGapSentence('Asia/Dubai', 'Europe/London', 'Dubai', 'London') },
    { question: 'What is the time difference between Dubai and New York?', answer: formatGapSentence('Asia/Dubai', 'America/New_York', 'Dubai', 'New York') },
    { question: 'What is the time difference between Dubai and India?', answer: formatGapSentence('Asia/Dubai', 'Asia/Kolkata', 'Dubai', 'India') },
    { question: 'Is Dubai a good location for international business calls?', answer: 'Yes. Dubai\'s UTC+4 position overlaps with European afternoons and Asian mornings, making 9 AM–12 PM Dubai time an excellent window for calls with both London (5–8 AM GMT) and Mumbai (10:30 AM–1:30 PM IST).' },
    { question: 'How do I convert Dubai time to my local time?', answer: 'Add or subtract from UTC+4. For Los Angeles (UTC−8), subtract 12 hours. For Paris (UTC+1 in winter), subtract 3 hours. Use MyZoneTime\'s free time zone converter for an instant, DST-aware result.' },
    { question: 'What is the current time in the UAE?', answer: 'Across the United Arab Emirates the clock follows Dubai time: Gulf Standard Time (GST, UTC+4) all year, with no daylight saving changes. The live clock at the top of this page shows the current time in the UAE.' },
  ];

  const BASE = 'https://myzonetime.com';
  const TODAY = new Date().toISOString().split('T')[0];

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['City', 'Place'],
        '@id': BASE + '/dubai#city',
        name: 'Dubai',
        url: BASE + '/dubai',
        containedInPlace: { '@type': 'Country', name: 'United Arab Emirates' },
        geo: { '@type': 'GeoCoordinates', latitude: 25.2048, longitude: 55.2708 },
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'IANA Time Zone', value: 'Asia/Dubai' },
          { '@type': 'PropertyValue', name: 'UTC Offset', value: 'UTC+4' },
          { '@type': 'PropertyValue', name: 'Time Zone Abbreviation', value: 'GST' },
          { '@type': 'PropertyValue', name: 'Observes DST', value: 'No' },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': BASE + '/dubai#webpage',
        url: BASE + '/dubai',
        name: 'Dubai Time — Live Clock, GST UTC+4 | MyZoneTime',
        description: 'Current local time in Dubai, UAE. Gulf Standard Time (GST, UTC+4). No daylight saving. Business hours, time differences to London, New York and India.',
        isPartOf: { '@id': BASE + '/#website' },
        publisher: { '@id': BASE + '/#organization' },
        about: { '@id': BASE + '/dubai#city' },
        dateModified: TODAY,
        inLanguage: 'en',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
            { '@type': 'ListItem', position: 2, name: 'Dubai Time', item: BASE + '/dubai' },
          ],
        },
      },
      {
        '@type': 'WebApplication',
        '@id': BASE + '/dubai#webapp',
        name: 'Dubai World Clock',
        url: BASE + '/dubai',
        description: 'Live current time in Dubai, UAE. Gulf Standard Time (GST, UTC+4). Accurate clock with DST-aware time zone comparison tools.',
        applicationCategory: 'UtilitiesApplication',
        applicationSubCategory: 'World Clock',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        provider: { '@id': BASE + '/#organization' },
      },
    ],
  };

  return (
    <>
      <CanonicalTag pathname="/dubai" />
      <Helmet>
        <title>Dubai Time — Live Clock, GST UTC+4 | MyZoneTime</title>
        <meta name="description" content="Current local time in Dubai, UAE. Gulf Standard Time (GST, UTC+4). No daylight saving. Business hours, time differences to London, New York and India." />
        <meta property="og:title" content="Dubai Time — Live Clock, GST UTC+4 | MyZoneTime" />
        <meta property="og:description" content="Current local time in Dubai, UAE. Gulf Standard Time (GST, UTC+4). No daylight saving. Business hours, time differences to London, New York and India." />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Dubai Time — Live Clock, GST UTC+4 | MyZoneTime" />
        <meta name="twitter:description" content="Current local time in Dubai, UAE. Gulf Standard Time (GST, UTC+4). No daylight saving. Business hours, time differences to London, New York and India." />
        <meta name="twitter:image" content="https://myzonetime.com/og-image.png" />
      </Helmet>
      <StructuredData schemas={[schema]} />

      <CityPage>
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">Dubai Time</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Live clock showing current time in Dubai, UAE. Gulf Standard Time (GST, UTC+4) all year. No DST. Includes business hours, Ramadan schedule, and time differences to major cities worldwide.</p>
        </div>

        <section className="mb-10">
          <div className="premium-card p-8 text-center space-y-4">
            <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">United Arab Emirates</div>
            <div className="text-3xl font-bold">Dubai</div>
            <div className="text-5xl md:text-6xl font-mono font-semibold text-primary tabular-nums">{timeStr}</div>
            <div className="text-lg text-muted-foreground">
              {new Date().toLocaleDateString('en-US', { timeZone: 'Asia/Dubai', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
            <LiveZoneStatus city={{ name: 'Dubai', timezone: 'Asia/Dubai' }} />
          </div>
        </section>

        <section className="py-10 border-t border-border/40">
          <div className="container max-w-3xl mx-auto space-y-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">Dubai Time Zone: Gulf Standard Time (GST)</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Dubai operates on Gulf Standard Time (GST), which is UTC+4 year-round. The United Arab Emirates does not observe daylight saving time, so the offset never changes with the seasons. This makes Dubai a stable reference point for scheduling across time zones — the difference to any other city only varies when that city changes its own clocks.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The Gulf Standard Time zone is shared by the UAE and Oman. Other neighbouring countries use slightly different offsets: Saudi Arabia is on AST (UTC+3), Qatar on AST (UTC+3), and Bahrain also on AST (UTC+3) — all one hour behind Dubai. India, just across the Arabian Sea, uses IST (UTC+5:30), making Dubai 1 hour 30 minutes behind Mumbai and Delhi despite being geographically close.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">Dubai Business Hours and the Working Week</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The UAE workweek is Monday through Friday, with Friday treated as a half-day for federal employees since 2022. Standard private-sector business hours are commonly 9:00 AM to 6:00 PM GST, though many companies operate 8:00 AM to 5:00 PM or 9:00 AM to 5:00 PM to align with international partners.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The Dubai International Financial Centre (DIFC) and Abu Dhabi Global Market (ADGM) shifted to a Monday–Friday working week in January 2022, following a government reform. Many multinational companies operating out of Dubai now follow this schedule to better overlap with European and American markets.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                During Ramadan, working hours are legally reduced. Government employees work 6 hours per day, and many private businesses follow suit. The exact dates of Ramadan shift each year because they follow the Islamic lunar calendar.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">Time Differences: Dubai to Major World Cities</h2>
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
              <h2 className="text-2xl font-bold tracking-tight mb-4">Best Time to Schedule Calls with Dubai</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Dubai's UTC+4 position places it in an advantageous crossroads for global business. Here are the best overlap windows for scheduling calls:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 leading-relaxed">
                <li><strong className="text-foreground">Dubai ↔ London:</strong> 9:00 AM–1:00 PM Dubai time overlaps with 5:00–9:00 AM London (GMT). The afternoon window of 1:00–5:00 PM Dubai aligns with 9:00 AM–1:00 PM London.</li>
                <li><strong className="text-foreground">Dubai ↔ New York:</strong> Best window is 4:00–6:00 PM Dubai (8:00–10:00 AM New York EST). Morning Dubai time (9:00–11:00 AM) falls in the early hours in New York (1:00–3:00 AM), so late afternoon Dubai is strongly preferred.</li>
                <li><strong className="text-foreground">Dubai ↔ India:</strong> Mumbai is 1 hour 30 minutes ahead of Dubai. Any time from 9:00 AM to 6:00 PM Dubai is {indiaCallWindow.label} in Mumbai or Delhi.</li>
                <li><strong className="text-foreground">Dubai ↔ Singapore / Hong Kong:</strong> 9:00 AM–2:00 PM Dubai time maps to 1:00–6:00 PM in Singapore (SGT, UTC+8). A productive overlap for trade and financial calls.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">About Dubai</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Dubai is the most populous city in the United Arab Emirates and one of the world's leading financial, commercial, and tourism hubs. Located on the southeast coast of the Persian Gulf, it is part of the emirate of Dubai and serves as the country's business capital. The city is home to the world's tallest building, the Burj Khalifa, and one of the busiest airports in the world, Dubai International Airport (DXB).
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The city's population is highly international — over 85% of residents are expatriates from more than 200 nationalities. This diversity means that Dubai workers and businesses regularly interact across nearly every time zone on the planet, making accurate time zone tools essential for daily communication and scheduling.
              </p>
            </div>
          </div>
        </section>

        <div className="container max-w-3xl mx-auto px-4 pb-6">
          <LiveZoneStatus city={{ name: 'Dubai', timezone: 'Asia/Dubai' }} />
        </div>
        <FAQSection faqs={faqs} />
        <RelatedTools city="Dubai" relatedCity="London" />
      </CityPage>
    </>
  );
}