import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
import '@/index.css';
import { registerWebMcpTools } from '@/webmcp.js';

// WebMCP may be injected after the page's load event in supported browsers.
if (!registerWebMcpTools()) {
  const retryLimit = 40;
  let retries = 0;
  let retryTimer;
  const stopRetrying = () => {
    window.clearInterval(retryTimer);
    window.removeEventListener('load', retryRegistration);
  };
  const retryRegistration = () => {
    retries += 1;
    if (registerWebMcpTools() || retries >= retryLimit) {
      stopRetrying();
    }
  };

  if (document.readyState !== 'complete') {
    window.addEventListener('load', retryRegistration, { once: true });
  }
  retryTimer = window.setInterval(retryRegistration, 250);
}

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
