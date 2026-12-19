/**
 * DynamicCityPage.jsx
 * Universal programmatic city page — renders any city from cityPageData.js.
 * Route: /:citySlug  (matched by App.jsx after known static routes)
 */
import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Clock, Globe, ArrowRight, Sun, Info } from 'lucide-react';
import { getCityData } from '@/data/cityPageData.js';
import { indexablePairsForCity } from '@/seo/timeDiffPairs.js';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import NoCrawlLink from '@/components/NoCrawlLink.jsx';
import CityPage from './CityPage.jsx';
import PageContentEnricher from '@/components/PageContentEnricher.jsx';
import RelatedTools from '@/components/RelatedTools.jsx';
import LiveZoneStatus from '@/components/LiveZoneStatus.jsx';
import { SUPPORTED_CITY_COUNT } from '@/data/cityCount.js';
import { getCityPageMeta, getCityPlannerUrl } from '@/seo/cityMetadata.js';
import { getZoneFacts } from '@/lib/zoneFacts.js';
import { getZoneTransitions, transitionLocalDate } from '@/lib/dstTransitions.js';

function buildSchema(city, slug, faqs, meta) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        '@id': `https://myzonetime.com/${slug}#faq`,
        mainEntity: faqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
      {
        '@type': 'City',
        name: city.name,
        containedInPlace: { '@type': 'Country', name: city.country },
        url: `https://myzonetime.com/${slug}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myzonetime.com/' },
          { '@type': 'ListItem', position: 2, name: `${city.name} Time`, item: `https://myzonetime.com/${slug}` },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `https://myzonetime.com/${slug}#webpage`,
        url: `https://myzonetime.com/${slug}`,
        name: meta.title,
        description: meta.description,
        isPartOf: { '@id': 'https://myzonetime.com/#website' },
        publisher: { '@id': 'https://myzonetime.com/#organization' },
        about: { '@type': 'City', name: city.name, containedInPlace: { '@type': 'Country', name: city.country } },
        inLanguage: 'en',
        dateModified: '2026-12-16',
      },
      {
        '@type': 'WebApplication',
        '@id': `https://myzonetime.com/${slug}#webapp`,
        name: `${city.name} World Clock`,
        url: `https://myzonetime.com/${slug}`,
        applicationCategory: 'UtilitiesApplication',
        applicationSubCategory: 'World Clock',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        provider: { '@id': 'https://myzonetime.com/#organization' },
        isPartOf: { '@id': 'https://myzonetime.com/#website' },
      },
    ],
  };
}

// Countries that use one standard time across their main territory. For these, a
// "what is the current time in <country>?" answer is accurate and matches how people search.
const SINGLE_ZONE_COUNTRIES = new Set(['GB','FR','DE','IT','ES','NL','BE','AT','CH','SE','NO','PL','CZ','HU','GR','PT','TR','SA','AE','QA','OM','KW','IN','PK','BD','LK','NP','JP','KR','TH','MY','PH','EG','KE','NG','GH','ZA','MA','IR','ET','CO','PE','AR','DK','FI','IE','TW','UA','RO','BG','HR','EE','LV','LT','IS','TN','DZ','JO','LB','IL']);
// Countries with overseas territories on other clocks: say "mainland".
const MAINLAND_WORDING = new Set(['GB','FR','ES','PT','NO','NL','DK']);

const KNOWN_HAND_BUILT = new Set(['london','dubai','new-york','tokyo','singapore','sydney','riyadh','abu-dhabi','istanbul','oslo','bangkok','paris','kuala-lumpur']);

