import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Clock, ArrowRightLeft, Lightbulb } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import ToolGuide from '@/components/ToolGuide.jsx';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import { citiesData } from '@/data/citiesData.js';
import { useLocalTime } from '@/hooks/useLocalTime.js';
import { meetingTip } from '@/lib/meetingTip.js';


const TD_CALC_FAQS = [
  { question: 'What is the time difference between New York and Thailand?', answer: 'Thailand (Indochina Time, UTC+7, no daylight saving) is 12 hours ahead of New York in winter (EST, UTC−5) and 11 hours ahead in summer (EDT, UTC−4). When it is 9:00 AM in New York, it is 9:00 PM the same day in Bangkok in winter and 8:00 PM in summer.' },
  { question: 'What is the time difference between Kuwait and Qatar?', answer: 'There is no time difference. Kuwait and Qatar both use Arabia Standard Time (AST, UTC+3) year-round and neither observes daylight saving time, so Kuwait City and Doha always show the same clock time.' },
  { question: 'How do I calculate the time difference between two cities?', answer: 'Select any two cities from the search boxes. The calculator instantly shows the exact difference in hours and minutes, accounting for both cities current UTC offsets and whether either city is currently on daylight saving time.' },
  { question: 'What is the time difference between India and the UK?', answer: 'India Standard Time (IST, UTC+5:30) is 5 hours 30 minutes ahead of UK winter time (GMT, UTC+0) and 4 hours 30 minutes ahead of UK summer time (BST, UTC+1). India does not change its clocks, so the variation is entirely due to the UK switching between GMT and BST.' },
  { question: 'What is the time difference between Dubai and New York?', answer: 'Dubai (GST, UTC+4) is 9 hours ahead of New York in winter (EST, UTC-5) and 8 hours ahead during US Eastern Daylight Time (EDT, UTC-4) in summer. Dubai does not observe daylight saving time, so the difference changes only when New York switches.' },
  { question: 'What is the time difference between London and Singapore?', answer: 'Singapore Standard Time (SGT, UTC+8) is 8 hours ahead of London in winter (GMT) and 7 hours ahead in summer (BST). Singapore does not observe DST, so the gap narrows by one hour when London moves to BST in late March.' },
  { question: 'What is the time difference between London and Doha?', answer: 'Doha (Arabia Standard Time, UTC+3) is 3 hours ahead of London in winter (GMT, UTC+0) and 2 hours ahead in summer (BST, UTC+1). Qatar does not observe daylight saving time, so when it is 9:00 AM in London it is 12:00 PM in Doha in winter and 11:00 AM in summer.' },
  { question: 'What is the time difference between the UK and Saudi Arabia?', answer: 'Saudi Arabia (Arabia Standard Time, UTC+3, based on Riyadh) is 3 hours ahead of the UK in winter (GMT) and 2 hours ahead in summer (BST). Saudi Arabia does not change its clocks, so 9:00 AM in London is 12:00 PM in Riyadh in winter and 11:00 AM in summer.' },
  { question: 'What is the time difference between Spain and Singapore?', answer: 'Singapore (SGT, UTC+8) is 7 hours ahead of Spain in winter (CET, UTC+1) and 6 hours ahead in summer (CEST, UTC+2). Singapore does not observe daylight saving time, so 9:00 AM in Madrid is 4:00 PM in Singapore in winter and 3:00 PM in summer.' },
  { question: 'What is the time difference between New York and Sydney, Australia?', answer: 'Sydney is 14 to 16 hours ahead of New York depending on daylight saving in both hemispheres: 16 hours in January (EST, UTC-5 vs AEDT, UTC+11), 14 hours in July (EDT, UTC-4 vs AEST, UTC+10), and 15 hours in the transition weeks. Australia has several zones, so Perth (UTC+8) is 12 to 13 hours ahead of New York instead.' },
  { question: 'What is the time difference between California and Japan?', answer: 'Japan (JST, UTC+9, no daylight saving) is 17 hours ahead of California in winter (PST, UTC-8) and 16 hours ahead in summer (PDT, UTC-7). When it is 9:00 AM in Los Angeles, it is 2:00 AM the next day in Tokyo in winter and 1:00 AM the next day in summer.' },
  { question: 'What is the time difference between California and Hawaii?', answer: 'Hawaii (HST, UTC-10, no daylight saving) is 2 hours behind California in winter (PST, UTC-8) and 3 hours behind in summer (PDT, UTC-7). When it is 12:00 PM in Los Angeles, it is 10:00 AM in Honolulu in winter and 9:00 AM in summer.' },
  { question: 'What is the time difference between EST and PST?', answer: 'EST (UTC-5) is 3 hours ahead of PST (UTC-8), so 12:00 PM EST is 9:00 AM PST and 9:00 AM PST is 12:00 PM EST. The gap stays 3 hours in summer between EDT and PDT. Central Time sits between them: CST is 1 hour behind EST and 2 hours ahead of PST.' },
  { question: 'Can two cities in the same country have different time differences?', answer: 'Yes. Large countries like the US, Russia, Australia, and Brazil have multiple time zones. New York and Los Angeles have a 3-hour difference. In Australia, Sydney and Perth have a 2–3 hour difference depending on DST. India and China are exceptions — each uses a single national time zone despite their geographic span.' },
];
export default function TimeDifferenceCalculatorPage() {
  const [city1Id, setCity1Id] = useState('lon');
  const [city2Id, setCity2Id] = useState('dxb');

  const city1 = citiesData.find(c => c.id === city1Id) || citiesData[0];
  const city2 = citiesData.find(c => c.id === city2Id) || citiesData[1];

  const { time: time1, formatTime: formatTime1 } = useLocalTime(city1.timezone);
  const { time: time2, formatTime: formatTime2 } = useLocalTime(city2.timezone);

  const getOffsetDiff = () => {
    try {
      const date = new Date();
      const tz1Date = new Date(date.toLocaleString('en-US', { timeZone: city1.timezone }));
      const tz2Date = new Date(date.toLocaleString('en-US', { timeZone: city2.timezone }));
      return (tz2Date - tz1Date) / (1000 * 60 * 60);
    } catch (e) {
      return 0;
    }
  };

  const diff = getOffsetDiff();
  const diffAbs = Math.abs(diff);
  const diffText = diff === 0 
    ? `${city1.name} and ${city2.name} are in the same time zone.` 
    : `${city2.name} is ${diffAbs} hour${diffAbs !== 1 ? 's' : ''} ${diff > 0 ? 'ahead of' : 'behind'} ${city1.name}.`;

  const getMeetingTip = () => meetingTip(diff, city1.name, city2.name);

  const schema = {
    "@type": "WebApplication",
    "name": "Time Difference Calculator",
    "description": "Calculate the exact time difference between any two cities globally."
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://myzonetime.com" },
      { "@type": "ListItem", "position": 2, "name": "Time Difference Calculator", "item": "https://myzonetime.com/time-difference-calculator" }
    ]
  };

  return (
    <main className="flex-1 w-full bg-background text-foreground">
      <Helmet>
        <title>Time Difference Calculator — Hours Between Cities</title>
        <meta name="description" content="Find the time difference in hours between any two cities or countries. See who is ahead or behind, DST included, plus the best call times. Free." />
        <meta property="og:title" content="Time Difference Calculator | MyZoneTime" />
        <meta property="og:description" content="Find the exact time difference between any two cities. Get meeting window suggestions instantly." />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
        
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:site" content="@myzonetime" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Time Difference Calculator | MyZoneTime" />
        <meta name="twitter:description" content="Calculate the exact time difference between any two cities globally." />
        <meta name="twitter:image" content="https://myzonetime.com/og-image.png" />
      </Helmet>
      <CanonicalTag pathname="/time-difference-calculator" />
      <StructuredData schema={schema} breadcrumbSchema={breadcrumbSchema} />

      {/* Hero Section */}
      <section className="relative w-full h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1585858229735-cd08d8cb510d?w=1200&h=450&auto=format&q=40&fit=crop&fm=webp"
            srcSet="https://images.unsplash.com/photo-1585858229735-cd08d8cb510d?w=640&h=240&auto=format&q=40&fit=crop&fm=webp 640w, https://images.unsplash.com/photo-1585858229735-cd08d8cb510d?w=1200&h=450&auto=format&q=40&fit=crop&fm=webp 1200w, https://images.unsplash.com/photo-1585858229735-cd08d8cb510d?w=1600&h=600&auto=format&q=40&fit=crop&fm=webp 1600w"
            sizes="100vw"
            fetchpriority="high"
            alt="Clocks on wall" 
            title="World clocks on a wall"
            className="w-full h-full object-cover opacity-20" 
            width="1600"
            height="600"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>
        
        <div className="container relative z-10 text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg">
            Time Difference Calculator
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Instantly find the exact hour difference between any two cities worldwide.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-4xl space-y-12">
        
        {/* Calculator Section */}
        <div className="premium-card p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 items-center">
            
            {/* City 1 */}
            <div className="space-y-6">
              <Select value={city1Id} onValueChange={setCity1Id}>
                <SelectTrigger className="h-14 text-lg bg-background rounded-xl border-border/50">
                  <SelectValue placeholder="Select first city" />
                </SelectTrigger>
                <SelectContent>
                  {citiesData.map(c => (
                    <SelectItem key={c.id} value={c.id}>{c.name} ({c.country})</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="text-center bg-background rounded-2xl p-8 border border-border/50 shadow-inner">
                <div className="text-sm text-muted-foreground mb-2 font-medium uppercase tracking-wider">Current Time</div>
                <div className="text-4xl font-bold tabular-nums tracking-tight text-primary">
                  {formatTime1(time1, city1.timezone, false, true)}
                </div>
                <div className="text-sm text-muted-foreground mt-3 font-medium">{city1.name}</div>
              </div>
            </div>

            {/* Divider */}
            <div className="flex justify-center">
              <div className="p-4 bg-secondary/10 rounded-full">
                <ArrowRightLeft className="w-8 h-8 text-secondary" />
              </div>
            </div>

            {/* City 2 */}
            <div className="space-y-6">
              <Select value={city2Id} onValueChange={setCity2Id}>
                <SelectTrigger className="h-14 text-lg bg-background rounded-xl border-border/50">
                  <SelectValue placeholder="Select second city" />
                </SelectTrigger>
                <SelectContent>
                  {citiesData.map(c => (
                    <SelectItem key={c.id} value={c.id}>{c.name} ({c.country})</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="text-center bg-background rounded-2xl p-8 border border-border/50 shadow-inner">
                <div className="text-sm text-muted-foreground mb-2 font-medium uppercase tracking-wider">Current Time</div>
                <div className="text-4xl font-bold tabular-nums tracking-tight text-secondary">
                  {formatTime2(time2, city2.timezone, false, true)}
                </div>
                <div className="text-sm text-muted-foreground mt-3 font-medium">{city2.name}</div>
              </div>
            </div>

          </div>
        </div>

        {/* Results Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="premium-card p-8 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-semibold">Time Difference</h2>
            </div>
            <p className="text-2xl font-bold text-foreground leading-snug">
              {diffText}
            </p>
          </div>

          <div className="premium-card p-8 flex flex-col justify-center bg-secondary/5 border-secondary/20">
            <div className="flex items-center gap-3 mb-4">
              <Lightbulb className="w-6 h-6 text-secondary" />
              <h2 className="text-xl font-semibold">Meeting Tip</h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {getMeetingTip()}
            </p>
          </div>
        </div>

      </div>

      {/* SEO: internal links to common time-difference pairs to avoid orphan pages */}
      {/* SEO content */}
      <section className="py-14 border-t border-border/40">
        <div className="container max-w-3xl mx-auto px-4">
          <h2 className="text-2xl font-bold tracking-tight mb-4">How the Time Difference Calculator Works</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Select any two cities from the dropdowns above and the calculator instantly shows the exact hour difference between them. All results are DST-aware — when either city is observing daylight saving time, the offset adjusts automatically so you always get the correct current difference, not a static UTC comparison.
          </p>
          <h2 className="text-2xl font-bold tracking-tight mb-4">Popular time difference calculations</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Doha is ahead of London by 3 hours in winter and 2 hours in summer — see the <a href="/time-difference/london-and-doha" className="underline">London and Doha time difference</a>. Singapore is ahead of Madrid by 7 hours in winter and 6 hours in summer — see the <a href="/time-difference/madrid-and-singapore" className="underline">Madrid and Singapore time difference</a>. For a long-haul comparison, see the <a href="/time-difference/amsterdam-and-sydney" className="underline">Amsterdam and Sydney time difference</a>, which changes with both European and Australian daylight saving.
          </p>
          <h2 className="text-2xl font-bold tracking-tight mb-4">Why Time Differences Matter for Remote Teams</h2>
          <p className="text-muted-foreground leading-relaxed">
            Knowing the exact time gap between two cities helps you schedule calls during overlapping business hours, set accurate deadlines, and avoid the common mistake of booking a meeting at 3 AM for a colleague. Use the meeting tip shown after each calculation to find the best shared window for both locations.
          </p>
        </div>
      </section>

      <nav aria-hidden="true" className="sr-only">
        <a href="/time-difference/new-york-and-london">New York and London</a>
        <a href="/time-difference/london-and-dubai">Dubai and London</a>
        <a href="/time-difference/new-york-and-dubai">Dubai and New York</a>
        <a href="/time-difference/new-york-and-tokyo">Tokyo and New York</a>
        <a href="/time-difference/london-and-sydney">London and Sydney</a>
        <a href="/time-difference/london-and-singapore">Singapore and London</a>
        <a href="/time-difference/london-and-riyadh">Riyadh and London</a>
        <a href="/time-difference/dubai-and-istanbul">Istanbul and Dubai</a>
        <a href="/time-difference/paris-and-dubai">Paris and Dubai</a>
        <a href="/time-difference/dubai-and-sydney">Sydney and Dubai</a>
        <a href="/time-difference/new-york-and-dubai">New York and Dubai</a>
        <a href="/time-difference/london-and-bangkok">Bangkok and London</a>
        <a href="/time-difference/london-and-kuala-lumpur">Kuala Lumpur and London</a>
        <a href="/time-difference/london-and-tokyo">Tokyo and London</a>
        <a href="/time-difference/new-york-and-singapore">Singapore and New York</a>
      </nav>
      <FAQSection faqs={TD_CALC_FAQS} title="Time Difference Calculator — Frequently Asked Questions" alwaysVisible />
      <ToolGuide id="time-difference-calculator" withFaq={false} />
    </main>
  );
}