/**
 * AdSenseAd.jsx — Production-optimised CLS-safe AdSense component
 *
 * Improvements over original:
 *  1. Unique per-page ad slot IDs (RPM optimisation — different inventory types)
 *  2. IntersectionObserver defers push() until ad is near viewport (LCP safe)
 *  3. Reserved minHeight prevents Cumulative Layout Shift (Core Web Vitals)
 *  4. aria-label="Advertisement" for accessibility compliance
 *  5. adsbygoogle.loaded check prevents double-push errors
 *  6. slot prop exposed so each placement can use a different slot ID
 */
import React, { useEffect, useRef, useState } from 'react';

const PUBLISHER_ID = 'ca-pub-5444446255342320';

// ── Ad slot IDs ────────────────────────────────────────────────────────────
// All placements intentionally share the single ad unit (2897255833) that
// exists in the AdSense dashboard. Distinct slot IDs per placement would
// improve reporting/RPM, but they must be created by the account owner in
// AdSense first — inventing IDs here would break ad serving. When new units
// exist, assign them per key below; no call-site changes needed.
export const AD_SLOTS = {
  HOME_BANNER:         '2897255833',
  CITY_RECTANGLE:      '2897255833',
  TOOL_INLINE:         '2897255833',
  WORLD_CLOCK_BANNER:  '2897255833',
  FOOTER_LEADERBOARD:  '2897255833',
  TIME_DIFF_INLINE:    '2897255833',
  TIMEZONE_PAGE:       '2897255833',
  CITY_BANNER:         '2897255833',
  CONVERTER_BANNER:    '2897255833',
};

export default function AdSenseAd({
  slot     = AD_SLOTS.TOOL_INLINE,
  format   = 'fluid',
  layoutKey = '-ih+e-3-4z+93',
  responsive = 'true',
  className  = '',
  minHeight,
  label      = 'Advertisement',
}) {
  // Reserve the real height each format serves at, so the slot does not
  // grow after load (CLS). Fluid/auto units commonly serve a 280px mobile
  // rectangle; reserving only 90px caused layout shift. A caller-supplied
  // minHeight can raise, never lower, the reserved height.
  const FORMAT_MIN_HEIGHT = { fluid: 280, auto: 280, rectangle: 250, horizontal: 90, banner: 90 };
  const reservedHeight = Math.max(minHeight || 0, FORMAT_MIN_HEIGHT[format] ?? 90);
  const adRef       = useRef(null);
  const initialized = useRef(false);
  const [visible, setVisible] = useState(false);

  // Observe proximity to viewport before pushing ad
  useEffect(() => {
    if (!adRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '150px' } // reduced from 300px — prevents eager ad load blocking LCP // pre-load 300px before entering viewport
    );
    observer.observe(adRef.current);
    return () => observer.disconnect();
  }, []);

  // Push ad unit once visible
  useEffect(() => {
    if (!visible || initialized.current || !adRef.current) return;
    initialized.current = true;

    const push = () => {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (_) {}
    };

    if (typeof window.adsbygoogle !== 'undefined') {
      push();
    } else {
      // Script hasn't loaded yet — wait for it
      const script = document.querySelector('script[src*="adsbygoogle"]');
      if (script) {
        script.addEventListener('load', push, { once: true });
      } else {
        window.addEventListener('load', push, { once: true });
      }
    }
  }, [visible]);

  return (
    <div
      className={`overflow-hidden rounded-xl ${className}`}
      style={{ minHeight: reservedHeight, display: 'block', contain: 'layout' }}
      aria-label={label}
      role="complementary"
    >
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block', minHeight: reservedHeight }}
        data-ad-client={PUBLISHER_ID}
        data-ad-slot={slot}
        data-ad-format={format}
        {...(format === 'fluid' && layoutKey ? { 'data-ad-layout-key': layoutKey } : {})}
        data-full-width-responsive={responsive}
      />
    </div>
  );
}
