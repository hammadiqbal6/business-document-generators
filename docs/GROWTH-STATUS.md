# Growth / SEO status

Living tracker for Docuklin SEO and growth work. **Read this before planning growth, SEO, or content work.** Update **this file and `README.md`** in the **same PR** when an item is completed, started, or added (Done / Remaining). Do not invent metrics, dates, or off-repo actions — only record owner-reported or in-repo facts.

Settled technical SEO policy (IndexNow wiring, jev-seo false alarms, title/schema rules) still lives under **SEO state** in `AGENTS.md`. This file holds current metrics and the work queue.

Last updated: **2026-12-28** (PR #70 pack + progress log: consent, indexing, badges, post-merge owner items)

---

## Baseline metrics

As of **2026-11-17** (owner-reported GSC/GA4 window) unless noted; **3-month GSC** row from owner on **2026-11-25**; **indexing snapshot 2026-12-04** from owner URL Inspection export (`docs/docuklin-indexing.md`); **Search Analytics last 30 days (Nov 5–Dec 4 2026, owner task brief):** **2** clicks, **1,740** impressions, avg position **64.9** (mostly US). **GSC API pull 2026-12-09** (property `https://docuklin.com/`, Nov 5–Dec 7): top pages by impressions include `/tools/quote-estimate-generator/` (~465 imp, 1 click, pos ~65), `/tools/videography-contract/` (~272), `/tools/tattoo-consent-form-template/` (~164), `/hubs/contracts/` (~148); query **construction quote generator** still split (~35 imp on quote-estimate vs ~10 on construction template).

| Source | Fact |
|--------|------|
| Site | [docuklin.com](https://docuklin.com) |
| Stack | Astro on Cloudflare Workers (`worker` name: `business-document-generators`) |
| GA4 | Measurement ID `G-HR4DDMD97H` (property `559564505`) |
| Build env | Build-time `PUBLIC_*` in Workers Builds env (production env overrides `siteDefaults`) |
| GSC (last 28 days → 2026-11-17) | **0** clicks, **486** impressions, avg position **58.9** |
| GSC (last 3 months → ~2026-11-25, owner) | **1** click, **763** impressions, avg position **62.4**; top queries: estimate generator, estimate generator free, wedding videography contract, construction quote generator, free estimate, video production contract; top pages: `/tools/videography-contract/`, `/hubs/contracts/`, `/tools/quote-estimate-generator/` |
| GSC (last 30 days → 2026-12-04, owner brief) | **2** clicks, **1,740** impressions, avg position **64.9** |
| GSC API (Nov 5–Dec 7 2026, this PR) | Quote-estimate ~465 impressions / 1 click; construction quote generator still cannibalized toward quote-estimate before this fix |
| Indexing (GSC URL Inspection of sitemap, 2026-12-04) | **72** Submitted and indexed / **74** sitemap URLs; **2** Discovered – currently not indexed: `/tools/simple-nda/`, `/guides/construction-estimate-that-wins-jobs/`; Breadcrumbs rich results PASS (0 errors) on 68 URLs |
| GA4 (28 days) | **3** users (historical; 2026-12-28 opt-in defaults will lower unconsented counts; Cloudflare page views include bots) |
| Domain rating | Ahrefs-style DR **2** (owner-reported, earlier window) |

---

## Done

In-repo and confirmed off-repo completions.

- **2026-12-28 — Privacy / consent / CSP / homepage / indexing pack (PR #70):**
  - **Consent Mode v2 opt-in everywhere:** all four signals default **denied**; GA4 loads only after Accept; banner mentions analytics + advertising; footer **Cookie settings** reopens choice; reject/withdraw expires `_ga` / `_ga_*`; honor Global Privacy Control as opt-out. Google Signals / ad personalization disabled in gtag config when ads are off. **Why:** AdSense/GDPR/CCPA audit — outside EEA/UK/CH, GA4 previously set `_ga` before any choice and all four signals defaulted to granted while the banner mentioned analytics only.
  - **Legal pages:** `/privacy/` (controller Hammad Iqbal operating Docuklin, GDPR bases/rights, retention, transfers, CCPA, DoubleClick + partner-sites, Cloudflare hosting/Web Analytics, directory badge hosts); `/cookies/` + `/terms/` (operator + governing law) + about/methodology/contact cleanup (no internal config wording); contact form `method="post"` + privacy notice. **Why:** compliance audit — controller/rights/retention/CCPA missing; public pages leaked `PUBLIC_*` / “site config” wording.
  - **CSP:** bare `https://analytics.google.com` in connect-src; `form-action 'self'`; homepage badge hosts listed in img-src. **Why:** wildcard `*.analytics.google.com` missed the bare GA4 host; `form-action` was unset; new badge images need allowed origins.
  - **A11y + HTTP 404:** embed pages wrap content in `<main>`; `#doc-preview` is keyboard-focusable (`tabindex="0"` + region label). Worker forces HTTP **404** on `/404` and `/404/`. **Why:** keyboard users could not reach the scrollable preview; GSC/indexing audit — styled 404 HTML was served as **200**.
  - **Brand / homepage:** WebSite/Organization `alternateName` deduped to `docuklin.com`; homepage title/meta/about tie Docuklin ↔ docuklin.com; interactive quick estimate generator above the fold. **Why:** schema duplicated the brand short name; homepage was a link list; brand was weakly tied to the domain.
  - **Website Launches + dofollow badges:** verification meta `websitelaunches-verification`; homepage-only Featured-on strip (RanksYou, directree, SiftFox, ToolLaunches, Fazier, yourhack text); directory badges removed from global footer; `rel="noopener"` (no `nofollow` on verification badges). **Why:** free dofollow backlink verification after deploy.
  - **Long-tail differentiation + inbound links:** distinct worked examples (gutter Maple Ridge/Grand Rapids; window Pane & Track/Boise storefront; pressure SprayLine/Raleigh; minor Northline/guardian; piercing Cartilage & Co./helix; final invoice close-out; handyman disclaimer Oak & Nail/Providence). Visible inbound prose from indexed tools/hubs/guides into the six previously weak URLs. Vitest: consent-opt-in, worker-404, a11y-preview-embed, directory homepage badges, internal-link-targets. **Why:** GSC indexing audit — six December URLs still weak/unindexed; gutter/window/pressure-washing (and consent) copy overlapped. Kept `noindex, follow` on privacy/terms/cookies/embeds; kept receipt-generator **301**.
  - Google policy stay-current **2026-12-28:** spam policies still Last updated **2026-11-23**; AdSense Program policies **Aug 4, 2026**; Jan 2027 core still Information (Dec 16); Dec 2026 core completed. **ads.txt / AdSense snippet / IndexNow key untouched.**
  - AI-style heuristic: edited guides `tattoo-consent-documentation` and `handyman-estimate-disclaimer` **PASS**. HF detector not run in this environment.
  - **In-repo progress 2026-12-28:** PR #70 implements the pack; post-merge owner items are Remaining `0il` (do not invent console results).
- **2026-12-18 — SEO/UX long-tail expansion (this PR):**
  - **Truncated intros:** removed `shortLead(40)` word-trim on `/tools/[slug]/` so every tool renders the full `answerFirst` (no mid-sentence cutoffs). Vitest `tests/tool-lead-no-truncation.test.ts`.
  - **Editor friction:** `DocumentGeneratorLazy` auto-mounts the full React editor on idle for tool pages (skeleton reserved height for CLS; no click/typing gate). Vitest `tests/generator-auto-mount.test.ts`.
  - **AdSense off until approval:** `ADSENSE_APPROVED=false` in `siteDefaults.mjs` hard-gates script + slots even if Workers Builds still has `PUBLIC_ADS_ENABLED=true`. Documented in `docs/ADSENSE.md`.
  - **Striking-distance titles/meta:** deposit invoice (50% & proforma + final-invoice example), simple NDA (1-page mutual/one-way), pressure washing estimate & quote template, construction estimate & quote + copy-ready disclaimer examples; corporate videography callout → wedding template.
  - **New tools/guide:** `final-invoice-after-deposit`, `minor-tattoo-consent-form`, `piercing-consent-form-template`, `gutter-cleaning-estimate`, `window-cleaning-estimate`, guide `handyman-estimate-disclaimer` (`longtail-expansion.ts` + hubs/KEYWORD-MAP/llms/Vitest).
  - **Internal links:** Boosted crawlable inbound source pages for deposit invoice, simple NDA, pressure washing, tattoo consent, and `/studies/free-invoice-contract-tools-cost/` (Vitest `tests/internal-link-targets.test.ts` ≥15 / ≥8). Wedding hub exact anchor verified. Google policy stay-current 2026-12-18 (spam Last updated **2026-11-23**; Jan 2027 core Information). `ads.txt` / IndexNow untouched.
- **2026-12-18 — GSC “Page with redirect” follow-up (this PR):**
  - **Cause:** Live sitemap (76 URLs) has **0** redirecting locs; internal links already use final 200 URLs. GSC rows are (1) expected **http→https** / **www→apex**, (2) intentional **301** for policy-hidden `/tools/receipt-generator/` (still ~16 impressions; referring URLs stale), and (3) **two-hop chains** when zone Dynamic Redirect mapped `www` → same path on apex, then `_redirects` / slash rules fired again (relative `Location` on apex aliases).
  - **Fix:** Worker `canonicalRedirectForRequest` resolves host + path aliases + `/index.html` + trailing slash in **one absolute** hop (`src/lib/pathRedirects.ts` + `workerRedirect.ts`). `LEGACY_REDIRECT_HOSTS` includes `www.docuklin.com`. Cloudflare zone Dynamic Redirect: added www **alias single-hop** rules (receipt/invoice/estimate/authors/privacy-policy/sitemap); kept general www→apex. Vitest covers map sync with `public/_redirects`.
  - **Not a bug:** Do **not** “Validate fix” expecting http/www/alias sources to become 200 — Google correctly labels permanent redirects as “Page with redirect.” After deploy, Request indexing on **final** URLs only (`/tools/contractor-invoice/`, etc.).
  - Google policy stay-current **2026-12-18:** Dec 2026 core shows completed duration; **January 2027 core** Information (Dec 16); spam policies still Last updated **2026-11-23**; AdSense Program policies **Aug 4, 2026**. Updated `docs/google-policy-brief.md` + `AGENTS.md`. ads.txt / AdSense / IndexNow untouched.
- **2026-12-14 — Directree listing claim:** sitewide `<meta name="directree-verify" content="directree-verify=a15b19d06415866124f19e92f18639ee">` in `Head.astro` to claim the free [directree.io](https://directree.io/) listing (**nofollow**; no reciprocal badge on Docuklin). Token refreshed 2026-12-14 (replaced prior `4e4ff09a…` value; single tag).
- **2026-12-14 — GSC Page indexing cleanup (merged #65):**
  - **Not found (404):** Owner keep-gone for `/tools/receipt-generator/` (Publisher Policies). Changed from soft 404 to **301 → `/tools/contractor-invoice/`** (closest legitimate invoice tool); same for `/embed/`. Still omitted from `allTools` / sitemap; no crawlable internal links. Documented in `docs/hidden-pages.md`, KEYWORD-MAP, seo-issues.
  - **Page with redirect:** Confirmed GSC redirect rows are expected **http→https** and **www→apex** only. `/tools/videography-contract/` stays a live **200** (not consolidated). Hardened indexing audit: sitemap/canonical/`og:url` must be `https` + non-www + match `PUBLIC_SITE_URL` / siteDefaults. No in-repo http/www/canonical-to-redirect-source findings on built pages.
  - **Excluded by noindex:** Verified embeds + `/cookies/` `/privacy/` `/terms/` stay out of sitemap (Astro filter + expected-path inventory). Removed crawlable “Open embeddable version” `<a href=…/embed/>` from tool pages (iframe URL remains in copy snippet only) so crawlable pages do not unnecessarily link embeds. Footer legal links kept.
  - Google policy stay-current **2026-12-14:** spam policies still Last updated **2026-11-23**; AdSense Program policies **Aug 4, 2026**; Dec 2026 spam update shows completed duration on dashboard; Dec 2026 core still Information. Updated `docs/google-policy-brief.md` + `AGENTS.md`. ads.txt / AdSense / IndexNow untouched.
- **2026-12-09 — Round 2 SEO brief (this PR):**
  - **Technical:** Article JSON-LD includes `image` (guide/study OG); guide “Generate this document” CTA text `#1a1a1a` on gold accent (≥4.5:1); meta descriptions trimmed/lengthened into **120–155**; generator shell uses `requestIdleCallback` hydrate (`DocumentGeneratorLazy`) to cut contractor-invoice blocking; P0 tool SVGs already done in Round 1 (skipped rework).
  - **GSC clusters:** Wedding C1 no-redirect — corporate videography callout + exact anchor “wedding videography contract”; contracts hub meta leads category not wedding; wedding tool answerFirst uses high-impression phrases once each. How-to-price retitled **How to Quote a Job**; cluster phrases on tattoo/podcast/flyer/photo/web; estimate vs quote + payment-terms / contractor-invoice / receipt / WO-PO / service-agreement / change-order question H2s.
  - **User questions + guide:** Visible Q&A sections on mapped pages; **new** `/guides/conditional-vs-unconditional-lien-waivers/` (conditional vs unconditional, progress vs final, when to sign, notarization by state, should you sign before paid). Sources: Cornell LII, California CSLB, Civil Code §§ 8120–8138, Arizona A.R.S. § 33-1008. No FAQPage chasing; no 50-state doorway set.
  - **Internal linking:** Source→target pairs + hub intro uniqueness for estimates; relatedToolSlugs / toolGuideMap / visible sections for weak pages (painting↔how-to-quote, late-fee↔payment terms, WO↔PO guide, timesheet↔line totals, wedding peers).
  - **New tools (2):** `/tools/scope-of-work-template/` (contracts, legal-adjacent) and `/tools/deposit-invoice-template/` (deposit/proforma, CA B&P §7159.5 cited). Full SEO wiring: SVG/OG, documentModel, KEYWORD-MAP, hubs, llms, peers, Vitest. Tool count **33 → 35**. Bid Proposal + Payment Reminder deferred (Remaining).
  - **Skipped (owner pending):** CSP `_headers` GA4 host widen (PR note only); Dutch tattoo; model release; DJ/cleaning/lawn contracts.
  - ads.txt / AdSense / IndexNow untouched. IndexNow / GSC Request indexing: **post-deploy only**.
- **2026-12-09 — Round 1 on-repo SEO/growth fixes (same PR):**
  - **P0 tool preview images:** 11 missing `/images/tools/<slug>.svg` files added (trade presets, wedding/video production contracts, lien waiver, late-fee calculator). Tool pages + JSON-LD use `resolveToolPreviewImage()` with fallback to the flagship estimate SVG. Vitest `tests/tool-preview-images.test.ts` + audit step `scripts/audit/tool-preview-images.mjs`.
  - **Construction quote cannibalization:** Differentiated in place (no new pages): construction title/H1/meta lead with **Construction Quote & Estimate**; quote-estimate stays on free service estimate / billing quote; Vitest `quote-construction-cannibalization`.
  - **CTR titles/meta:** refreshed high-impression zero-click tools/hubs/guides within branded ≤60 rules.
  - **GA4 key conversion:** **`document_downloaded`** once per successful PDF/DOCX export. **Owner: mark as GA4 key event.**
  - **Google policy stay-current (2026-12-09):** December 2026 spam update (Information, Dec 8) + December 2026 core still Information; spam policies Last updated **2026-11-23**; AdSense Program policies **Aug 4, 2026**. Updated `docs/google-policy-brief.md` + `AGENTS.md`.
  - **Out of repo (listed only):** Cloudflare WAF rules for scanner traffic on `/.env`, `/wp-admin`, `.aws` — ops, not code.
- **2026-12-06 — SEO audit follow-ups (titles / studies / embed CSP):**
  - Shortened ~22 branded `<title>`s to ≤60 chars at the data/config source (homepage, hubs, tools, guides). Priority phrases kept first: **construction estimate generator**, **free pressure washing estimate**. Vitest `tests/page-titles-under-60.test.ts`.
  - `/studies/`: expanded useful intro (what studies are, citeable dated tables, what ships next) instead of noindex — a real study is already linked; hub stays in sitemap.
  - Embed framing: live site sent **two** CSPs (`frame-ancestors 'self'` + `frame-ancestors *`); browsers AND-combine them so third-party embeds stayed blocked. `_headers` now detaches global CSP on `/tools/:slug/embed/*` and re-emits the full allowlist with `frame-ancestors *`. Vitest `tests/embed-headers-csp.test.ts`.
  - KEYWORD-MAP + `docs/seo-issues.md` updated. Bumped `updatedAt` **2026-12-06** on edited tools/guides. Google policy stay-current: spam policies still Last updated **2026-11-23** (matches brief). Did **not** change ads.txt or AdSense tag. IndexNow / GSC Request indexing: post-deploy only.
- **2026-12-06 — Wedding videography cannibalization + tool LCP (earlier PR):**
  - **Approach (no redirect):** GSC (Nov 5–Dec 4) showed `/tools/videography-contract/` still winning wedding queries (e.g. ~40 impressions for “wedding videography contract”, ~39 for “contract for wedding videographer”) while `/tools/wedding-videography-contract-template/` lagged. Pages are **not** near-duplicates (corporate brand-film fields/clauses vs ceremony timeline/rain-plan defaults), so kept both self-canonical URLs and differentiated further instead of a 301.
  - Corporate tool: removed wedding wording from answer-first lead and FAQ question; deferred ceremony-day coverage with a single internal link; `relatedSlugs` / `toolGuideMap` no longer prioritize the wedding how-to.
  - Wedding template kept as KEYWORD-MAP + guide primary; clauses guide wedding worked example / copyright / FAQ CTAs → wedding template; vendor checklist related tools → wedding template; llms question maps updated.
  - **LCP:** restored above-the-fold tool diagram on `/tools/[slug]/` with `loading="eager"` + `fetchpriority="high"` (compact max-height so the form shell stays near the fold); removed the late lazy figure.
  - Vitest `tests/wedding-videography-cannibalization.test.ts`. Bumped `updatedAt` **2026-12-06** on changed tools/guides. IndexNow / GSC Request indexing: post-deploy only.
  - Google policy stay-current (2026-12-06): spam policies still Last updated **2026-11-23**; AdSense Program policies **Aug 4, 2026**; Dec 2026 core update still dashboard “Information” (preannounced)—no brief rewrite required. Did **not** change ads.txt or AdSense tag.
- **2026-12-04 — GSC ranking + policy pack (merged):**
  - Confirmed canonical origin `https://docuklin.com`; Cloudflare Workers Builds deploy from `main` (`npx wrangler deploy && node scripts/indexnow.mjs`).
  - Cannibalization: wedding template owns wedding videography; corporate videography tool refocused; construction quote/estimate primary on construction template; construction guide narrowed to bid-checklist intent; WO vs invoice guide strengthened.
  - Thin tools expanded (tattoo consent, simple NDA, creative/contracts/trade presets). Trust disclaimers strengthened (jurisdiction + licensed attorney).
  - BreadcrumbList JSON-LD nested `name` + `@id` (UI “Unnamed item” label is not a GSC error per 2026-12-04 inspection export).
  - **Hidden gone (404):** `/tools/receipt-generator/` — `docs/hidden-pages.md` / `src/data/hidden-pages.ts`.
  - Policy docs: `docs/google-policy-brief.md`, `docs/seo-issues.md`, `docs/docuklin-indexing.md`, AGENTS.md AI-search + stay-current, `.cursor/rules/google-policies.mdc`, `.cursor/skills/google-policy-check/`.
  - Simple NDA strengthened + contracts hub “Share confidential info” row, hub FAQ, and NDA guide inbound links for crawl priority.
  - Construction cluster: kept `/guides/construction-estimate-that-wins-jobs/` (differentiated to remodel **bid checklist**); generator owns quote/estimate queries; no 301 of the guide.
  - Breadcrumb “Unnamed item”: nested `name` + `@id` on BreadcrumbList; GSC inspection export already PASS (0 errors) on 68 URLs — UI label ≠ failure.
  - Sitemap `lastmod` via bumped `updatedAt` **2026-12-04** on changed tools/guides (content-dates).
  - Did **not** change ads.txt or AdSense tag. IndexNow not run in PR (post-deploy only).
  - **Post-deploy GSC Request indexing (owner):** priority `/tools/simple-nda/`, `/guides/construction-estimate-that-wins-jobs/`; also `/tools/construction-estimate-template/`, `/tools/quote-estimate-generator/`, `/tools/work-order/`, `/tools/photography-contract-template/`, `/tools/videography-contract/`, `/tools/wedding-videography-contract-template/`, `/tools/freelance-web-design-contract/`, `/tools/event-wedding-vendor-contract/`, `/tools/service-agreement-template/`, `/tools/tattoo-consent-form-template/`, `/tools/rental-lease-application/`, `/tools/podcast-script-template/`, `/tools/real-estate-flyer-template/`, `/tools/handyman-estimate/`, `/tools/pressure-washing-estimate/`, `/tools/cleaning-estimate/`, `/guides/nda-basics-for-freelancers/`, `/guides/work-order-vs-invoice-vs-estimate/`, `/guides/wedding-videography-contract/`, `/guides/what-to-include-on-a-receipt/`, `/hubs/contracts/`.
  - **Pre-merge cleanup:** removed broken “payment-receipt PDF” find-replace copy; no live links to `/tools/receipt-generator/`; hub no longer implies a receipt tool; scaffold lead-ins (`Practical version:`, `Example walkthrough:`, `Label sample numbers as examples.`, `Name every room in scope.`) stripped from guides; WO table link relabeled to the receipt guide title.
- **2026-11-29 — Static ads.txt (this PR):**
  - Committed `public/ads.txt` with exact seller line `google.com, pub-9917549241084882, DIRECT, f08c47fec0942fa0` (no BOM; single trailing newline).
  - Removed `src/pages/ads.txt.ts` so `/ads.txt` is not build-env dependent and cannot collide with a static file. `src/lib/adsTxt.ts` now holds the expected-line constant for tests/audit only.
  - AdSense audit always requires that line in `public/` + `dist/`; Vitest covers body/BOM; `_headers` adds `Cache-Control` for `/ads.txt`.
  - Live probe before change: apex `/ads.txt` already 200 `text/plain` with the seller line when env was set; `www` 301 → apex (same path); AdsBot/Mediapartners UAs 200; `/ads.txt/` is 404 (FILE_EXT skips slash redirect — expected).
  - Likely AdSense “ads.txt not found” cause: earlier builds without `PUBLIC_ADSENSE_PUBLISHER_ID` (or the pre–PR #18 comment-only static file) served no `google.com, …` seller line, so the crawler treated ads.txt as missing/unauthorized.
- **2026-11-29 — Study pricing re-verification (earlier PR):**
  - Corrected `/studies/free-invoice-contract-tools-cost/` from attached Nov 29 2026 re-verification CSV (no live competitor fetches in this PR): HoneyBook Starter $18/mo yearly / $36 monthly, Essentials $29.50 yearly / $59 monthly; softened free-trial length (not stated on pricing page); Moxie Starter monthly $12 (annual $10/$120 unchanged); Joist Basics list $10/mo monthly with temporary $7.50 holiday promo (removed $12 figure); Google Workspace Business Starter $7/user/mo annual; Xero note that promo ends Nov 30 2026. Last verified / `updatedAt` remains **2026-11-29**. Vitest asserts these facts.
  - IndexNow / GSC Request indexing: post-deploy only (not run in this PR).
- **2026-11-29 — Free invoice/contract tools cost study (merged #60):**
  - New indexable study `/studies/free-invoice-contract-tools-cost/` (+ `/studies/` index): original 20-tool pricing snapshot from live public pages (check date 2026-11-29), sortable comparison table, key findings with counts, methodology, cite-this block (canonical docuklin.com URL), embeddable chart SVG under `/studies/…-chart.svg`, FAQ, Article + Dataset + FAQPage + BreadcrumbList JSON-LD.
  - Discovery: KEYWORD-MAP, `expected-sitemap-paths` + `content-dates` lastmod, llms.txt / llms-full question maps + Studies section, footer Company link, methodology changelog, inbound link from `/guides/invoice-vs-estimate/`, Vitest coverage.
  - Rules/skills followed: AGENTS.md §4–5/8, add-seo-page, content-quality, legal-disclaimers (fair competitor facts; no defamation), page-seo/seo-guardrails, pre-merge-seo-aeo-checklist, WRITING-GUIDE voice.
  - IndexNow / GSC Request indexing: post-deploy only (not run in study PR).
- **2026-11-29 — Growth SEO + analytics events (earlier PR):**
  - **Analytics:** `tool_copy_share_link` and `tool_share_email` via existing `trackEvent` helper; Copy share link + Email share link buttons on generators; PDF/DOCX export events unchanged (already fire after successful export).
  - **Suggested GA4 key events (admin only):** `tool_export_pdf`, `tool_export_docx`, `tool_convert_to_invoice`, `tool_copy_share_link`, `tool_share_email`, `embed_snippet_copied` (also keep `tool_opened` for funnel, usually not a key event).
  - **Flagship tools strengthened:** quote-estimate, videography-contract (walk-away / raw / music clauses), contractor-invoice — filled examples, what-to-include, FAQ, no-signup free PDF messaging, quote→invoice→receipt next steps.
  - **Guide CTAs:** prominent “Generate this document” button on guide pages → primary related tool.
  - **Near-page-1 retarget:** construction estimate generator (tool primary + title/H1), independent contractor agreement contract, work order vs purchase order guide title/sections.
  - **New trade presets:** `/tools/handyman-estimate/`, `/tools/pressure-washing-estimate/`, `/tools/cleaning-estimate/` (shared commercial estimate preview; hub table + KEYWORD-MAP + toolGuideMap + llms + Vitest). Tool count 30 → 33.
  - **Videography clauses guide:** walk-away, raw footage, music licensing H2s + FAQ; `updatedAt` 2026-11-29.
  - IndexNow not run in this PR (post-deploy only).
- **2026-11-27 — Sitemap completeness + quote-estimate SEO (merged #58):**
  - Investigated live + GSC: `https://docuklin.com/sitemap-index.xml` → `sitemap-0.xml` already lists **69** URLs including canonical `https://docuklin.com/tools/quote-estimate-generator/` (trailing slash, https, non-www); robots.txt already points at sitemap-index; URL Inspection shows Submitted and indexed with that sitemap. GSC sitemap “indexed: 0” count on the index feed is a console lag quirk, not a missing-loc bug.
  - Hardened CI: `scripts/lib/expected-sitemap-paths.mjs` + `tests/sitemap-completeness.test.ts`; `indexing-audit.mjs` fails if any expected tool/guide/static path is absent from dist sitemap (exact origin + trailing slash).
  - Flagship `/tools/quote-estimate-generator/`: tighter title/meta/H1 for free estimate / quote estimate queries (no stuffing); `updatedAt` 2026-11-27; inbound links from estimates hub CTA + FAQ, `/tools/` index, work-order / change-order / progress-invoice related lists, and invoice-vs-estimate prose paths.
  - IndexNow not run in this PR (post-deploy only).
- **2026-11-27 — SEO title fixes (earlier PR #57):**
  - `/tools/videography-contract/` title: `Videography Contract Template (Free)` — removed `(Free Wedding & Video)` (KEYWORD-MAP: wedding → wedding-videography-contract-template; branded title ≤60).
  - `/guides/wedding-videography-contract/` title: `Wedding Videography Contract: What to Include` (was 64 with brand; now ≤60).
  - Bumped `updatedAt` on both; Vitest asserts branded titles ≤60. IndexNow not run.
- **2026-11-27 — GA4 geo consent + analytics reliability (merged #56):**
  - **Policy (owner / Sidney):** EEA/UK/CH keep analytics + ad storage **denied** by default (Google CMP when ads on). Everywhere else: analytics (and ad storage) **granted** by default; banner **Reject / Do not sell or share** denies and remembers (`docuforge:cookie-ok=0`).
  - **Implementation:** Consent Mode region defaults in `Analytics.astro`; Worker `__docuklinGeo` unchanged; GA loads promptly (removed idle deferral); `trackEvent` queues via `dataLayer` when gtag stub missing; cookies/privacy/methodology + `AGENTS.md` / `.cursor/rules/consent-and-csp.mdc` / DEPLOYMENT updated. Vitest for `trackEvent` queue.
  - Did **not** run IndexNow.
- **2026-11-25 — SEO authority / Consent Mode / GSC variants (earlier PR):**
  - **GA4 Consent Mode v2 (superseded by 2026-11-27 geo policy):** always load `gtag.js` on idle with denied defaults; Accept → granted; Reject keeps denied. Cookies + privacy copy updated. No second CMP.
  - **Author / sameAs:** defaults `PUBLIC_AUTHOR_SAME_AS` = GitHub + Reddit `u/ihammadiqbal117` (already in growth notes); About bio block expanded from in-repo facts only; hooks for LinkedIn/X/org sameAs/`PUBLIC_AUTHOR_BIO` documented.
  - **Variants (additive, no URL/title/H1 churn on existing pages):** wedding videography contract template, video production contract, landscaping estimate, flooring estimate; construction estimate gained construction-quote FAQ/section without title change; near-page-1 guides expanded (`photography-contract-clauses`, `line-item-totals-explained`, `podcast-script-structure`); wedding videography guide CTA → new wedding tool.
  - **Thin pages:** thicker `/`, `/methodology/`, `/hubs/forms/`, `/hubs/creative-templates/` (+ estimates/contracts hub rows); forms/creative meta descriptions lengthened to ~140–160 chars.
  - Wired: `allTools`, hubs, `toolGuideMap`, `KEYWORD-MAP`, llms question map, Vitest `tests/gsc-variant-tools.test.ts`. Tool count 26 → 30.
  - **Embed backlink credit:** `/tools/<slug>/embed/` and copy snippet show visible **Made with Docuklin** → canonical tool (dofollow). README links https://docuklin.com + Embed this tool section. Audits/tests updated (nofollow no longer required on that credit).
- **2026-11-22 — Sitewide SEO plan + AEO rules (earlier PR):**
  - Tool titles/H1s/metas/FAQs across estimates, contracts, forms; expanded videography, simple NDA, service agreement; flagship estimate leads with “Free Estimate Generator” / no signup, no watermark.
  - Merged `how-to-create-a-contractor-estimate` → `construction-estimate-that-wins-jobs` (301 in `_redirects`); business-estimate quote angle; invoice-vs-estimate covers quote; new guides `how-to-price-a-job`, `what-to-include-in-a-service-agreement`, `service-agreement-vs-contract` (+ KEYWORD-MAP, toolGuideMap, llms).
  - GSC generative AI pages strengthened (answer-first H2s, tables, tool links): `line-item-totals-explained`, `tattoo-consent-documentation` (URL kept), `work-order-vs-invoice-vs-estimate`.
  - Hubs/indexes: contracts hub names video+service; `/tools/` title **`Free Business Document Generators`** with `${allTools.length}` (GSC click query); cookies/privacy/terms `noindex`; estimate aliases + `/tools/:slug/null/` redirects. No geotargeting.
  - Durable agent docs: `AGENTS.md` §5, `.cursor/rules/seo.mdc`, `.cursor/skills/add-seo-page/SKILL.md`; IndexNow key unchanged — after deploy run IndexNow + GSC Request indexing (not run in this PR).
- **2026-11-22 — Hubs / indexes / noindex / redirects (same PR stream):**
  - Hub titles/meta/FAQs refreshed; CATEGORY_META aligned; homepage CTA “Free estimate generator”.
  - `toolGuideMap` strengthened; dropped `how-to-create-a-contractor-estimate` map refs.
- **2026-11-20 — Agathox ownership verification:** home `<head>` meta `agathox-verification` = `agathox-verify-9f40b3ccd8788104`; static `public/.well-known/agathox-verification.txt` (same token). Worker `FILE_EXT` already skips trailing-slash 308 for `.txt` (covered by Vitest).
- **2026-11-19 — PAA question guides (this PR):** five AlsoAsked-based articles — invoice payment terms; what is a change order; work order vs PO vs invoice; freelance contract what to include; how to create a contractor estimate. Wired into `KEYWORD-MAP`, `toolGuideMap`, llms question maps. Added `docs/WRITING-GUIDE.md`, AGENTS.md human-writing rule, and `scripts/audit/ai-style-check.mjs` (in `npm run audit`). Heuristic style check: all five new guides **OK** (see PR detector table). HF classifier not available in CI image (no torch).
- **2026-11-19 — Progress invoice generator (PR #43 merged):** `/tools/progress-invoice/` with retainage math; hub/KEYWORD-MAP/llms wiring (dedicated agent).
- **2026-11-19 — CI / Cloudflare build speedup (PR #36 merged):**
- **2026-11-19 — Change order template upgrade (this PR):**
  - Running contract total on `/tools/change-order-template/`: original + prior COs + this CO → revised total.
  - Schedule impact days; contractor + client signatures; FAQ polish; Vitest for running-total math.
- **2026-11-19 — quote-estimate-generator upgrades (this PR):**
  - Local logo (data URL / localStorage); valid-until; convert-to-invoice handoff; FAQ estimate≠invoice.
- **2026-11-19 — Lien waiver generator (this PR):** `/tools/lien-waiver-generator/` — conditional/unconditional × partial/final fill-in form, live preview, PDF/DOCX export, plain-English “state forms vary / not legal advice” notice, FAQ; registered in `allTools`, contracts hub which-document table, KEYWORD-MAP, `toolGuideMap`, `llms.txt` / `llms-full.txt` question maps, change-order related tools; Vitest coverage in `tests/lien-waiver.test.ts`.
- **2026-11-19 — Progress invoice generator (this PR):**
- **2026-11-19 — Lien waiver generator (this PR #38):** `/tools/lien-waiver-generator/` — conditional/unconditional × partial/final fill-in form, live preview, PDF/DOCX export, plain-English “state forms vary / not legal advice” notice, FAQ; registered in `allTools`, contracts hub which-document table, KEYWORD-MAP, `toolGuideMap`, `llms.txt` / `llms-full.txt` question maps, change-order related tools; Vitest coverage in `tests/lien-waiver.test.ts`.
- **2026-11-19 — Progress invoice generator (PR #43, on main):**
  - New tool `/tools/progress-invoice/`: contract value, percent or amount complete this period, previously billed, retainage %, amount due this period, balance to finish; live preview + PDF/DOCX.
  - Wired into `allTools`, estimates-invoices hub which-document table, KEYWORD-MAP, `toolGuideMap`, `llms.txt` / `llms-full.txt` question maps; related from contractor invoice / change order; Vitest coverage for billing math.
- **2026-11-19 — CI / Cloudflare build speedup (merged to main):**
  - Baseline (recent successful `CI` workflow): wall ~**33–47s**; job ~**29–41s**; steps ~`npm ci` **12–18s**, `build` **5–7s**, `test` **3–5s** (e.g. run `44535495168` on main: 33s / 29s job).
  - Parallel `build` + `test` jobs; setup-node npm cache kept; Astro/Vite cache; `npm ci --prefer-offline --no-audit --fund=false`; concurrency cancel-in-progress kept.
  - Docs-only path filter skips heavy jobs; required check id `build-test-audit-proof` still reports green.
  - Full checks: Playwright **Chromium-only** + browser cache; root `.npmrc` + DEPLOYMENT/wrangler install notes for Workers Builds.
- **2026-11-19 — humanize existing guides (this PR):**
  - Rewrote all **22** existing guides in `src/data/guides.ts` for practitioner peer voice (`docs/WRITING-GUIDE.md`); kept slugs, title keywords, relatedToolSlugs/relatedGuideSlugs, sources URLs, schema fields.
  - Added `scripts/audit/ai-style-check.mjs` (banned phrases, em-dash density, sentence-length variance, contractions) and wired it into `npm run audit` / `npm run audit:ai-style`.
  - Optional local HF detectors: `openai-community/roberta-base-openai-detector` and `Hello-SimpleAI/chatgpt-detector-roberta` (via `scripts/audit/hf-ai-detect.py`); all 22 guides **&lt;30%** AI probability on both.
  - Did **not** add the five new PAA article slugs (owned by PR #46).
  - Per-guide score table (heuristic + OpenAI-detector AI%):
| Guide slug | Words | Sent. std | Contr/1k | HF AI% | Heuristic |
|------------|------:|----------:|---------:|-------:|-----------|
| `construction-estimate-that-wins-jobs` | 1853 | 7.5 | 14.6 | 0.0% | PASS |
| `photography-contract-clauses` | 1822 | 7.2 | 14.8 | 0.0% | PASS |
| `catering-quote-deposits` | 2070 | 7.5 | 11.1 | 0.1% | PASS |
| `tattoo-consent-documentation` | 2003 | 7.1 | 14.0 | 0.0% | PASS |
| `rental-application-fair-housing` | 1886 | 7.2 | 13.3 | 0.0% | PASS |
| `invoice-vs-estimate` | 1870 | 7.2 | 14.4 | 0.0% | PASS |
| `line-item-totals-explained` | 2253 | 8.6 | 14.2 | 0.1% | PASS |
| `freelance-payment-schedule-milestones` | 2157 | 8.9 | 13.9 | 17.9% | PASS |
| `what-to-include-on-a-receipt` | 2925 | 8.9 | 13.3 | 0.0% | PASS |
| `cleaning-invoice-rates-line-items` | 2209 | 8.5 | 14.9 | 0.0% | PASS |
| `nda-basics-for-freelancers` | 2156 | 8.7 | 17.2 | 0.0% | PASS |
| `work-order-vs-invoice-vs-estimate` | 2012 | 6.6 | 15.4 | 0.0% | PASS |
| `videography-contract-clauses` | 2128 | 8.8 | 13.6 | 0.0% | PASS |
| `wedding-vendor-contract-checklist` | 2254 | 6.7 | 16.9 | 0.0% | PASS |
| `podcast-script-structure` | 2007 | 8.5 | 12.0 | 0.3% | PASS |
| `real-estate-flyer-what-to-include` | 2147 | 9.0 | 14.0 | 9.1% | PASS |
| `how-to-write-a-business-estimate` | 1928 | 7.1 | 13.0 | 0.0% | PASS |
| `catering-quotation-example` | 1732 | 7.7 | 14.4 | 0.0% | PASS |
| `freelance-web-design-contract-clauses` | 1622 | 7.3 | 19.7 | 0.0% | PASS |
| `how-to-create-a-work-order` | 1598 | 7.8 | 15.6 | 0.0% | PASS |
| `wedding-videography-contract` | 1738 | 7.3 | 19.0 | 8.4% | PASS |
| `contractor-invoice-example` | 1585 | 7.6 | 18.3 | 0.0% | PASS |
- **2026-11-19 — Lien waiver generator (PR #38, on main):** `/tools/lien-waiver-generator/` — conditional/unconditional × partial/final fill-in form, live preview, PDF/DOCX, state-forms-vary disclaimer; Vitest coverage.
- **2026-11-19 — Progress invoice generator (PR #43, on main):** `/tools/progress-invoice/` contract draws + retainage; wired into hubs, KEYWORD-MAP, llms maps.
- **2026-11-19 — CI / Cloudflare build speedup (PR #36, on main):** parallel build+test, caches, docs-only path skip, Playwright Chromium-only; baseline wall ~**33–47s**.
- **2026-11-19 — PR #35:**
- **2026-11-19 — Invoice late fee calculator (PR #37):**
  - New tool `/tools/invoice-late-fee-calculator/`: invoice amount, due date, payment date (or today), fee type (flat / % per month prorated / annual→daily), optional grace period.
  - Outputs days past due, chargeable days, fee, new total, plus suggested late-fee line and payment-reminder wording (PDF/DOCX export).
  - Wired into `allTools`, estimates-invoices hub which-document table, related links on contractor/cleaning invoice + receipt tools, `KEYWORD-MAP`, `toolGuideMap`, `llms.txt` / `llms-full.txt` question maps. Not added to `featuredToolSlugs`.
  - Disclaimer: not legal/tax advice; caps vary by state/country (invoice/receipt banner via slug).
- **2026-11-19 — Roofing + painting estimate presets (this PR):**
  - New tools `/tools/roofing-estimate/` and `/tools/painting-estimate/` as trade presets of the shared commercial estimate fields/preview (tear-off / underlayment / shingles / flashing / disposal; prep / primer / coats / sq ft·rooms / materials). No DocumentGenerator fork.
  - Wired: `allTools`, hub which-document rows, `toolGuideMap`, `docs/KEYWORD-MAP.md`, `llms.txt` / `llms-full.txt` question map, Vitest `tests/roofing-painting-estimates.test.ts`.
  - README tool count 21 → 23.
  - Homepage links every tool via all-templates-by-category (`getToolsByCategory` / `CATEGORY_META`; featured still `getFeaturedTools()`).
  - Hub “which document” tables completed for estimates-invoices + contracts (timesheet / PO / change-order stay on estimates-invoices per tool categories — not forms/contracts).
  - Homepage title/H1 + site tagline/`llms.txt` intro aligned to contractor & freelancer document templates (avoid head “invoice”).
  - Indexing hardening: `scripts/audit/indexing-audit.mjs` (every sitemap URL self-canonical + not noindex); internal links must not target `_redirects` sources; `X-Robots-Tag: noindex, follow` on `/tools/:slug/embed/*` and `/404/`; Head normalizes trailing-slash self-canonicals.
- **2026-11-19 — TinyLaunch footer badge** removed from `PUBLIC_DIRECTORY_BADGES` in Cloudflare Workers Builds (owner).
- **2026-11-19 — Reddit (`u/ihammadiqbal117`):**
  - r/Contractor “Net 30, 15 or Due on receipt?” comment posted; now shows **[ Removed by Reddit ]**: https://www.reddit.com/r/Contractor/comments/1xyq1fk/comment/19svfgjuqhsud/
  - r/freelance “Microsoft Word Contract” advice comment (no link) posted; visible on profile at check: https://www.reddit.com/r/freelance/comments/1xsssk6/comment/19svg9lhm2zb9/
- **2026-11-18 — Reddit:**
  - r/smallbusiness Q4 2026 promote thread promo comment: https://www.reddit.com/r/smallbusiness/comments/1wwpjlw/comment/19stad4gftdid/
  - r/Contractor “Itemizing estimates” advice comment (no link): https://www.reddit.com/r/Contractor/comments/1xt414g/comment/19stc7h27vygz/ — now shows **[ Removed by Reddit ]**
- **2026-11-08 — TinyLaunch:** rejected (one product at a time per founder); resubmit after YardTally launches **2026-12-07**.
- **2026-11-18 — Uneed:** declined as saturated category; listing re-positioned (tagline *Contracts, estimates and change orders for contractors and freelancers*; tags Templates / Legal / Freelance); re-review pending via reply to decline email.
- **2026-11-18 — PR #33 merged:** redirects `/tools/invoice/` and `/tools/invoice-generator/` → `/tools/contractor-invoice/`, `/sitemap_index.xml`, `/privacy-policy/`; `/favicon.png`; embed GTM/gtag beacon 404s; `workers_dev` disabled; GSC-impression tool SEO.
- **Nov 2026 — Google AdSense:** application submitted; status **Getting ready**.
- Earlier settled in-repo SEO (IndexNow, GSC verification meta, PRs #30–#32): see `AGENTS.md` **SEO state**.

### Indexing buckets (dist audit, this PR)

| Bucket | What’s in it |
|--------|----------------|
| Sitemap / indexable | All sitemap URLs on `https://docuklin.com…/` with trailing slash, self-canonical, `index,follow`, matching `og:url`; all tools included with `lastmod` (23 tools after lien waiver + progress invoice) |
| Intentional noindex | `/tools/<slug>/embed/` (one per tool) + `/404/` + `/cookies/` `/privacy/` `/terms/` — meta robots (+ `X-Robots-Tag` on embeds/404); **not** in sitemap |
| Sitemap / indexable | Sitemap URLs on `https://docuklin.com…/` with trailing slash, self-canonical, `index,follow`, matching `og:url`; all tools (22 including late-fee calculator) included with `lastmod` |
| Sitemap / indexable | All sitemap URLs on `https://docuklin.com…/` with trailing slash, self-canonical, `index,follow`, matching `og:url`; all tools included with `lastmod` (23 after roofing/painting presets) |
| Redirects (final 200 only in sitemap/links) | Worker single-hop absolute 301/308 (`canonicalRedirectForRequest`): path aliases match `_redirects` + `/index.html` + slash; `www.docuklin.com` in `LEGACY_REDIRECT_HOSTS`; zone Dynamic Redirect also single-hops www aliases. http→https at edge. Sitemap/links = final 200 only. |

---

## Remaining

Prioritized open work. Owner-confirmed gaps preferred over guesses.

0il. **After merge/deploy of PR #70 (2026-12-28 privacy + long-tail pack):**
  - **AdSense `ads.txt` recheck (owner):** PR #70 did **not** change `public/ads.txt`. Confirm live `https://docuklin.com/ads.txt` still serves `google.com, pub-9917549241084882, DIRECT, f08c47fec0942fa0`. Confirm **no** AdSense script/250px slots until `ADSENSE_APPROVED` is flipped.
  - **GSC (owner):** resubmit `https://docuklin.com/sitemap-index.xml`; IndexNow runs on Workers Builds after deploy (do not ping from the PR). URL Inspection → **Request indexing** for `/guides/handyman-estimate-disclaimer/`, `/tools/gutter-cleaning-estimate/`, `/tools/minor-tattoo-consent-form/`, `/tools/final-invoice-after-deposit/`, `/tools/piercing-consent-form-template/`, `/tools/window-cleaning-estimate/`, plus `/`, refreshed pressure-washing / cleaning-estimate / handyman / contractor-invoice / progress-invoice / tattoo consent / hub URLs. Cookies/privacy/terms stay noindex.
  - **Website Launches + badges (owner):** claim the listing with `<meta name="websitelaunches-verification" content="ac757bef5db6f37662446d0d40371c81" />`; confirm homepage Featured-on images load (CSP) and stay dofollow + `noopener`. Expect GA4 users only after Accept (opt-in).
0. **After merge/deploy of 2026-12-09 SEO/growth PR:** run IndexNow; GSC URL Inspection → **Request indexing** for `/tools/scope-of-work-template/`, `/tools/deposit-invoice-template/`, `/guides/conditional-vs-unconditional-lien-waivers/`, `/tools/wedding-videography-contract-template/`, `/tools/quote-estimate-generator/`, `/tools/construction-estimate-template/`, `/hubs/estimates-invoices/`, `/hubs/contracts/`, and other title/content-changed URLs. In GA4 admin for `G-HR4DDMD97H`, mark **`document_downloaded`** as a key event (optionally also `tool_export_pdf` / `tool_export_docx`). Confirm Dec 2026 core **and spam** update status before large follow-ups.
0r2. **Later PR (core-update pacing — Round 2 deferred tools):** Bid Proposal template (`bid-proposal-template`) and Payment Reminder Letter (`payment-reminder-letter`) per SEO brief §3. Do **not** ship during active Dec 2026 spam/core window as bulk adds; follow add-a-new-generator-tool skill when scheduled.
0r2b. **Owner decisions still pending:** Dutch tattoo page; model release; DJ contract; cleaning/lawn service agreements. (Bare `analytics.google.com` + `form-action 'self'` shipped 2026-12-28; widen further only if a live console violation requires it.)
0w. **Out of repo (ops):** Cloudflare WAF / custom rules to drop or challenge scanner probes for `/.env`, `/wp-admin`, `.aws` (and similar) — not implemented in-repo.
0x. **After merge/deploy of SEO audit follow-ups (if not done):** run IndexNow; GSC URL Inspection → **Request indexing** for `/`, `/tools/construction-estimate-template/`, `/tools/pressure-washing-estimate/`, `/studies/`, and other shortened title URLs; confirm live embed headers show one CSP with `frame-ancestors *` (no leftover `'self'`).
0y. **After merge/deploy of wedding cannibalization + LCP PR:** run IndexNow; GSC URL Inspection → **Request indexing** for `/tools/wedding-videography-contract-template/`, `/tools/videography-contract/`, `/guides/wedding-videography-contract/`, `/guides/videography-contract-clauses/`. Confirm Dec 2026 core update status before large follow-ups.
0z. **After merge/deploy of 2026-12-04 GSC SEO PR (if not done):** IndexNow + GSC Request indexing for `/tools/simple-nda/` + `/guides/construction-estimate-that-wins-jobs/` and the Done (2026-12-04) URL list.
0a. **Owner decision (resolved 2026-12-14):** keep `/tools/receipt-generator/` gone; **301 → `/tools/contractor-invoice/`** (see Done). After this redirect PR deploys: Request indexing on **final** URLs only; do not expect GSC “Page with redirect” to clear for http/www/alias sources. Optional: after Worker www handling is live, disable the general zone www→apex Dynamic Redirect so the Worker owns all www hops (alias rules can stay or be removed).
0redir. **After merge/deploy of 2026-12-18 redirect PR:** confirm apex `/tools/receipt-generator/` returns absolute `Location: https://docuklin.com/tools/contractor-invoice/` (Worker); www receipt stays 1 hop; `/index.html` → `/` is 301 (not 307). IndexNow not required for redirect-only (no new sitemap URLs).
0b. **After merge/deploy of static ads.txt:** confirm AdSense “ads.txt not found” clears (allow crawler lag); keep Workers Builds `PUBLIC_ADSENSE_PUBLISHER_ID=ca-pub-9917549241084882` for `adsbygoogle.js` (ads.txt no longer reads it).
1. **After merge/deploy of the study pricing correction (+ #60 if not done):** run IndexNow (`npm run indexnow` / Workers Builds) — do not change the key; then GSC URL Inspection → Request indexing for `/studies/free-invoice-contract-tools-cost/` and `/studies/`. Re-check Xero after Nov 30 2026 promo end; Joist holiday promo may expire.
1a. **After merge/deploy of growth SEO/analytics PR (if not done):** IndexNow + GSC for new/changed tool/guide URLs (handyman/pressure-washing/cleaning estimates, construction estimate, quote-estimate, videography, contractor invoice, ICA, videography clauses, WO vs PO). Prefer marking **`document_downloaded`** (2026-12-09) as the primary key event; format-specific export events remain available.
1b. **After merge/deploy of sitemap/SEO (#58) if not done:** IndexNow + GSC for `/tools/quote-estimate-generator/`; also `/tools/videography-contract/` and `/guides/wedding-videography-contract/` if not done after #57.
1c. **After merge/deploy of earlier variant PR (if not done):** IndexNow + GSC Request indexing for new tools (`wedding-videography-contract-template`, `video-production-contract`, `landscaping-estimate`, `flooring-estimate`) and substantially thickened pages. Confirm cookies/privacy/terms stay noindex and out of sitemap; embeds/404 stay intentional noindex.
2. **Owner must supply (when real profiles exist):** LinkedIn URL(s), X/Twitter profile URL + `PUBLIC_TWITTER_HANDLE`, optional longer `PUBLIC_AUTHOR_BIO`, optional brand `PUBLIC_ORG_SAME_AS`. Defaults already ship GitHub + Reddit; do not invent missing socials.
3. **Construction lien waiver basics guide** — **done** as `/guides/conditional-vs-unconditional-lien-waivers/` (2026-12-09).
4. **Bing Webmaster verification** — currently **unset** (owner).
5. **Backlinks / directory / embed outreach** — ongoing off-page; site still has essentially none beyond minor listings.
6. **Reddit:** pause promo/launch posts until karma recovers.
7. **Uneed re-review** / **TinyLaunch resubmit** after YardTally **2026-12-07** (owner).
8. **AdSense** — status **Getting ready**; script/slots hard-gated off via `ADSENSE_APPROVED=false` (even if Workers Builds still has `PUBLIC_ADS_ENABLED=true`). After approval: flip `ADSENSE_APPROVED`, keep publisher ID + `PUBLIC_ADS_ENABLED=true` + numeric slot IDs. Static `ads.txt` already committed.
9. **Weekly GSC check** — record deltas in Baseline (do not invent numbers). No geotargeting from country mix. After geo-consent deploy, re-check GA4 users (owner); IndexNow only if deploy includes sitemap URL changes.
10. **Sister-site defaults** — YardTally already `https://getyardtally.com` on main; FeeCalc/FiberCalc/PetCalc still workers.dev until their custom domains exist (owner).
