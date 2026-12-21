// Schema dateModified per page family. 2026-12-16: audit-fix batches
// 1-3 changed templates/content sitewide (meta descriptions, footer
// language switcher, internal links, prose), and Push A quick wins the
// same day substantively changed the meeting planner, time calculator,
// timezone converter, unix-time, india-time, Paris/Riyadh and US
// regional pages, plus footer US-time-zone links on every page. Push B
// the same day added /florida-time, /what-time-zone-am-i-in,
// /us/mountain-time, /es/hora-colombia, /es/hora-venezuela and 26 city
// pages, and substantively changed the pages linking to them. Bump
// only on a real change.
export const PAGE_LAST_MODIFIED = {
  '/about': '2026-12-16',
  '/india-time': '2026-12-19',
  '/meeting-planner': '2026-12-20',
  '/world-clock-widget': '2026-12-20',
  '/time-calculator': '2026-12-19',
  '/time-difference': '2026-12-21',
  '/timezone': '2026-12-19',
  '/timezone/aest': '2026-12-19',
  '/timezone/jst': '2026-12-19',
  '/timezone/cst': '2026-12-20',
  '/athens': '2026-12-19',
  '/timezone-converter': '2026-12-20',
  '/unix-time': '2026-12-19',
  '/us': '2026-12-16',
  '/florida-time': '2026-12-16',
  '/what-time-zone-am-i-in': '2026-12-19',
  '/timezone/gst': '2026-12-19',
  '/dubai': '2026-12-19',
  '/time-difference-calculator': '2026-12-20',
  '/world-clock': '2026-12-20',
  '/time-zone-map': '2026-12-19',
  '/date-calculator': '2026-12-19',
  '/london': '2026-12-19',
  '/timezone/sgt': '2026-12-19',
  '/timezone/eet': '2026-12-19',
  '/hijri-calendar': '2026-12-19',
  '/es/hora-colombia': '2026-12-16',
  '/es/hora-venezuela': '2026-12-16',
  '/us/pacific-time': '2026-12-19',
  '/sydney': '2026-12-19',
  '/tokyo': '2026-12-19',
  '/sunrise-sunset': '2026-12-20',
  '/holidays': '2026-12-19',
  '/timer': '2026-12-20',
  '/moon-phase': '2026-12-20',
  '/hawaii-time': '2026-12-20',
  '/timezone/utc': '2026-12-20',
  '/timezone/gmt': '2026-12-20',
  '/timezone/est': '2026-12-20',
  '/timezone/pst': '2026-12-20',
};

export function getPageLastModified(pathname) {
  return PAGE_LAST_MODIFIED[pathname] || PAGE_LAST_MODIFIED[`/${pathname.split('/')[1]}`];
}
