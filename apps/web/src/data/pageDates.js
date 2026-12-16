// Schema dateModified per page family. 2026-12-16: audit-fix batches
// 1-3 changed templates/content sitewide (meta descriptions, footer
// language switcher, internal links, prose), so these families were
// substantively modified on that date. Bump only on a real change.
export const PAGE_LAST_MODIFIED = {
  '/about': '2026-12-16',
  '/india-time': '2026-12-16',
  '/time-calculator': '2026-12-16',
  '/time-difference': '2026-12-16',
  '/timezone': '2026-12-16',
};

export function getPageLastModified(pathname) {
  return PAGE_LAST_MODIFIED[pathname] || PAGE_LAST_MODIFIED[`/${pathname.split('/')[1]}`];
}
