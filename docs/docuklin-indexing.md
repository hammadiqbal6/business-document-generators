# docuklin.com — Google indexing report

Generated 2026-12-04 (PKT) from the Search Console URL Inspection API (property `sc-domain:docuklin.com`), the live sitemap and 90-day Search Analytics page rows. Read-only; nothing was changed in Search Console.

**2026-12-18 addendum (GSC “Page with redirect”):** Live sitemap still has **0** redirecting `<loc>`s (76 URLs, all 200). URL Inspection: `/tools/receipt-generator/` = Page with redirect → `/tools/contractor-invoice/` (intentional keep-gone 301; ~16 Search Analytics impressions). `http://docuklin.com/` and `https://www.docuklin.com/` remain Page with redirect (expected). Fix shipped in-repo: Worker single-hop absolute redirects + Cloudflare www alias rules — see `docs/GROWTH-STATUS.md`.

## Sitemap

- Submitted: `https://docuklin.com/sitemap-index.xml` (index → `sitemap-0.xml`), last submitted 2026-11-29 11:26 PKT, last downloaded 2026-12-03 17:09 PKT, 0 errors, 0 warnings, **74 URLs**.
- The sitemap API reports `indexed: 0` for every sitemap; Google no longer fills that field, so ignore it. The counts below come from inspecting each URL.

## Summary: 74 sitemap URLs inspected

| Coverage state | Count |
|---|---|
| Submitted and indexed | 72 |
| Discovered - currently not indexed | 2 |
| **Total** | **74** |

- robotsTxtState: all crawled URLs `ALLOWED`; none blocked by robots.txt.
- indexingState: every crawled sitemap URL is `INDEXING_ALLOWED`; no sitemap URL has `noindex`.
- pageFetchState: every crawled URL `SUCCESSFUL`; no 404, soft 404, 5xx or redirect inside the sitemap.
- Canonical mismatches: **none**. For every crawled sitemap URL, googleCanonical = userCanonical = the URL itself.
- Rich results: Breadcrumbs detected on 68 URLs, all verdict PASS, **0 errors or warnings**. ("Unnamed item" is how Google labels a BreadcrumbList, not an error.) The study page also has a valid Dataset item. The About page has a Person item ("Hammad Iqbal") with no rich-result type, which is fine (Person markup is not a rich-result feature by itself).
- Pages with no rich-results block: 5 (mostly the non-crawled URLs, plus the homepage).

## Non-indexed / problem sitemap URLs

| URL | Coverage state | Last crawl | Sitemap lastmod | Internal links in | Likely cause / fix |
|---|---|---|---|---|---|
| /guides/construction-estimate-that-wins-jobs/ | Discovered - currently not indexed | — | 2026-11-21 | 16 | Discovered but never crawled. Competes with /guides/how-to-write-a-business-estimate/, /tools/construction-estimate-template/ and /tools/quote-estimate-generator/ for the same "construction estimate" intent (cannibalisation lowers crawl priority). Differentiate or merge into the construction estimate tool page, then request indexing. |
| /tools/simple-nda/ | Discovered - currently not indexed | — | 2026-11-21 | 16 | Discovered (via /tools/) but never crawled. Legal/YMYL template on a young domain with modest authority; Google is deprioritising the crawl. Add unique value (clause-by-clause explanation, jurisdiction note, reviewed/updated date, disclaimer), link it from /hubs/contracts/ and the NDA guide (/guides/nda-basics-for-freelancers/) with descriptive anchor text, then request indexing. |

Every URL above returns HTTP 200 live, has a self-referencing canonical and no `noindex` (checked with curl on 2026-12-04).

## URLs known to Google that are NOT in the sitemap

From 90-day Search Analytics page rows plus inspection of http / www variants. Trailing-slash variants (`/about` → `/about/`) return a 308 to the slash version and `/index.html` returns 307 → `/`; none of them show up in Search Analytics.

