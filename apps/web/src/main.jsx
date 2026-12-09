import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
import '@/index.css';
import { registerWebMcpTools } from '@/webmcp.js';

// Expose time tools to in-browser agents (WebMCP) once the page has loaded.
if (document.readyState === 'complete') {
  registerWebMcpTools();
} else {
  window.addEventListener('load', registerWebMcpTools, { once: true });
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
