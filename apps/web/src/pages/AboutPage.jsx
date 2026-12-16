/**
 * AboutPage.jsx — Route: /about
 * Critical E-E-A-T page. Establishes brand identity, expertise, and trust signals.
 */
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Globe2, Clock, Users, Zap, Shield, Heart, MapPin, ChevronRight } from 'lucide-react';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import { getPageLastModified } from '@/data/pageDates.js';
import { SUPPORTED_CITY_COUNT } from '@/data/cityCount.js';
import { INDEXABLE_PAIRS } from '@/seo/timeDiffPairs.js';

const BASE = 'https://myzonetime.com';

const TOOLS = [
  { name: 'World Clock', path: '/world-clock', desc: `Live time in ${SUPPORTED_CITY_COUNT} cities` },
  { name: 'Meeting Planner', path: '/meeting-planner', desc: 'Compare up to 10 cities with per-city work hours' },
  { name: 'AI Meeting Planner', path: '/ai-meeting-planner', desc: 'Natural language scheduling' },
  { name: 'Time Zone Converter', path: '/timezone-converter', desc: 'DST-aware conversion' },
  { name: 'Hijri Calendar', path: '/hijri-calendar', desc: 'Today’s Islamic date and Hijri era' },
  { name: 'Time Difference Calculator', path: '/time-difference-calculator', desc: 'Exact hours between cities' },
  { name: 'Work Hours Calculator', path: '/work-hours-calculator', desc: 'Overlap hours for remote teams' },
  { name: 'India Time', path: '/india-time', desc: 'Live IST clock & comparisons' },
];

const VALUES = [
  { icon: Zap, title: 'Fast & Free', desc: 'Tools are built to load fast and cost nothing. No signup, no subscription.' },
  { icon: Shield, title: 'Accurate', desc: 'We use IANA timezone data — the authoritative global standard — ensuring correct DST handling for every city.' },
  { icon: Globe2, title: 'Globally inclusive', desc: 'We build for every region, not just the West. The Gulf, South Asia, East Asia, and Africa are first-class citizens here.' },
  { icon: Heart, title: 'Privacy-first', desc: 'No accounts required. Advertising and analytics use consent-managed cookies where applicable; see our Privacy Policy.' },
];

