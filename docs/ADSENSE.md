# Google AdSense readiness

## Before you apply

- [ ] 20–30+ quality pages (this site ships 16 tools + 5 guides + hubs + trust pages)
- [ ] Original prose on every tool page (600+ words below the tool)
- [ ] About, Contact, Privacy (with ad cookie disclosures), Terms, Methodology
- [ ] Working tools—no deceptive UX
- [x] `ads.txt` is committed at `public/ads.txt` with `google.com, pub-9917549241084882, DIRECT, f08c47fec0942fa0` (served at `/ads.txt`; not env-generated)
- [ ] Google-certified CMP for EEA/UK/CH if serving personalized ads ([Google CMP requirement](https://support.google.com/adsense/answer/13554116)) — this site uses Google’s Privacy & messaging GDPR message (Funding Choices / IAB TCF v2.2); the site cookie bar is suppressed in those regions when ads are on

## Enable ads in this repo

1. Keep `public/ads.txt` as the single seller line (already committed for `pub-9917549241084882`). Do **not** add `src/pages/ads.txt.ts` — that collides with the static file and previously fell back to a comment-only body when `PUBLIC_ADSENSE_PUBLISHER_ID` was unset.
2. Set `PUBLIC_ADSENSE_PUBLISHER_ID=ca-pub-9917549241084882` (Workers Builds / `.env`) so `adsbygoogle.js` loads with the matching client id (ads.txt itself does **not** depend on this var).
3. Flip `ADSENSE_APPROVED` to `true` in `src/config/siteDefaults.mjs` **only after Google AdSense approval** (hard gate — keeps script/slots off even if an old Workers Builds `PUBLIC_ADS_ENABLED=true` remains).
4. Set `PUBLIC_ADS_ENABLED=true`
5. Create a **Display** ad unit in AdSense and set its numeric id:
   - `PUBLIC_ADSENSE_SLOT_DISPLAY=XXXXXXXXXX` — shared id for fixed in-page slots (`AdSlot` on home + tools)
   - Optional overrides: `PUBLIC_ADSENSE_SLOT_HOME`, `PUBLIC_ADSENSE_SLOT_TOOL` (same digits-only format)
6. Rebuild/redeploy. Verify `https://docuklin.com/ads.txt` (and `https://www.docuklin.com/ads.txt`, which 301s to apex — AdSense accepts same-domain redirects). Confirm `ins.adsbygoogle` has `data-ad-client`, numeric `data-ad-slot`, `data-ad-format="auto"`, and `data-full-width-responsive="true"`. Reserved `min-height` on the wrapper limits CLS.

If ads are enabled but no numeric slot id is set, fixed `AdSlot` placements render **nothing** (so Auto ads are not blocked by empty/broken units). Do not pass Astro’s reserved `slot` attribute into `AdSlot` — use the `placement` prop (`home-top` | `tool-mid`).

## Policy pitfalls for tool sites

- Tool-only pages without explanatory content
- Copied legal templates or scraped clauses
- Misleading “download” buttons near ads
- Thin programmatic duplicates

## Eligibility references

- [AdSense eligibility](https://support.google.com/adsense/answer/9724)
- [Not approved reasons](https://support.google.com/adsense/answer/81904)
- [Privacy policy requirements](https://support.google.com/adsense/answer/1348695)
