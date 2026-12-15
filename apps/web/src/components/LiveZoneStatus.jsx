import React, { useState, useEffect } from 'react';
import { getZoneFacts } from '@/lib/zoneFacts.js';

// Reads the browser clock, so the answer to "are we on GMT or BST right now?" is always current.
// Renders nothing during prerender (effects do not run there), then fills in on the client.
export default function LiveZoneStatus({ city }) {
  const [status, setStatus] = useState(null);
  useEffect(() => {
    try {
      const now = new Date();
      const facts = getZoneFacts(city.timezone, now);
      setStatus({ cur: facts.currentOffset, dstActive: facts.observesDst && facts.currentOffset === facts.daylightOffset });
    } catch { /* older browsers: show nothing */ }
  }, [city.timezone]);

  if (!status) return null;
  const abs = Math.abs(status.cur);
  const offsetLabel = `UTC${status.cur < 0 ? '\u2212' : '+'}${Math.floor(abs / 60)}${abs % 60 ? ':' + String(abs % 60).padStart(2, '0') : ''}`;
  const facts = getZoneFacts(city.timezone);
  const label = facts.currentName;
  const note = facts.observesDst
    ? (status.dstActive
        ? `Daylight saving time is in effect (${facts.daylightName} instead of ${facts.standardName}).`
        : `Daylight saving time is not in effect right now (${facts.standardName}, not ${facts.daylightName}).`)
    : `${city.name} does not change its clocks for daylight saving time.`;
  return (
    <p className="rounded-xl bg-primary/10 border border-primary/20 px-4 py-3 text-sm" data-testid="live-zone-status">
      Right now, {city.name} is on <strong>{label}</strong> ({offsetLabel}). {note}
    </p>
  );
}
