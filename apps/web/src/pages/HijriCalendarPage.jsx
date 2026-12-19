import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Calendar, Moon, Info } from 'lucide-react';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import { useIslamicDate } from '@/hooks/useIslamicDate.js';
import { gregorianToHijri, formatHijriDate, getHijriMonthSpans } from '@/utils/islamicDateConverter.js';

export default function HijriCalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { hijriDate, formattedHijri, formattedGregorian } = useIslamicDate(currentDate);
  const [converterDate, setConverterDate] = useState(() => new Date().toLocaleDateString('en-CA'));
  const convertedHijri = gregorianToHijri(new Date(`${converterDate}T12:00:00Z`));

  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 1000 * 60 * 60); // Update every hour
    return () => clearInterval(timer);
  }, []);

  const schema = {
    "@type": "WebPage",
    "name": "Hijri Calendar – Today's Islamic Date",
    "description": "Today's calculated Hijri date alongside the Gregorian calendar. Local moon-sighting practices may differ by a day."
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://myzonetime.com" },
      { "@type": "ListItem", "position": 2, "name": "Hijri Calendar", "item": "https://myzonetime.com/hijri-calendar" }
    ]
  };

  const monthsComparison = useMemo(() => {
    const year = Number(hijriDate?.year) || new Date().getUTCFullYear() + 579;
    return getHijriMonthSpans(year).map((month, index) => ({
      number: index + 1,
      hijri: month.monthName,
      days: Math.round((month.end - month.start) / 86400000) + 1,
      greg: month.gregorianSpan,
    }));
  }, [hijriDate?.year]);

  const hijriFaqs = [
    {
      question: "What is today's Hijri date?",
      answer: `Today's Hijri date is displayed at the top of the page. The Hijri calendar is a lunar calendar used in Islamic tradition. Today's date in the Islamic calendar is ${formattedHijri || 'loading...'}. The Gregorian date is shown alongside it.`
    },
    {
      question: "What is the Hijri era?",
      answer: "The Hijri era is the dating system of the Islamic calendar. It counts years from the Hijra, the Prophet Muhammad's migration from Mecca to Medina in 622 CE, which is year 1 AH (Anno Hegirae). A Hijri year has 12 lunar months and is about 354 or 355 days, roughly 11 days shorter than a Gregorian year, so Islamic dates move earlier through the seasons each year.",
    },
    {
      question: "What is today's Islamic date?",
      answer: `Today's Islamic (Hijri) date is ${formattedHijri || 'shown at the top of this page'}, calculated alongside today's Gregorian date. The Hijri era counts from 622 CE (1 AH); because the Islamic year is lunar, the date moves about 11 days earlier each Gregorian year, and local moon sighting can differ by a day.`
    },
    {
      question: "When does Ramadan start?",
      answer: "Ramadan is the ninth month of the Hijri calendar. Its Gregorian start date changes each year because the Hijri year is lunar-based, and the observed first day can vary by location and moon-sighting practice. Check the current Hijri date and follow local religious authorities for observance dates."
    },
    {
      question: "How does the Hijri calendar work?",
      answer: "The Hijri calendar is a purely lunar calendar with 12 months of 29 or 30 days each. Unlike the Gregorian calendar, it doesn't account for the solar year, so Islamic dates shift approximately 11 days earlier each Gregorian year. This means Ramadan and other Islamic holidays occur at different times each year in the Gregorian calendar."
    },
    {
      question: "What is the difference between Hijri and Gregorian calendar?",
      answer: "The Gregorian calendar is solar-based (365.25 days per year), while the Hijri calendar is lunar-based (354-355 days per year). The Gregorian calendar is used internationally for civil purposes, while the Hijri calendar is used for Islamic religious observances and in some Muslim-majority countries. The Hijri year is about 11 days shorter, causing Islamic holidays to shift earlier each Gregorian year."
    }
  ];

  return (
    <main className="flex-1 w-full bg-background text-foreground">
      <Helmet>
        <title>Hijri Calendar – Today&apos;s Islamic Date | MyZoneTime</title>
        <meta name="description" content="Today&apos;s calculated Hijri (Islamic) date alongside the Gregorian calendar. Local moon-sighting practices may differ by a day." />
        <meta property="og:title" content="Hijri Calendar – Today&apos;s Islamic Date | MyZoneTime" />
        <meta property="og:description" content="Today&apos;s calculated Hijri date alongside the Gregorian calendar. Local moon-sighting practices may differ by a day." />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
        
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:site" content="@myzonetime" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Hijri Calendar – Today&apos;s Islamic Date | MyZoneTime" />
        <meta name="twitter:description" content="Today&apos;s calculated Hijri date alongside the Gregorian calendar. Local moon-sighting practices may differ by a day." />
        <meta name="twitter:image" content="https://myzonetime.com/og-image.png" />
      </Helmet>
      <CanonicalTag />
      <StructuredData schema={schema} breadcrumbSchema={breadcrumbSchema} />

      {/* Hero Section */}
      <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1696697386326-687ee5e69bdd?w=800&h=450&auto=format&q=30&fit=crop&fm=webp"
            srcSet="https://images.unsplash.com/photo-1696697386326-687ee5e69bdd?w=480&h=270&auto=format&q=30&fit=crop&fm=webp 480w, https://images.unsplash.com/photo-1696697386326-687ee5e69bdd?w=800&h=450&auto=format&q=30&fit=crop&fm=webp 800w, https://images.unsplash.com/photo-1696697386326-687ee5e69bdd?w=1280&h=720&auto=format&q=30&fit=crop&fm=webp 1280w"
            sizes="100vw"
            fetchpriority="high"
            alt="Islamic architecture" 
            title="Islamic architecture"
            className="w-full h-full object-cover opacity-30" 
            width="800"
            height="450"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>
        
        <div className="container relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium mb-4 backdrop-blur-md border border-secondary/30">
            <Moon className="w-4 h-4" />
            Islamic Calendar
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg text-balance">
            Today's Hijri Date
          </h1>
          
          <div className="py-8">
            <div className="text-3xl md:text-5xl font-bold tracking-tight text-primary drop-shadow-xl">
              {formattedHijri || 'Loading...'}
            </div>
            <p className="text-xl text-white/80 mt-4 font-medium drop-shadow-md">
              Gregorian: {formattedGregorian}
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-5xl space-y-16">
        
        {/* Additional Info Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="premium-card p-6 flex flex-col items-center text-center">
            <Calendar className="w-8 h-8 text-primary mb-4" />
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Islamic Year</p>
            <p className="text-3xl font-bold mt-2">{hijriDate?.year || '--'} AH</p>
          </div>
          <div className="premium-card p-6 flex flex-col items-center text-center">
            <Moon className="w-8 h-8 text-secondary mb-4" />
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Current Month</p>
            <p className="text-3xl font-bold mt-2">{hijriDate?.monthName || '--'}</p>
          </div>
          <div className="premium-card p-6 flex flex-col items-center text-center">
            <Info className="w-8 h-8 text-primary mb-4" />
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Current Day</p>
            <p className="text-3xl font-bold mt-2">{hijriDate?.day || '--'}</p>
          </div>
        </section>

        {/* Explanation Section */}
        <section className="prose prose-neutral dark:prose-invert max-w-none">
          <h2 className="text-3xl font-bold mb-6 text-foreground">How the Islamic Calendar Works</h2>
          <div className="text-muted-foreground leading-relaxed text-lg space-y-6">
            <p>
              The Hijri calendar, also known as the Islamic calendar, is a lunar calendar consisting of 12 months in a year of 354 or 355 days. It is used to determine the proper days of Islamic holidays and rituals, such as the annual period of fasting and the proper time for the Hajj (pilgrimage to Mecca).
            </p>
            <p>
              Unlike the Gregorian calendar, which is solar-based, the Hijri calendar relies on the sighting of the moon to determine the start of a new month. Because a lunar year is about 11 days shorter than a solar year, Islamic holidays shift slightly each year relative to the Gregorian calendar.
            </p>
            <p>
              The calendar began in 622 CE, the year of the Hijra—the migration of the Prophet Muhammad from Mecca to Medina. Years are denoted by "AH" (Anno Hegirae), which means "in the year of the Hijra."
            </p>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="premium-card p-8 overflow-hidden">
          <h2 className="text-2xl font-bold mb-6">The 12 Hijri Months</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="py-4 px-4 font-semibold text-muted-foreground">Hijri Month</th>
                  <th className="py-4 px-4 font-semibold text-muted-foreground">Month Number</th>
                  <th className="py-4 px-4 font-semibold text-muted-foreground">Typical Length</th>
                  <th className="py-4 px-4 font-semibold text-muted-foreground">Gregorian Timing</th>
                </tr>
              </thead>
              <tbody>
                {monthsComparison.map((row, idx) => (
                  <tr key={idx} className="border-b border-border/20 hover:bg-muted/30 transition-colors">
                    <td className="py-4 px-4 text-primary font-medium">{row.hijri}</td>
                    <td className="py-4 px-4 font-medium">{row.number}</td>
                    <td className="py-4 px-4 text-muted-foreground">{row.days}</td>
                    <td className="py-4 px-4 text-muted-foreground">{row.greg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="premium-card p-8 space-y-4">
          <h2 className="text-2xl font-bold">Gregorian to Hijri Converter</h2>
          <p className="text-muted-foreground">
            Convert a Gregorian date with the Umm al-Qura calendar. This tool provides a one-way Gregorian-to-Hijri conversion; it does not estimate a reverse Hijri-to-Gregorian date.
          </p>
          <label className="flex flex-col gap-2 text-sm font-medium">
            Gregorian date
            <input
              type="date"
              value={converterDate}
              onChange={event => setConverterDate(event.target.value)}
              className="max-w-sm rounded-lg border border-border bg-background px-3 py-2"
            />
          </label>
          <p className="text-lg font-semibold text-primary">
            {convertedHijri ? formatHijriDate(convertedHijri) : 'Select a valid date'}
          </p>
        </section>

        <section className="prose prose-neutral dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold">Hijri Calendar Methodology</h2>
          <p className="text-muted-foreground">
            Dates are calculated using the Umm al-Qura calendar. Local moon sighting may differ by one day, so religious observances should follow the relevant local authority.
          </p>
        </section>

      </div>

      <section className="container mx-auto max-w-5xl px-4 pb-12">
        <p className="text-sm text-muted-foreground">
          Need to count days between Gregorian dates? Use the <Link to="/date-calculator" className="text-primary hover:underline">Date Calculator</Link>. For daily prayer times by city, see <Link to="/prayer-times" className="text-primary hover:underline">Prayer Times</Link>.
        </p>
      </section>

      {/* Hijri Calendar FAQs */}
      <FAQSection 
        title="Hijri Calendar FAQs" 
        description="Common questions regarding the Islamic lunar calendar, how it works, and how it compares to the Gregorian calendar." 
        faqs={hijriFaqs} 
        alwaysVisible
      />
    </main>
  );
}