---
name: google-policy-check
description: Stay-current Google Search/AdSense policy check plus Docuklin pre-merge policy checklist before content, SEO, or ads changes.
---

# Google policy check (Docuklin)

Use before merging any content, SEO, schema, ads, or generator PR.

## 1. Stay current (mandatory)

Compare today’s sources to the date on **`docs/google-policy-brief.md`**:

1. https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history
2. https://developers.google.com/search/updates
3. https://developers.google.com/search/docs/essentials/spam-policies (note “Last updated”)
4. https://support.google.com/adsense/answer/48182
5. https://support.google.com/publisherpolicies/answer/10502938

If anything material changed, update `docs/google-policy-brief.md` and `AGENTS.md` in this PR; cite URL + date. Sources win over the brief.

## 2. Pre-merge checklist (brief §7)

- [ ] Stay-current check done; PR notes any updates.
- [ ] No scaled template farms / doorway / location-keyword variants; no stuffing or hidden text.
- [ ] Every public tool still exports the promised PDF/DOCX; no Download→ad bait.
- [ ] No fake-document generators left public; hidden list in `docs/hidden-pages.md` / `src/data/hidden-pages.ts` is accurate.
- [ ] Legal pages show not-legal-advice + jurisdiction caveat; no “lawyer reviewed” claims.
- [ ] No invented stats, reviews, ratings, authors, or credentials.
- [ ] Schema matches visible content; BreadcrumbList names fixed; no fake AggregateRating; do not add FAQPage/HowTo for rich results.
- [ ] AdSense tag / `ads.txt` untouched unless owner asked; ads not beside Generate/Download/inputs; no click CTAs for ads.
- [ ] No history/back-button traps; no new intrusive interstitials.
- [ ] Canonicals, redirects (301/308, no chains), sitemap (no hidden/gone URLs), internal links updated.
- [ ] `robots.txt` does not Disallow hidden noindex URLs; AI bots remain Allow per AGENTS.md.
- [ ] About / Contact / Privacy / Terms / Methodology still linked and accurate.
- [ ] Avoid large ships during an active core/spam rollout (dashboard).

## 3. Commands

```bash
npm test && npm run audit
```

## 4. PR description

Include a **Google policy check** section: stay-current result, hidden pages touched, and confirmation that ads.txt / AdSense snippet were not altered.
