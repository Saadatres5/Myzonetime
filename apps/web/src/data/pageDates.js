export const PAGE_LAST_MODIFIED = {
  '/about': '2026-12-15',
  '/india-time': '2026-12-15',
  '/time-calculator': '2026-12-15',
  '/time-difference': '2026-12-15',
  '/timezone': '2026-12-15',
};

export function getPageLastModified(pathname) {
  return PAGE_LAST_MODIFIED[pathname] || PAGE_LAST_MODIFIED[`/${pathname.split('/')[1]}`];
}
