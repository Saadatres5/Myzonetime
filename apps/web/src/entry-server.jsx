/**
 * entry-server.jsx
 * SSR entry for pre-rendering. Called by prerender.mjs at build time.
 * Uses renderToString so the client can hydrate the result.
 */
import React, { Suspense } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HighImpressionLinks from './components/HighImpressionLinks.jsx';
import CityPairLinks from './components/CityPairLinks.jsx';
import EntitySchema from './components/EntitySchema.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

// ── Import all pages directly (no React.lazy for SSR) ────────────────────────
import HomePage                     from './pages/HomePage.jsx';
import WorldClockPage               from './pages/WorldClockPage.jsx';
import TimeZoneMapPage              from './pages/TimeZoneMapPage.jsx';
import TimeZoneConverterPage        from './pages/TimeZoneConverterPage.jsx';
import StopwatchPage                from './pages/StopwatchPage.jsx';
import TimerPage                    from './pages/TimerPage.jsx';
import CountdownPage                from './pages/CountdownPage.jsx';
import DateCalculatorPage           from './pages/DateCalculatorPage.jsx';
import WorkHoursCalculatorPage      from './pages/WorkHoursCalculatorPage.jsx';
import MeetingPlannerPage           from './pages/MeetingPlannerPage.jsx';
import HijriCalendarPage            from './pages/HijriCalendarPage.jsx';
import IndiaTimePage                from './pages/IndiaTimePage.jsx';
import TimeCalculatorPage           from './pages/TimeCalculatorPage.jsx';
import TimeManagementTipsPage       from './pages/TimeManagementTipsPage.jsx';
import WindowsTimeSettingsPage      from './pages/WindowsTimeSettingsPage.jsx';
import TimeDifferenceCalculatorPage from './pages/TimeDifferenceCalculatorPage.jsx';
import WorldClockWidgetPage         from './pages/WorldClockWidgetPage.jsx';
import AboutPage                    from './pages/AboutPage.jsx';
import PrivacyPolicyPage            from './pages/PrivacyPolicyPage.jsx';
import TermsOfServicePage           from './pages/TermsOfServicePage.jsx';
import ContactPage                  from './pages/ContactPage.jsx';
import TimezoneIndexPage            from './pages/TimezoneIndexPage.jsx';
import DynamicTimezonePage          from './pages/DynamicTimezonePage.jsx';
import TimeDifferencePairPage       from './pages/TimeDifferencePairPage.jsx';
import AIMeetingPlannerPage         from './pages/AIMeetingPlannerPage.jsx';
import GlobalMeetingOverlapIndexPage from './pages/GlobalMeetingOverlapIndexPage.jsx';
// Tier-1 city pages
import London      from './pages/cities/London.jsx';
import Dubai       from './pages/cities/Dubai.jsx';
import NewYork     from './pages/cities/NewYork.jsx';
import Tokyo       from './pages/cities/Tokyo.jsx';
import Singapore   from './pages/cities/Singapore.jsx';
import Sydney      from './pages/cities/Sydney.jsx';
import Riyadh      from './pages/cities/Riyadh.jsx';
import AbuDhabi    from './pages/cities/AbuDhabi.jsx';
import Istanbul    from './pages/cities/Istanbul.jsx';
import Oslo        from './pages/cities/Oslo.jsx';
import Bangkok     from './pages/cities/Bangkok.jsx';
import Paris       from './pages/cities/Paris.jsx';
import KualaLumpur from './pages/cities/KualaLumpur.jsx';
import DynamicCityPage from './pages/DynamicCityPage.jsx';
import NotFoundPage    from './pages/NotFoundPage.jsx';
import SunriseSunsetPage from './pages/SunriseSunsetPage.jsx';
import WeekNumberPage    from './pages/WeekNumberPage.jsx';
import UnixTimePage      from './pages/UnixTimePage.jsx';
import PrayerTimesPage   from './pages/PrayerTimesPage.jsx';
import MultilingualHomePage from './pages/MultilingualHomePage.jsx';
import USRegionalTimePage from './pages/USRegionalTimePage.jsx';
import HawaiiTimePage from './pages/HawaiiTimePage.jsx';
import DaylightSavingTimePage from './pages/DaylightSavingTimePage.jsx';
import HolidaysPage from './pages/HolidaysPage.jsx';
import MoonPhasePage from './pages/MoonPhasePage.jsx';
import SpanishMiamiTimePage from './pages/SpanishMiamiTimePage.jsx';
import SpanishCountryTimePage from './pages/SpanishCountryTimePage.jsx';
import FloridaTimePage from './pages/FloridaTimePage.jsx';
import WhatTimeZoneAmIInPage from './pages/WhatTimeZoneAmIInPage.jsx';
import EmbedPage from './pages/EmbedPage.jsx';
import { STATIC_ROUTES } from './seo/clientRoutes.js';

