import React from 'react';
import { Helmet } from 'react-helmet-async';
import { BUSINESS, businessSchemaFields } from '../data/businessInfo.js';

const BASE = 'https://myzonetime.com';

const entityGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${BASE}/#organization`,
      name: 'MyZoneTime',
      url: `${BASE}/`,
      logo: {
        '@type': 'ImageObject',
        '@id': `${BASE}/#logo`,
        url: `${BASE}/logo.png`,
        width: 512,
        height: 512,
      },
      founder: { '@id': `${BASE}/#founder` },
      // email / telephone / address from businessInfo.js (real details only)
      ...businessSchemaFields(),
      contactPoint: {
        '@type': 'ContactPoint',
        email: BUSINESS.email,
        telephone: BUSINESS.telephone,
        contactType: 'customer support',
        url: `${BASE}/contact-us`,
      },
      sameAs: [
        'https://www.facebook.com/myzonetime',
        'https://www.instagram.com/myzonetime',
      ],
    },
    {
      '@type': 'Person',
      '@id': `${BASE}/#founder`,
      name: 'Saadat Ali',
      jobTitle: 'Founder & Editor',
      description: 'Based in the UAE; over a decade in accounting, business operations, administration, and coordinating people and activities across locations.',
      url: `${BASE}/about#founder`,
      worksFor: { '@id': `${BASE}/#organization` },
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'AE',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${BASE}/#website`,
      name: 'MyZoneTime',
      url: `${BASE}/`,
      publisher: { '@id': `${BASE}/#organization` },
      inLanguage: ['en', 'ar', 'hi', 'es'],
    },
  ],
};

export default function EntitySchema() {
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(entityGraph)}</script>
    </Helmet>
  );
}
