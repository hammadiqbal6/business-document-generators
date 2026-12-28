# AGENTS.md — Docuklin

Standing instructions for agents. Read **[`docs/GROWTH-STATUS.md`](docs/GROWTH-STATUS.md)** before planning growth, SEO, or content work (live metrics + Done / Remaining queue). **Mandatory on every change/PR:** update **[`README.md`](README.md)** and **[`docs/GROWTH-STATUS.md`](docs/GROWTH-STATUS.md)** in the **same PR** with what was done and what remains (clear **Done** / **Remaining** sections). Do not invent metrics. Also read **SEO state** below before rediscovering indexing, Bing/GSC, or re-litigating settled audit findings. Guide and article voice: **[`docs/WRITING-GUIDE.md`](docs/WRITING-GUIDE.md)** (practitioner peer voice; banned filler; `scripts/audit/ai-style-check.mjs`). Google Search / AdSense / Publisher rules: **[`docs/google-policy-brief.md`](docs/google-policy-brief.md)** + skill **`.cursor/skills/google-policy-check/SKILL.md`** + always-on **`.cursor/rules/google-policies.mdc`**. SEO issue log: **[`docs/seo-issues.md`](docs/seo-issues.md)**. Hidden URLs: **[`docs/hidden-pages.md`](docs/hidden-pages.md)**. `.cursor/rules/` points here.

## 1. Project overview

