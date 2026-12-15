import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, Globe, CalendarClock, Clock3 } from 'lucide-react';

const highImpressionPages = [
  {
    to: '/time-calculator',
    label: 'Time Calculator',
    description: 'Add, subtract, and calculate time durations',
    icon: Calculator,
  },
  {
    to: '/timezone-converter',
    label: 'Time Zone Converter',
    description: 'Convert local time between cities',
    icon: Clock3,
  },
  {
    to: '/meeting-planner',
    label: 'International Meeting Planner',
    description: 'Find meeting times across time zones',
    icon: CalendarClock,
  },
  {
    to: '/world-clock',
    label: 'World Clock',
    description: 'Compare live time around the world',
    icon: Globe,
  },
  {
    to: '/india-time',
    label: 'India Time Now',
    description: 'Check the current time in India',
    icon: Clock3,
  },
];

export default function HighImpressionLinks() {
  return (
    <nav
      aria-label="Popular time tools"
      className="border-t border-border/60 bg-muted/20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          Popular time tools
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {highImpressionPages.map(({ to, label, description, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="group flex items-center gap-3 rounded-2xl border border-border/70 bg-card p-4 transition-colors hover:border-primary/40 hover:bg-primary/5"
            >
              <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-foreground">{label}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{description}</span>
              </span>
              <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
