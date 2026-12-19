import React, { Suspense } from 'react';
import { Route, Routes, BrowserRouter as Router, Navigate, useLocation } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import ScrollToTop from './components/ScrollToTop.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HighImpressionLinks from './components/HighImpressionLinks.jsx';
import EntitySchema from './components/EntitySchema.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { useSettings } from './hooks/useSettings.js';
import { STATIC_ROUTES } from './seo/clientRoutes.js';

const HomePage = React.lazy(() => import('./pages/HomePage.jsx'));
const CityPairLinks = React.lazy(() => import('./components/CityPairLinks.jsx'));

// ── Core tool pages ──────────────────────────────────────────────────────────
const WorldClockPage               = React.lazy(() => import('./pages/WorldClockPage.jsx'));
const TimeZoneMapPage              = React.lazy(() => import('./pages/TimeZoneMapPage.jsx'));
const TimeZoneConverterPage        = React.lazy(() => import('./pages/TimeZoneConverterPage.jsx'));
const StopwatchPage                = React.lazy(() => import('./pages/StopwatchPage.jsx'));
const TimerPage                    = React.lazy(() => import('./pages/TimerPage.jsx'));
const CountdownPage                = React.lazy(() => import('./pages/CountdownPage.jsx'));
const DateCalculatorPage           = React.lazy(() => import('./pages/DateCalculatorPage.jsx'));
const WorkHoursCalculatorPage      = React.lazy(() => import('./pages/WorkHoursCalculatorPage.jsx'));
const MeetingPlannerPage           = React.lazy(() => import('./pages/MeetingPlannerPage.jsx'));
const AIMeetingPlannerPage         = React.lazy(() => import('./pages/AIMeetingPlannerPage.jsx'));
const GlobalMeetingOverlapIndexPage = React.lazy(() => import('./pages/GlobalMeetingOverlapIndexPage.jsx'));
const HijriCalendarPage            = React.lazy(() => import('./pages/HijriCalendarPage.jsx'));
const IndiaTimePage                = React.lazy(() => import('./pages/IndiaTimePage.jsx'));
const TimeCalculatorPage           = React.lazy(() => import('./pages/TimeCalculatorPage.jsx'));
const TimeManagementTipsPage       = React.lazy(() => import('./pages/TimeManagementTipsPage.jsx'));
const WindowsTimeSettingsPage      = React.lazy(() => import('./pages/WindowsTimeSettingsPage.jsx'));
const TimeDifferenceCalculatorPage = React.lazy(() => import('./pages/TimeDifferenceCalculatorPage.jsx'));
const WorldClockWidgetPage         = React.lazy(() => import('./pages/WorldClockWidgetPage.jsx'));
const EmbedPage                    = React.lazy(() => import('./pages/EmbedPage.jsx'));
const PrivacyPolicyPage            = React.lazy(() => import('./pages/PrivacyPolicyPage.jsx'));
const TermsOfServicePage           = React.lazy(() => import('./pages/TermsOfServicePage.jsx'));
const AboutPage                    = React.lazy(() => import('./pages/AboutPage.jsx'));
const ContactPage                  = React.lazy(() => import('./pages/ContactPage.jsx'));

// ── City-pair time-difference pages ─────────────────────────────────────────
// Canonical format: /time-difference/city1-and-city2
// Legacy /time-difference/:pair redirects to canonical inside component
const TimeDifferencePairPage = React.lazy(() => import('./pages/TimeDifferencePairPage.jsx'));

// ── Timezone pages ───────────────────────────────────────────────────────────
const TimezoneIndexPage   = React.lazy(() => import('./pages/TimezoneIndexPage.jsx'));
const DynamicTimezonePage = React.lazy(() => import('./pages/DynamicTimezonePage.jsx'));

// ── New competitive feature pages ────────────────────────────────────────────
const SunriseSunsetPage    = React.lazy(() => import('./pages/SunriseSunsetPage.jsx'));
const WeekNumberPage       = React.lazy(() => import('./pages/WeekNumberPage.jsx'));
const UnixTimePage         = React.lazy(() => import('./pages/UnixTimePage.jsx'));
const PrayerTimesPage      = React.lazy(() => import('./pages/PrayerTimesPage.jsx'));
const MultilingualHomePage = React.lazy(() => import('./pages/MultilingualHomePage.jsx'));
const USRegionalTimePage   = React.lazy(() => import('./pages/USRegionalTimePage.jsx'));
const HawaiiTimePage       = React.lazy(() => import('./pages/HawaiiTimePage.jsx'));
const DaylightSavingTimePage = React.lazy(() => import('./pages/DaylightSavingTimePage.jsx'));
const HolidaysPage         = React.lazy(() => import('./pages/HolidaysPage.jsx'));
const MoonPhasePage        = React.lazy(() => import('./pages/MoonPhasePage.jsx'));
const SpanishMiamiTimePage = React.lazy(() => import('./pages/SpanishMiamiTimePage.jsx'));
const SpanishCountryTimePage = React.lazy(() => import('./pages/SpanishCountryTimePage.jsx'));
const FloridaTimePage = React.lazy(() => import('./pages/FloridaTimePage.jsx'));
const WhatTimeZoneAmIInPage = React.lazy(() => import('./pages/WhatTimeZoneAmIInPage.jsx'));

