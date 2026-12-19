import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Calculator, CalendarDays } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import ToolGuide from '@/components/ToolGuide.jsx';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import { calculateDateRange, toDateInputValue } from '@/utils/dateCalculator.js';

export default function DateCalculatorPage() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [results, setResults] = useState(null);

  useEffect(() => {
    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);
    
    setStartDate(toDateInputValue(today));
    setEndDate(toDateInputValue(nextWeek));
  }, []);

  useEffect(() => {
    if (!startDate || !endDate) return;
    setResults(calculateDateRange(startDate, endDate));
  }, [startDate, endDate]);

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Date Calculator",
    "applicationCategory": "UtilityApplication",
    "description": "Calculate days, weeks, and business days between two dates."
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://myzonetime.com" },
      { "@type": "ListItem", "position": 2, "name": "Date Calculator", "item": "https://myzonetime.com/date-calculator" }
    ]
  };

  return (
    <main className="flex-1 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>Date Calculator: Days Between Two Dates</title>
        <meta name="description" content="Free date calculator to count calendar days, weeks, weekdays, and business days between any two dates. Both selected dates are included." />
        <meta property="og:title" content="Date Calculator: Days Between Two Dates" />
        <meta property="og:description" content="Count inclusive calendar days, weeks, and weekdays between any two dates." />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
        
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:site" content="@myzonetime" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Date Calculator: Days Between Two Dates" />
        <meta name="twitter:description" content="Count inclusive calendar days, weeks, and weekdays between any two dates." />
        <meta name="twitter:image" content="https://myzonetime.com/og-image.png" />
      </Helmet>
      <CanonicalTag pathname="/date-calculator" />
      <StructuredData schema={schema} breadcrumbSchema={breadcrumbSchema} />

      <div className="w-full max-w-3xl mx-auto space-y-12">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Date Calculator</h1>
          <p className="text-muted-foreground">Calculate days between dates, including weeks and business days</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4">
            <Label htmlFor="start-date" className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4" />
              Start Date
            </Label>
            <Input
              id="start-date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full"
            />
          </div>
          
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4">
            <Label htmlFor="end-date" className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4" />
              End Date
            </Label>
            <Input
              id="end-date"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full"
            />
          </div>
        </div>

        {results && (
          <div className="bg-secondary/30 border border-border rounded-2xl p-8">
            {results.error ? (
              <div className="text-center text-destructive font-medium">
                {results.error}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
                <div className="space-y-2">
                  <div className="text-4xl font-bold tabular-nums">{results.totalDays}</div>
                  <h2 className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Total Days</h2>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold tabular-nums">
                    {results.weeks}<span className="text-2xl text-muted-foreground font-normal ml-1">w</span> {results.remainingDays}<span className="text-2xl text-muted-foreground font-normal ml-1">d</span>
                  </div>
                  <h2 className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Weeks & Days</h2>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold tabular-nums text-primary">{results.businessDays}</div>
                  <h2 className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Business Days</h2>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <section className="py-14 border-t border-border/40">
        <div className="container max-w-3xl mx-auto px-4 space-y-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4">How to Use the Date Calculator</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Select a start date and end date to count every calendar day in the range, including both selected dates. The same date counts as one day. The calculator also shows the number of weekdays from Monday to Friday, without subtracting public holidays.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Use the inclusive count to compare date ranges for project planning, travel, deadlines, and event planning.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4">Common Uses for a Date Calculator</h2>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 leading-relaxed">
              <li><strong className="text-foreground">Project planning:</strong> Calculate sprint lengths, milestone intervals, and deadline buffers between any two dates.</li>
              <li><strong className="text-foreground">Legal and contracts:</strong> Many contracts specify notice periods (e.g. "30 days written notice"). Use this tool to find the exact calendar date that falls 30 or 90 days from today.</li>
              <li><strong className="text-foreground">Finance:</strong> Calculate bond maturity dates, invoice payment terms (Net 30, Net 60), and loan duration in days.</li>
              <li><strong className="text-foreground">HR and payroll:</strong> Calculate an employee's tenure, probation end date, or annual leave accrual periods.</li>
              <li><strong className="text-foreground">Travel:</strong> Find out how many days until your trip, or calculate a visa expiry date from entry.</li>
              <li><strong className="text-foreground">Health:</strong> Calculate gestational age, prescription durations, or days since a medical event.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4">How Days Between Dates Are Calculated</h2>
            <p className="text-muted-foreground leading-relaxed">
              This calculator counts both the start and end dates: the elapsed date difference plus one day. Weekdays are counted over that same inclusive range; Saturdays and Sundays are excluded, but public holidays are not. Leap years are handled, and calendar-date arithmetic is independent of daylight-saving changes. Calculations run in your browser; no dates are sent to a server.
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            Planning an event? <Link to="/countdown" className="text-primary hover:underline">Create a countdown to your date</Link> or <Link to="/holidays" className="text-primary hover:underline">check the US holiday calendar</Link>.
          </p>
        </div>
      </section>
      <FAQSection faqs={[
        { question: 'How many days are between two dates?', answer: 'Select a start and end date above. This date calculator counts both selected dates, so the same date counts as one day and January 1 to January 7 counts as seven days.' },
        { question: 'How do I calculate business days between dates?', answer: 'The business-days result counts Monday to Friday within the inclusive date range. Public holidays are not subtracted because they differ by country, state and employer.' },
        { question: 'Does the date calculator include leap years?', answer: 'Yes. Calendar arithmetic handles February 29 in leap years, so ranges crossing a leap day count it correctly.' },
        { question: 'How many weeks is 90 days?', answer: '90 days is 12 weeks and 6 days. Enter any start date and a date 90 days later to see the inclusive count, weeks and business days together.' },
      ]} title="Date Calculator — Frequently Asked Questions" />
      <ToolGuide id="date-calculator" />
    </main>
  );
}