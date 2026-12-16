import React from 'react';
import { Helmet } from 'react-helmet-async';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import StructuredData from '@/components/StructuredData.jsx';

export default function PrivacyPolicyPage() {
  const lastUpdated = 'November 19, 2026';

  const schema = {
    '@type': 'WebPage',
    name: 'Privacy Policy — MyZoneTime',
    url: 'https://myzonetime.com/privacy-policy',
    description: 'Learn how MyZoneTime collects, uses, and protects your data.',
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home',           item: 'https://myzonetime.com/' },
        { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: 'https://myzonetime.com/privacy-policy' },
      ],
    },
  };

  return (
    <main className="flex-1 bg-background py-12 md:py-20" id="main-content">
      {/* Helmet — only real HTML tags allowed as children */}
      <Helmet>
        <title>Privacy Policy &amp; Data Practices | MyZoneTime</title>
        <meta name="description" content="Learn how MyZoneTime collects, uses and protects your data, including cookies, analytics and advertising, and the choices you have over your information." />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      </Helmet>

      {/* CanonicalTag and StructuredData MUST be outside <Helmet> */}
      <CanonicalTag pathname="/privacy-policy" />
      <StructuredData schemas={[schema]} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <header className="mb-10 space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground">Last updated: {lastUpdated}</p>
        </header>

        <div className="space-y-10 text-base leading-relaxed text-muted-foreground">

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">1. Data Collection</h2>
            <p>
              MyZoneTime minimises data collection to only what is strictly necessary to provide our services. When you use our platform, we may collect non-personally identifiable information such as your estimated location (for local time and weather features), browser type, and anonymous usage metrics to help us improve the platform.
            </p>
            <p>
              If you choose to use features that require local storage (such as saving favourite cities), this data is stored directly on your device and is never transmitted to our servers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">2. Data Usage</h2>
            <p>We use the limited information we collect exclusively to operate, maintain, and enhance MyZoneTime. Specifically, your data is used to:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Automatically determine your local time zone upon your first visit.</li>
              <li>Fetch relevant weather data based on your coordinates (if location access is explicitly granted).</li>
              <li>Analyse aggregate traffic patterns to ensure our servers remain responsive.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">3. Cookies &amp; Advertising</h2>
            <p>
              MyZoneTime uses Google AdSense to display advertisements. Google and its advertising partners may use cookies, device identifiers and similar technologies to serve ads based on your visits to this and other websites, to measure ad performance, and to prevent fraud and abuse. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to our site and/or other sites on the Internet.
            </p>
            <p>
              We do not directly set advertising cookies; they are set by Google and its partners. See <a href="https://policies.google.com/technologies/partner-sites" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">how Google uses information from sites that use its services</a>.
            </p>
            <p>
              <strong className="text-foreground">Your choices.</strong> Where required by law (for example in the European Economic Area, the United Kingdom and Switzerland), we ask for your consent through a Google-certified consent message before personalised ads are shown.               You can change or withdraw your choice at any time using the <em>Privacy Settings</em> link in the site footer. You can also opt out of personalised advertising through <a href="https://adssettings.google.com" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>, or through <a href="https://www.youradchoices.com/" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">Your AdChoices</a> and <a href="https://www.youronlinechoices.eu/" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">Your Online Choices</a>. Declining personalised ads does not remove ads; it means they are not tailored to your interests.
            </p>
            <p>
              Our site is not directed at children under 13, and we do not knowingly collect personal information from them.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">4. Data Protection</h2>
            <p>
              We implement industry-standard security measures to protect any information against unauthorised access, alteration, disclosure, or destruction. We do not sell, trade, or otherwise transfer your information to outside parties. All external API calls (e.g., fetching weather) are processed over secure, encrypted connections.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">5. Your Rights</h2>
            <p>
              Because we do not store personal accounts or server-side profiles, you retain full control over your data. If you are in the EEA, UK or a similar jurisdiction, you have rights to access, correct, delete and object to the processing of personal data held about you; contact us below and we will respond promptly. You can clear your saved cities and preferences at any time by clearing your browser's local storage or cache. If you have granted location permissions, you can revoke them directly through your browser settings.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">6. Third-Party Services</h2>
            <p>Our platform integrates with the following third-party services:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li><strong className="text-foreground">Open-Meteo</strong> — open-source weather API. No personal data is shared.</li>
              <li><strong className="text-foreground">Google AdSense</strong> — advertising network. Subject to <a href="https://policies.google.com/privacy" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">Google's Privacy Policy</a>.</li>
              <li><strong className="text-foreground">AI Meeting Planner (Groq)</strong> — if you use the AI Meeting Planner, the text you type is sent through our server to Groq's API to generate a response. Please do not enter personal, confidential or sensitive information. We do not store these requests.</li>
              <li><strong className="text-foreground">Unsplash</strong> — city photography. No user data is shared.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">7. Contact</h2>
            <p>For any questions, concerns, or feedback regarding this Privacy Policy, please contact us at:</p>
            <p className="font-medium text-foreground">info@myzonetime.com</p>
          </section>

        </div>
      </div>
    </main>
  );
}
