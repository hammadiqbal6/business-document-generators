#!/usr/bin/env node
/**
 * Fail if any public tool page would reference a missing /images/tools/<slug>.svg.
 * Mirrors tests/tool-preview-images.test.ts for the npm run audit gate.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const toolsDir = join(root, 'src/data/tools');
const imagesDir = join(root, 'public/images/tools');

const slugRe = /^\s*slug:\s*'([^']+)'/gm;
const slugs = new Set();
for (const file of readdirSync(toolsDir).filter((f) => f.endsWith('.ts') && f !== 'types.ts' && f !== 'index.ts' && f !== 'shared-sources.ts' && f !== 'line-item-defaults.ts')) {
  const text = readFileSync(join(toolsDir, file), 'utf8');
  for (const m of text.matchAll(slugRe)) slugs.add(m[1]);
}

const missing = [...slugs].filter((slug) => !existsSync(join(imagesDir, `${slug}.svg`))).sort();
if (missing.length) {
  console.error('Missing tool preview SVGs (public/images/tools/<slug>.svg):');
  for (const slug of missing) console.error(`  - ${slug}`);
  process.exit(1);
}

console.log(`OK: ${slugs.size} tool preview SVGs present under public/images/tools/.`);
