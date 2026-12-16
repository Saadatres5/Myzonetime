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
// Units verified in AdSense 2026-12-16: ADS3/Ad2/AD1 are responsive display
// units; ADS4 (2897255833) is a custom in-feed native unit and is NOT used
// for banner/rectangle/auto placements (format mismatch). Placements map to
// display units by type for clean reporting:
export const AD_SLOTS = {
  HOME_BANNER:         '2466398037', // ADS3 display responsive
  CITY_RECTANGLE:      '4199289981', // Ad2 display responsive
  TOOL_INLINE:         '9578619497', // AD1 display responsive
  WORLD_CLOCK_BANNER:  '2466398037',
  FOOTER_LEADERBOARD:  '2466398037',
  TIME_DIFF_INLINE:    '9578619497',
  TIMEZONE_PAGE:       '9578619497',
  CITY_BANNER:         '2466398037',
  CONVERTER_BANNER:    '2466398037',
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

    if (typeof window.adsbygoogle !== 'undefined' && window.adsbygoogle.loaded) {
      push();
      return;
    }
    // Loader is gated to ad-bearing pages at prerender time. If it is not
    // in the document (client-side navigation from an ad-less page, or a
    // shell-fallback route), inject it now — this component only mounts
    // where an ad unit exists, so ad-less pages never load it.
    let script = document.querySelector('script[src*="adsbygoogle"]');
    if (!script) {
      script = document.createElement('script');
      script.async = true;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${PUBLISHER_ID}`;
      script.crossOrigin = 'anonymous';
      document.head.appendChild(script);
    }
    script.addEventListener('load', push, { once: true });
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