const STATIC_ROUTE_COMPONENTS = {
  home: HomePage,
  'world-clock': WorldClockPage,
  'time-zone-map': TimeZoneMapPage,
  'timezone-converter': TimeZoneConverterPage,
  stopwatch: StopwatchPage,
  timer: TimerPage,
  countdown: CountdownPage,
  'date-calculator': DateCalculatorPage,
  'work-hours-calculator': WorkHoursCalculatorPage,
  'meeting-planner': MeetingPlannerPage,
  'ai-meeting-planner': AIMeetingPlannerPage,
  'global-meeting-overlap-index': GlobalMeetingOverlapIndexPage,
  'hijri-calendar': HijriCalendarPage,
  'india-time': IndiaTimePage,
  'time-calculator': TimeCalculatorPage,
  'time-management-tips': TimeManagementTipsPage,
  'windows-time-settings': WindowsTimeSettingsPage,
  'time-difference-calculator': TimeDifferenceCalculatorPage,
  'world-clock-widget': WorldClockWidgetPage,
  'embed-world-clock': EmbedPage,
  'privacy-policy': PrivacyPolicyPage,
  'terms-of-service': TermsOfServicePage,
  about: AboutPage,
  'contact-us': ContactPage,
  'timezone-index': TimezoneIndexPage,
  london: London,
  dubai: Dubai,
  'new-york': NewYork,
  tokyo: Tokyo,
  singapore: Singapore,
  sydney: Sydney,
  riyadh: Riyadh,
  'abu-dhabi': AbuDhabi,
  istanbul: Istanbul,
  oslo: Oslo,
  bangkok: Bangkok,
  paris: Paris,
  'kuala-lumpur': KualaLumpur,
  'sunrise-sunset': SunriseSunsetPage,
  'week-number': WeekNumberPage,
  'unix-time': UnixTimePage,
  'prayer-times': PrayerTimesPage,
  'daylight-saving-time': DaylightSavingTimePage,
  'hawaii-time': HawaiiTimePage,
  holidays: HolidaysPage,
  'moon-phase': MoonPhasePage,
  'us-eastern-time': USRegionalTimePage,
  'us-central-time': USRegionalTimePage,
  'us-pacific-time': USRegionalTimePage,
  'us-mountain-time': USRegionalTimePage,
  'florida-time': FloridaTimePage,
  'what-time-zone-am-i-in': WhatTimeZoneAmIInPage,
  'ar-home': MultilingualHomePage,
  'hi-home': MultilingualHomePage,
  'es-home': MultilingualHomePage,
  'es-hora-miami': SpanishMiamiTimePage,
  'es-hora-colombia': SpanishCountryTimePage,
  'es-hora-venezuela': SpanishCountryTimePage,
};

const HAND_BUILT_CITY_SLUGS = new Set([
  'london', 'dubai', 'new-york', 'tokyo', 'singapore', 'sydney', 'riyadh',
  'abu-dhabi', 'istanbul', 'oslo', 'bangkok', 'paris', 'kuala-lumpur',
]);

function SSRApp({ url, helmetContext }) {
  return (
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <EntitySchema />
        <Helmet
          defaultTitle="MyZoneTime — World Clock & Time Zone Tools"
          titleTemplate="%s"
        >
          <html lang="en" />
          <meta name="application-name" content="MyZoneTime" />
          <meta property="og:site_name" content="MyZoneTime" />
          <meta property="og:locale" content="en_US" />
          <meta name="twitter:site" content="@myzonetime" />
          <meta name="twitter:creator" content="@myzonetime" />
          <meta name="theme-color" content="#0EA5E9" />
          <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
          <meta name="mobile-web-app-capable" content="yes" />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta name="apple-mobile-web-app-status-bar-style" content="default" />
          <meta name="apple-mobile-web-app-title" content="MyZoneTime" />
          <link rel="dns-prefetch" href="//fonts.googleapis.com" />
          <link rel="dns-prefetch" href="//fonts.gstatic.com" />
          <link rel="dns-prefetch" href="//pagead2.googlesyndication.com" />
          <link rel="dns-prefetch" href="//api.open-meteo.com" />
        </Helmet>
        <div className="min-h-screen flex flex-col w-full bg-background text-foreground">
          <Header settings={{}} updateSetting={() => {}} />
          <Suspense fallback={null}><Routes>
            {STATIC_ROUTES.filter(route => route.prerender).map(({ key, path, props }) => {
              const Component = STATIC_ROUTE_COMPONENTS[key];
              return <Route key={key} path={path} element={<Component {...props} />} />;
            })}
            <Route path="/timezone/:tz"                 element={<DynamicTimezonePage />} />
            <Route path="/time-difference/:pair"        element={<TimeDifferencePairPage />} />
            <Route path="/:citySlug"    element={<DynamicCityPage />} />
            <Route path="*"             element={<NotFoundPage />} />
          </Routes></Suspense>
          {HAND_BUILT_CITY_SLUGS.has(url.replace(/^\//, '')) && (
            <CityPairLinks slug={url.replace(/^\//, '')} />
          )}
          <HighImpressionLinks />
          <Footer />
        </div>
      </StaticRouter>
    </HelmetProvider>
  );
}

export function render(url, helmetContext = {}) {
  const html = renderToString(<SSRApp url={url} helmetContext={helmetContext} />);
  return { html, helmetContext };
}

// Chrome-less embed body for dist/embed/world-clock/index.html.
// No router/helmet/entity schema — embed.html carries the noindex head.
export function renderEmbed() {
  return renderToString(<EmbedPage />);
}
