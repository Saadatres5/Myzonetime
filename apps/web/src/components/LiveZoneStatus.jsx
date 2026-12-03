import React, { useState, useEffect } from 'react';

// Reads the browser clock, so the answer to "are we on GMT or BST right now?" is always current.
// Renders nothing during prerender (effects do not run there), then fills in on the client.
export default function LiveZoneStatus({ city }) {
  const [status, setStatus] = useState(null);
  useEffect(() => {
    try {
      const offsetMin = (d) => {
        const v = new Intl.DateTimeFormat('en-US', { timeZone: city.timezone, timeZoneName: 'longOffset' })
          .formatToParts(d).find(p => p.type === 'timeZoneName')?.value || 'GMT';
        const m = v.match(/GMT([+\u2212-])(\d{1,2})(?::(\d{2}))?/);
        if (!m) return 0;
        return (m[1] === '+' ? 1 : -1) * (parseInt(m[2], 10) * 60 + parseInt(m[3] || '0', 10));
      };
      const now = new Date();
      const y = now.getUTCFullYear();
      const cur = offsetMin(now);
      const lowest = Math.min(offsetMin(new Date(Date.UTC(y, 0, 1))), offsetMin(new Date(Date.UTC(y, 6, 1))));
      setStatus({ cur, dstActive: !!city.dst && cur > lowest });
    } catch { /* older browsers: show nothing */ }
  }, [city.timezone, city.dst]);

  if (!status) return null;
  const abs = Math.abs(status.cur);
  const offsetLabel = `UTC${status.cur < 0 ? '\u2212' : '+'}${Math.floor(abs / 60)}${abs % 60 ? ':' + String(abs % 60).padStart(2, '0') : ''}`;
  const [std, dst] = String(city.tzAbbr || '').split('/');
  const label = city.dst && dst ? (status.dstActive ? dst : std) : (city.tzAbbr || offsetLabel);
  const note = city.dst
    ? (status.dstActive
        ? `Daylight saving time is in effect${std && dst ? ` (${dst} instead of ${std})` : ''}.`
        : `Daylight saving time is not in effect right now${std && dst ? ` (${std}, not ${dst})` : ''}.`)
    : `${city.name} does not change its clocks for daylight saving time.`;
  return (
    <p className="rounded-xl bg-primary/10 border border-primary/20 px-4 py-3 text-sm" data-testid="live-zone-status">
      Right now, {city.name} is on <strong>{label}</strong> ({offsetLabel}). {note}
    </p>
  );
}
