# SEO / policy issues log (Docuklin)

Living audit log. Update when an issue type is found or fixed. Recurring checklist also lives in **`AGENTS.md`**. Policy source: [`docs/google-policy-brief.md`](./google-policy-brief.md) (2026-12-04). Hidden URLs: [`docs/hidden-pages.md`](./hidden-pages.md).

Last audit pass: **2026-12-28** (PR #70: consent/GPC/CSP, privacy completeness, 6 December URLs, `/404/` HTTP 404, homepage badges).

---

## Issue types

### 1. Trust / YMYL (legal templates)

| Finding | Pages | Fix / status |
|---------|-------|--------------|
| Legal disclaimer must state not legal advice + jurisdiction + consult licensed attorney | All `isLegalAdjacent` tools | Strengthened `toolDisclaimerBanner` / `toolTrustDisclaimer` in `src/lib/disclaimers.ts` (2026-12-04) |
| Visible last updated / last reviewed | Tools + guides | Already on tool byline + guide byline (`updatedAt`); bump on real edits only |
| Methodology / how templates are made | `/methodology/` | Exists; changelog row added for this PR |
| About / E-E-A-T without invented credentials | `/about/` | Exists; owner TODO: longer bio / LinkedIn / X when real profiles exist — do **not** invent. **2026-12-28:** removed public “site config” / deployment-docs wording; page ties Docuklin to `docuklin.com`. |
| Privacy / consent / CCPA / GPC incomplete | `/privacy/`, `/cookies/`, banner, Analytics | **2026-12-28 (PR #70):** denied-by-default Consent Mode; GA4 after Accept; GPC opt-out; Cookie settings; `_ga*` wipe; privacy controller/GDPR/retention/CCPA; DoubleClick + partner-sites; Cloudflare + badge hosts. Keep `/privacy/` `noindex`. |
| No attorney-reviewed claims | Sitewide | Policy + content rules; audits/voice guide |

### 2. Keyword cannibalization

| Cluster | Competing URLs | Primary | Fix / status |
|---------|----------------|---------|--------------|
| Wedding videography contract | `/tools/videography-contract/`, `/tools/wedding-videography-contract-template/`, `/guides/wedding-videography-contract/` | **Tool:** wedding-videography-contract-template; **Guide:** how-to | **2026-12-06:** GSC still showed wedding queries ranking the corporate tool (~40+ impressions on “wedding videography contract” alone). Kept both URLs (distinct field models—not near-duplicates; no 301). Stripped wedding lead/FAQ wording from corporate tool; clauses guide + KEYWORD-MAP + vendor checklist + llms now point wedding CTAs at the wedding template; corporate `toolGuideMap` no longer lists the wedding how-to first. |
| Construction quote / estimate | `/tools/quote-estimate-generator/`, `/tools/construction-estimate-template/`, `/guides/construction-estimate-that-wins-jobs/` | **Tool:** construction-estimate-template; **Guide:** how-to | **2026-12-09:** GSC still gave most “construction quote generator” impressions to quote-estimate (~35 vs ~10). Construction title/H1/meta now lead with **Construction Quote & Estimate**; quote-estimate explicitly not-for-construction + FAQ + trade/billing-quote sections; KEYWORD-MAP + Vitest `quote-construction-cannibalization` |
| Video production vs videography | video-production-contract vs videography-contract | production = brand milestones; videography = corporate general | Cross-links kept; no merge |
| Work order vs invoice vs estimate | guide + three tools | Guide owns compare intent; tools own generators | Guide strengthened; KEYWORD-MAP already distinct |

Full map: [`docs/KEYWORD-MAP.md`](./KEYWORD-MAP.md) — one primary query per URL.

### 3. Thin / near-duplicate templated pages

| Finding | Pages | Fix / status |
|---------|-------|--------------|
| Short worked examples / generic FAQ | Many tools (podcast, flyer, rental, photography, freelance web, event vendor, simple NDA, work order, trade presets, tattoo) | Expanded unique what-to-include, worked examples, FAQs (2026-12-04). Prefer unique content over hide. |
| Trade estimate presets share field model | roofing/painting/landscaping/flooring/handyman/pressure-washing/cleaning | Allowed (same math, different defaults + copy). Not doorway pages. |
| Exterior-wash + consent near-duplicates (5-word overlap) | gutter / window / pressure washing; minor tattoo / piercing | **2026-12-28:** differentiated in place (distinct companies, cities, jobs, worked examples). No 301 merge — intents differ (lf gutters vs panes vs sq ft wash). |
| Thin `/studies/` index (~55 words) | `/studies/` | **Kept indexable** (real study already linked). Expanded intro: what studies are, citeable snapshots, what ships next (2026-12-06). Noindex would hide a valid hub. |
| Branded titles over 60 chars | ~22 tools/guides/hubs/home | Shortened source titles; priority phrases kept for construction + free pressure washing estimate (2026-12-06). Vitest `page-titles-under-60`. |

### 4. Indexing / discovery

| Finding | Pages | Fix / status |
|---------|-------|--------------|
| Tool LCP/schema diagrams 404 | 11 tools referencing `/images/tools/<slug>.svg` without files | **2026-12-09:** added missing SVGs; `resolveToolPreviewImage` fallback; Vitest + `scripts/audit/tool-preview-images.mjs` |
| Construction estimate guide “discovered not indexed” (owner GSC) | `/guides/construction-estimate-that-wins-jobs/` | Already in sitemap; bumped `updatedAt`; inbound from construction tool + hubs; post-deploy IndexNow + GSC Request indexing (owner) |
| Simple NDA “unknown” (owner) | `/tools/simple-nda/` | Already in sitemap + contracts hub which-table; content expanded; post-deploy Request indexing |
| Receipt generator removed from public catalog | `/tools/receipt-generator/` | **Hidden gone + 301 → `/tools/contractor-invoice/`** (owner keep-gone 2026-12-14) — see hidden-pages.md |
| GSC “Page with redirect” (Dec 17 2026 email) | http/www hosts; `/tools/receipt-generator/`; www+alias chains | **2026-12-18:** not sitemap noise. Expected permanent redirects + chain fix via Worker `canonicalRedirectForRequest` + CF www alias rules. Do not Validate-fix redirect sources into 200s. |
| Utility pages | cookies/privacy/terms | Intentional noindex; not in sitemap |
| Six December URLs weak / unindexed (GSC audit) | `/guides/handyman-estimate-disclaimer/`, `/tools/gutter-cleaning-estimate/`, `/tools/minor-tattoo-consent-form/`, `/tools/final-invoice-after-deposit/`, `/tools/piercing-consent-form-template/`, `/tools/window-cleaning-estimate/` | **2026-12-28:** inbound contextual links + distinct examples; `updatedAt` bumped. Post-deploy: GSC sitemap resubmit + Request indexing (owner). |
| `/404/` served as HTTP 200 | `/404/`, `/404` | **2026-12-28:** Worker returns HTTP **404** with styled 404 body. |

### 5. Structured data

| Finding | Pages | Fix / status |
|---------|-------|--------------|
| BreadcrumbList “Unnamed item” (GSC) | Tools/guides/hubs | Owner indexing report (2026-12-04): Breadcrumbs PASS on 68 URLs with **0 errors** — “Unnamed item” is how Google **labels** a BreadcrumbList in the UI, not a failure. Still hardened `breadcrumbJsonLd` with nested `item` `@id` + `name` for clarity (`src/lib/seo.ts`) |
| Construction guide not indexed | `/guides/construction-estimate-that-wins-jobs/` | Differentiated to bid-checklist intent (title/H1/answer-first); defers generator + business-estimate guide (2026-12-04) |
| Simple NDA not indexed | `/tools/simple-nda/` | Clause-by-clause + jurisdiction copy; hub + NDA guide descriptive links (2026-12-04) |
| HowTo step names “Step N” | Tool HowTo JSON-LD | Steps use visible step text as `name` |
| FAQPage / HowTo rich results | Sitewide | Deprecated for Google rich results (May 2026 / earlier). Visible FAQ/how-to HTML kept; JSON-LD only when matching visible content — **not** for rich-result chasing. No fake AggregateRating on WebApplication. |
| Duplicate brand `alternateName` | Home WebSite / Organization | **2026-12-28:** `alternateName` is `docuklin.com` (do not repeat `Docuklin` when short name equals brand). Homepage `@graph` remains one WebSite + Organization + Person. |

### 6. Policy-risk generators

| Finding | Pages | Fix / status |
|---------|-------|--------------|
| Receipt generator (forgeable payment proofs) | `/tools/receipt-generator/` | **gone + 301 → contractor-invoice**; source retained; documented in hidden-pages.md |
| Doctor’s notes / pay stubs / IDs / diplomas | — | None found in repo |

### 7. AI search readiness

| Finding | Status |
|---------|--------|
| Answer-first leads | Tools/guides already use `answerFirst`; strengthened on edited pages |
| Question H2s + tables | Present on comparison guides; expanded where edited |
| robots.txt AI bots | OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot/User, Applebot, Bingbot Allow; GPTBot + Google-Extended remain Allow (owner note in AGENTS.md) |
| llms.txt | Present; exclude hidden tools from public catalogs |
| IndexNow | Already wired (do not add second submitter) |
| Embed CSP dual headers | Live `/tools/*/embed/` had global `frame-ancestors 'self'` **and** `frame-ancestors *` (AND-combined → still blocked). Detach global CSP on embed routes and re-emit full CSP with `frame-ancestors *` (2026-12-06). |

---

## Owner TODOs (not invented in code)

1. Add real author LinkedIn / X / longer bio via `PUBLIC_AUTHOR_*` when profiles exist.
2. After deploy: IndexNow + GSC Request indexing for changed/new-priority URLs; confirm Dec 2026 core **and spam** update status before large follow-up ships. Mark GA4 key event `document_downloaded`.
2b. **PR #70 post-deploy (owner):** AdSense `ads.txt` live recheck (file unchanged); GSC sitemap resubmit + Request indexing for the six December URLs; Website Launches claim + homepage badge image verification.
3. Decide whether to restore receipt generator with stricter legitimate-use framing, or keep gone.
4. AdSense account “Check account information” is an owner/payments issue — agents must not alter ads.txt or ad code for that.
