import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

describe('document preview keyboard accessibility', () => {
  const generator = readFileSync(
    resolve('src/components/generators/DocumentGenerator.tsx'),
    'utf8',
  );

  it('makes #doc-preview focusable with a region role', () => {
    expect(generator).toMatch(/id=["']doc-preview["']/);
    expect(generator).toMatch(/tabIndex=\{0\}/);
    expect(generator).toMatch(/role=["']region["']/);
    expect(generator).toMatch(/aria-label=["']Scrollable document preview["']/);
  });
});

describe('embed landmark', () => {
  const embed = readFileSync(
    resolve('src/pages/tools/[slug]/embed.astro'),
    'utf8',
  );

  it('wraps embed contents in a main landmark', () => {
    expect(embed).toMatch(/<main\b/);
    expect(embed).toMatch(/<\/main>/);
  });
});

describe('website launches verification meta', () => {
  const head = readFileSync(resolve('src/components/seo/Head.astro'), 'utf8');

  it('includes Website Launches verification meta', () => {
    expect(head).toMatch(
      /name=["']websitelaunches-verification["'][^>]*content=["']ac757bef5db6f37662446d0d40371c81["']/,
    );
  });
});
