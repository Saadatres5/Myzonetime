import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import { correctedNow } from '@/lib/serverTime.js';
import { MAP_BANDS, FRACTIONAL_ZONES, offsetLabel, timeAtOffset, dateAtOffset } from '@/lib/timeZoneMap.js';

const FAQS = [
  { question: 'How do I read a time zone map?', answer: 'Each vertical band is one hour from the next. Bands east of UTC are ahead of Greenwich and bands west are behind it: Dubai (UTC+4) is four hours ahead of UTC, while New York standard time (UTC−5) is five hours behind. Select any band on this map to see its live time.' },
  { question: 'Why does the map run from UTC−12 to UTC+14?', answer: 'UTC−12 is the westernmost offset in use and UTC+14, used by Kiritimati in Kiribati, is the easternmost. That is why the same moment can fall on two different calendar dates on opposite sides of the International Date Line.' },
  { question: 'Are all time zones exactly one hour apart?', answer: 'No. India uses UTC+5:30, Nepal UTC+5:45, Iran UTC+3:30 and parts of Australia use half-hour offsets. The fractional-offset buttons below the map show the live time for those zones.' },
  { question: 'Why can a city move between bands?', answer: 'Daylight saving time shifts many places one hour east in summer. London is UTC+0 in winter and UTC+1 in summer, so this schematic map shows fixed offset bands; use the world clock or converter for a specific city and date.' },
  { question: 'What is the latest time zone in the world?', answer: 'UTC+14 in Kiritimati, Kiribati, is the earliest clock time in the world — it reaches midnight and a new date first. UTC−12 is the latest, reaching the new date last.' },
];

const CITIES = [
  ['Honolulu', -157.8, 21.3], ['Los Angeles', -118.2, 34.1], ['New York', -74, 40.7],
  ['São Paulo', -46.6, -23.5], ['London', 0, 51.5], ['Paris', 2.35, 48.9],
  ['Cairo', 31.2, 30], ['Doha', 51.5, 25.3], ['Dubai', 55.3, 25.2],
  ['Mumbai', 72.9, 19.1], ['Singapore', 103.8, 1.35], ['Tokyo', 139.7, 35.7],
  ['Sydney', 151.2, -33.9], ['Auckland', 174.8, -36.8],
];

