import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** Canonical relative path for a tool’s above-the-fold diagram SVG. */
export function toolPreviewImagePath(slug: string): string {
  return `/images/tools/${slug}.svg`;
}

/**
 * Resolve a tool diagram that exists under `public/`. Falls back to the
 * flagship estimate SVG so schema / <img> never point at a 404.
 * Safe at Astro build time (Node) and in Vitest.
 */
export function resolveToolPreviewImage(
  slug: string,
  cwd: string = process.cwd(),
): string {
  const preferred = toolPreviewImagePath(slug);
  const abs = join(cwd, 'public', 'images', 'tools', `${slug}.svg`);
  if (existsSync(abs)) return preferred;
  return toolPreviewImagePath('quote-estimate-generator');
}

/** Absolute filesystem path for audits/tests. */
export function toolPreviewImageFsPath(
  slug: string,
  cwd: string = process.cwd(),
): string {
  return join(cwd, 'public', 'images', 'tools', `${slug}.svg`);
}
