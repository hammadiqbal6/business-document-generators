import { describe, expect, it, vi } from 'vitest';

/**
 * Soft-404 utility URL (/404/) must return HTTP 404 with the styled body.
 * Worker forces status when assets would otherwise serve the page as 200.
 */
describe('worker /404 status', () => {
  it('forces HTTP 404 for /404 and /404/ while preserving HTML body', async () => {
    vi.resetModules();
    const worker = (await import('../src/worker')).default;

    const html = '<!doctype html><html><head></head><body>Not found</body></html>';
    const env = {
      ASSETS: {
        fetch: async () =>
          new Response(html, {
            status: 200,
            headers: { 'content-type': 'text/html; charset=utf-8' },
          }),
      },
    };

    for (const path of ['/404', '/404/']) {
      const res = await worker.fetch(
        new Request(`https://docuklin.com${path}`),
        env as never,
      );
      expect(res.status).toBe(404);
      expect(res.statusText).toBe('Not Found');
      const body = await res.text();
      expect(body).toContain('Not found');
      expect(body).toMatch(/__docuklinGeo/);
    }
  });

  it('does not force 404 on normal pages', async () => {
    vi.resetModules();
    const worker = (await import('../src/worker')).default;
    const env = {
      ASSETS: {
        fetch: async () =>
          new Response('<!doctype html><html><body>Home</body></html>', {
            status: 200,
            headers: { 'content-type': 'text/html; charset=utf-8' },
          }),
      },
    };
    const res = await worker.fetch(
      new Request('https://docuklin.com/'),
      env as never,
    );
    expect(res.status).toBe(200);
  });
});