// ── Programmatic city pages ───────────────────────────────────────────────────
// Static hand-crafted city pages (Tier 1 — retain for SEO continuity)
const London     = React.lazy(() => import('./pages/cities/London.jsx'));
const Dubai      = React.lazy(() => import('./pages/cities/Dubai.jsx'));
const NewYork    = React.lazy(() => import('./pages/cities/NewYork.jsx'));
const Tokyo      = React.lazy(() => import('./pages/cities/Tokyo.jsx'));
const Singapore  = React.lazy(() => import('./pages/cities/Singapore.jsx'));
const Sydney     = React.lazy(() => import('./pages/cities/Sydney.jsx'));
const Riyadh     = React.lazy(() => import('./pages/cities/Riyadh.jsx'));
const AbuDhabi   = React.lazy(() => import('./pages/cities/AbuDhabi.jsx'));
const Istanbul   = React.lazy(() => import('./pages/cities/Istanbul.jsx'));
const Oslo       = React.lazy(() => import('./pages/cities/Oslo.jsx'));
const Bangkok    = React.lazy(() => import('./pages/cities/Bangkok.jsx'));
const Paris      = React.lazy(() => import('./pages/cities/Paris.jsx'));
const KualaLumpur = React.lazy(() => import('./pages/cities/KualaLumpur.jsx'));

// ── Dynamic programmatic city page (Tier 2 — all other cities) ───────────────
const DynamicCityPage = React.lazy(() => import('./pages/DynamicCityPage.jsx'));

// ── 404 page ─────────────────────────────────────────────────────────────────
const NotFoundPage = React.lazy(() => import('./pages/NotFoundPage.jsx'));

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

// ── Loading skeleton ──────────────────────────────────────────────────────────
function PageSkeleton() {
  return (
    <div className="min-h-screen bg-background animate-pulse" aria-hidden="true">
      <div className="container py-20 space-y-8 max-w-6xl mx-auto">
        <div className="h-10 w-2/3 bg-muted rounded-xl mx-auto" />
        <div className="h-5 w-1/2 bg-muted/60 rounded-xl mx-auto" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-48 bg-muted/40 rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}

const HAND_BUILT_CITY_SLUGS = new Set([
  'london', 'dubai', 'new-york', 'tokyo', 'singapore', 'sydney', 'riyadh',
  'abu-dhabi', 'istanbul', 'oslo', 'bangkok', 'paris', 'kuala-lumpur',
]);

function AppContent({ settings, updateSetting }) {
  const location = useLocation();
  const citySlug = location.pathname.replace(/^\//, '');

  // Embed widget: chrome-less. No header/footer/Popular-tools/entity
  // schema around the clocks — adopters iframe this at ~400px tall.
  // (The production /embed/world-clock is a separate lightweight entry;
  // this branch covers SPA navigation / shell fallback.)
  if (location.pathname.startsWith('/embed/')) {
    return (
      <>
        <Helmet>
          <title>World Clock — MyZoneTime</title>
          <meta name="robots" content="noindex, nofollow" />
        </Helmet>
        <ErrorBoundary key={location.pathname}>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/embed/world-clock" element={<EmbedPage />} />
              <Route path="*" element={<EmbedPage />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col w-full bg-background text-foreground">
      <EntitySchema />
      <Header settings={settings} updateSetting={updateSetting} />
      <ErrorBoundary key={location.pathname}>
        <Suspense fallback={<PageSkeleton />}>
          <Routes>

            {STATIC_ROUTES.map(({ key, path, props }) => {
              const Component = STATIC_ROUTE_COMPONENTS[key];
              return <Route key={key} path={path} element={<Component {...props} />} />;
            })}

            {/* ── Timezone pages ───────────────────────────────────────────── */}
            <Route path="/timezone"       element={<TimezoneIndexPage />} />
            <Route path="/timezone/:tz"   element={<DynamicTimezonePage />} />

            {/* ── Time-difference pair pages ───────────────────────────────── */}
            {/* Canonical: /time-difference/city1-and-city2                    */}
            {/* Legacy:    /time-difference/city1-city2 → 301 inside component */}
            <Route path="/time-difference/:pair" element={<TimeDifferencePairPage />} />

            {/* ── Legacy / short redirects ─────────────────────────────────── */}
            <Route path="/converter"    element={<Navigate to="/timezone-converter" replace />} />
            <Route path="/newyork"      element={<Navigate to="/new-york"           replace />} />
            <Route path="/abudhabi"     element={<Navigate to="/abu-dhabi"          replace />} />
            <Route path="/world_clock"  element={<Navigate to="/world-clock"        replace />} />

            {/* ── Tier-2 programmatic city pages ───────────────────────────── */}
            {/* DynamicCityPage handles: /mumbai /delhi /karachi /lahore        */}
            {/* /doha /muscat /kuwait-city /hong-kong /seoul /beijing /cairo    */}
            {/* /nairobi /johannesburg /los-angeles /chicago /toronto /berlin   */}
            {/* /rome /madrid /amsterdam and all other cities in cityPageData   */}
            <Route path="/:citySlug"     element={<DynamicCityPage />} />

            {/* ── 404 ─────────────────────────────────────────────────────── */}
            <Route path="/404"           element={<NotFoundPage />} />
            <Route path="*"              element={<NotFoundPage />} />

          </Routes>
        </Suspense>
      </ErrorBoundary>
      {HAND_BUILT_CITY_SLUGS.has(citySlug) && (
        <Suspense fallback={null}><CityPairLinks slug={citySlug} /></Suspense>
      )}
      <HighImpressionLinks />
      <Footer />
    </div>
  );
}

export default function App() {
  const { settings, updateSetting } = useSettings();

  return (
    <HelmetProvider>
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
        {/* Mobile / PWA */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="MyZoneTime" />
        {/* DNS prefetch for performance */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        <link rel="dns-prefetch" href="//api.open-meteo.com" />
      </Helmet>
      <Router>
        <ScrollToTop />
        <AppContent settings={settings} updateSetting={updateSetting} />
      </Router>
    </HelmetProvider>
  );
}
