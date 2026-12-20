/**
 * PageContentEnricher
 * Adds rich, unique, AdSense-quality editorial content to any page.
 * Used by DynamicCityPage, TimeDifferencePairPage, DynamicTimezonePage,
 * and any tool page that needs supplementary depth.
 *
 * Props:
 *   variant: 'city' | 'timeDiff' | 'timezone' | 'tool'
 *   data: object of page-specific values (city names, offsets, etc.)
 */

import React from 'react';
import { Link } from 'react-router-dom';
import {
  Globe, Clock, CalendarCheck, Users, Lightbulb,
  ArrowRight, BookOpen, Wifi, MapPin, Shield
} from 'lucide-react';
import { getZoneFacts, getZoneGapRange, formatDuration } from '@/lib/zoneFacts.js';

// ─── helpers ───────────────────────────────────────────────────────────────

function toTitleCase(str = '') {
  return str.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

// ─── City enricher ─────────────────────────────────────────────────────────

function CityContent({ cityName, timezone, utcOffset, country }) {
  const name = cityName || 'this city';
  const tz   = timezone || '';
  const facts = tz ? getZoneFacts(tz) : null;
  const currentOffset = facts?.currentLabel || utcOffset;
  const workWeek = country === 'United Arab Emirates'
    ? 'The UAE workweek is Monday–Friday, with Friday treated as a half-day for federal employees since 2022.'
    : country === 'Saudi Arabia' || country === 'Iraq'
      ? 'The workweek is Sunday–Thursday.'
      : 'The local workweek varies by employer and country.';

  return (
    <div className="space-y-12 py-10">

      {/* ── What is UTC offset ── */}
      <section className="prose prose-sm max-w-none">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          {name} Time Zone — {tz}
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          {name} uses the <strong className="text-foreground">{tz}</strong> time zone
          {currentOffset ? `, currently at ${currentOffset} from Coordinated Universal Time (UTC)` : ''}.
          All times on this page are sourced from the IANA Time Zone Database — the same standard used by
          every major operating system, browser, and programming language — so you can rely on them for
          scheduling, development, and travel planning.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-4">
          {facts?.observesDst ? (
            <>
              {name} observes daylight saving time (DST), so its UTC offset changes during the year and
              the gap to cities that do not observe DST — or that switch on different dates — changes with
              it. The US changes clocks in March and November, while most of Europe changes in March and
              October, so always convert for the specific date rather than assuming today's difference.
            </>
          ) : (
            <>
              {name} does not observe daylight saving time, so its UTC offset stays the same all year.
              When the gap to another city changes seasonally, that change comes entirely from the other
              city's DST rules — the US changes clocks in March and November, and most of Europe in March
              and October.
            </>
          )}
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Use the tools on this page to convert {name} time to any other city, find the best meeting
          window for your team, or check the exact hours of overlap for business collaboration. All tools
          are free, require no account, and update in real time.
        </p>
      </section>

      {/* ── DST explainer card ── */}
      <section className="rounded-2xl border border-border/50 bg-card/40 p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Clock className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-lg font-bold">Understanding UTC Offsets and DST</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
          <div>
            <p className="font-semibold text-foreground mb-1">What is a UTC offset?</p>
            <p className="leading-relaxed">
              UTC (Coordinated Universal Time) is the world's primary time standard.
              A UTC offset — like UTC+4 or UTC−5 — tells you how many hours ahead or
              behind a location is relative to UTC. For example, UTC+4 means local time
              is 4 hours ahead of UTC.
            </p>
          </div>
          <div>
            <p className="font-semibold text-foreground mb-1">How does DST affect scheduling?</p>
            <p className="leading-relaxed">
              When a city moves to summer time (DST), its UTC offset increases by 1 hour.
              This means its gap with cities that don't observe DST — or that switch on a
              different date — changes. Always use a DST-aware tool like MyZoneTime to
              verify the exact current difference rather than relying on a static offset.
            </p>
          </div>
        </div>
      </section>

      {/* ── Remote work tips ── */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Scheduling Tips for Working with {name}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: CalendarCheck,
              title: 'Anchor to business hours',
              body: `Work hours vary by employer and country. MyZoneTime uses 9 AM–5 PM as the default; set each location's actual hours in the Meeting Planner and aim for the centre of the overlap with ${name}.`
            },
            {
              icon: Lightbulb,
              title: 'Account for cultural working weeks',
              body: workWeek
            },
            {
              icon: Users,
              title: 'Use the Meeting Planner',
              body: 'For teams spanning 3 or more cities, the colour-coded meeting grid on our Meeting Planner page instantly shows shared green windows — no manual arithmetic needed.'
            }
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-xl border border-border/50 bg-card/40 p-5 space-y-2">
              <div className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-primary" />
                <p className="font-semibold text-sm">{title}</p>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Internal links ── */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">More Time Zone Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { to: '/meeting-planner', icon: Users, label: 'Meeting Planner', desc: `Find the best meeting window between ${name} and your team` },
            { to: '/timezone-converter', icon: Globe, label: 'Time Zone Converter', desc: `Convert ${name} time to any city in the world` },
            { to: '/time-difference-calculator', icon: Clock, label: 'Time Difference Calculator', desc: `See the exact hours difference between ${name} and another city` },
            { to: '/world-clock', icon: MapPin, label: 'World Clock', desc: `Compare ${name} with other city clocks on the live world clock` },
          ].map(({ to, icon: Icon, label, desc }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-4 px-4 py-4 rounded-xl bg-card border border-border/50 hover:border-primary/40 hover:bg-primary/5 transition-colors group"
            >
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm group-hover:text-primary transition-colors">{label}</p>
                <p className="text-xs text-muted-foreground truncate">{desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary ml-auto shrink-0 transition-colors" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

// ─── Time Difference enricher ───────────────────────────────────────────────

function TimeDiffContent({ city1Name, city2Name, city1Country, city2Country, city1Tz, city2Tz }) {
  const c1 = city1Name || 'City 1';
  const c2 = city2Name || 'City 2';
  const facts = city1Tz && city2Tz
    ? [getZoneFacts(city1Tz), getZoneFacts(city2Tz)]
    : null;
  const hasDst = facts?.some(fact => fact.observesDst);
  // Both zones can observe DST yet move on the same schedule (e.g.
  // London–Lisbon, Paris–Rome): the gap then never changes, so the
  // generic "DST changes this number" copy would contradict the FAQ.
  const gapRange = city1Tz && city2Tz ? getZoneGapRange(city1Tz, city2Tz) : [];
  const gapIsConstant = gapRange.length === 1;
  const constantGapSentence = gapIsConstant
    ? (gapRange[0] === 0
        ? `${c1} and ${c2} have the same local time year-round.`
        : `${c1} is ${formatDuration(gapRange[0])} ${gapRange[0] > 0 ? 'ahead of' : 'behind'} ${c2} year-round.`)
    : '';
  const bothObserveDst = facts?.every(fact => fact.observesDst);
  const isUsEuropePair = city1Tz && city2Tz && (
    (city1Tz.startsWith('America/') && city2Tz.startsWith('Europe/')) ||
    (city1Tz.startsWith('Europe/') && city2Tz.startsWith('America/'))
  );

  return (
    <div className="space-y-12 py-10">

      {/* ── Editorial intro ── */}
      <section className="prose prose-sm max-w-none space-y-4">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          Comparing the Time Zones in {c1} and {c2}
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          The time difference between {c1}{city1Country ? ` (${city1Country})` : ''} and{' '}
          {c2}{city2Country ? ` (${city2Country})` : ''} is determined by their respective UTC offsets
          and whether either city is currently observing daylight saving time. The live difference shown
          at the top of this page updates automatically — it always reflects the actual current offset,
          not a static figure that becomes wrong when DST transitions occur.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          {city1Tz && city2Tz ? (
            <>{c1} uses the <strong className="text-foreground">{city1Tz}</strong> time zone and{' '}
            {c2} uses <strong className="text-foreground">{city2Tz}</strong>. </>
          ) : null}
          When the time difference between two cities is less than 6 hours, there is usually a meaningful
          window of overlapping business hours. When the difference exceeds 8 hours, teams typically need
          to accept that one side will be at the edge of — or outside — their normal working day.
        </p>
      </section>

      {hasDst && (
        <section className="rounded-2xl border border-border/50 bg-card/40 p-6 space-y-4">
          <h2 className="text-lg font-bold">
            {gapIsConstant ? 'Daylight Saving and This Number' : 'Why DST Changes This Number'}
          </h2>
          <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            {gapIsConstant && bothObserveDst ? (
              <p>
                {c1} and {c2} both observe daylight saving time on the same schedule, so their clocks
                move together and the gap does not change during the year.{' '}
                {constantGapSentence}
              </p>
            ) : (
              <p>
                The time difference between {c1} and {c2} can change when either zone enters or leaves daylight saving time.
                The exact range is calculated from the IANA rules for the selected zones rather than assumed from a fixed offset.
              </p>
            )}
          {isUsEuropePair && (
          <p>
            Even within DST-observing regions, transitions happen on different dates: the United States and
            Canada switch clocks on the second Sunday in March and first Sunday in November, while most of
            Europe switches on the last Sunday in March and the last Sunday in October. For the roughly two
            weeks between these dates, time differences between US and European cities are 1 hour different
            from their usual values.
          </p>
          )}
          <p>
            To check the exact time difference between {c1} and {c2} on a specific future date — especially
            around a DST transition — use the{' '}
            <Link to="/timezone-converter" className="text-primary hover:underline">Time Zone Converter</Link>{' '}
            with the date selector, or the{' '}
            <Link to="/meeting-planner" className="text-primary hover:underline">Meeting Planner</Link>{' '}
            which shows the grid for any date you choose.
          </p>
          </div>
        </section>
      )}

      {/* ── Practical scheduling guide ── */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">How to Schedule Meetings Between {c1} and {c2}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: 'Step 1 — Find the overlap',
              body: `Use the Meeting Planner to enter ${c1} and ${c2}. The green cells in the grid show hours where both cities are within 9 AM–5 PM. If no green exists, look for yellow cells showing early-morning or early-evening windows.`
            },
            {
              title: 'Step 2 — Check the date',
              body: `If your meeting is weeks away, select that specific date in the planner to account for any DST changes between now and then. A meeting window that works today may shift by an hour after a DST transition.`
            },
            {
              title: 'Step 3 — Rotate the burden',
              body: `When the time difference makes a comfortable overlap impossible, rotate who takes the early or late call. Distributing the inconvenience fairly across the team reduces friction and resentment over time.`
            },
            {
              title: 'Step 4 — Use async when possible',
              body: `For time differences over 8 hours, consider async communication (recorded video updates, shared documents, Loom) for routine updates, saving live calls for decisions that truly require real-time discussion.`
            }
          ].map(({ title, body }) => (
            <div key={title} className="rounded-xl border border-border/50 bg-card/40 p-5 space-y-2">
              <p className="font-semibold text-sm">{title}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Tool links ── */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Related Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { to: '/meeting-planner', icon: CalendarCheck, label: `${c1} & ${c2} Meeting Planner`, desc: 'Colour-coded business hours grid for any date' },
            { to: '/timezone-converter', icon: Globe, label: 'Time Zone Converter', desc: 'Convert any specific time between the two cities' },
            { to: '/time-difference-calculator', icon: Clock, label: 'Time Difference Calculator', desc: 'Compare any two cities with DST-aware offset' },
            { to: '/world-clock', icon: MapPin, label: 'World Clock', desc: `Track ${c1} and ${c2} alongside other cities` },
          ].map(({ to, icon: Icon, label, desc }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-4 px-4 py-4 rounded-xl bg-card border border-border/50 hover:border-primary/40 hover:bg-primary/5 transition-colors group"
            >
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm group-hover:text-primary transition-colors">{label}</p>
                <p className="text-xs text-muted-foreground truncate">{desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary ml-auto shrink-0 transition-colors" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

// ─── Timezone enricher ─────────────────────────────────────────────────────

function TimezoneContent({ abbr, fullName, utcOffset, countries }) {
  const tz = abbr || 'this time zone';
  const list = Array.isArray(countries) ? countries : [];

  return (
    <div className="space-y-12 py-10">
      <section className="prose prose-sm max-w-none">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          About {fullName || tz} ({tz})
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          {tz}{utcOffset ? ` (${utcOffset})` : ''} is a standard time zone designation used by
          {list.length > 0 ? ` ${list.slice(0, 3).join(', ')}${list.length > 3 ? `, and ${list.length - 3} other countries` : ''}` : ' multiple countries'}.
          Time zone abbreviations like {tz} refer to a specific UTC offset rather than a geographic region —
          multiple time zones around the world may share the same offset while using different local names.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-4">
          When scheduling internationally, it is more reliable to refer to a city name or IANA time zone
          identifier (like <code className="text-xs bg-muted px-1.5 py-0.5 rounded">America/New_York</code> or{' '}
          <code className="text-xs bg-muted px-1.5 py-0.5 rounded">Asia/Dubai</code>) than to a short
          abbreviation, since abbreviations are not globally standardised and can be ambiguous — for example,
          CST refers to both Central Standard Time (UTC−6) in North America and China Standard Time (UTC+8).
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Use the conversion table on this page to see what any UTC hour maps to in {tz}, and use the tools
          below to convert between {tz} and any other time zone or city in real time.
        </p>
      </section>

      <section className="rounded-2xl border border-border/50 bg-card/40 p-6 space-y-3">
        <h2 className="text-lg font-bold">UTC Offset vs IANA Time Zone: What's the Difference?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
          <div>
            <p className="font-semibold text-foreground mb-1">UTC Offset</p>
            <p className="leading-relaxed">
              A UTC offset like UTC+4 or UTC−5 is a simple number expressing how many hours and minutes
              a location is ahead of or behind Coordinated Universal Time. It is fixed and does not carry
              any information about DST rules or transitions.
            </p>
          </div>
          <div>
            <p className="font-semibold text-foreground mb-1">IANA Time Zone</p>
            <p className="leading-relaxed">
              An IANA identifier like <code className="text-xs bg-muted px-1 py-0.5 rounded">Europe/London</code> or{' '}
              <code className="text-xs bg-muted px-1 py-0.5 rounded">Asia/Tokyo</code> is a database entry
              that includes the full history of UTC offset changes, DST rules, and historical exceptions for
              that location. IANA identifiers should always be preferred in software and scheduling systems.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Convert {tz} Time</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { to: '/timezone-converter', icon: Globe, label: `${tz} Time Zone Converter`, desc: `Convert ${tz} to any city worldwide` },
            { to: '/meeting-planner', icon: Users, label: 'Meeting Planner', desc: `Schedule meetings across ${tz} and other zones` },
            { to: '/world-clock', icon: MapPin, label: 'World Clock', desc: 'Compare live times across all time zones' },
            { to: '/time-difference-calculator', icon: Clock, label: 'Time Difference Calculator', desc: `See ${tz} offset vs any other city` },
          ].map(({ to, icon: Icon, label, desc }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-4 px-4 py-4 rounded-xl bg-card border border-border/50 hover:border-primary/40 hover:bg-primary/5 transition-colors group"
            >
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm group-hover:text-primary transition-colors">{label}</p>
                <p className="text-xs text-muted-foreground truncate">{desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary ml-auto shrink-0 transition-colors" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

// ─── Tool enricher (homepage / tool pages) ─────────────────────────────────

function ToolContent({ toolName, description }) {
  return (
    <div className="space-y-10 py-10">
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            icon: Shield,
            title: 'IANA-based calculations',
            body: 'Powered by the IANA Time Zone Database — the same standard used by your operating system, browser, and major programming languages. DST transitions are handled from the selected date.'
          },
          {
            icon: Wifi,
            title: 'No account needed',
            body: 'All MyZoneTime tools are completely free to use with no signup, no login, and no personal information required. Open the tool and start working immediately.'
          },
          {
            icon: BookOpen,
            title: 'Trusted globally',
            body: 'Used by remote teams, international businesses, travellers, developers, and students across 150+ countries to coordinate across time zones every day.'
          }
        ].map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-xl border border-border/50 bg-card/40 p-5 space-y-2">
            <div className="flex items-center gap-2">
              <Icon className="w-4 h-4 text-primary" />
              <p className="font-semibold text-sm">{title}</p>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

// ─── Main export ────────────────────────────────────────────────────────────

export default function PageContentEnricher({ variant = 'tool', data = {} }) {
  if (variant === 'city') {
    return <CityContent {...data} />;
  }
  if (variant === 'timeDiff') {
    return <TimeDiffContent {...data} />;
  }
  if (variant === 'timezone') {
    return <TimezoneContent {...data} />;
  }
  return <ToolContent {...data} />;
}
