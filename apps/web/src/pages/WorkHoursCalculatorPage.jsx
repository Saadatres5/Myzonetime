import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Briefcase, Clock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import ToolGuide from '@/components/ToolGuide.jsx';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import StructuredData from '@/components/StructuredData.jsx';

export default function WorkHoursCalculatorPage() {
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('17:00');
  const [breakMinutes, setBreakMinutes] = useState('60');
  
  const [workDays, setWorkDays] = useState({
    mon: true, tue: true, wed: true, thu: true, fri: true, sat: false, sun: false
  });

  const [results, setResults] = useState({ daily: 0, weekly: 0 });
  const activeDaysCount = Object.values(workDays).filter(Boolean).length;

  const daysList = [
    { id: 'mon', label: 'Monday' },
    { id: 'tue', label: 'Tuesday' },
    { id: 'wed', label: 'Wednesday' },
    { id: 'thu', label: 'Thursday' },
    { id: 'fri', label: 'Friday' },
    { id: 'sat', label: 'Saturday' },
    { id: 'sun', label: 'Sunday' },
  ];

  useEffect(() => {
    if (!startTime || !endTime) return;

    const [startH, startM] = startTime.split(':').map(Number);
    const [endH, endM] = endTime.split(':').map(Number);
    
    let startMinutes = startH * 60 + startM;
    let endMinutes = endH * 60 + endM;
    
    if (endMinutes < startMinutes) {
      endMinutes += 24 * 60;
    }

    const breakMins = parseInt(breakMinutes) || 0;
    let dailyMinutes = endMinutes - startMinutes - breakMins;
    
    if (dailyMinutes < 0) dailyMinutes = 0;

    const weeklyMinutes = dailyMinutes * activeDaysCount;

    setResults({
      daily: dailyMinutes / 60,
      weekly: weeklyMinutes / 60
    });
  }, [startTime, endTime, breakMinutes, activeDaysCount]);

  const handleDayToggle = (dayId) => {
    setWorkDays(prev => ({ ...prev, [dayId]: !prev[dayId] }));
  };

  const formatHours = (decimalHours) => {
    const h = Math.floor(decimalHours);
    const m = Math.round((decimalHours - h) * 60);
    return `${h}h ${m > 0 ? `${m}m` : ''}`;
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Work Hours Calculator",
    "description": "Calculate daily and weekly working hours."
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://myzonetime.com" },
      { "@type": "ListItem", "position": 2, "name": "Work Hours Calculator", "item": "https://myzonetime.com/work-hours-calculator" }
    ]
  };

  return (
    <main className="flex-1 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>Work Hours Calculator &amp; Timesheet</title>
        <meta name="description" content="Calculate work hours, clock-in time and breaks with this free timesheet calculator. Find daily and weekly working hours for payroll or billable time." />
        <meta property="og:title" content="Work Hours Calculator & Timesheet" />
        <meta property="og:description" content="Free work hours calculator: enter start and end times and breaks to get total hours worked, ideal for timesheets, payroll and billable hours." />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
        
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:site" content="@myzonetime" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Work Hours Calculator & Timesheet" />
        <meta name="twitter:description" content="Calculate daily and weekly working hours." />
        <meta name="twitter:image" content="https://myzonetime.com/og-image.png" />
      </Helmet>
      <CanonicalTag pathname="/work-hours-calculator" />
      <StructuredData schema={schema} breadcrumbSchema={breadcrumbSchema} />

      <div className="w-full max-w-3xl mx-auto space-y-12">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Work Hours Calculator</h1>
          <p className="text-muted-foreground">Calculate your daily and weekly working hours</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6 bg-card border border-border rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold flex items-center gap-2">
              <Clock className="w-4 h-4" /> Time Settings
            </h2>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="start-time">Start Time</Label>
                  <Input
                    id="start-time"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end-time">End Time</Label>
                  <Input
                    id="end-time"
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="break-time">Unpaid Break (minutes)</Label>
                <Input
                  id="break-time"
                  type="number"
                  min="0"
                  value={breakMinutes}
                  onChange={(e) => setBreakMinutes(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="space-y-6 bg-card border border-border rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> Work Days
            </h2>
            
            <div className="space-y-3">
              {daysList.map((day) => (
                <div key={day.id} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`day-${day.id}`} 
                    checked={workDays[day.id]}
                    onCheckedChange={() => handleDayToggle(day.id)}
                  />
                  <Label htmlFor={`day-${day.id}`} className="cursor-pointer font-normal">
                    {day.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-btn-primary text-primary-foreground rounded-2xl p-8 shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-center">
            <div className="space-y-2">
              <h3 className="text-sm font-medium uppercase tracking-wider opacity-80">Daily Hours</h3>
              <div className="text-4xl font-bold tabular-nums">{formatHours(results.daily)}</div>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-medium uppercase tracking-wider opacity-80">Weekly Hours ({activeDaysCount} {activeDaysCount === 1 ? 'day' : 'days'})</h3>
              <div className="text-4xl font-bold tabular-nums">{formatHours(results.weekly)}</div>
            </div>
          </div>
        </div>
      </div>

      <section className="py-14 border-t border-border/40">
        <div className="container max-w-3xl mx-auto px-4 space-y-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4">How the Work Hours Calculator Works</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Enter your daily start and end times, specify your break duration, and choose how many days per week you work. The calculator instantly computes your net daily working hours (excluding breaks), weekly totals, and monthly estimates. It's useful for freelancers tracking billable hours, employees verifying payslips, and employers setting shift schedules.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              All calculations happen in your browser — no data is stored or transmitted. You can adjust any input and the results update immediately without page reloads.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4">Understanding Work Hours by Country</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Standard full-time work hours vary significantly around the world. In the United States, 40 hours per week (8 hours × 5 days) is the standard. In France, the legal working week is 35 hours. Germany averages around 34–36 hours, while Japan — despite its cultural association with long hours — has a legal cap of 40 hours per week plus up to 45 hours of overtime per month.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              In the Gulf region (UAE, Saudi Arabia, Qatar), the legal maximum is 48 hours per week (8 hours per day, 6 days per week) for most workers in the private sector, reduced during Ramadan. Understanding these norms is important for international HR teams setting fair expectations across offices in different countries.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4">Calculating Overtime and Part-Time Hours</h2>
            <p className="text-muted-foreground leading-relaxed">
              Use this tool to calculate part-time schedules by adjusting the number of working days. For overtime calculation, enter your extended finish time and compare the result against your contracted hours to see how many extra hours you have worked. Freelancers can use the daily hours figure as a baseline for billing: multiply your daily hours by your hourly rate to get your day rate, or use the weekly figure to estimate monthly invoices.
            </p>
          </div>
        </div>
      </section>
        <section className="py-10 border-t border-border/40">
          <div className="container max-w-3xl mx-auto px-4 space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">Checking a schedule before you commit to it</h2>
            <p className="text-muted-foreground leading-relaxed">A work-hours total is only useful when the breaks, start time and finish time match the real shift. Enter the unpaid break separately from paid rest breaks, because deducting a paid break understates the hours worked, while forgetting an unpaid lunch overstates them. For overnight shifts, check that the finish time is treated as the next calendar day so the total does not come out negative or far too short.</p>
            <p className="text-muted-foreground leading-relaxed">Remote teams should also compare the weekly total with the contracted hours in each country, not just the daily figure. Public holidays, Ramadan schedules, part-time patterns and overtime rules can all change what a normal week looks like. Keeping the calculation visible makes it easier for a manager and an employee in different time zones to agree on the same number before payroll or invoicing.</p>
          </div>
        </section>
      <ToolGuide id="work-hours-calculator" />
    </main>
  );
}