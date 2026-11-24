import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * In-app navigation link WITHOUT an href, so search engines don't discover
 * parameterised "tool state" URLs (?cities=…, ?from=…). Those URLs are
 * deliberately noindex + disallowed in robots.txt; exposing them as crawlable
 * links only produces "Excluded by noindex" / "Blocked by robots.txt" noise.
 * Behaves like a link for visitors (click, Enter/Space, keyboard focus).
 */
export default function NoCrawlLink({ to, children, className = '', onClick, ...rest }) {
  const navigate = useNavigate();
  const go = (e) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey) { window.open(to, '_blank', 'noopener'); return; }
    navigate(to);
  };
  return (
    <a
      role="link"
      tabIndex={0}
      className={`cursor-pointer ${className}`}
      onClick={go}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(e); } }}
      {...rest}
    >
      {children}
    </a>
  );
}