| URL | Coverage state | indexingState | Fetch | Last crawl | googleCanonical | userCanonical | Assessment |
|---|---|---|---|---|---|---|---|
| http://docuklin.com/ | Page with redirect | INDEXING_ALLOWED | SUCCESSFUL | 2026-11-28 02:12 PKT | https://docuklin.com/ | https://docuklin.com/ | Not in sitemap; http → https redirect. Correct, no action. |
| https://www.docuklin.com/ | Page with redirect | INDEXING_ALLOWED | SUCCESSFUL | 2026-11-24 03:15 PKT | https://docuklin.com/ | https://docuklin.com/ | Not in sitemap; 301 → https://docuklin.com/. Correct, no action. |
| https://docuklin.com/privacy/ | Excluded by ‘noindex’ tag | BLOCKED_BY_META_TAG | SUCCESSFUL | 2026-12-03 03:43 PKT | https://docuklin.com/privacy/ | https://docuklin.com/privacy/ | Intentional `noindex, follow`; not in sitemap (correct). 1 impression in 90 days from before the noindex. |
| https://docuklin.com/terms/ | Excluded by ‘noindex’ tag | BLOCKED_BY_META_TAG | SUCCESSFUL | 2026-11-29 19:22 PKT | https://docuklin.com/terms/ | https://docuklin.com/terms/ | Intentional `noindex, follow`; not in sitemap (correct). 1 impression in 90 days. |

Search Analytics (2026-09-05 → 2026-12-04, includes fresh data): 66 pages had impressions; all but the ones listed above are sitemap URLs. No duplicate, query-string or legacy URLs are getting impressions.

## Canonical mismatches

None among sitemap URLs. The only entries where googleCanonical differs from the inspected URL are redirect sources (http/www/old guide), and those are expected.

## Recommended actions (in order)

1. **`/tools/simple-nda/`**: add YMYL trust signals (who wrote and reviewed it, updated date, jurisdiction note, "not legal advice" disclaimer, clause explanations), link it from `/hubs/contracts/` and `/guides/nda-basics-for-freelancers/`, then request indexing.
2. **`/guides/construction-estimate-that-wins-jobs/`**: resolve the cannibalisation with `/guides/how-to-write-a-business-estimate/`, `/tools/construction-estimate-template/` and `/tools/quote-estimate-generator/`. Either merge it into the construction estimate tool (301) or narrow it to a distinct angle such as win-rate tactics, bid presentation or follow-up. Then request indexing.
3. Indexing coverage is otherwise healthy (72/74). The ranking gap against getyardtally is a relevance/authority problem, not an indexing one. Focus on content quality and the cannibalising clusters (wedding videography ×3: `/tools/videography-contract/`, `/tools/video-production-contract/`, `/tools/wedding-videography-contract-template/`, plus `/guides/wedding-videography-contract/`).
4. Request indexing for the 2 URLs in the Search Console UI after the fixes deploy; resubmit the sitemap after any merges.

## Appendix: all sitemap URLs

