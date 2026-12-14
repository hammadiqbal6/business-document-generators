import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

describe('Directree ownership verification', () => {
  it('ships the directree-verify meta in shared Head', () => {
    const src = readFileSync(resolve('src/components/seo/Head.astro'), 'utf8');
    expect(src).toContain(
      '<meta name="directree-verify" content="directree-verify=a15b19d06415866124f19e92f18639ee" />',
    );
  });
});
