/**
 * Static path → path redirects (trailing-slash form). Kept in sync with
 * `public/_redirects` so the run-first Worker can emit a single absolute 301
 * instead of relative `_redirects` Locations or www→apex then alias chains.
 *
 * Placeholder rules (`:slug`) are handled separately in `resolvePathRedirect`.
 */

/** Exact source paths (with trailing slash when directory-like) → destination path. */
export const EXACT_PATH_REDIRECTS: Readonly<Record<string, string>> = {
  '/sitemap.xml': '/sitemap-index.xml',
  '/sitemap_index.xml': '/sitemap-index.xml',
  '/authors/': '/about/',
  '/tools/invoice/': '/tools/contractor-invoice/',
  '/tools/invoice-generator/': '/tools/contractor-invoice/',
  '/tools/receipt-generator/': '/tools/contractor-invoice/',
  '/tools/receipt-generator/embed/': '/tools/contractor-invoice/',
  '/privacy-policy/': '/privacy/',
  '/guides/how-to-create-a-contractor-estimate/':
    '/guides/construction-estimate-that-wins-jobs/',
  '/tools/estimate-generator/': '/tools/quote-estimate-generator/',
  '/tools/quote-generator/': '/tools/quote-estimate-generator/',
  '/tools/estimate/': '/tools/quote-estimate-generator/',
};

/** File-like sources that must not gain a trailing slash before lookup. */
const FILE_LIKE_SOURCES = new Set(['/sitemap.xml', '/sitemap_index.xml']);

/**
 * Normalize a request pathname for exact-map lookup: add trailing slash for
 * directory-like paths (not file extensions / known file-like sitemap aliases).
 */
export function normalizePathForRedirectLookup(pathname: string): string {
  if (!pathname || pathname === '/') return pathname || '/';
  if (FILE_LIKE_SOURCES.has(pathname)) return pathname;
  if (pathname.includes('.') && /\/[^/]+\.[a-zA-Z0-9]{1,16}$/.test(pathname)) {
    return pathname;
  }
  if (!pathname.endsWith('/')) return `${pathname}/`;
  return pathname;
}

/**
 * Resolve `_redirects`-equivalent path aliases and `/tools/:slug/null/` quiet paths.
 * Returns the destination pathname (with trailing slash when directory-like) or null.
 */
export function resolvePathRedirect(pathname: string): string | null {
  const nullMatch = pathname.match(/^\/tools\/([^/]+)\/null\/?$/);
  if (nullMatch) {
    return `/tools/${nullMatch[1]}/`;
  }

  const key = normalizePathForRedirectLookup(pathname);
  if (Object.prototype.hasOwnProperty.call(EXACT_PATH_REDIRECTS, key)) {
    return EXACT_PATH_REDIRECTS[key];
  }

  // Embed without trailing slash already covered by normalize; also accept
  // `/tools/receipt-generator/embed` via normalize → embed/
  return null;
}
