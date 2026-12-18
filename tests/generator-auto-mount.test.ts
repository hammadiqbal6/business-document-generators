import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

describe('DocumentGeneratorLazy auto-mount', () => {
  const src = readFileSync(
    resolve('src/components/generators/DocumentGeneratorLazy.astro'),
    'utf8',
  );

  it('auto-opens the full editor on idle when autoOpen is set', () => {
    expect(src).toMatch(/requestIdleCallback/);
    expect(src).toMatch(/if \(autoOpen\)/);
    expect(src).toMatch(/openEditor\(\)/);
  });

  it('does not require typing or a visible Load full editor click for tool pages', () => {
    // Shell may keep a hidden fallback button for error recovery, but must not
    // gate the happy path on focusin/input interaction.
    expect(src).not.toMatch(/shell\.addEventListener\(\s*'focusin'/);
    expect(src).not.toMatch(/shell\.addEventListener\(\s*'input'/);
    expect(src).not.toMatch(/Start typing to load the full live preview/);
  });
});
