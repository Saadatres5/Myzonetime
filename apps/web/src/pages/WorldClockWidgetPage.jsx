/**
 * WorldClockWidgetPage.jsx
 *
 * Fix applied:
 *  - og:title was "World Clock Widget | MyZoneTime" (duplicate of old title pattern)
 *  - Now matches server.js SSR title exactly: "Free World Clock Widget — Embed on Any Website | MyZoneTime"
 *  - twitter:title synced too
 *  - Removed redundant og:title / twitter:title that conflicted with SSR injection
 */

import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Code, Copy, CheckCircle2, Globe2 } from 'lucide-react';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import { useLocalTime } from '@/hooks/useLocalTime.js';
import { Button } from '@/components/ui/button';

function WidgetCityRow({ name, timezone }) {
  const { time, formatTime } = useLocalTime(timezone);
  return (
    <div className="flex items-center justify-between py-3 border-b border-border/40 last:border-0">
      <span className="font-medium text-foreground">{name}</span>
      <span className="font-mono-time font-bold text-primary">
        {formatTime(time, timezone, false, true)}
      </span>
    </div>
  );
}

export default function WorldClockWidgetPage() {
  const [copied, setCopied] = useState(false);

  const embedCode = `<iframe src="https://myzonetime.com/embed/world-clock" width="100%" height="400" frameborder="0" style="border:1px solid #1e293b;border-radius:12px;" title="World Clock — MyZoneTime"></iframe>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // SSR injects the authoritative JSON-LD from server.js; this is a client fallback.
  const schema = {
    '@type': 'WebPage',
    name: 'World Clock Widget — Free Embeddable Clock',
    url: 'https://myzonetime.com/world-clock-widget',
    description: 'Free embeddable world clock widget for any website. Copy-paste HTML iframe. Shows live time for multiple cities.',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',               item: 'https://myzonetime.com/' },
      { '@type': 'ListItem', position: 2, name: 'World Clock Widget', item: 'https://myzonetime.com/world-clock-widget' },
    ],
  };

  return (
    <main id="main-content" className="flex-1 w-full bg-background text-foreground">
      {/*
        These Helmet tags are client-side fallbacks only.
        The server.js SSR injection takes precedence for Googlebot/AI crawlers.
        Title here MUST match server.js routeMeta['/world-clock-widget'].title exactly.
      */}
      <Helmet>
        <title>Embed a World Clock Widget Free on Your Website</title>
        <meta name="description" content="Free embeddable world clock for your site. Show live time for multiple cities with a simple copy-paste snippet. No coding needed." />
        <meta property="og:title" content="Embed a World Clock Widget Free on Your Website" />
        <meta property="og:description" content="Free embeddable world clock widget. Add live time display for multiple cities to your website with easy copy-paste HTML code." />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@myzonetime" />
        <meta name="twitter:title" content="Embed a World Clock Widget Free on Your Website" />
        <meta name="twitter:description" content="Free embeddable world clock widget for your website or blog. Copy-paste HTML code, no signup required." />
        <meta name="twitter:image" content="https://myzonetime.com/og-image.png" />
      </Helmet>
      <CanonicalTag pathname="/world-clock-widget" />
      <StructuredData schema={schema} breadcrumbSchema={breadcrumbSchema} />

      {/* Hero Section */}
      <section className="relative w-full h-[40vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1639060015191-9d83063eab2a?w=1400&h=600&auto=format&q=40&fit=crop&fm=webp")' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>

        <div className="container relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary-foreground text-sm font-medium mb-4 backdrop-blur-md border border-primary/30">
            <Code className="w-4 h-4" aria-hidden="true" />
            Developer Tools
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg">
            Add a Live World Clock to Your Website
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Keep your international visitors informed with a beautiful, free embeddable world clock widget.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-6xl space-y-16">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Description & Instructions */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold">Why use our widget?</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Whether you run a global remote team, an international e-commerce store, or a travel blog,
                showing live local times helps your users stay connected. Our widget is lightweight,
                updates in real-time, automatically handles daylight saving time changes, and requires
                zero JavaScript on your end.
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-semibold flex items-center gap-2">
                <Globe2 className="w-6 h-6 text-primary" aria-hidden="true" /> How to Embed
              </h3>
              <ol className="space-y-4 list-decimal list-inside text-muted-foreground text-lg">
                <li>Copy the HTML iframe code snippet below.</li>
                <li>Paste it into your website's HTML, WordPress custom HTML block, Webflow embed element, or any CMS that supports raw HTML.</li>
              </ol>
            </div>

            {/* Benefits list */}
            <div className="space-y-3">
              <h3 className="text-xl font-semibold">Widget features</h3>
              <ul className="space-y-2 text-muted-foreground">
                {[
                  'Live clocks — updates every second',
                  'Automatic daylight saving time adjustments',
                  'Fully responsive — works on mobile and desktop',
                  '100% free — no API key or account required',
                  'Five cities by default (New York, London, Dubai, Tokyo, Sydney) — or choose your own with ?cities=lon,nyc,dxb in the iframe URL',
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="premium-card p-6 relative group">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Embed Code</span>
                <Button variant="ghost" size="sm" onClick={handleCopy} className="text-primary hover:text-primary hover:bg-primary/10" aria-label={copied ? 'Code copied' : 'Copy embed code'}>
                  {copied ? <CheckCircle2 className="w-4 h-4 mr-2" aria-hidden="true" /> : <Copy className="w-4 h-4 mr-2" aria-hidden="true" />}
                  {copied ? 'Copied!' : 'Copy Code'}
                </Button>
              </div>
              <pre className="bg-background p-4 rounded-xl overflow-x-auto border border-border/50 text-sm text-muted-foreground font-mono whitespace-pre-wrap break-all">
                <code>{embedCode}</code>
              </pre>
            </div>
          </div>

          {/* Live Preview */}
          <div className="space-y-6 lg:pl-12">
            <h3 className="text-2xl font-semibold">Live Preview</h3>
            <div className="premium-card p-8 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
                <Globe2 className="w-6 h-6 text-primary" aria-hidden="true" />
                <h4 className="text-xl font-bold">World Clock</h4>
              </div>

              <div className="space-y-2" aria-label="Live world clock preview">
                <WidgetCityRow name="New York"  timezone="America/New_York" />
                <WidgetCityRow name="London"    timezone="Europe/London"    />
                <WidgetCityRow name="Dubai"     timezone="Asia/Dubai"       />
                <WidgetCityRow name="Tokyo"     timezone="Asia/Tokyo"       />
                <WidgetCityRow name="Sydney"    timezone="Australia/Sydney" />
              </div>

              <div className="mt-6 pt-4 border-t border-border/50 text-center">
                <span className="text-xs text-muted-foreground">Powered by <a href="https://myzonetime.com" className="text-primary hover:underline">MyZoneTime</a></span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              The iframe includes a “Powered by MyZoneTime” attribution link. Search engines decide how
              to treat links in embedded content, so use the widget for its clock rather than as an SEO
              backlink strategy.
            </p>
          </div>

        </div>

        {/* FAQ section for this page */}
        <section aria-labelledby="widget-faq-heading" className="space-y-6 border-t border-border/40 pt-12">
          <h2 id="widget-faq-heading" className="text-2xl font-bold">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: 'How do I add a world clock to my website?',
                a: 'Copy the iframe code above and paste it anywhere in your page HTML. It works in WordPress (Custom HTML block), Webflow (Embed element), Squarespace (Code block), and any raw HTML page.',
              },
              {
                q: 'What is an embedded clock?',
                a: 'An embedded clock is a live clock placed inside another web page with a small iframe snippet, so visitors see current local times without leaving your site. The embedded world clock above updates every second and applies daylight saving rules automatically.',
              },
              {
                q: 'Is the widget free?',
                a: 'Yes, completely free. No account, no API key, no payment. Just copy and paste.',
              },
              {
                q: 'Can I customise the cities shown?',
                a: 'Yes. By default the embed shows New York, London, Dubai, Tokyo, and Sydney. To choose your own cities, add ?cities= followed by comma-separated city ids to the iframe URL — for example https://myzonetime.com/embed/world-clock?cities=lon,nyc,dxb shows London, New York, and Dubai. Up to 12 cities are supported.',
              },
              {
                q: 'Does the widget handle daylight saving time?',
                a: 'Yes. The widget uses the IANA timezone database and updates automatically when cities change their clocks for DST.',
              },
            ].map(({ q, a }) => (
              <details key={q} className="premium-card p-5 rounded-xl group">
                <summary className="font-semibold cursor-pointer list-none flex justify-between items-center">
                  {q}
                  <span className="text-primary ml-2 group-open:rotate-180 transition-transform">▾</span>
                </summary>
                <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="py-10 border-t border-border/40">
          <div className="container max-w-3xl mx-auto px-4 space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">Choosing cities for your widget</h2>
            <p className="text-muted-foreground leading-relaxed">Pick cities your readers actually work with, rather than filling the widget with every capital you can name. A short list that covers your team, your customers and one reference zone such as London or New York is easier to scan and loads as a compact block in a sidebar or footer. If your audience is regional, start with the nearest business hub and add the places people most often call.</p>
            <p className="text-muted-foreground leading-relaxed">Because the widget follows IANA time-zone rules, the displayed times move automatically when a city enters or leaves daylight saving time. That matters most in March and October, when North America and Europe change clocks on different weekends and a fixed offset table quietly becomes wrong. Test the embed on mobile as well as desktop so the city names and times stay readable at narrow widths.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