- **What:** Privacy-first niche business document generators (idea #20) for **Docuklin** — fill a form in the browser, preview, export PDF/DOCX. No server-side storage of user form data. Canonical origin comes from `PUBLIC_SITE_URL` / `siteDefaults.mjs` only. Brand spelling in product copy/schema: **Docuklin** (not DocuForge).
- **Stack:** Astro 5 + TypeScript, React islands for the editor, Vitest, Cloudflare Worker (`src/worker.ts`) serving static `dist/` assets (`wrangler.jsonc`).
- **Deploy:** Merge to **`main`** auto-deploys via **Cloudflare Workers Builds** — install `npm ci`, build `npm run build`, deploy `npx wrangler deploy && node scripts/indexnow.mjs` (Worker name `business-document-generators`). Details: `docs/DEPLOYMENT.md`, `wrangler.jsonc`.

### Google policy stay-current (mandatory before content / SEO / ads changes)

1. Open the “How to stay current” URLs in **`docs/google-policy-brief.md` §8** (Search Status Dashboard, Search docs changelog, spam policies, AdSense + Publisher Policies).
2. If anything is **newer than the brief’s research date**, update `docs/google-policy-brief.md` and this file in the **same PR**, citing URL + date. Live sources win over the brief.
3. Run the pre-merge checklist in brief **§7** (also summarized in `.cursor/skills/google-policy-check/SKILL.md`). Include a **Google policy check** section in the PR description.
4. **December 2026 core update** shows a completed duration on the Search Status Dashboard as of **2026-12-28** (~23 days, 19 hours). **January 2027 core update** is listed as **Information** (dated Dec 16 2026). **December 2026 spam update** (dated Dec 8 2026) remains completed (~1 day, 4 hours). Prefer extending existing URLs over bulk new pages while a core window is open or newly listed; spam policies “Last updated” still **2026-11-23**; AdSense Program policies still **August 4, 2026** as of 2026-12-28.

### Hard rules (Search spam + AdSense / Publisher)

- No scaled/templated low-effort farms; no city/state/industry doorway pages; no keyword stuffing or hidden text; no cloaking; no back-button hijacking.
- Generators must actually deliver the document (no Download → ad bait).
- **Fake/dishonest documents** (doctor’s notes, pay stubs, forgeable receipts, IDs, diplomas, fake references, bank statements): **hide** (404 via `src/data/hidden-pages.ts`), do not delete source; document in `docs/hidden-pages.md`. Prefer fix-in-place for thin pages; hide only when required.
- No invented stats, credentials, reviews, ratings, testimonials, or “lawyer-reviewed” claims. Publisher brand is Docuklin; author is the real maintainer only.
- Legal/YMYL templates: visible **not legal advice**, no attorney-client relationship, laws vary by jurisdiction, consult a licensed attorney.
- Do **not** alter AdSense snippet or `ads.txt` unless the owner asks. Keep ads away from inputs and Generate/Download. No click encouragement.
- Structured data must match visible content. BreadcrumbList every ListItem needs a real `name`. Do not invent `aggregateRating`. FAQPage/HowTo no longer yield Google rich results—do not add them for rich-result chasing.

### AI search (Google AI Overviews / AI Mode + ChatGPT / Perplexity / Copilot / Claude)

- Google: **no special markup** required for AI features — focus on answer-first prose, question H2s, comparison tables, server-rendered clause lists/examples, clear sources + jurisdiction caveats.
- Brand entity: **Docuklin**; Organization/WebSite JSON-LD `sameAs` only for real profiles.
- `robots.txt`: Allow Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Claude-User, Applebot. **GPTBot** and **Google-Extended** remain **Allow** unless the owner flips them (training vs citation tradeoff — owner decision).
- Keep `/llms.txt` (+ `llms-full.txt`, `/.well-known/llms.txt`) for non-Google AI tools. **Google does not use llms.txt for ranking** (Jun 2026). Exclude hidden tools from public catalogs.
- **IndexNow** already wired for Bing/Copilot (`scripts/indexnow.mjs` + Workers Builds deploy). Do **not** add a second submitter or change the key file.
- Accurate sitemap `lastmod` from real `updatedAt`. No cloaking or bot-only content.

### Recurring SEO issue types (avoid reintroducing)

See **`docs/seo-issues.md`**. Checklist: (1) YMYL trust/disclaimers/lastmod/methodology, (2) one primary intent per URL / no cannibalization, (3) no thin near-duplicates, (4) sitemap + internal links + canonicals / no orphans, (5) BreadcrumbList names + honest schema, (6) policy-risk generators hidden, (7) AI-search answer-first structure.

## SEO state (as of 2026-11-15)

Snapshot of settled technical SEO so agents do not re-probe finished wiring or false alarms. **Current metrics and the growth/SEO work queue live in [`docs/GROWTH-STATUS.md`](docs/GROWTH-STATUS.md)** — read and update that file for planning; keep this section for IndexNow / jev-seo / policy “don’t re-fix” notes. Owner-reported console facts below are marked; paths are verified in-repo.

### Done

- **IndexNow (active — do not add a second submitter).** Bing Webmaster showed IndexNow active with ~350 URLs submitted on 2026-11-13 from source **Self** (owner). Mechanism in this repo:
  - Key file: `public/4d6f1ea5473a0968a83c67ceda5a0387.txt` (contents = key; also `siteConfig.indexNowKey` / `PUBLIC_INDEXNOW_KEY`).
  - Ping: `scripts/indexnow.mjs` — reads `dist/sitemap-index.xml` (+ child sitemaps), POSTs batches to `https://api.indexnow.org/indexnow`, always exits 0 (`INDEXNOW_DISABLE=1` to skip; `--dry-run` supported).
  - How it runs: Workers Builds deploy command `npx wrangler deploy && node scripts/indexnow.mjs` (see `wrangler.jsonc` header + `docs/DEPLOYMENT.md`). npm: `npm run indexnow` / `npm run deploy:indexnow`. Not wired into `npm run build`. Current sitemap is ~56 URLs; Bing’s ~350 count is cumulative Self submissions across deploys, not a second pipeline.
- **Bing Webmaster Tools:** verified; sitemap `https://docuklin.com/sitemap-index.xml` submitted (owner).
- **Google Search Console:** verified (meta token in `siteConfig.googleSiteVerification`); **43 pages indexed**; impressions started **2026-11-08** (owner).
- **jev-seo audit → PR #30** (merged): titles ≤60 with brand via `buildPageTitle()`, expanded `/contact/`, tool JSON-LD `@graph` uses `@id` refs (no duplicate Person/Org blobs), `/.well-known/llms.txt` serves the same plain text as `/llms.txt` (`src/pages/.well-known/llms.txt.ts` — not an Astro API 301). **Known false alarms — do not “fix” again:** R23 cannibalization (guide/tool pairs follow `docs/KEYWORD-MAP.md`); trailing-slash R08/R25/R44 (Worker 308 + `trailingSlash: 'always'`); R19/R20/R55 heuristics.
- **PR #31** (merged): GSC-impression content — wedding vendor contract checklist; receipt generator + receipt guide (cross-linked); quote/estimate long-tails (“free instant quote”, construction); catering quote samples with illustrative per-head pricing.
- **PR #32:** factual About/trust page; “not legal or tax advice” on invoice/receipt tools + guides (`src/lib/disclaimers.ts`).
- **Embed credit (updated):** visible **Made with Docuklin** on `/tools/<slug>/embed/` and in the copy snippet, linking to the canonical tool page **dofollow** (no `rel="nofollow"`). Audits enforce the Made with credit and reject nofollow on it.
- **`/tools/<slug>/embed/`** pages are intentionally `noindex, follow` (`src/pages/tools/[slug]/embed.astro`); audits enforce this.
- **Contact:** `hello@docuklin.com` (`DEFAULT_CONTACT_EMAIL`); forwarded via Cloudflare Email Routing (owner).

### Policy / don’t do

- `llms.txt` / `llms-full.txt` do **not** help Google ranking; keep them for AI crawlers only (other AI tools may use them).
- Don’t chase FAQPage/HowTo **rich results** (deprecated). Visible FAQs/steps as HTML are fine; JSON-LD only when it matches visible content.
- No thin programmatic variant pages or doorway farms.
- No invented experts, credentials, headshots, or statistics.
- Don’t chase the head term **“estimate generator free”** (secondary/long-tail only in `docs/KEYWORD-MAP.md`).
- Don’t leave fake-document-risk tools public — use `docs/hidden-pages.md`.

### Open / off-page (not code)

- Directory submissions; Fazier listing remains in `src/config/directoryBadges.ts`. **PR #70** moved directory / launch-board badges to a **homepage-only** Featured-on strip (not every footer). After deploy: claim Website Launches + verify badge images.
- Featured/MentionMatch journalist requests, Product Hunt launch, and editorial backlinks — site has essentially none yet; Thread Reader App unroll link is minor.

## Settled as of 2026-12-28 (PR #70 — do not re-open as “bugs”)

Snapshot of **PR #70** (`cursor/privacy-consent-indexing-9959`) so later agents do not re-implement or reverse these fixes. Full Done / Remaining queue: **`docs/GROWTH-STATUS.md`**. SEO issue log: **`docs/seo-issues.md`**.

### What changed

1. **Compliance / consent / GPC:** Consent Mode v2 defaults **all four** signals to **denied** worldwide; GA4 (`G-HR4DDMD97H`) loads only after Accept; cookie banner names **analytics and advertising**; footer **Cookie settings** reopens the choice; reject/withdraw expires `_ga` / `_ga_*`; `navigator.globalPrivacyControl === true` is an automatic opt-out. Google Signals / ad-personalization hits disabled in gtag config while ads are off.
2. **Privacy / terms / cookies / contact:** `/privacy/` last-updated **2026-12-28** names controller **Hammad Iqbal, operating Docuklin**; GDPR bases + rights; retention; transfers; CCPA; DoubleClick + Google partner-sites; Cloudflare hosting / Web Analytics; homepage badge image hosts. `/terms/` names the operator + governing-law clause. `/cookies/` matches opt-in + Cookie settings + GPC. About / methodology / contact: internal config wording removed; contact form `method="post"` + privacy notice under the form. `rel="noopener"` on new-tab directory badges (do **not** add `nofollow` to verification badges).
3. **CSP / a11y / 404:** `connect-src` includes bare `https://analytics.google.com` (wildcard `*.analytics.google.com` does not match the bare host); `form-action 'self'`; homepage badge hosts listed on `img-src`. `#doc-preview` is `tabindex="0"` + `role="region"` + accessible label. `/tools/*/embed/` wraps content in `<main>`. Worker returns HTTP **404** for `/404` and `/404/` with the styled body.
4. **Indexing / content overlap:** kept `noindex, follow` on `/privacy/`, `/terms/`, `/cookies/`, and embeds (out of sitemap). Kept **301** `/tools/receipt-generator/` → `/tools/contractor-invoice/`. Distinct worked examples + inbound contextual links for the six December URLs that were weak/unindexed: `/guides/handyman-estimate-disclaimer/`, `/tools/gutter-cleaning-estimate/`, `/tools/minor-tattoo-consent-form/`, `/tools/final-invoice-after-deposit/`, `/tools/piercing-consent-form-template/`, `/tools/window-cleaning-estimate/` (also differentiated `/tools/pressure-washing-estimate/` vs the new exterior-wash presets).
5. **SEO / schema / homepage UX:** homepage `@graph` keeps a single WebSite + Organization + Person; `alternateName` is `docuklin.com` (not a duplicate “Docuklin”). Homepage title/meta and `/about/` tie the brand to `docuklin.com`. Compact live estimate generator on the homepage (shared generator; auto-mount). Tightened redundant homepage prose.
6. **Website Launches + dofollow badges:** shared `<head>` has `<meta name="websitelaunches-verification" content="ac757bef5db6f37662446d0d40371c81" />`. Homepage-only Featured-on strip: RanksYou, directree, SiftFox, ToolLaunches, Fazier, yourhack text link — dofollow, `rel="noopener"`. Badges are **not** repeated in the global footer.

### Why (audit findings)

- **AdSense / GDPR / CCPA / GPC:** outside EEA/UK/CH, GA4 previously set `_ga` cookies before any choice, all four Consent Mode signals defaulted to **granted**, and the banner mentioned analytics only. That failed an opt-in + accurate-notice + Do-not-sell/GPC bar.
- **Privacy completeness:** `/privacy/` lacked named controller, GDPR bases/rights, retention, transfers, and California disclosures; public pages leaked config names (`PUBLIC_ADS_ENABLED`, `PUBLIC_AUTHOR_URL`, “site config”).
- **CSP:** GA4 collect hosts include the **bare** `analytics.google.com`; `form-action` was unset; badge images need allowed origins.
- **GSC indexing:** six December URLs were still weak/unindexed; gutter / window / pressure-washing (and consent) copy shared overlapping 5-word n-grams. Fix: differentiate in place + inbound links — **not** new doorway pages.
- **HTTP 404:** `/404/` served the styled 404 HTML with status **200** (soft 404).
- **Brand / homepage UX:** schema `alternateName` duplicated the brand; homepage was a link list without an interactive generator; brand was weakly tied to `docuklin.com` in title/meta/about.
- **Backlinks / listings:** Website Launches claim needs the verification meta; free directory listings asked for homepage dofollow badges after deploy.

### Progress as of 2026-12-28 (in-repo)

- Implemented on PR #70; local `npm test` + `npm run audit` passed. CI on the PR branch was green before the docs-only follow-up.
- **Not done in-repo until after merge/deploy:** production deploy, IndexNow ping, GSC sitemap resubmit / Request indexing, Website Launches claim, live badge image check, AdSense `ads.txt` live recheck.
- **Do not reverse:** Consent Mode **denied-by-default** (do not restore granted-by-default GA4 outside EEA); homepage-only badges (do not put the Featured-on strip back in every footer); `noindex` on privacy/terms/cookies/embeds; receipt-generator 301.

### Remaining after merge/deploy (owner)

1. **AdSense `ads.txt` recheck** — file was **not** changed in PR #70 (`public/ads.txt` seller line unchanged). After deploy, confirm live `https://docuklin.com/ads.txt` still returns `google.com, pub-9917549241084882, DIRECT, f08c47fec0942fa0`.
2. **GSC:** resubmit `https://docuklin.com/sitemap-index.xml`; URL Inspection → **Request indexing** for the six URLs above (and homepage + substantially changed peers). Do **not** run IndexNow from a PR agent before deploy.
3. **Website Launches + badges:** claim the listing with the verification meta; confirm homepage badge images load (CSP `img-src`) and links stay dofollow + `noopener`.

## 2. Repo map

| Path | Role |
|------|------|
| `src/config/site.ts`, `siteDefaults.mjs` | Brand, domain, AdSense/GA4/EmailJS — see `docs/CONFIGURATION.md` |
| `src/data/tools/` | Tool definitions (`estimates.ts`, `contracts.ts`, `forms-creative.ts`, `shared-sources.ts`, `index.ts`) |
| `src/data/guides.ts` | Guide articles |
| `src/data/toolGuideMap.ts` | Tool ↔ guide links |
| `src/components/generators/` | `DocumentGenerator`, `documentModel.ts`, lazy shell |
| `src/pages/tools/[slug].astro`, `guides/[slug].astro` | Tool/guide page shells + JSON-LD |
| `src/pages/llms.txt.ts`, `llms-full.txt.ts`, `.well-known/llms.txt.ts` | AI crawler indexes (well-known serves same plain text) |
| `src/lib/seo.ts` | `buildPageTitle`, JSON-LD helpers |
| `src/lib/consentRegions.ts`, `src/worker.ts` | EEA/UK/CH geo bootstrap for CMP |
| `src/components/seo/Analytics.astro` | Consent Mode v2 + GA4 |
| `public/_headers` | CSP + security headers |
| `scripts/lib/content-dates.mjs` | Sitemap `lastmod` from real `updatedAt` |
| `scripts/generate-og-svg.mjs` | OG SVG → PNG (`prebuild`) |
| `scripts/indexnow.mjs` | Post-deploy IndexNow ping |
| `scripts/audit/` | SEO / pages / AdSense / budget / links |
| `docs/` | GROWTH-STATUS (living SEO/growth queue), DEPLOYMENT, SEO-PLAYBOOK, SEO-GUARDRAILS, PAGE-CHECKLIST, ADSENSE, KEYWORD-MAP |
| `.cursor/skills/`, `.cursor/rules/` | Agent skills and always-on rules |

## 3. Commands

```bash
npm ci                 # install
npm run dev            # local Astro server
npm test               # Vitest
npm run audit          # build + full SEO/AdSense/budget/link audits
npm run build          # static dist/ (runs OG prebuild)
npm run indexnow       # ping IndexNow from dist sitemap (after deploy)
npx lhci autorun       # mobile Lighthouse budgets (when UI/perf changes)
```

Shortcut: `npm run check` → `test` + `audit`.

## 4. Content rules

- **Human writing (mandatory):** Follow **[`docs/WRITING-GUIDE.md`](docs/WRITING-GUIDE.md)** for every new or rewritten guide/article and long-form tool copy. Practitioner voice, bursty sentences, contractions, concrete examples. Target AI-detector probability **&lt;30%** on each detector used; run `node scripts/audit/ai-style-check.mjs` (wired into `npm run audit`) and record scores in the PR + `docs/GROWTH-STATUS.md`.
- **Voice:** Careful human editor — concrete, specific, scannable. Not AI-sounding.
- **Banned filler (examples):** “in today’s digital landscape”, “delve into”, “leverage”, “unlock the power”, “comprehensive guide to”, “whether you’re a … or a …”, “it’s important to note that”, “navigate the complexities”, stacked “furthermore/moreover”, empty “in conclusion”. See the full ban list in `docs/WRITING-GUIDE.md`.
- **Sourcing:** No invented stats. Every number, rate, deadline, or legal claim needs a primary URL (IRS, SBA, FTC, HUD, Cornell LII, Copyright Office, OSHA, CDC preferred).
- **Guides structure:** H1 → answer-first (~40–60 words, answer in sentence 1) → primary tool CTA above the fold → byline `Reviewed by Hammad Iqbal · Last updated` → body with question H2s → worked example → FAQ → **Sources** list.
- **Tools structure:** H1 → short lead → usable form shell (real inputs, no “Open editor” gate) → byline → how-to / what to include / worked example / FAQ / sources.
- **Legal:** Contracts, NDA, consent, rental, health-adjacent → guide `legalNote` + tool `isLegalAdjacent: true` + visible “not legal advice” (and medical where relevant). Never claim attorney review.
- Full page checklist: `docs/PAGE-CHECKLIST.md`. Rule: `.cursor/rules/content-quality.mdc`.

## 5. SEO / AEO rules

Durable rules from the Nov 2026 sitewide audit + GSC. Detail + globs: **`.cursor/rules/seo.mdc`**. Checklist skill: **`.cursor/skills/add-seo-page/SKILL.md`**. Research-first companion: `.cursor/rules/seo-pages.mdc`. Map keywords in `docs/KEYWORD-MAP.md`.

### Titles, uniqueness, counts

- One primary keyword per URL. Titles/H1/meta unique and aimed at **real query wording** (GSC / autocomplete), not internal labels.
- Pass titles through `buildPageTitle()`; leave room for ` | Docuklin`; source title ≤60 chars (prefer ≤54; CI 25–65). Prefer colon over en dash. Do not strip the brand.
- **`/tools/`** targets the query **business document generator** → title **`Free Business Document Generators`**. Never hard-code “16+ tools” (or similar) — derive from `allTools.length` / data.
- Flagship `/tools/quote-estimate-generator/`: lead with “Free Estimate Generator” and “no signup, no watermark.”

### Cannibalization and merges

- One primary page per query cluster. Check KEYWORD-MAP before creating a page; merge with a **301** in `public/_redirects` instead of duplicating (e.g. contractor-estimate guide → construction-estimate master; quote angle on business-estimate; estimate-vs-quote folded into invoice-vs-estimate).
- Tool = template/generator; guide = how-to / checklist / example.

### Internal links, hubs, sitemap

- Every new tool/guide: wire `src/data/toolGuideMap.ts`; link from its hub + **2–3** related pages (many pages historically had only 3–12 inbound). Update hub title/copy/`whichTable` when adding tools (contracts hub must name videography + service agreement).
- New indexable URLs must be in the sitemap. `lastmod` from real `updatedAt` (`scripts/lib/content-dates.mjs`) — never “now.”
- Self-canonical, https, trailing-slash URLs. Never build hrefs from null/undefined (optional `/tools/:slug/null/` → tool redirect).
- Cookies / privacy / terms: prefer `noindex, follow`. Keep about / contact / methodology indexable for E-E-A-T.
- Do **not** add geotargeting from GSC country skew (e.g. high Nigeria share is data only).

### Thin content ban + AI Overviews / generative search

- Do not ship thin pages. Answer real questions in FAQ and question-form H2s.
- **Answer-first under every question H2:** 1–2 sentence direct answer, then detail. Page lead answers in sentence 1.
- Plain-HTML **comparison tables** and **what-to-include checklists**; concrete sample lines/clauses (label illustrative when unsourced).
- Visible Reviewed by / author + Last updated + methodology link (`/methodology/`).
- Legal content = general information (`legalNote` / `isLegalAdjacent`); never attorney-reviewed.
- Keep AI crawlers **Allow** in `robots.txt` (GPTBot, Google-Extended, OAI-SearchBot, etc.). Maintain `/llms.txt` (+ `llms-full.txt`, `/.well-known/llms.txt` same body as `/llms.txt` — not an Astro API 301).
- Pages already in Google generative AI features (GSC): strengthen — do not thin — `line-item-totals-explained`, `tattoo-consent-documentation` (keep URL), `work-order-vs-invoice-vs-estimate`, with clear links to invoice / estimate / quote / consent tools.

### Schema, featured, IndexNow, OG

- FAQPage only for visible FAQs. HowTo only from on-page steps (`tool.content.howToUse` / `guide.howTo`). Guides: Article. Tools: WebApplication/SoftwareApplication. BreadcrumbList on tools/guides.
- **Featured tools:** `featuredToolSlugs` / `getFeaturedTools()` — never `allTools.slice(0, N)`.
- **IndexNow (existing — do not add a second submitter; do not change the key file `public/4d6f1ea5473a0968a83c67ceda5a0387.txt`):** `scripts/indexnow.mjs` reads `dist/` sitemaps and POSTs every sitemap URL. New tools/guides are included automatically after build once they are in the sitemap. **Redirect targets** (canonical pages) are included; redirect sources are not (they 301). Bump `updatedAt` on changed pages so lastmod moves.
- **After every production deploy:** run IndexNow (`npm run indexnow`, or rely on Workers Builds `npx wrangler deploy && node scripts/indexnow.mjs`), then in Google Search Console use URL Inspection → Request indexing for each **new or substantially changed** URL (and confirm redirect targets resolve). Do **not** run IndexNow from a PR agent before deploy.
- **OG images:** PNG only (`/og/guide-*.png`, `/og/tool-*.png`) from `prebuild`; never point social tags at SVG.
- Origin for canonicals/sitemap/robots/llms/JSON-LD/OG: **only** `PUBLIC_SITE_URL` / `siteDefaults.mjs`.

## 6. Security & consent

### CSP (`public/_headers`)

Keep the allowlist tight. Widen only for a live console violation + vendor docs.

| Purpose | Hosts (why) |
|---------|-------------|
| GA4 | `googletagmanager.com`, `google-analytics.com`, `*.google-analytics.com`, bare `analytics.google.com`, `*.analytics.google.com` |
| Homepage badge images | `ranksyou.com`, `www.directree.io`, `siftfox.com`, `toollaunches.com`, `fazier.com` (plus `img-src https:`) |
| AdSense + Funding Choices CMP | `pagead2.googlesyndication.com`, `googlesyndication.com`, `fundingchoicesmessages.google.com`, `*.adtrafficquality.google`, DoubleClick frames |
| Cloudflare Web Analytics | `static.cloudflareinsights.com`, `cloudflareinsights.com` |
| EmailJS | `api.emailjs.com`, `cdn.jsdelivr.net` (SDK) |

### Consent

- Consent Mode v2 defaults **all four** signals to **denied** everywhere until explicit opt-in. GA4 loads only after Accept. Banner mentions analytics + advertising; footer **Cookie settings** reopens the choice; reject/withdraw clears `_ga` / `_ga_*`. Honor Global Privacy Control as opt-out.
 - **EEA / UK (`GB`) / CH with ads on:** Google AdSense Privacy & messaging / Funding Choices / IAB TCF v2.2 is the CMP; Worker injects `window.__docuklinGeo` (`consentRegions.ts`); site cookie bar suppressed there when ads are on.
 - **Elsewhere / ads off:** site Accept + **Reject / Do not sell or share** (opt-in; remembers via `docuforge:cookie-ok`).
- Custom events queue through `dataLayer` (`src/lib/analytics.ts`) so early `tool_opened` hits are not dropped when the tag is not yet loaded.
- See `docs/ADSENSE.md`, `docs/DEPLOYMENT.md`, `.cursor/rules/consent-and-csp.mdc`.

## 7. Adding pages / tools

Follow the skill — do not skip files:

| Task | Skill |
|------|--------|
| Add/edit any tool or guide (SEO/AEO checklist) | `.cursor/skills/add-seo-page/SKILL.md` |
| New generator tool | `.cursor/skills/add-a-new-generator-tool/SKILL.md` |
| New guide | `.cursor/skills/add-a-new-guide/SKILL.md` |
| Refresh existing guide | `.cursor/skills/refresh-an-existing-guide/SKILL.md` |
| Pre-merge gate | `.cursor/skills/pre-merge-seo-aeo-checklist/SKILL.md` |
| Legal-adjacent niche | `.cursor/skills/document-generator-niche/SKILL.md` |
| UI/look/behavior change | `.cursor/skills/ui-ux-pro-max/SKILL.md` |

## 8. Workflow

- **One agent / one concern per repo stream:** separate focused PRs (content ≠ CMP ≠ generator UX ≠ docs). Do not mix.
- Branch from latest `main`: `cursor/<descriptive-name>-1fce`. Open the PR; do not merge unless asked.
- Prefer `.cursor/skills/` over reinventing process. Always-on: `.cursor/rules/agent-workflow.mdc`.
- **Done / Remaining docs (mandatory every PR):** update `README.md` and `docs/GROWTH-STATUS.md` in the same PR with what changed and what is still open. Use explicit **Done** and **Remaining** sections; never invent stats, console screenshots, or off-repo actions.
- **Growth / SEO / content planning:** read `docs/GROWTH-STATUS.md` first; keep its queue accurate when items start or finish.
- **Pre-merge:** `npm test && npm run audit` (see `pre-merge-seo-aeo-checklist`). UI/perf → also `npx lhci autorun` when relevant. Indexing gate: `npm run audit:indexing` (wired into `npm run audit`).
- Optional subagents: `.cursor/agents/` (`seo-auditor`, `content-writer`, `adsense-reviewer`, `performance-auditor`, `document-fact-checker`).

## 9. Don'ts

- Don’t invent stats, legal requirements, or attorney-reviewed claims.
- Don’t ship AI filler voice or banned phrases above.
- Don’t use `allTools.slice` for home/footer/404 featured lists.
- Don’t set sitemap `lastmod` to “now”; don’t skip bumping real `updatedAt` on edits.
- Don’t point `og:image` at SVG; don’t leave new pages out of KEYWORD-MAP / toolGuideMap / llms question maps.
- Don’t emit HowTo/FAQPage JSON-LD without matching on-page content.
- Don’t loosen CSP broadly; don’t add a second CMP in EEA/UK/CH alongside Funding Choices.
- Don’t render Ahrefs/KD scores or internal keyword notes on public pages.
- Don’t use an “Open editor” click gate; don’t cover the tool with a tall cookie bar (>56px).
- Don’t merge unrelated workstreams into one PR; don’t merge without green `npm test` + `npm run audit`.
