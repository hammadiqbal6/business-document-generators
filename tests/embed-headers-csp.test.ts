import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

describe('embed route CSP (_headers)', () => {
  const headers = readFileSync(resolve('public/_headers'), 'utf8');

  it('detaches global CSP and X-Frame-Options on embed routes', () => {
    expect(headers).toMatch(/\/tools\/:slug\/embed\/\*/);
    const embedBlock = headers.split('/tools/:slug/embed/*')[1]?.split(/^\/[A-Za-z0-9]/m)[0] ?? '';
    expect(embedBlock).toMatch(/! X-Frame-Options/);
    expect(embedBlock).toMatch(/! Content-Security-Policy/);
  });

  it('allows third-party framing only via a single embed CSP with frame-ancestors *', () => {
    const embedBlock = headers.split('/tools/:slug/embed/*')[1]?.split(/^\/[A-Za-z0-9]/m)[0] ?? '';
    const cspLines = [...embedBlock.matchAll(/^\s*Content-Security-Policy:\s*(.+)$/gm)].map((m) => m[1]);
    expect(cspLines.length).toBe(1);
    expect(cspLines[0]).toMatch(/frame-ancestors\s+\*/);
    expect(cspLines[0]).not.toMatch(/frame-ancestors\s+'self'/);
    expect(cspLines[0]).toMatch(/form-action 'self'/);
    expect(cspLines[0]).toMatch(/https:\/\/analytics\.google\.com/);
    // Keep the rest of the site locked down.
    expect(headers).toMatch(/^\/\*\s*$[\s\S]*?frame-ancestors 'self'/m);
  });
});
