import PrivacySettingsButton from './PrivacySettingsButton.jsx';
import { BUSINESS } from '../data/businessInfo.js';
import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Globe, ArrowRightLeft, Calendar, Timer, Moon, Mail, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const toolLinks = [
    { to: '/world-clock',               label: 'World Clock · Exact Time' },
    { to: '/timezone-converter',        label: 'Time Zone Converter' },
    { to: '/meeting-planner',           label: 'Meeting Planner' },
    { to: '/ai-meeting-planner',        label: 'AI Meeting Planner' },
    { to: '/global-meeting-overlap-index', label: 'Meeting Overlap Index' },
    { to: '/time-difference-calculator',label: 'Time Difference Calculator' },
    { to: '/time-calculator',           label: 'Time Calculator' },
    { to: '/india-time',                label: 'India Time' },
    { to: '/hijri-calendar',            label: 'Hijri Calendar' },
    { to: '/daylight-saving-time',      label: 'Daylight Saving Dates' },
    { to: '/work-hours-calculator',     label: 'Work Hours Calculator' },
    { to: '/date-calculator',           label: 'Date Calculator' },
    { to: '/sunrise-sunset',            label: 'Sunrise & Sunset' },
    { to: '/prayer-times',              label: 'Prayer Times' },
    { to: '/time-management-tips',      label: 'Time Management Tips' },
    { to: '/windows-time-settings',     label: 'Windows Time Settings' },
    { to: '/what-time-zone-am-i-in',   label: 'What Time Zone Am I In?' },
  ];

  const cityLinks = [
    { to: '/dubai',       label: 'Dubai Time' },
    { to: '/london',      label: 'London Time' },
    { to: '/new-york',    label: 'New York Time' },
    { to: '/us/eastern-time', label: 'Eastern Time (ET) Now' },
    { to: '/us/central-time', label: 'Central Time (CT) Now' },
    { to: '/us/pacific-time', label: 'Pacific Time (PT) Now' },
    { to: '/us/mountain-time', label: 'Mountain Time (MT) Now' },
    { to: '/florida-time', label: 'Florida Time Now' },
    { to: '/tokyo',       label: 'Tokyo Time' },
    { to: '/seoul',       label: 'Seoul Time' },
    { to: '/miami',       label: 'Miami Time' },
    { to: '/san-jose',    label: 'Costa Rica Time' },
    { to: '/singapore',   label: 'Singapore Time' },
    { to: '/sydney',      label: 'Sydney Time' },
    { to: '/riyadh',      label: 'Riyadh Time' },
    { to: '/abu-dhabi',   label: 'Abu Dhabi Time' },
    { to: '/istanbul',    label: 'Istanbul Time' },
    { to: '/paris',       label: 'Paris Time' },
    { to: '/bangkok',     label: 'Bangkok Time' },
    { to: '/kuala-lumpur',label: 'Kuala Lumpur Time' },
  ];

  const timeDiffLinks = [
    { to: '/time-difference/new-york-and-london',   label: 'New York ↔ London time difference' },
    { to: '/time-difference/london-and-dubai',      label: 'London ↔ Dubai time difference' },
    { to: '/time-difference/new-york-and-dubai',    label: 'New York ↔ Dubai time difference' },
    { to: '/time-difference/london-and-singapore',  label: 'London ↔ Singapore time difference' },
    { to: '/time-difference/london-and-sydney',     label: 'London ↔ Sydney time difference' },
    { to: '/time-difference/london-and-riyadh',     label: 'London ↔ Riyadh time difference' },
  ];

  return (
    <footer
      className="relative w-full border-t border-border bg-background"
      aria-label="Site footer"
    >
      {/* Top gradient accent */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" aria-hidden="true" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* ── Brand + Description ── */}
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr] lg:grid-cols-[1.8fr_1fr_1fr_1fr] mb-12">

          <div>
            <Link to="/" className="flex items-center gap-3 mb-5 group w-fit" aria-label="MyZoneTime home">
              <img src="/logo-mark.svg" alt="MyZoneTime logo" title="MyZoneTime" width="44" height="44" loading="lazy" className="h-11 w-11 rounded-2xl shadow-lg shadow-primary/20" />
              <div>
                <p className="text-lg font-semibold tracking-tight text-foreground">MyZoneTime</p>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Global time intelligence</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground max-w-sm">
              Free world clock and time zone tools for global teams. Convert time zones, plan
              meetings, check the Hijri calendar, and explore live clocks for cities worldwide — all at no cost.
            </p>
            <div className="mt-5 flex items-center gap-3 text-xs text-muted-foreground">
              <Link to="/contact-us" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Mail className="w-3.5 h-3.5" aria-hidden="true" /> Contact Us
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/timezone" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" /> All Timezones
              </Link>
            </div>
            {/* Social media links */}
            <div className="mt-5 flex items-center gap-4">
              <a href="https://www.facebook.com/myzonetime" target="_blank" rel="noopener noreferrer" aria-label="MyZoneTime on Facebook" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href="https://www.instagram.com/myzonetime" target="_blank" rel="noopener noreferrer" aria-label="MyZoneTime on Instagram" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* ── Tools ── */}
          <nav aria-label="Tool pages">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground mb-4">Tools</p>
            <ul className="space-y-2.5 text-sm">
              {toolLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-foreground/80 hover:text-primary transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ── City Pages ── */}
          <nav aria-label="City time pages">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground mb-4">City & US Time Clocks</p>
            <ul className="space-y-2.5 text-sm">
              {cityLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-foreground/80 hover:text-primary transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ── Time Differences ── */}
          <nav aria-label="Time difference pages">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground mb-4">Time Differences</p>
            <ul className="space-y-2.5 text-sm">
              {timeDiffLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-foreground/80 hover:text-primary transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/time-difference-calculator" className="text-primary hover:underline text-sm">
                  Compare any two cities →
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* ── Bottom bar ── */}
        <div className="border-t border-border/50 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div>
            <p>© {currentYear} MyZoneTime. All rights reserved.</p>
            <p className="mt-1">
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-primary transition-colors">{BUSINESS.email}</a>
              {' · '}
              <a href={`tel:${BUSINESS.telephone}`} className="hover:text-primary transition-colors">{BUSINESS.telephone}</a>
            </p>
          </div>
          <a
            href="https://queststack.io/"
            title="Featured on QuestStack"
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center"
          >
            <img
              src="https://queststack.io/badge/queststack-ember.svg"
              alt="Featured on QuestStack"
              title="Featured on QuestStack"
              width="226"
              height="57"
              loading="lazy"
              className="h-auto w-[226px]"
            />
          </a>
          <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2" aria-label="Language">
            <span className="text-xs uppercase tracking-[0.18em]">Language</span>
            <Link to="/" lang="en" className="hover:text-primary transition-colors">English</Link>
            <Link to="/ar" lang="ar" className="hover:text-primary transition-colors">العربية</Link>
            <Link to="/es" lang="es" className="hover:text-primary transition-colors">Español</Link>
            <Link to="/hi" lang="hi" className="hover:text-primary transition-colors">हिन्दी</Link>
          </nav>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2" aria-label="Legal links">
            <Link to="/about"             className="hover:text-primary transition-colors">About</Link>
            <Link to="/about#methodology" className="hover:text-primary transition-colors">Methodology</Link>
            <Link to="/privacy-policy"  className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</Link>
            <PrivacySettingsButton className="hover:text-primary transition-colors" />
            <Link to="/contact-us"      className="hover:text-primary transition-colors">Contact</Link>
            <Link to="/world-clock-widget" className="hover:text-primary transition-colors">Embed Widget</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