export default function TimeZoneMapPage() {
  const [selected, setSelected] = useState(4);
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(correctedNow());
    const t = setInterval(() => setNow(correctedNow()), 1000);
    return () => clearInterval(t);
  }, []);
  const band = MAP_BANDS.find(b => b.offset === selected)
    || FRACTIONAL_ZONES.find(z => z.offset === selected);
  const W = 1080, bandW = W / MAP_BANDS.length;
  const schema = {
    '@context': 'https://schema.org', '@type': 'WebApplication',
    name: 'Interactive Time Zone Map', applicationCategory: 'UtilityApplication',
    description: 'Interactive world time zone map with UTC offset bands from UTC−12 to UTC+14 and live times.',
    operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myzonetime.com/' },
      { '@type': 'ListItem', position: 2, name: 'Time Zone Map', item: 'https://myzonetime.com/time-zone-map' },
    ],
  };
  return (
    <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-6xl">
      <Helmet>
        <title>Time Zone Map – Interactive World Map, Live UTC Bands</title>
        <meta name="description" content="Interactive time zone map: select any UTC offset band from UTC−12 to UTC+14 to see its live time, example cities, and half-hour zones like India UTC+5:30." />
        <meta property="og:title" content="Time Zone Map – Interactive World Map, Live UTC Bands" />
        <meta property="og:description" content="Select any UTC offset band to see its live time and example cities." />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@myzonetime" />
      </Helmet>
      <CanonicalTag pathname="/time-zone-map" />
      <StructuredData schema={schema} breadcrumbSchema={breadcrumbSchema} />
      <div className="space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">Interactive Time Zone Map</h1>
          <p className="text-lg text-muted-foreground">Select any UTC offset band — from UTC−12 to UTC+14 — to see the live time there now. Bands are schematic: real boundaries follow countries, and daylight saving time moves many places one band east in summer.</p>
        </div>

        <section aria-labelledby="map-heading" className="space-y-4">
          <h2 id="map-heading" className="text-2xl font-bold tracking-tight">World Time Zone Map by UTC Offset</h2>
          <div className="overflow-x-auto rounded-2xl border border-border bg-card p-2">
            <svg viewBox={`0 0 ${W} 430`} className="min-w-[900px] w-full h-auto" role="group" aria-label="Schematic world time zone map. Use the offset buttons below for keyboard selection.">
              {MAP_BANDS.map((b, i) => (
                <g key={b.offset} onClick={() => setSelected(b.offset)} className="cursor-pointer">
                  <title>{`${offsetLabel(b.offset)} — ${b.example}`}</title>
                  <rect x={i * bandW} y={30} width={bandW} height={330}
                    fill={`hsl(${210 + ((b.offset + 12) * 7) % 120} 65% ${selected === b.offset ? 45 : 72}%)`}
                    stroke={selected === b.offset ? '#111827' : '#ffffff'} strokeWidth={selected === b.offset ? 3 : 1} />
                  <text x={i * bandW + bandW / 2} y={20} textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">
                    {b.offset > 0 ? `+${b.offset}` : b.offset}
                  </text>
                  <text x={i * bandW + bandW / 2} y={385} textAnchor="middle" fontSize="11" fill="currentColor"
                    transform={`rotate(-35 ${i * bandW + bandW / 2} 385)`}>{b.example}</text>
                </g>
              ))}
              <line x1="0" x2={W} y1="195" y2="195" stroke="#111827" strokeDasharray="5 5" opacity="0.45" />
              <text x="6" y="188" fontSize="12" fill="currentColor">Equator</text>
              {CITIES.map(([name, lon, lat]) => {
                const x = ((lon + 180) / 360) * (25 * bandW);
                const y = 195 - lat * 3.4;
                return (
                  <g key={name}>
                    <circle cx={x} cy={y} r="4.5" fill="#111827" stroke="#fff" strokeWidth="1.5" />
                    <text x={x + 7} y={y + 4} fontSize="12" fontWeight="600" fill="#111827">{name}</text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Select a UTC offset band">
            {MAP_BANDS.map(b => (
              <button key={b.offset} type="button" onClick={() => setSelected(b.offset)}
                aria-pressed={selected === b.offset}
                className={`px-3 py-1.5 rounded-full border text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${selected === b.offset ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border hover:border-primary/50'}`}>
                {offsetLabel(b.offset)}
              </button>
            ))}
          </div>

          <div aria-live="polite" className="rounded-2xl border border-border bg-card p-6 text-center space-y-2">
            <p className="text-sm uppercase tracking-wider text-muted-foreground">{offsetLabel(selected)} · {band?.example}</p>
            <p className="text-4xl md:text-5xl font-semibold tabular-nums">{timeAtOffset(now, selected) || '--:--:--'}</p>
            <p className="text-muted-foreground">{dateAtOffset(now, selected) || 'Live time loads in your browser'}</p>
          </div>
        </section>

        <section aria-labelledby="fractional-heading" className="space-y-4">
          <h2 id="fractional-heading" className="text-2xl font-bold tracking-tight">Half-Hour and 45-Minute Time Zones</h2>
          <p className="text-muted-foreground leading-relaxed">Not every zone sits on a full hour. Select a fractional offset to see its live time — including <Link to="/india-time" className="text-primary hover:underline">India time (UTC+5:30)</Link> and Nepal (UTC+5:45).</p>
          <div className="flex flex-wrap gap-2">
            {FRACTIONAL_ZONES.map(z => (
              <button key={z.offset} type="button" onClick={() => setSelected(z.offset)} aria-pressed={selected === z.offset}
                className={`px-3 py-1.5 rounded-full border text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${selected === z.offset ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border hover:border-primary/50'}`}>
                {z.label} · {z.example}
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Time Zones of the World, East to West</h2>
          <p className="text-muted-foreground leading-relaxed">
            The day begins at UTC+14 in Kiribati and ends at UTC−12 in the Pacific. Between them sit 27 hourly bands plus fractional offsets. Compare exact city clocks on the <Link to="/world-clock" className="text-primary hover:underline">world clock</Link>, convert a specific hour with the <Link to="/timezone-converter" className="text-primary hover:underline">time zone converter</Link>, browse every abbreviation in the <Link to="/timezone" className="text-primary hover:underline">time zone index</Link>, or check <Link to="/tokyo" className="text-primary hover:underline">Tokyo</Link>, <Link to="/dubai" className="text-primary hover:underline">Dubai</Link> and <Link to="/london" className="text-primary hover:underline">London</Link> directly.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full text-sm">
              <caption className="text-left p-4 font-semibold">UTC offset bands and example places</caption>
              <thead><tr className="border-b border-border text-left"><th className="p-3">Offset</th><th className="p-3">Example place</th><th className="p-3">Live time</th></tr></thead>
              <tbody>
                {MAP_BANDS.map(b => (
                  <tr key={b.offset} className="border-b border-border/50">
                    <td className="p-3 font-medium">{offsetLabel(b.offset)}</td>
                    <td className="p-3">{b.example}</td>
                    <td className="p-3 tabular-nums">{timeAtOffset(now, b.offset) || '--:--:--'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <FAQSection faqs={FAQS} title="Time Zone Map — Frequently Asked Questions" />
      </div>
    </main>
  );
}
