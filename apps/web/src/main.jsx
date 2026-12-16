import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
import '@/index.css';
import { registerWebMcpToolsWithRetry } from '@/webmcp.js';
import { syncServerTime } from '@/lib/serverTime.js';

// Fallback WebMCP registration (early entry in index.html runs first;
// registrations are deduped, so this is a no-op when that succeeded).
registerWebMcpToolsWithRetry();

// Correct live clocks against the server clock (falls back to device
// time silently if the endpoint is unreachable).
syncServerTime();

const rootEl = document.getElementById('root');

// Use hydrateRoot when pre-rendered HTML is present (SSG mode),
// otherwise fall back to createRoot (pure SPA mode).
if (rootEl.innerHTML.trim()) {
  ReactDOM.hydrateRoot(
    rootEl,
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