| URL | Coverage state | Last crawl | Rich results |
|---|---|---|---|
| / | Submitted and indexed | 2026-11-29 22:01 PKT | — |
| /about/ | Submitted and indexed | 2026-11-26 20:05 PKT | [PASS] |
| /contact/ | Submitted and indexed | 2026-12-03 02:28 PKT | — |
| /guides/ | Submitted and indexed | 2026-12-02 11:16 PKT | Breadcrumbs [PASS] |
| /guides/catering-quotation-example/ | Submitted and indexed | 2026-11-30 09:31 PKT | Breadcrumbs [PASS] |
| /guides/catering-quote-deposits/ | Submitted and indexed | 2026-11-27 17:29 PKT | Breadcrumbs [PASS] |
| /guides/cleaning-invoice-rates-line-items/ | Submitted and indexed | 2026-11-08 03:58 PKT | Breadcrumbs [PASS] |
| /guides/construction-estimate-that-wins-jobs/ | Discovered - currently not indexed | — | — |
| /guides/contractor-invoice-example/ | Submitted and indexed | 2026-11-14 09:12 PKT | Breadcrumbs [PASS] |
| /guides/freelance-contract-what-to-include/ | Submitted and indexed | 2026-11-24 06:21 PKT | Breadcrumbs [PASS] |
| /guides/freelance-payment-schedule-milestones/ | Submitted and indexed | 2026-11-08 04:04 PKT | Breadcrumbs [PASS] |
| /guides/freelance-web-design-contract-clauses/ | Submitted and indexed | 2026-11-14 08:19 PKT | Breadcrumbs [PASS] |
| /guides/how-to-create-a-work-order/ | Submitted and indexed | 2026-11-27 16:28 PKT | Breadcrumbs [PASS] |
| /guides/how-to-price-a-job/ | Submitted and indexed | 2026-11-24 05:23 PKT | Breadcrumbs [PASS] |
| /guides/how-to-write-a-business-estimate/ | Submitted and indexed | 2026-11-15 10:53 PKT | Breadcrumbs [PASS] |
| /guides/invoice-payment-terms/ | Submitted and indexed | 2026-11-24 07:41 PKT | Breadcrumbs [PASS] |
| /guides/invoice-vs-estimate/ | Submitted and indexed | 2026-11-08 02:41 PKT | Breadcrumbs [PASS] |
| /guides/line-item-totals-explained/ | Submitted and indexed | 2026-11-08 03:18 PKT | Breadcrumbs [PASS] |
| /guides/nda-basics-for-freelancers/ | Submitted and indexed | 2026-11-08 03:15 PKT | Breadcrumbs [PASS] |
| /guides/photography-contract-clauses/ | Submitted and indexed | 2026-11-30 00:31 PKT | Breadcrumbs [PASS] |
| /guides/podcast-script-structure/ | Submitted and indexed | 2026-12-04 15:02 PKT | Breadcrumbs [PASS] |
| /guides/real-estate-flyer-what-to-include/ | Submitted and indexed | 2026-12-03 07:59 PKT | Breadcrumbs [PASS] |
| /guides/rental-application-fair-housing/ | Submitted and indexed | 2026-11-08 02:40 PKT | Breadcrumbs [PASS] |
| /guides/service-agreement-vs-contract/ | Submitted and indexed | 2026-11-24 06:06 PKT | Breadcrumbs [PASS] |
| /guides/tattoo-consent-documentation/ | Submitted and indexed | 2026-11-08 09:03 PKT | Breadcrumbs [PASS] |
| /guides/videography-contract-clauses/ | Submitted and indexed | 2026-12-01 01:27 PKT | Breadcrumbs [PASS] |
| /guides/wedding-vendor-contract-checklist/ | Submitted and indexed | 2026-11-08 04:01 PKT | Breadcrumbs [PASS] |
| /guides/wedding-videography-contract/ | Submitted and indexed | 2026-11-15 10:37 PKT | Breadcrumbs [PASS] |
| /guides/what-is-a-change-order/ | Submitted and indexed | 2026-11-24 05:52 PKT | Breadcrumbs [PASS] |
| /guides/what-to-include-in-a-service-agreement/ | Submitted and indexed | 2026-11-24 06:35 PKT | Breadcrumbs [PASS] |
| /guides/what-to-include-on-a-receipt/ | Submitted and indexed | 2026-11-08 03:27 PKT | Breadcrumbs [PASS] |
| /guides/work-order-vs-invoice-vs-estimate/ | Submitted and indexed | 2026-12-01 02:27 PKT | Breadcrumbs [PASS] |
| /guides/work-order-vs-purchase-order-vs-invoice/ | Submitted and indexed | 2026-11-24 05:50 PKT | Breadcrumbs [PASS] |
| /hubs/contracts/ | Submitted and indexed | 2026-12-01 00:12 PKT | Breadcrumbs [PASS] |
| /hubs/creative-templates/ | Submitted and indexed | 2026-11-30 08:01 PKT | Breadcrumbs [PASS] |
| /hubs/estimates-invoices/ | Submitted and indexed | 2026-11-30 05:31 PKT | Breadcrumbs [PASS] |
| /hubs/forms/ | Submitted and indexed | 2026-11-27 04:24 PKT | Breadcrumbs [PASS] |
| /methodology/ | Submitted and indexed | 2026-11-17 01:07 PKT | — |
| /studies/ | Submitted and indexed | 2026-11-29 18:37 PKT | Breadcrumbs [PASS] |
| /studies/free-invoice-contract-tools-cost/ | Submitted and indexed | 2026-11-29 18:15 PKT | Breadcrumbs;Datasets [PASS] |
| /tools/ | Submitted and indexed | 2026-12-03 06:14 PKT | Breadcrumbs [PASS] |
| /tools/catering-quote/ | Submitted and indexed | 2026-11-08 02:25 PKT | Breadcrumbs [PASS] |
| /tools/change-order-template/ | Submitted and indexed | 2026-11-25 01:36 PKT | Breadcrumbs [PASS] |
| /tools/cleaning-estimate/ | Submitted and indexed | 2026-11-29 18:52 PKT | Breadcrumbs [PASS] |
| /tools/cleaning-service-invoice/ | Submitted and indexed | 2026-11-08 02:50 PKT | Breadcrumbs [PASS] |
| /tools/construction-estimate-template/ | Submitted and indexed | 2026-11-29 21:11 PKT | Breadcrumbs [PASS] |
| /tools/contractor-invoice/ | Submitted and indexed | 2026-11-29 20:23 PKT | Breadcrumbs [PASS] |
| /tools/event-wedding-vendor-contract/ | Submitted and indexed | 2026-11-24 19:39 PKT | Breadcrumbs [PASS] |
| /tools/flooring-estimate/ | Submitted and indexed | 2026-11-27 04:09 PKT | Breadcrumbs [PASS] |
| /tools/freelance-web-design-contract/ | Submitted and indexed | 2026-12-03 09:14 PKT | Breadcrumbs [PASS] |
| /tools/handyman-estimate/ | Submitted and indexed | 2026-11-29 20:08 PKT | Breadcrumbs [PASS] |
| /tools/independent-contractor-agreement/ | Submitted and indexed | 2026-12-04 20:02 PKT | Breadcrumbs [PASS] |
| /tools/invoice-late-fee-calculator/ | Submitted and indexed | 2026-11-24 05:44 PKT | Breadcrumbs [PASS] |
| /tools/landscaping-estimate/ | Submitted and indexed | 2026-11-27 04:09 PKT | Breadcrumbs [PASS] |
| /tools/lien-waiver-generator/ | Submitted and indexed | 2026-12-01 04:57 PKT | Breadcrumbs [PASS] |
| /tools/painting-estimate/ | Submitted and indexed | 2026-12-01 03:42 PKT | Breadcrumbs [PASS] |
| /tools/photography-contract-template/ | Submitted and indexed | 2026-11-30 03:01 PKT | Breadcrumbs [PASS] |
| /tools/podcast-script-template/ | Submitted and indexed | 2026-11-30 22:57 PKT | Breadcrumbs [PASS] |
| /tools/pressure-washing-estimate/ | Submitted and indexed | 2026-11-29 19:52 PKT | Breadcrumbs [PASS] |
| /tools/progress-invoice/ | Submitted and indexed | 2026-12-01 06:12 PKT | Breadcrumbs [PASS] |
| /tools/purchase-order-template/ | Submitted and indexed | 2026-11-16 15:21 PKT | Breadcrumbs [PASS] |
| /tools/quote-estimate-generator/ | Submitted and indexed | 2026-11-29 20:02 PKT | Breadcrumbs [PASS] |
| /tools/real-estate-flyer-template/ | Submitted and indexed | 2026-11-24 06:05 PKT | Breadcrumbs [PASS] |
| /tools/receipt-generator/ | Submitted and indexed | 2026-12-01 00:44 PKT | Breadcrumbs [PASS] |
| /tools/rental-lease-application/ | Submitted and indexed | 2026-11-08 02:56 PKT | Breadcrumbs [PASS] |
| /tools/roofing-estimate/ | Submitted and indexed | 2026-11-24 05:44 PKT | Breadcrumbs [PASS] |
| /tools/service-agreement-template/ | Submitted and indexed | 2026-11-14 07:46 PKT | Breadcrumbs [PASS] |
| /tools/simple-nda/ | Discovered - currently not indexed | — | — |
| /tools/tattoo-consent-form-template/ | Submitted and indexed | 2026-11-24 03:18 PKT | Breadcrumbs [PASS] |
| /tools/timesheet-template/ | Submitted and indexed | 2026-12-01 08:14 PKT | Breadcrumbs [PASS] |
| /tools/video-production-contract/ | Submitted and indexed | 2026-11-27 04:59 PKT | Breadcrumbs [PASS] |
| /tools/videography-contract/ | Submitted and indexed | 2026-11-29 18:21 PKT | Breadcrumbs [PASS] |
| /tools/wedding-videography-contract-template/ | Submitted and indexed | 2026-11-27 04:17 PKT | Breadcrumbs [PASS] |
| /tools/work-order/ | Submitted and indexed | 2026-11-08 03:02 PKT | Breadcrumbs [PASS] |
