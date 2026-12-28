import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

describe('consent opt-in + GPC (Analytics / BaseLayout)', () => {
  const analytics = readFileSync(
    resolve('src/components/seo/Analytics.astro'),
    'utf8',
  );
  const layout = readFileSync(resolve('src/layouts/BaseLayout.astro'), 'utf8');
  const footer = readFileSync(
    resolve('src/components/layout/SiteFooter.astro'),
    'utf8',
  );

  it('defaults all Consent Mode v2 signals to denied (no region granted defaults)', () => {
    expect(analytics).toMatch(/gtag\('consent', 'default'[\s\S]*?analytics_storage:\s*'denied'/);
    expect(analytics).toMatch(/gtag\('consent', 'default'[\s\S]*?ad_storage:\s*'denied'/);
    // No second consent default that grants outside EEA.
    expect(analytics).not.toMatch(/region:\s*consentRegions/);
    const defaultBlocks = [...analytics.matchAll(/gtag\('consent', 'default', \{([\s\S]*?)\}\);/g)];
    expect(defaultBlocks.length).toBe(1);
    expect(defaultBlocks[0]?.[1]).not.toMatch(/granted/);
  });

  it('gates GA4 load behind opt-in and clears _ga cookies on deny', () => {
    expect(analytics).toMatch(/loadGaTag\(\)/);
    expect(analytics).toMatch(/v === '1'/);
    expect(analytics).toMatch(/clearGaCookies/);
    expect(analytics).toMatch(/_ga_/);
    expect(analytics).toMatch(/globalPrivacyControl/);
  });

  it('disables Google Signals when ads are off', () => {
    expect(analytics).toMatch(/allow_google_signals\s*=\s*false/);
    expect(analytics).toMatch(/allow_ad_personalization_signals\s*=\s*false/);
  });

  it('mentions analytics and advertising in the cookie banner', () => {
    expect(layout).toMatch(/analytics and advertising/i);
    expect(layout).toMatch(/data-cookie-settings|__docuforgeOpenCookieSettings/);
    expect(layout).toMatch(/globalPrivacyControl/);
  });

  it('exposes Cookie settings in the footer', () => {
    expect(footer).toMatch(/data-cookie-settings/);
    expect(footer).toMatch(/Cookie settings/);
  });
});

describe('CSP consent-related allowlist', () => {
  const headers = readFileSync(resolve('public/_headers'), 'utf8');

  it('allows bare analytics.google.com and form-action self', () => {
    expect(headers).toMatch(/connect-src[^;]*https:\/\/analytics\.google\.com/);
    expect(headers).toMatch(/form-action 'self'/);
  });

  it('lists homepage badge image hosts in img-src', () => {
    expect(headers).toMatch(/img-src[^;]*ranksyou\.com/);
    expect(headers).toMatch(/img-src[^;]*directree\.io/);
    expect(headers).toMatch(/img-src[^;]*siftfox\.com/);
    expect(headers).toMatch(/img-src[^;]*toollaunches\.com/);
  });
});