export default function DynamicCityPage() {
  const { citySlug } = useParams();
  const city = getCityData(citySlug);

  // Redirect unknown slugs to 404
  if (!city) return <Navigate to="/404" replace />;

  // Only link to cities that actually have a page (avoids links to 404s)
  const existingRelated = (city.relatedCities || []).filter(slug => !!getCityData(slug) || KNOWN_HAND_BUILT.has(slug));
  // Link every indexable time-difference pair involving this city, so no
  // pair page is an orphan relying on the sitemap alone.
  const pairLinks = indexablePairsForCity(citySlug).map(({ pair, other }) => {
    const rel = getCityData(other);
    return {
      slug: other,
      href: `/time-difference/${pair}`,
      label: rel ? rel.name : other.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
    };
  });
  const zoneFacts = getZoneFacts(city.timezone);
  // US city pages link up to their regional time page (cannibalization
  // guard: city intent here, zone intent there); regional pages link down.
  const US_REGION_LABELS = { eastern: 'Eastern Time (ET)', central: 'Central Time (CT)', mountain: 'Mountain Time (MT)', pacific: 'Pacific Time (PT)' };
  const usRegion = city.usRegion ? { slug: city.usRegion, label: US_REGION_LABELS[city.usRegion] } : null;
  // Exact transition dates generated from IANA rules for 2027 (the year of
  // the site DST calendar), never hardcoded per city.
  const dstTransitions2027 = getZoneTransitions(city.timezone, 2027);

  const faqs = [
    ...city.faqs.map(f => ({ question: f.q, answer: f.a })),
    ...(SINGLE_ZONE_COUNTRIES.has(city.countryCode) ? [{
      question: `What is the current time in ${city.country}?`,
      answer: `${MAINLAND_WORDING.has(city.countryCode) ? `Across mainland ${city.country}` : `Across ${city.country}`} the clock follows ${city.name} time: ${city.tzName || city.tzAbbr} (${zoneFacts.currentLabel}). The live clock at the top of this page shows the current time in ${city.country}.`,
    }] : []),
    {
      question: `What time is it in ${city.name} right now?`,
      answer: `The live clock above shows the current time in ${city.name}, ${city.country}. It uses the IANA timezone ${city.timezone} (${zoneFacts.currentLabel}) and automatically reflects current daylight saving time rules when applicable.`,
    },
    {
      question: `How do I convert ${city.name} time to another timezone?`,
      answer: `Use MyZoneTime's DST-aware timezone converter and select ${city.name} as the source city. The converter applies the exact date and UTC offset for both locations, including daylight saving transitions.`,
    },
  ];
  const cityMeta = getCityPageMeta(citySlug);
  const schema = buildSchema(city, citySlug, faqs, cityMeta);
  const canonicalUrl = `https://myzonetime.com/${citySlug}`;

  return (
    <>
      <Helmet>
        <title>{cityMeta.title}</title>
        <meta name="description" content={cityMeta.description} />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="geo.region" content={city.geoRegion} />
        <meta name="geo.placename" content={`${city.name}, ${city.country}`} />
        <meta name="geo.position" content={`${city.lat};${city.lon}`} />
        <meta name="ICBM" content={`${city.lat}, ${city.lon}`} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="MyZoneTime" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={cityMeta.title} />
        <meta property="og:description" content={cityMeta.description} />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@myzonetime" />
        <meta name="twitter:title" content={cityMeta.title} />
        <meta name="twitter:description" content={cityMeta.description} />
        <meta name="twitter:image" content="https://myzonetime.com/og-image.png" />
        {citySlug === 'bogota' && (
          <>
            <link rel="alternate" hrefLang="en" href="https://myzonetime.com/bogota" />
            <link rel="alternate" hrefLang="es" href="https://myzonetime.com/es/hora-colombia" />
            <link rel="alternate" hrefLang="x-default" href="https://myzonetime.com/bogota" />
          </>
        )}
        {citySlug === 'miami' && (
          <>
            <link rel="alternate" hrefLang="en" href="https://myzonetime.com/miami" />
            <link rel="alternate" hrefLang="es" href="https://myzonetime.com/es/hora-miami" />
            <link rel="alternate" hrefLang="x-default" href="https://myzonetime.com/miami" />
          </>
        )}
      </Helmet>
      <CanonicalTag pathname={`/${citySlug}`} />
      <StructuredData schemas={schema['@graph']} />
      <CityPage
        city={city.name}
        country={city.country}
        timezone={city.timezone}
        lat={city.lat}
        lon={city.lon}
        currency={city.currency}
        region={city.region}
        pathname={`/${citySlug}`}
        heroDescription={city.heroDescription}
      >
        {/* City overview */}
        <section className="py-10 border-t border-border/40">
          <div className="container max-w-3xl mx-auto space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">About {city.name} Time Zone</h2>
            <p className="text-muted-foreground leading-relaxed">{city.overview}</p>
            {usRegion && (
              <p className="text-muted-foreground leading-relaxed">
                {city.name} follows{' '}
                <Link to={`/us/${usRegion.slug}-time`} className="text-primary hover:underline">{usRegion.label} now</Link>
                {' '}— see the regional clock for the whole zone, its abbreviations and its daylight saving dates.
              </p>
            )}
            {city.timezone === 'Asia/Kolkata' && (
              <p className="text-muted-foreground leading-relaxed">
                {city.name} shares one national clock with the rest of the country — see{' '}
                <Link to="/india-time" className="text-primary hover:underline">India time now, the live IST clock</Link>{' '}
                for the current time across India and its difference to Doha, London, Dubai and other cities.
              </p>
            )}
            {citySlug === 'miami' && (
              <p className="text-muted-foreground leading-relaxed">
                Miami is on Eastern Time, but Florida is not single-zone: the western Panhandle uses Central Time.
                See <Link to="/florida-time" className="text-primary hover:underline">Florida time now, Eastern and Central clocks</Link> for both.
              </p>
            )}
            <LiveZoneStatus city={city} />
          </div>
        </section>

        {/* Related cities internal links */}
        {existingRelated.length > 0 && (
          <section className="py-10 border-t border-border/40">
            <div className="container max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold tracking-tight mb-6">Time in Related Cities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {existingRelated.map(slug => {
                  const rel = getCityData(slug);
                  const label = rel ? rel.name : slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
                  return (
                    <Link
                      key={slug}
                      to={`/${slug}`}
                      className="flex items-center gap-2 px-4 py-3 rounded-xl bg-card border border-border/50 hover:border-primary/40 hover:bg-primary/5 transition-colors text-sm font-medium"
                    >
                      <Clock className="w-4 h-4 text-primary shrink-0" />
                      {label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Time difference links — only pairs that are indexable pages */}
        {pairLinks.length > 0 && (
        <section className="py-10 border-t border-border/40">
          <div className="container max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold tracking-tight mb-6">Time Difference from {city.name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pairLinks.map(({ slug, label, href }) => (
                  <Link
                    key={slug}
                    to={href}
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-card border border-border/50 hover:border-primary/40 hover:bg-primary/5 transition-colors text-sm"
                  >
                    <span>{city.name}–{label} time difference</span>
                    <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                  </Link>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* Tools links */}
        <section className="py-10 border-t border-border/40">
          <div className="container max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold tracking-tight mb-6">Tools for {city.name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link to="/timezone-converter" className="flex flex-col gap-2 px-4 py-4 rounded-xl bg-card border border-border/50 hover:border-primary/40 hover:bg-primary/5 transition-colors">
                <Globe className="w-5 h-5 text-primary" />
                <span className="font-semibold text-sm">Timezone Converter</span>
                <span className="text-xs text-muted-foreground">Convert {city.name} time to any city</span>
              </Link>
              <NoCrawlLink to={getCityPlannerUrl(citySlug)} className="flex flex-col gap-2 px-4 py-4 rounded-xl bg-card border border-border/50 hover:border-primary/40 hover:bg-primary/5 transition-colors">
                <Sun className="w-5 h-5 text-primary" />
                <span className="font-semibold text-sm">International Meeting Planner</span>
                <span className="text-xs text-muted-foreground">Compare work hours for {city.name} and related cities</span>
              </NoCrawlLink>
              <Link to="/world-clock" className="flex flex-col gap-2 px-4 py-4 rounded-xl bg-card border border-border/50 hover:border-primary/40 hover:bg-primary/5 transition-colors">
                <Info className="w-5 h-5 text-primary" />
                <span className="font-semibold text-sm">World Clock</span>
                <span className="text-xs text-muted-foreground">Compare {city.name} with {SUPPORTED_CITY_COUNT} supported cities</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-10 border-t border-border/40">
          <div className="container max-w-3xl mx-auto px-4 space-y-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">Time Zone and Daylight Saving in {city.name}</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {city.name}, {city.country} keeps time in the <strong className="text-foreground">{city.timezone}</strong> zone
                ({city.tzName}, {city.tzAbbr}).{' '}
                {zoneFacts.observesDst
                  ? <>Its offset moves between {zoneFacts.standardLabel} ({zoneFacts.standardName}) in standard time and {zoneFacts.daylightLabel} ({zoneFacts.daylightName}) during daylight saving, so the gap between {city.name} and any city that does not change its clocks shifts by an hour twice a year.{city.lat < 0 ? ' Because ' + city.name + ' is in the southern hemisphere, its daylight saving season runs over the northern winter — roughly October to April — which is the opposite of Europe and North America.' : ''}</>
                  : <>{city.name} does not observe daylight saving time: it stays on {zoneFacts.currentLabel} in every month. That makes its own clock predictable, but the gap to cities that do change their clocks — such as London or New York — still shifts by an hour when those cities spring forward or fall back.</>}
                {Math.abs(zoneFacts.currentOffset) % 60 !== 0
                  ? <> Note the {Math.abs(zoneFacts.currentOffset) % 60}-minute component in the offset: meetings with {city.name} rarely start on the hour in whole-hour zones, so check the minutes, not just the hour.</>
                  : null}
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {dstTransitions2027.length > 0
                  ? <>In 2027, {city.name} changes its clocks on {dstTransitions2027.map((t, i) => (
                      <span key={t.instantMs}>{i > 0 ? ' and ' : ''}<strong className="text-foreground">{transitionLocalDate(city.timezone, t.instantMs)}</strong> ({t.direction === 'forward' ? 'clocks go forward' : 'clocks go back'})</span>
                    ))}. These dates are generated from the IANA rules for {city.timezone}, the same rules the live clock above uses.</>
                  : <>{city.name} has no clock changes in 2027: {city.timezone} keeps the same UTC offset for the whole year, so only the other end of a conversion can move the gap.</>}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                All offsets on this page are calculated from the IANA Time Zone Database for the relevant date — the same
                standard operating systems and browsers use — rather than from a fixed table, so a government rule change
                is reflected as soon as the database updates. The currency in {city.name} is the {city.currency} and the
                international calling code is {city.callingCode}, which helps when you are scheduling calls or travel
                alongside the time conversion.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">Scheduling Calls with {city.name}</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {zoneFacts.observesDst
                  ? <>The practical trap with {city.name} is the transition weeks: North America, Europe and the southern hemisphere all change clocks on different Sundays, so for a few weeks each spring and autumn the usual gap is an hour out. A recurring meeting anchored in {city.name} will land an hour earlier or later for participants elsewhere during those windows.</>
                  : <>Because {city.name} never moves its clocks, any change in the gap to another city comes from the other end. Recurring meetings anchored in {city.name} stay put locally, but participants in daylight-saving cities will see them shift by an hour in March/April and again in October/November.</>}
                {' '}The safest habit is to convert for the specific date of the meeting, not from today&apos;s offset.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {existingRelated.length > 0
                  ? <>People comparing {city.name} most often also check {existingRelated.slice(0, 3).map(slug => getCityData(slug)?.name || slug.replace(/-/g, ' ')).join(', ')} — the related city clocks and time-difference pages above cover those pairings, and the meeting planner can line up {city.name} against up to nine other cities to find the overlapping work hours.</>
                  : <>The meeting planner can line up {city.name} against up to nine other cities to find the overlapping work hours, applying daylight saving rules for the date you choose.</>}
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-4">How to Read {city.name}&apos;s UTC Offset</h2>
              <p className="text-muted-foreground leading-relaxed">
                {zoneFacts.standardOffset === 0
                  ? <>{city.name} is on UTC+0 in standard time, exactly aligned with Coordinated Universal Time. When another city is UTC+4, it is four hours ahead of {city.name}; when it is UTC−5, it is five hours behind.</>
                  : <>An offset of {zoneFacts.standardLabel} means {city.name} is {Math.abs(zoneFacts.standardOffset) / 60 % 1 === 0 ? `${Math.abs(zoneFacts.standardOffset) / 60} hours` : `${Math.floor(Math.abs(zoneFacts.standardOffset) / 60)} hours ${Math.abs(zoneFacts.standardOffset) % 60} minutes`} {zoneFacts.standardOffset > 0 ? 'ahead of' : 'behind'} Coordinated Universal Time. To compare {city.name} with another city, subtract the two offsets for the same date — for example, against a city on UTC+0 the difference is exactly {city.name}&apos;s offset — then check whether either place is in daylight saving on that date before trusting the result.</>}
              </p>
            </div>
          </div>
        </section>

        <div className="border-t border-border/40 container max-w-3xl mx-auto px-4">
          <PageContentEnricher
            variant="city"
            data={{
              cityName: city.name,
              timezone: city.timezone,
              country: city.country,
            }}
          />
        </div>

        {existingRelated.length > 0 && (
          <div className="container max-w-3xl mx-auto px-4">
            <RelatedTools
              city={city.name}
              relatedCity={getCityData(existingRelated[0])?.name || existingRelated[0].replace(/-/g, ' ')}
            />
          </div>
        )}

        <FAQSection faqs={faqs} includeSchema={false} title={`${city.name} Time Zone — FAQ`} alwaysVisible />
      </CityPage>
    </>
  );
}
