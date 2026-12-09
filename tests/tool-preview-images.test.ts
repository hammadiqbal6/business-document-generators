import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { allTools } from '../src/data/tools';
import {
  resolveToolPreviewImage,
  toolPreviewImageFsPath,
  toolPreviewImagePath,
} from '../src/lib/toolPreviewImage';

describe('tool preview diagrams', () => {
  it('ships a public SVG for every tool slug referenced on tool pages / schema', () => {
    const missing: string[] = [];
    for (const tool of allTools) {
      const fsPath = toolPreviewImageFsPath(tool.slug);
      if (!existsSync(fsPath)) missing.push(tool.slug);
    }
    expect(missing, `Missing public/images/tools/<slug>.svg for: ${missing.join(', ')}`).toEqual(
      [],
    );
  });

  it('resolveToolPreviewImage returns the slug path when the file exists', () => {
    const slug = 'quote-estimate-generator';
    expect(resolveToolPreviewImage(slug)).toBe(toolPreviewImagePath(slug));
  });

  it('resolveToolPreviewImage falls back when the SVG is absent', () => {
    expect(resolveToolPreviewImage('definitely-not-a-real-tool-slug-xyz')).toBe(
      toolPreviewImagePath('quote-estimate-generator'),
    );
  });
});
