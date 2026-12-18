import { describe, expect, it } from 'vitest';
import {
  DEFAULT_CANONICAL_ORIGIN,
  DEFAULT_LEGACY_REDIRECT_HOSTS,
  LEGACY_WORKERS_DEV_HOST,
  canonicalRedirectForRequest,
  isLegacyRedirectHost,
  legacyHostRedirectLocation,
  needsTrailingSlashRedirect,
  parseLegacyRedirectHosts,
  stripIndexHtmlPath,
  withTrailingSlashPath,
} from '../src/lib/workerRedirect';

describe('legacy host → canonical 301', () => {
  it('redirects the exact legacy host to docuklin.com with path aliases in one hop', () => {
    const location = legacyHostRedirectLocation(
      `https://${LEGACY_WORKERS_DEV_HOST}/tools/invoice/?a=1`,
    );
    expect(location).toBe('https://docuklin.com/tools/contractor-invoice/?a=1');
  });

  it('applies trailing slash and path alias in the same hop (no chain)', () => {
    const location = legacyHostRedirectLocation(
      `https://${LEGACY_WORKERS_DEV_HOST}/tools/invoice?a=1`,
    );
    expect(location).toBe('https://docuklin.com/tools/contractor-invoice/?a=1');
  });

  it('preserves root path and query on the legacy host', () => {
    expect(legacyHostRedirectLocation(`https://${LEGACY_WORKERS_DEV_HOST}/?utm=1`)).toBe(
      'https://docuklin.com/?utm=1',
    );
  });

  it('does not redirect the canonical host via legacyHostRedirectLocation alone', () => {
    expect(
      legacyHostRedirectLocation('https://docuklin.com/tools/invoice/?a=1'),
    ).toBeNull();
    expect(legacyHostRedirectLocation('https://docuklin.com/tools/invoice')).toBeNull();
  });

  it('does not redirect versioned Workers preview hosts', () => {
    const preview = `https://abc123-${LEGACY_WORKERS_DEV_HOST}/tools/`;
    expect(legacyHostRedirectLocation(preview)).toBeNull();
    expect(isLegacyRedirectHost(`abc123-${LEGACY_WORKERS_DEV_HOST}`)).toBe(false);
  });

  it('does not redirect localhost', () => {
    expect(legacyHostRedirectLocation('http://localhost:4321/tools/')).toBeNull();
    expect(legacyHostRedirectLocation('http://127.0.0.1:8787/tools/invoice')).toBeNull();
  });

  it('uses CANONICAL_ORIGIN override when provided', () => {
    const location = legacyHostRedirectLocation(
      `https://${LEGACY_WORKERS_DEV_HOST}/guides/`,
      'https://example.test/',
    );
    expect(location).toBe('https://example.test/guides/');
  });

  it('accepts a configurable comma-separated legacy host list', () => {
    const hosts = parseLegacyRedirectHosts(
      'old.example, business-document-generators.hammadiqbal117.workers.dev',
    );
    expect(hosts).toEqual([
      'old.example',
      'business-document-generators.hammadiqbal117.workers.dev',
    ]);
    expect(
      legacyHostRedirectLocation('https://old.example/tools/?x=1', undefined, hosts),
    ).toBe('https://docuklin.com/tools/?x=1');
  });

  it('defaults canonical origin and legacy list to Docuklin cutover values', () => {
    expect(DEFAULT_CANONICAL_ORIGIN).toBe('https://docuklin.com');
    expect(DEFAULT_LEGACY_REDIRECT_HOSTS).toContain(
      'business-document-generators.hammadiqbal117.workers.dev',
    );
    expect(DEFAULT_LEGACY_REDIRECT_HOSTS).toContain('www.docuklin.com');
  });

  it('single-hops www + receipt-generator to contractor-invoice', () => {
    expect(
      legacyHostRedirectLocation('https://www.docuklin.com/tools/receipt-generator'),
    ).toBe('https://docuklin.com/tools/contractor-invoice/');
  });
});

describe('canonicalRedirectForRequest (apex path aliases + slash)', () => {
  it('301s policy-hidden receipt-generator to absolute contractor-invoice', () => {
    expect(canonicalRedirectForRequest('https://docuklin.com/tools/receipt-generator/')).toEqual({
      location: 'https://docuklin.com/tools/contractor-invoice/',
      status: 301,
    });
  });

  it('combines missing slash + alias in one 301', () => {
    expect(canonicalRedirectForRequest('https://docuklin.com/tools/invoice')).toEqual({
      location: 'https://docuklin.com/tools/contractor-invoice/',
      status: 301,
    });
  });

  it('308s slash-only on the canonical host', () => {
    expect(canonicalRedirectForRequest('https://docuklin.com/about')).toEqual({
      location: 'https://docuklin.com/about/',
      status: 308,
    });
  });

  it('301s /index.html to /', () => {
    expect(canonicalRedirectForRequest('https://docuklin.com/index.html')).toEqual({
      location: 'https://docuklin.com/',
      status: 301,
    });
  });

  it('returns null for already-canonical URLs', () => {
    expect(canonicalRedirectForRequest('https://docuklin.com/tools/')).toBeNull();
    expect(
      canonicalRedirectForRequest('https://docuklin.com/tools/contractor-invoice/'),
    ).toBeNull();
  });

  it('quiets /tools/:slug/null/ onto the tool URL', () => {
    expect(
      canonicalRedirectForRequest('https://docuklin.com/tools/work-order/null'),
    ).toEqual({
      location: 'https://docuklin.com/tools/work-order/',
      status: 301,
    });
  });
});

describe('trailing-slash helpers (canonical host behavior)', () => {
  it('adds a slash for directory-like paths', () => {
    expect(withTrailingSlashPath('/tools/invoice')).toBe('/tools/invoice/');
    expect(needsTrailingSlashRedirect('/tools/invoice')).toBe(true);
  });

  it('leaves already-slashed paths and file assets alone', () => {
    expect(withTrailingSlashPath('/tools/invoice/')).toBe('/tools/invoice/');
    expect(withTrailingSlashPath('/site.webmanifest')).toBe('/site.webmanifest');
    expect(withTrailingSlashPath('/og/home.svg')).toBe('/og/home.svg');
    expect(withTrailingSlashPath('/')).toBe('/');
    expect(needsTrailingSlashRedirect('/site.webmanifest')).toBe(false);
  });

  it('does not slash-redirect .well-known verification .txt files', () => {
    expect(withTrailingSlashPath('/.well-known/agathox-verification.txt')).toBe(
      '/.well-known/agathox-verification.txt',
    );
    expect(needsTrailingSlashRedirect('/.well-known/agathox-verification.txt')).toBe(
      false,
    );
    expect(needsTrailingSlashRedirect('/.well-known/security.txt')).toBe(false);
  });

  it('strips index.html to the directory URL', () => {
    expect(stripIndexHtmlPath('/index.html')).toBe('/');
    expect(stripIndexHtmlPath('/about/index.html')).toBe('/about/');
    expect(stripIndexHtmlPath('/about/')).toBe('/about/');
  });
});
