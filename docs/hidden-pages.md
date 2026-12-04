# Hidden pages (policy / quality)

Living list of URLs **hidden** (not deleted) under Google Search spam policies, helpful-content guidance, and [Google Publisher Policies](https://support.google.com/publisherpolicies/answer/10502938). Source of truth for agents: `src/data/hidden-pages.ts`. Full policy brief: [`docs/google-policy-brief.md`](./google-policy-brief.md).

**Rules**

- Prefer fixing thin or overlapping pages in place. Hide only when the owner requires it or a page cannot be made policy-safe in the current PR.
- **Fake / dishonest document generators** (doctor’s notes, pay stubs, receipts that can be forged as payment proofs, IDs, diplomas, fake references, bank statements, novelty forgeries): set mode **`gone`** — omit from `allTools` / static paths so the route **404s**. Keep source code. Do **not** use `robots.txt` Disallow.
- Other risk pages (too thin to fix now, doorway near-duplicates, misleading functionality): mode **`noindex`** — `<meta name="robots" content="noindex, nofollow">`, exclude from sitemap, remove internal links / nav / hub / footer, **no AdSense** on the page. Googlebot must still be able to crawl to see noindex.
- Never delete the implementation without an owner decision.
- Document every hide here **and** in the PR description.

---

## Currently hidden

| Path | Mode | Reason | Restore |
|------|------|--------|---------|
| `/tools/receipt-generator/` | **gone** (404) | Publisher Policies risk: receipt generators can enable fake/false payment documents. Owner ordered hide-now for this class. | Owner approval → re-add `receiptGenerator` to `allTools` (+ featured if wanted), restore hubs/index/llms/KEYWORD-MAP/related links, remove from `HIDDEN_TOOLS_GONE`, update this table, run `npm test && npm run audit`. Clarify legitimate business-use copy before re-enabling. |
| `/tools/receipt-generator/embed/` | **gone** (404) | Embed of the same tool; not built when the tool is omitted from `allTools`. | Same as parent tool. |

**Related educational guide (still public):** `/guides/what-to-include-on-a-receipt/` remains indexable as bookkeeping education. CTAs to the disabled generator were removed; the guide does not produce a fillable receipt PDF.

---

## How agents hide a page

1. Add a row to `src/data/hidden-pages.ts` (`HIDDEN_TOOLS_GONE` or `HIDDEN_PAGES_NOINDEX`).
2. For **gone** tools: keep the `ToolDefinition` export but do **not** put it in `allTools`. Strip hub/index/footer/related/llms/KEYWORD-MAP links.
3. For **noindex** pages: set `noindex` + `nofollow` in Head, skip AdSlot, exclude from sitemap filter / `expected-sitemap-paths`, remove internal links.
4. Update this file and `docs/GROWTH-STATUS.md` Done/Remaining in the same PR.
5. Do **not** add `Disallow` in `robots.txt` for these URLs.

---

## Not hidden (checked)

No doctor’s-note, pay-stub, ID, diploma, or bank-statement generators exist in this repo. Contracts, NDAs, estimates, invoices, consent forms, and rental applications remain public with visible “not legal advice” / jurisdiction wording where applicable.