export default function AboutPage() {
  const lastModified = getPageLastModified('/about');

  const webPageSchema = {
    '@type': 'WebPage',
    '@id': `${BASE}/about#webpage`,
    url: `${BASE}/about`,
    name: 'About MyZoneTime — Free Global Time Intelligence Platform',
    description: `MyZoneTime provides free world clocks, time-zone tools, meeting planners, and Hijri date information for ${SUPPORTED_CITY_COUNT} supported cities worldwide.`,
    isPartOf: { '@id': `${BASE}/#website` },
    publisher: { '@id': `${BASE}/#organization` },
    about: { '@id': `${BASE}/#organization` },
    dateModified: lastModified,
    inLanguage: 'en',
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${BASE}/about` },
      ],
    },
  };

  return (
    <>
      <CanonicalTag pathname="/about" />
      <Helmet>
        <title>About MyZoneTime — Free World Clock Tools</title>
        <meta name="description" content={`Learn about MyZoneTime and its founder: free world clock, time-zone converter, meeting planner and Hijri tools for ${SUPPORTED_CITY_COUNT} supported cities.`} />
        <meta property="og:title" content="About MyZoneTime — Free Global Time Intelligence Platform" />
        <meta property="og:description" content={`Free world clocks, time-zone tools, meeting planners, and Hijri date information for ${SUPPORTED_CITY_COUNT} supported cities.`} />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
      </Helmet>
      <StructuredData schemas={[webPageSchema]} />

      <main id="main-content" className="min-h-screen bg-background">

        {/* Hero */}
        <section className="relative py-16 md:py-24 border-b border-border/40 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[60vw] max-w-3xl bg-primary/15 rounded-full blur-[80px] opacity-40" />
          </div>
          <div className="container max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/15 border border-primary/25 text-sm font-medium text-primary mb-6">
              <MapPin className="w-4 h-4" /> Made in the UAE · Used Worldwide
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-5">
              About MyZoneTime
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              MyZoneTime has been operating since 2025, building free, fast, accurate time zone tools for global teams, travellers, and businesses worldwide — with special focus on the Gulf, South Asia, and Muslim communities.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16 border-b border-border/40">
          <div className="container max-w-3xl mx-auto px-4 sm:px-6 space-y-5 text-muted-foreground">
            <h2 className="text-2xl font-bold text-foreground">Our mission</h2>
            <p>
              Time zone confusion costs global teams real productivity every week. Someone shows up to a call an hour early. A deadline gets missed because of a DST transition nobody noticed. A meeting between Dubai and New York gets scheduled at 2 AM for one side because nobody checked the overlap.
            </p>
            <p>
              MyZoneTime exists to solve these problems — for free, for everyone, without requiring an account or a subscription. We built the tools we personally needed when coordinating across the Gulf, UK, and India, and we made them public.
            </p>
            <p>
              We are particularly focused on serving the Middle East and Gulf market, which is often underserved by Western-centric time zone tools. Abu Dhabi and Dubai are first-class cities in our platform — not afterthoughts. Our Hijri calendar is built for the Muslim world, not bolted on.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-muted/10 border-b border-border/40">
          <div className="container max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl font-bold mb-8">What we stand for</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {VALUES.map(v => {
                const Icon = v.icon;
                return (
                  <div key={v.title} className="premium-card p-5 flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold mb-1">{v.title}</div>
                      <div className="text-sm text-muted-foreground">{v.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Tools */}
        <section className="py-16 border-b border-border/40">
          <div className="container max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl font-bold mb-2">Our tools</h2>
            <p className="text-muted-foreground mb-8">All free. No account. No limits.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TOOLS.map(t => (
                <Link key={t.path} to={t.path} className="premium-card p-4 flex items-center justify-between group hover:border-primary/40 transition-colors">
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{t.desc}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-muted/10 border-b border-border/40">
          <div className="container max-w-4xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              {[
                { value: String(SUPPORTED_CITY_COUNT), label: 'Cities covered' },
                { value: '13', label: 'Hub city pages' },
                { value: String(INDEXABLE_PAIRS.size), label: 'City pair comparisons' },
                { value: '100%', label: 'Free, always' },
              ].map(s => (
                <div key={s.label} className="premium-card p-5">
                  <div className="text-3xl font-bold text-primary mb-1">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founder */}
        <section id="founder" className="py-16 bg-muted/10 border-b border-border/40">
          <div className="container max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl font-bold mb-6">About the Founder</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                <strong className="text-foreground">Saadat Ali</strong> is the founder and editor of MyZoneTime. Based in the United Arab Emirates, Saadat has over a decade of experience in accounting, business operations, administration, and coordinating people and activities across multiple locations and time zones.
              </p>
              <p>
                The idea for MyZoneTime came from daily experience coordinating work across the Gulf, UK, and India — dealing with the same time zone confusion that remote teams worldwide face. Existing tools either required accounts, charged subscription fees, or treated Gulf and South Asian cities as afterthoughts. MyZoneTime was built to be free, fast, accurate, and genuinely global — with first-class support for the cities and regions that Western-centric tools often overlook.
              </p>
              <p>
                Saadat personally maintains the time zone data and editorial content on MyZoneTime, ensuring accuracy through the IANA Time Zone Database and regular reviews of DST rule changes worldwide.
              </p>
            </div>
          </div>
        </section>

        {/* Methodology */}
        <section id="methodology" className="py-16 border-b border-border/40">
          <div className="container max-w-3xl mx-auto px-4 sm:px-6 space-y-5 text-muted-foreground">
            <h2 className="text-2xl font-bold text-foreground">Our Methodology</h2>
            <p>
              All time zone data on MyZoneTime follows the <strong className="text-foreground">IANA Time Zone Database</strong> — the authoritative standard used by operating systems, browsers, and programming languages worldwide. Offsets and differences are calculated for the selected date rather than assumed fixed. Live clocks are calculated from your device clock with IANA offset and DST rules applied, so if your device clock is wrong, displayed times will be too.
            </p>
            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-foreground mb-1">How we calculate time differences</h3>
                <p>
                  For any pair of cities, we calculate the UTC offset difference at the exact date and time in question. For annual range displays (e.g., "3 or 4 hours depending on season"), we sample the offset difference weekly throughout the year to capture DST transition weeks accurately — including the brief periods when US and European cities change clocks on different dates and the gap temporarily shifts by one hour.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Daylight Saving Time handling</h3>
                <p>
                  DST status is determined programmatically by comparing a zone's UTC offset in January versus July. If they differ, the zone observes DST. Current DST status (e.g., GMT vs BST, EST vs EDT) is calculated from the IANA database for the specific date being viewed, ensuring accuracy around transition days.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Hijri calendar</h3>
                <p>
                  The Hijri date shown on MyZoneTime is calculated with the Umm al-Qura calendar. Local moon sighting may differ by one day, so religious observances should follow the relevant local authority.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Data updates</h3>
                <p>
                  We monitor IANA database releases and incorporate updates when countries change their DST rules or UTC offsets. Historical exceptions (such as Samoa's 2011 dateline jump or Turkey's 2016 permanent DST adoption) are preserved in the database, ensuring accuracy for past dates as well as future scheduling.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16">
          <div className="container max-w-2xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-2xl font-bold mb-3">Get in touch</h2>
            <p className="text-muted-foreground mb-6">
              Questions, suggestions, or feedback? We'd love to hear from you.
            </p>
            <Link to="/contact-us" className="inline-flex items-center gap-2 bg-btn-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:brightness-110 transition-colors">
              Contact Us <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <section className="py-16 border-t border-border/40">
          <div className="container max-w-3xl mx-auto px-4 space-y-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">Why Time Zone Tools Matter</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                As remote work, international trade, and global communication continue to grow, the ability to quickly and accurately work across time zones has become an essential skill. Scheduling errors caused by time zone confusion cost businesses millions of hours each year — missed calls, late deliveries, and rescheduled meetings all stem from the deceptively simple question: "What time is it there?"
              </p>
              <p className="text-muted-foreground leading-relaxed">
                MyZoneTime was built to eliminate that uncertainty. We provide the tools that make it easy for anyone — whether a freelancer, a corporate team, or a traveller — to understand time across borders instantly and without confusion.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">Built for the Gulf Region and Global Teams</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                While MyZoneTime serves users worldwide, we pay particular attention to the needs of users in the Gulf Cooperation Council (GCC) region — the UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, and Oman. This region has a unique time zone landscape: no daylight saving time, a historically Friday-Saturday weekend (now shifting to Saturday-Sunday in many private sector companies), and close business ties with both Asian and European markets simultaneously.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We also include the Hijri Islamic calendar alongside the Gregorian calendar, recognising that for hundreds of millions of people, Hijri dates are as important as Gregorian ones for religious observance, legal documents, and cultural events.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">Our Commitment to Accuracy</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                All time data on MyZoneTime uses the IANA Time Zone Database — the same standard used by operating systems, browsers, and most programming languages worldwide. This ensures our clocks and conversions are accurate for every city, including correct handling of daylight saving transitions, historical rule changes, and unusual offsets like Nepal's UTC+5:45.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We update our tools continuously to reflect policy changes — when a country changes its DST rules or UTC offset (as Samoa did in 2011 and Turkey did in 2016), we ensure our platform reflects the new reality as quickly as possible.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">Free, Forever</h2>
              <p className="text-muted-foreground leading-relaxed">
                Every tool on MyZoneTime is free to use. There are no paywalls, no account requirements, and no feature tiers. We believe that access to accurate time information is a basic utility, not a premium feature. We sustain the platform through non-intrusive advertising so that all core tools remain permanently accessible to everyone, everywhere.
              </p>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
