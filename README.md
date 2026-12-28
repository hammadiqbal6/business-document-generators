# Docuklin

Live site: **[https://docuklin.com](https://docuklin.com)**

Free **niche business document generators**: fill a form in the browser, live preview, export **PDF** or **DOCX**. Nothing is stored server-side; optional **localStorage** drafts stay on your device.

Brand, domain, and related identity are configured via environment variables — see [`docs/CONFIGURATION.md`](docs/CONFIGURATION.md) and `.env.example`.

```mermaid
flowchart LR
  subgraph browser [Browser]
    Form[Tool form]
    Preview[Live preview]
    LS[(localStorage)]
    PDF[jsPDF lazy]
    DOCX[docx lazy]
  end
  Form --> Preview
  Form --> LS
  Form --> PDF
  Form --> DOCX
```

## Tools (35)

| Tool | Path |
|------|------|
| Construction estimate | `/tools/construction-estimate-template/` |
| Roofing estimate | `/tools/roofing-estimate/` |
| Painting estimate | `/tools/painting-estimate/` |
| Landscaping estimate | `/tools/landscaping-estimate/` |
| Flooring estimate | `/tools/flooring-estimate/` |
| Handyman estimate | `/tools/handyman-estimate/` |
| Pressure washing estimate | `/tools/pressure-washing-estimate/` |
| Cleaning estimate | `/tools/cleaning-estimate/` |
| Contractor invoice | `/tools/contractor-invoice/` |
| Progress invoice | `/tools/progress-invoice/` |
| Deposit / proforma invoice | `/tools/deposit-invoice-template/` |
| Invoice late fee calculator | `/tools/invoice-late-fee-calculator/` |

| Photography contract | `/tools/photography-contract-template/` |
| Videography contract | `/tools/videography-contract/` |
| Wedding videography contract | `/tools/wedding-videography-contract-template/` |
| Video production contract | `/tools/video-production-contract/` |
| Podcast script | `/tools/podcast-script-template/` |
| Real estate flyer | `/tools/real-estate-flyer-template/` |
| Tattoo consent form | `/tools/tattoo-consent-form-template/` |
| Freelance / web design contract | `/tools/freelance-web-design-contract/` |
| Cleaning invoice | `/tools/cleaning-service-invoice/` |
| Catering quote | `/tools/catering-quote/` |
| Event / wedding vendor contract | `/tools/event-wedding-vendor-contract/` |
| Rental / lease application | `/tools/rental-lease-application/` |
| Simple NDA | `/tools/simple-nda/` |
| Work order | `/tools/work-order/` |
| Receipt generator | **Hidden (301 → `/tools/contractor-invoice/`)** — see `docs/hidden-pages.md` |
| Quote / estimate | `/tools/quote-estimate-generator/` |
| Independent contractor agreement | `/tools/independent-contractor-agreement/` |
| Timesheet template | `/tools/timesheet-template/` |
| Service agreement | `/tools/service-agreement-template/` |
| Scope of work | `/tools/scope-of-work-template/` |
| Purchase order | `/tools/purchase-order-template/` |
| Change order | `/tools/change-order-template/` |
| Lien waiver | `/tools/lien-waiver-generator/` |

Hubs: `/hubs/estimates-invoices/`, `/hubs/contracts/`, `/hubs/forms/`, `/hubs/creative-templates/`

## Embed this tool

Every tool page has an **Embed this tool** section with a copy-paste iframe snippet. The embeddable URL is `/tools/<slug>/embed/` (e.g. [https://docuklin.com/tools/quote-estimate-generator/embed/](https://docuklin.com/tools/quote-estimate-generator/embed/)).

- Embed pages are `noindex, follow` and canonical to the parent tool.
- A visible **Made with Docuklin** credit links to the canonical tool page (dofollow). Keep that line when you paste the snippet.
- Example snippet shape:

```html
<iframe src="https://docuklin.com/tools/quote-estimate-generator/embed/" title="Free Estimate Generator" width="100%" height="720" loading="lazy" style="border:0;max-width:100%;"></iframe>
<p>Made with <a href="https://docuklin.com/tools/quote-estimate-generator/">Docuklin</a></p>
```

## Stack

- [Astro 5](https://astro.build) static output + TypeScript
- React island (`client:visible`) for generators only
- jsPDF + docx lazy-loaded on export

## Folder structure

```
src/config/site.ts       # Owner placeholders (domain, AdSense, GA4)
src/data/tools/          # Tool definitions + SEO content
src/components/generators/
src/pages/               # Routes, hubs, guides, studies, trust pages
src/data/studies/        # Original data studies (pricing snapshots, etc.)
docs/                    # DEPLOYMENT, SEO-GUIDE, ADSENSE, research
scripts/audit/           # npm run audit
```

## Local setup

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build
npm run preview
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm test` | Vitest — form validation + PDF export |
| `npm run audit` | SEO, AI-style guides check, AdSense readiness, JS budget, internal links |
| `npm run audit:ai-style` | Heuristic human-voice check for guides |
| `npm run check` | test + audit |
| `npx lhci autorun` | Lighthouse mobile (after build) |

## Configuration (`src/config/site.ts`)

Set via `PUBLIC_*` env vars at deploy time:

- `PUBLIC_SITE_URL`, `PUBLIC_SITE_NAME`, `PUBLIC_CONTACT_EMAIL`
- `PUBLIC_ADSENSE_PUBLISHER_ID`, `PUBLIC_ADS_ENABLED`, `PUBLIC_ADSENSE_AUTO_ADS` (script/flags only; `/ads.txt` is static `public/ads.txt`)
- `PUBLIC_ADSENSE_SLOT_DISPLAY` (numeric in-page unit id); optional `PUBLIC_ADSENSE_SLOT_HOME` / `PUBLIC_ADSENSE_SLOT_TOOL`
- `PUBLIC_DIRECTORY_BADGES` — JSON array of footer badges (`href`, `img`, `alt`, optional `width`/`height`/`rel`); invalid JSON → warn + no badges; when unset, Fazier fallback via `PUBLIC_FAZIER_BADGE_ENABLED`
- `PUBLIC_GA4_MEASUREMENT_ID`
- `PUBLIC_GSC_VERIFICATION` (alias: `PUBLIC_GOOGLE_SITE_VERIFICATION`), `PUBLIC_BING_SITE_VERIFICATION`
- `PUBLIC_INDEXNOW_KEY` (file in `public/`)

## Adding a tool or article

See **AGENTS.md** and `.cursor/skills/add-new-tool/SKILL.md`.

## UI / UX changes

For any change to how the site looks or behaves, follow **[UI/UX Pro Max](AGENTS.md#uiux-pro-max)** in `AGENTS.md`: read `.cursor/skills/ui-ux-pro-max/SKILL.md` and run `python3 .cursor/skills/ui-ux-pro-max/scripts/search.py "<query>" --domain <domain>` (plus `--design-system` / `--stack astro` when listed in the skill).

## Proof (SEO, performance, AdSense)

Committed, reproducible evidence lives in **[docs/proof/](docs/proof/)** (Lighthouse HTML/JSON, audits, structured-data extracts, mobile screenshots, bundle sizes).

```bash
npm run proof   # rebuilds dist and regenerates docs/proof/
```

## Audits & CI

PR / `main` CI: path-filtered parallel `build` + `test` jobs (npm cache, Astro/Vite cache, `npm ci --prefer-offline --no-audit --fund=false`), with concurrency cancel-in-progress. Docs-only changes skip the heavy jobs but still report the required `build-test-audit-proof` check. Run `npm run audit`, `npm run proof`, and `npx lhci autorun` locally before opening PRs. The **Full checks** workflow (Actions → workflow_dispatch) caches Playwright Chromium and runs audits, proof, and Lighthouse on demand.

## SEO / AdSense / deploy

- **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** — full step-by-step: DNS, Cloudflare Workers Builds (`wrangler.jsonc`), env vars (see `.env.example`), GSC, AdSense, launch checklist
- **[docs/GROWTH-STATUS.md](docs/GROWTH-STATUS.md)** — living Done / Remaining queue + GSC/GA4 baseline (update in every PR)
- [docs/SEO-GUIDE.md](docs/SEO-GUIDE.md)
- [docs/ADSENSE.md](docs/ADSENSE.md)
- [docs/SEO-PLAYBOOK.md](docs/SEO-PLAYBOOK.md)
- [docs/KEYWORD-MAP.md](docs/KEYWORD-MAP.md)
- [docs/ideas/README.md](docs/ideas/README.md) — all 23 research ideas (#20 built here)
- **Agent SEO rules:** [`AGENTS.md`](AGENTS.md) §5, [`.cursor/rules/seo.mdc`](.cursor/rules/seo.mdc), skill [`.cursor/skills/add-seo-page/SKILL.md`](.cursor/skills/add-seo-page/SKILL.md)

### After every production deploy (IndexNow + GSC)

1. IndexNow already runs on Workers Builds (`npx wrangler deploy && node scripts/indexnow.mjs`). Or run `npm run indexnow` against a fresh `dist/`. The script submits **every sitemap URL** (new pages + **redirect targets**). Do **not** change the key file `public/4d6f1ea5473a0968a83c67ceda5a0387.txt`. Do not run IndexNow from a PR before deploy.
2. In Google Search Console: URL Inspection → **Request indexing** for each new or substantially changed page.

## Done / Remaining (growth & SEO)

Short mirror of [`docs/GROWTH-STATUS.md`](docs/GROWTH-STATUS.md). **Every PR must refresh both files** (see `AGENTS.md`). Do not invent metrics.

### Done (as of 2026-12-28)

- **Privacy / consent / CSP / homepage / indexing pack (PR #70):** Consent Mode denied-by-default worldwide + GA4 gated behind Accept + GPC + Cookie settings + `_ga` wipe (**why:** AdSense/GDPR/CCPA — GA4 previously fired before choice). Privacy/terms/cookies/about/methodology/contact refreshed (controller, GDPR, CCPA, retention). CSP bare `analytics.google.com` + `form-action 'self'`. Worker HTTP 404 on `/404/`. Embed `<main>` + focusable `#doc-preview`. Homepage quick generator + Featured-on badges + Website Launches meta; brand schema `alternateName` = `docuklin.com`. Distinct long-tail worked examples + inbound links for six weak/unindexed December URLs. ads.txt / AdSense / IndexNow untouched. See `docs/GROWTH-STATUS.md` and **AGENTS.md** “Settled as of 2026-12-28”.

### Done (as of 2026-12-18)

- **SEO/UX long-tail expansion:** full tool `answerFirst` leads (no mid-sentence trim); auto-mount full editor on idle; AdSense hard-gated off via `ADSENSE_APPROVED` until approval; striking-distance title/meta/disclaimer upgrades; corporate→wedding videography callout; five new tools + handyman disclaimer guide; inbound link boost for deposit/NDA/pressure-washing/tattoo + cost study. See `docs/GROWTH-STATUS.md`.
- **GSC “Page with redirect” follow-up:** Worker single-hops absolute redirects. Policy stay-current 2026-12-18. `ads.txt` / IndexNow untouched; AdSense gated off in code.
- See `docs/GROWTH-STATUS.md` for full Done / Remaining.

### Done (as of 2026-12-14)

- **Directree listing claim:** sitewide `directree-verify` meta in shared Head (token refreshed 2026-12-14 to `a15b19d0…`; single tag); free Directree listing claim with **nofollow** / no reciprocal badge. See `docs/GROWTH-STATUS.md`.
- **GSC Page indexing cleanup (merged #65):** `/tools/receipt-generator/` stays policy-hidden; **301 → `/tools/contractor-invoice/`** (owner keep-gone). Confirmed www/http “Page with redirect” rows are expected host/protocol redirects only; videography-contract remains a live 200. Embeds + cookies/privacy/terms stay out of sitemap; removed crawlable tool-page links to `/embed/`. Indexing audit rejects http/www canonicals/`og:url`/sitemap locs. Policy stay-current 2026-12-14 (no material AdSense/spam-policy date change). ads.txt / AdSense / IndexNow untouched.

### Done (as of 2026-12-09)

- **Round 2 SEO brief:** Article JSON-LD `image`; guide CTA contrast; meta 120–155; idle hydrate; GSC clusters; SOW + deposit tools; lien-waiver guide. ads.txt / AdSense / IndexNow untouched.
- See `docs/GROWTH-STATUS.md` for Round 1–2 detail.

### Remaining (as of 2026-12-28)

- After deploy: **AdSense `ads.txt` live recheck** (file unchanged in PR #70). **GSC:** resubmit sitemap + Request indexing for the six December URLs (handyman disclaimer, gutter, window, final invoice, minor tattoo, piercing) plus homepage/peers. **Website Launches** claim + homepage badge verification. Cookies/privacy/terms stay noindex.
- Owner: after AdSense approval, flip `ADSENSE_APPROVED=true` in `siteDefaults.mjs` and keep `PUBLIC_ADS_ENABLED=true` + slot IDs in Workers Builds.
- See `docs/GROWTH-STATUS.md` Remaining for IndexNow / GSC / GA4 / owner ops.

### Remaining (as of 2026-12-14)

- After deploy of #65: receipt-generator stays 301 → contractor-invoice (do not Validate-fix redirect sources into 200s). No IndexNow from the PR agent.
- **Later PR (core-update pacing):** Bid Proposal template + Payment Reminder Letter. Dutch tattoo / model release / DJ/cleaning/lawn contracts still owner-decision / deferred.
- **Owner decision:** widen CSP `_headers` for additional GA4 hosts if console violations require it.
- Owner: supply LinkedIn/X/`PUBLIC_AUTHOR_BIO` when real; mark GA4 **`document_downloaded`** as a key event if not done.
- Owner: watch December 2026 **core** update dashboard before large follow-up content ships.
- Off-page backlinks / directories unchanged.

### Done (as of 2026-12-06)

- **SEO audit follow-ups:** Shortened ~22 branded titles to ≤60; expanded `/studies/` intro; fixed embed CSP `frame-ancestors *`. See `docs/GROWTH-STATUS.md`.
- **Wedding videography cannibalization + tool LCP:** wedding template owns wedding queries; tool LCP diagram eager/high.
- **GSC SEO + Google policy pack (merged 2026-12-04):** construction cluster; hidden receipt generator; policy docs.

### Done (as of 2026-11-29)

- **Static ads.txt (this PR):** Committed `public/ads.txt` with `google.com, pub-9917549241084882, DIRECT, f08c47fec0942fa0`; removed env-generated `src/pages/ads.txt.ts` so `/ads.txt` no longer depends on `PUBLIC_ADSENSE_PUBLISHER_ID` (and cannot fall back to a comment-only placeholder). Audit/tests assert exact body; `_headers` Cache-Control for `/ads.txt`. Live check: apex 200 `text/plain`; www 301 → apex (AdSense-safe same-domain redirect).
- **Study pricing re-verification (earlier PR):** Corrected `/studies/free-invoice-contract-tools-cost/` rows from Nov 29 2026 CSV re-check — HoneyBook Starter/Essentials annual vs monthly, softened trial wording; Moxie monthly $12; Joist $7.50 holiday monthly promo (list $10, no $12); Google Workspace Business Starter $7/user/mo annual; Xero promo ends Nov 30 2026. Check date remains 2026-11-29. Vitest asserts corrected facts.
- **Original data study (merged #60):** `/studies/free-invoice-contract-tools-cost/` — “What free invoice, estimate and contract tools really cost in 2026.” Manual check of **20** public pricing/product pages (2026-11-29): free tier, signup, caps, branding, e-sign, PDF, contracts free vs paid, cheapest paid; sortable table; methodology; cite block; embeddable chart SVG; FAQ + Article/Dataset/FAQPage JSON-LD. Wired `/studies/` index, sitemap expected paths + lastmod, KEYWORD-MAP, llms/llms-full, footer, methodology changelog, inbound from invoice-vs-estimate. Vitest `tests/studies-free-tools-cost.test.ts`. IndexNow post-deploy only.
- **Growth SEO / analytics (earlier same-day PR):** GA4 events `tool_copy_share_link` + `tool_share_email`; flagship tool/guide strengthening; trade presets handyman/pressure-washing/cleaning estimate; tool count 30 → 33. Suggested GA4 **key events** (admin): `tool_export_pdf`, `tool_export_docx`, `tool_convert_to_invoice`, `tool_copy_share_link`, `tool_share_email`, `embed_snippet_copied`.

### Done (as of 2026-11-27)

- **Sitemap completeness + quote-estimate SEO (merged #58):** Confirmed live sitemap-index → 69 locs including canonical `/tools/quote-estimate-generator/`; robots already references sitemap-index. Added expected-path inventory + Vitest + stronger `audit:indexing` gate. Tightened flagship estimate title/meta/H1 and added contextual inbound links (hub, `/tools/`, related tools, invoice-vs-estimate). IndexNow post-deploy only.
- **SEO title fixes (merged #57):** `/tools/videography-contract/` title → `Videography Contract Template (Free)` (drops wedding bleed; KEYWORD-MAP primary stays videography contract; branded ≤60). `/guides/wedding-videography-contract/` title → `Wedding Videography Contract: What to Include` (branded ≤60). Bumped `updatedAt`. IndexNow not run.
- **GA4 geo consent + reliability (merged #56):** Consent Mode v2 region defaults — EEA/UK/CH denied (ads + analytics) until CMP/Accept; elsewhere analytics (and ad storage) **granted** by default with Accept + **Reject / Do not sell or share** opt-out. GA loads promptly (no idle deferral). `trackEvent` queues via `dataLayer` when gtag is not ready. Cookies/privacy/rules updated. Owner decision (Sidney, 2026-11-27).
- **Earlier — GA4 Consent Mode v2 (2026-11-25):** always-load with denied defaults; superseded by geo policy above.

### Done (as of 2026-11-25)

- **Deposit / proforma invoice generator** (`/tools/deposit-invoice-template/`): full job total, deposit % or fixed amount, tax, refund terms, balance trigger, proforma “not a tax invoice” + valid-until; California B&P §7159.5 cited from leginfo; hub whichTable + KEYWORD-MAP + llms + Vitest (this PR).
- **Author / sameAs (earlier PR):** defaults include GitHub + Reddit (`u/ihammadiqbal117`); About bio block strengthened from in-repo facts; env hooks for LinkedIn/X/`PUBLIC_AUTHOR_BIO` remain. Owner must still supply LinkedIn, X handle, longer bio when available.
- **GSC-priority variants (this PR):** `/tools/wedding-videography-contract-template/`, `/tools/video-production-contract/`, `/tools/landscaping-estimate/`, `/tools/flooring-estimate/`; construction estimate quote-angle content (no title/H1 change); expanded near-page-1 guides; thicker hubs/home/methodology; forms/creative hub metas lengthened. Additive only—no redirects/merges.
- **Embed backlink credit (this PR):** visible **Made with Docuklin** on embed pages + copy snippet → canonical tool URL, dofollow; README links https://docuklin.com and documents embed usage.
- **Sitewide SEO plan (earlier):** tool titles/H1s/metas/FAQs; expanded videography / NDA / service agreement; contractor-estimate guide 301 → construction master; business-estimate quote angle; new guides `how-to-price-a-job`, `what-to-include-in-a-service-agreement`, `service-agreement-vs-contract`; hubs + `/tools/` title **Free Business Document Generators** with derived count; cookies/privacy/terms noindex; estimate URL + `/tools/:slug/null/` redirects; durable rules in `AGENTS.md`, `.cursor/rules/seo.mdc`, `.cursor/skills/add-seo-page/`.
- **AI Overviews / GSC generative features:** strengthened answer-first + tool links on `line-item-totals-explained`, `tattoo-consent-documentation` (URL kept), `work-order-vs-invoice-vs-estimate`. No geotargeting changes (Nigeria impression share is data only).
- **IndexNow docs:** clarified that new sitemap URLs and redirect targets are submitted post-deploy; key unchanged; GSC Request indexing after deploy (not run in this PR).
- **Agathox ownership verification (earlier):** `<meta name="agathox-verification" content="agathox-verify-9f40b3ccd8788104">` in shared Head; `/.well-known/agathox-verification.txt` static file (same token). Worker already skips `.txt` slash-redirect; Vitest covers the path.
- **PAA guides (this PR):** five AlsoAsked articles (payment terms, change order, WO vs PO vs invoice, freelance contract checklist, contractor estimate create) + `docs/WRITING-GUIDE.md` + `ai-style-check` in audit. Heuristic style **OK** for the five; HF detector not in CI image.
- **Progress invoice generator** (`/tools/progress-invoice/`): merged via dedicated agent PR #43.
- **CI / Workers Builds speedup (PR #36 merged):** parallel build+test, npm/Astro caches, faster `npm ci`, docs-only path skip with required-check gate, Playwright Chromium cache on Full checks; root `.npmrc` for Cloudflare install.
- **Change order template upgrade (this PR):** running contract total (original + prior COs + this CO), schedule days, dual signatures, FAQ polish, tests.
- **Free estimate generator upgrades (this PR):** local logo (client-only), valid-until, Convert to invoice handoff, FAQ “Can an estimate be used as an invoice?”.
- **Lien waiver generator** (`/tools/lien-waiver-generator/`): conditional/unconditional × partial/final fill-in form, live preview, PDF/DOCX, state-forms-vary disclaimer, FAQ; wired into contracts hub, KEYWORD-MAP, llms question maps, related tools (this PR).
- Homepage links tools by category; hubs’ which-document tables complete; home title/H1/tagline target contractor & freelancer templates (PR #35).
- **Progress invoice generator** (`/tools/progress-invoice/`): contract value, percent or amount complete, previously billed, retainage %, amount due, balance to finish; PDF/DOCX (this PR).
- **Lien waiver generator** (`/tools/lien-waiver-generator/`): conditional/unconditional × partial/final fill-in form, live preview, PDF/DOCX, state-forms-vary disclaimer, FAQ; wired into contracts hub, KEYWORD-MAP, llms question maps, related tools (this PR #38).
- **Progress invoice generator** (`/tools/progress-invoice/`): contract value, percent or amount complete, previously billed, retainage %, amount due, balance to finish; PDF/DOCX (merged via #43).
- **CI / Workers Builds speedup (merged to main):** parallel build+test, npm/Astro caches, faster `npm ci`, docs-only path skip with required-check gate, Playwright Chromium cache on Full checks; root `.npmrc` for Cloudflare install.
- **Humanize existing guides (this PR):** rewrote all **22** existing guides to practitioner peer voice; added `docs/WRITING-GUIDE.md` + `scripts/audit/ai-style-check.mjs` (in `npm run audit`). HF detectors: all guides **&lt;30%** AI prob. Score table in `docs/GROWTH-STATUS.md`.
- **Lien waiver generator** (`/tools/lien-waiver-generator/`): conditional/unconditional × partial/final fill-in form, live preview, PDF/DOCX (PR #38, on main).
- **Progress invoice generator** (`/tools/progress-invoice/`): contract value, percent or amount complete, previously billed, retainage %, amount due, balance to finish; PDF/DOCX (PR #43, on main).
- **CI / Workers Builds speedup (merged):** parallel build+test, npm/Astro caches, faster `npm ci`, docs-only path skip, Playwright Chromium cache (PR #36).
- Homepage links all tools by category; hubs’ which-document tables complete; home title/H1/tagline target contractor & freelancer templates (PR #35).
- **Invoice late fee calculator** (`/tools/invoice-late-fee-calculator/`): flat / monthly % / annual→daily fees, grace days, days late + new total, copy-ready late-fee line and reminder; linked from contractor/cleaning invoice tools and estimates-invoices hub (PR #37).
- **Roofing + painting estimate presets** (`/tools/roofing-estimate/`, `/tools/painting-estimate/`): trade-specific defaults on the shared commercial estimate preview (no DocumentGenerator fork); hub table + KEYWORD-MAP + llms question map + Vitest (this PR).
- Indexing audit in CI (`npm run audit:indexing`): sitemap URLs self-canonical + not noindex; embed/`/404/` intentional noindex + `X-Robots-Tag`; internal links avoid redirect sources.
- IndexNow + GSC property verification in place; AdSense application **Getting ready**.
- TinyLaunch badge removed from Workers Builds `PUBLIC_DIRECTORY_BADGES` (2026-11-19). TinyLaunch rejected **2026-11-08** (one product at a time); retry after YardTally **2026-12-07**.
- Uneed declined 2026-11-18 (saturated); listing re-positioned; re-review pending owner email reply.
- Reddit: several 2026-11-18/19 comments posted; multiple **Removed by Reddit** (new account / low karma). Details + permalinks in GROWTH-STATUS.

### Remaining

- After merge/deploy of static ads.txt: confirm AdSense dashboard clears “ads.txt not found” (crawler can take up to ~24–48h); keep `PUBLIC_ADSENSE_PUBLISHER_ID=ca-pub-9917549241084882` for the script.
- After merge/deploy of study pricing correction (+ #60 if needed): IndexNow (key unchanged) + GSC Request indexing for `/studies/free-invoice-contract-tools-cost/` and `/studies/`. Re-check Xero after Nov 30 2026 promo end; Joist holiday promo may expire.
- After merge/deploy of growth SEO/analytics PR if not done: IndexNow + GSC for new trade presets, retargeted flagship/near-page-1 URLs, and thickened videography/WO-vs-PO pages. Mark suggested GA4 key events in admin.
- After merge/deploy of sitemap/SEO (#58) if not done: IndexNow + GSC for `/tools/quote-estimate-generator/`. Also `/tools/videography-contract/` + `/guides/wedding-videography-contract/` if not done after #57.
- After merge/deploy of geo-consent (#56): confirm GA4 Realtime counts non-EEA visits.
- Owner: set `PUBLIC_AUTHOR_SAME_AS` / `PUBLIC_ORG_SAME_AS` / `PUBLIC_TWITTER_HANDLE` / longer `PUBLIC_AUTHOR_BIO` when LinkedIn/X profiles exist (defaults already include GitHub + Reddit).
- Construction lien waiver basics guide done (`/guides/conditional-vs-unconditional-lien-waivers/`); Bing verification unset; backlinks needed.
- Pause Reddit promo until karma recovers; AdSense approval; Uneed / TinyLaunch (after 2026-12-07).
- Weekly GSC check — record owner-reported deltas only. No geotargeting from country mix.

GSC last 3 months (owner, 2026-11-25): **763** impressions, **1** click, avg pos **62.4**. Top queries include estimate generator / free, wedding videography contract, construction quote generator, video production contract. Top pages: videography-contract, contracts hub, quote-estimate-generator. Earlier 28d → 2026-11-17: **0** clicks, **486** impressions. GA4: **3** users (28d, pre–geo consent grant outside EEA/UK/CH).


## Research in repo

- `docs/MARKET-RESEARCH.md`, `docs/ideas/ideas.csv`, `docs/ideas/MORE-IDEAS.md`

## Troubleshooting

- **Build fails on Node**: use Node 20+.
- **PDF export slow first time**: expected — library loads on first click.
- **Lighthouse**: run `npm run build` then `npx lhci autorun`.

## License

Tool code: use for your deployment; set `PUBLIC_*` env vars (see `.env.example`). Canonicals, sitemap, robots.txt, and llms.txt follow `PUBLIC_SITE_URL`.
