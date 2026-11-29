/**
 * Canonical AdSense authorized-seller line for this site.
 * Served from committed `public/ads.txt` (not build-time env). Keep in sync.
 */
export const ADSENSE_PUBLISHER_PUB_ID = 'pub-9917549241084882';

export const ADS_TXT_GOOGLE_LINE =
  `google.com, ${ADSENSE_PUBLISHER_PUB_ID}, DIRECT, f08c47fec0942fa0`;

/** Exact body of `public/ads.txt` (single seller line + trailing newline). */
export const ADS_TXT_BODY = `${ADS_TXT_GOOGLE_LINE}\n`;
