/**
 * Cloudflare Worker entry (runs before static assets):
 * 1. Single-hop redirect to CANONICAL_ORIGIN when Host is in LEGACY_REDIRECT_HOSTS
 *    (www + workers.dev), path is a known `_redirects` alias, `/index.html`, or
 *    needs a trailing slash — absolute Location, path aliases resolved in-hop
 * 2. HTML responses get a tiny geo bootstrap (`window.__docuklinGeo`) from
 *    `request.cf.country` so the cookie banner can defer to Google’s CMP in
 *    EEA/UK/CH without a second popup.
 *
 * Built-in assets html_handling uses temporary 307 for some HTML paths; this
 * worker upgrades slash / index.html consolidation to permanent redirects.
 * Preview/versioned workers.dev hosts and localhost are not host-redirected
 * unless explicitly listed.
 *
 * Runtime config (wrangler `vars` / dashboard Variables — not PUBLIC_*):
 *   CANONICAL_ORIGIN, LEGACY_REDIRECT_HOSTS
 * See docs/CONFIGURATION.md.
 */
import {
  DEFAULT_CANONICAL_ORIGIN,
  DEFAULT_LEGACY_REDIRECT_HOSTS,
  canonicalRedirectForRequest,
  parseLegacyRedirectHosts,
} from './lib/workerRedirect';
import { isConsentRegion } from './lib/consentRegions';
import { injectGeoIntoHtml, isHtmlContentType } from './lib/workerHtml';

export interface Env {
  ASSETS: Fetcher;
  /** Canonical https origin (no trailing slash). */
  CANONICAL_ORIGIN?: string;
  /** Comma-separated exact Host values that 301 → CANONICAL_ORIGIN. */
  LEGACY_REDIRECT_HOSTS?: string;
}

type CfProperties = { country?: string };

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const canonical = env.CANONICAL_ORIGIN || DEFAULT_CANONICAL_ORIGIN;
    const legacyHosts = parseLegacyRedirectHosts(
      env.LEGACY_REDIRECT_HOSTS,
      DEFAULT_LEGACY_REDIRECT_HOSTS,
    );

    const requestPath = new URL(request.url).pathname;
    // Soft-404 utility URL: skip slash/host redirects so /404 and /404/ both
    // return HTTP 404 with the styled page (not 200 / not a redirect chain).
    const forceNotFound =
      requestPath === '/404' || requestPath === '/404/';

    if (!forceNotFound && (request.method === 'GET' || request.method === 'HEAD')) {
      const redirect = canonicalRedirectForRequest(
        request.url,
        canonical,
        legacyHosts,
      );
      if (redirect) {
        return Response.redirect(redirect.location, redirect.status);
      }
    }

    // Prefer trailing-slash asset for /404 so we still get the styled page body.
    const assetRequest =
      forceNotFound && requestPath === '/404'
        ? new Request(new URL('/404/', request.url).toString(), request)
        : request;
    const assetResponse = await env.ASSETS.fetch(assetRequest);
    const responseStatus = forceNotFound ? 404 : assetResponse.status;
    const responseStatusText = forceNotFound
      ? 'Not Found'
      : assetResponse.statusText;

    if (request.method === 'HEAD') {
      if (!forceNotFound) return assetResponse;
      const headHeaders = new Headers(assetResponse.headers);
      return new Response(null, {
        status: responseStatus,
        statusText: responseStatusText,
        headers: headHeaders,
      });
    }

    const contentType = assetResponse.headers.get('content-type');
    if (!isHtmlContentType(contentType)) {
      if (!forceNotFound) return assetResponse;
      return new Response(assetResponse.body, {
        status: responseStatus,
        statusText: responseStatusText,
        headers: assetResponse.headers,
      });
    }

    const cf = (request as Request & { cf?: CfProperties }).cf;
    const country = cf?.country || '';
    const html = await assetResponse.text();
    const body = injectGeoIntoHtml(html, country);

    const headers = new Headers(assetResponse.headers);
    if (country) headers.set('X-Docuklin-Country', country);
    headers.set(
      'X-Docuklin-Consent-Region',
      isConsentRegion(country) ? '1' : '0',
    );
    // Body length changed after injection.
    headers.delete('content-length');

    return new Response(body, {
      status: responseStatus,
      statusText: responseStatusText,
      headers,
    });
  },
};
