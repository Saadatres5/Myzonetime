import React, { useState, useEffect } from 'react';
import { resolveEmbedCities, formatEmbedTime, formatEmbedDate } from '../lib/embedCities.js';
import { correctedNow } from '@/lib/serverTime.js';

/**
 * EmbedPage — chrome-less world-clock widget for iframing on other sites.
 *
 * Self-contained inline styles (no Tailwind/lucide/Helmet) so the same
 * component renders in the SPA route and can be prerendered into the
 * lightweight embed entry (embed.html + src/embed-main.js), which ships
 * no header/footer/Popular-tools/GTM/AdSense. The noindex robots meta
 * lives in embed.html and in App.jsx's embed branch.
 *
 * Cities are configurable: /embed/world-clock?cities=lon,nyc,dxb
 * (ids from citiesData.js; default New York, London, Dubai, Tokyo, Sydney).
 */
const styles = {
  root: {
    boxSizing: 'border-box',
    width: '100%',
    minHeight: '100vh',
    margin: 0,
    padding: '20px 24px',
    display: 'flex',
    flexDirection: 'column',
    background: '#0a0f1c',
    color: '#f1f5f9',
    fontFamily: "'Geist', 'Segoe UI', system-ui, -apple-system, sans-serif",
    lineHeight: 1.5,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '12px',
    paddingBottom: '14px',
    borderBottom: '1px solid rgba(148,163,184,0.25)',
  },
  title: { fontSize: '20px', fontWeight: 700, letterSpacing: '-0.02em', margin: 0 },
  list: { flex: 1 },
  row: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
    padding: '12px 0',
    borderBottom: '1px solid rgba(148,163,184,0.16)',
  },
  city: { display: 'flex', flexDirection: 'column' },
  name: { fontWeight: 500 },
  date: { fontSize: '12px', color: '#a9b8cc' },
  time: {
    fontFamily: "'Geist Mono', ui-monospace, 'Courier New', monospace",
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 700,
    fontSize: '18px',
    letterSpacing: '-0.02em',
    color: '#38d6f5',
    whiteSpace: 'nowrap',
  },
  footer: {
    marginTop: '16px',
    paddingTop: '14px',
    borderTop: '1px solid rgba(148,163,184,0.25)',
    textAlign: 'center',
  },
  poweredBy: { fontSize: '12px', color: '#a9b8cc', fontWeight: 500, textDecoration: 'none' },
};

export default function EmbedPage() {
  const [cities] = useState(() =>
    resolveEmbedCities(typeof window !== 'undefined' ? window.location.search : ''));
  const [now, setNow] = useState(() => correctedNow());

  useEffect(() => {
    const timer = setInterval(() => setNow(correctedNow()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={styles.root}>
      <div style={styles.header}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#38d6f5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
        <h1 style={styles.title}>World Clock</h1>
      </div>

      <div style={styles.list}>
        {cities.map(city => (
          <div key={city.id} style={styles.row}>
            <div style={styles.city}>
              <span style={styles.name}>{city.name}</span>
              <span style={styles.date}>{formatEmbedDate(now, city.timezone)}</span>
            </div>
            <span style={styles.time}>{formatEmbedTime(now, city.timezone)}</span>
          </div>
        ))}
      </div>

      <div style={styles.footer}>
        <a href="https://myzonetime.com" target="_blank" rel="noopener noreferrer" style={styles.poweredBy}>
          Powered by MyZoneTime
        </a>
      </div>
    </div>
  );
}
