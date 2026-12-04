/**
 * Pages/tools hidden from the public site under Google Publisher / spam policy risk.
 * Keep definitions in source; do not delete. See docs/hidden-pages.md for restore steps.
 *
 * Modes:
 * - `gone` — omit from allTools / getStaticPaths so the URL 404s (fake-document risk).
 * - `noindex` — still build the page with robots noindex,nofollow; exclude from sitemap,
 *   hubs, nav, and ads (thin / doorway / other risk while content is fixed).
 */

export type HiddenPageMode = 'gone' | 'noindex';

export interface HiddenPageRecord {
  /** Path with trailing slash, e.g. `/tools/receipt-generator/`. */
  path: string;
  /** Tool or guide slug when applicable. */
  slug: string;
  kind: 'tool' | 'guide' | 'other';
  mode: HiddenPageMode;
  reason: string;
  /** How an owner restores the page after a policy decision. */
  restore: string;
}

/** Tools that must not be reachable (404). Source stays in `src/data/tools/`. */
export const HIDDEN_TOOLS_GONE: HiddenPageRecord[] = [
  {
    path: '/tools/receipt-generator/',
    slug: 'receipt-generator',
    kind: 'tool',
    mode: 'gone',
    reason:
      'Google Publisher Policies ban enabling dishonest/fake documents (passports, diplomas, and similar). A public receipt generator can be abused to fabricate payment proofs; owner asked to hide such tools pending a policy decision.',
    restore:
      'Owner approval required. Re-add `receiptGenerator` to `allTools` and `featuredToolSlugs` (if desired) in `src/data/tools/index.ts`, restore hub/index/llms/KEYWORD-MAP/relatedSlugs links, remove this record, update `docs/hidden-pages.md`, then `npm test && npm run audit`. Consider copy that states the tool is only for legitimate business payment records.',
  },
];

/** Built pages that stay offline for search (noindex,nofollow) — none yet beyond utilities. */
export const HIDDEN_PAGES_NOINDEX: HiddenPageRecord[] = [];

export const ALL_HIDDEN_PAGES: HiddenPageRecord[] = [
  ...HIDDEN_TOOLS_GONE,
  ...HIDDEN_PAGES_NOINDEX,
];

export const HIDDEN_TOOL_SLUGS_GONE = new Set(HIDDEN_TOOLS_GONE.map((h) => h.slug));

export function isHiddenToolGone(slug: string): boolean {
  return HIDDEN_TOOL_SLUGS_GONE.has(slug);
}
