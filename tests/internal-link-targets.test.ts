/**
 * Crawlable inbound sources for striking-distance tool URLs and the cost study.
 *
 * Counts distinct *source pages* (tool slug, guide slug, or key Astro/page module),
 * not raw string match frequency. A tool counts when its content includes the path
 * or its relatedSlugs includes the target slug. Guides count via path or relatedToolSlugs.
 * Key pages count when their source contains the path (or hub whichTable/toolSlug).
 *
 * Tools share data modules (estimates.ts, contracts.ts, …), so filesystem file counts
 * understate crawlable pages — RelatedTools and linked prose still emit distinct URLs.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { allTools } from '../src/data/tools';
import { guides } from '../src/data/guides';

const ROOT = resolve(import.meta.dirname, '..');

type Target = {
  label: string;
  path: string;
  slug: string;
  minSources: number;
};

const TOOL_TARGETS: Target[] = [
  {
    label: 'deposit invoice',
    path: '/tools/deposit-invoice-template/',
    slug: 'deposit-invoice-template',
    minSources: 15,
  },
  {
    label: 'simple NDA',
    path: '/tools/simple-nda/',
    slug: 'simple-nda',
    minSources: 15,
  },
  {
    label: 'pressure washing estimate',
    path: '/tools/pressure-washing-estimate/',
    slug: 'pressure-washing-estimate',
    minSources: 15,
  },
  {
    label: 'tattoo consent form',
    path: '/tools/tattoo-consent-form-template/',
    slug: 'tattoo-consent-form-template',
    minSources: 15,
  },
];

const STUDY_TARGET: Target = {
  label: 'free tools cost study',
  path: '/studies/free-invoice-contract-tools-cost/',
  slug: 'free-invoice-contract-tools-cost',
  minSources: 8,
};

const KEY_PAGES: { id: string; file: string; matchSlugInHub?: boolean }[] = [
  { id: 'page:home', file: 'src/pages/index.astro' },
  { id: 'page:about', file: 'src/pages/about.astro' },
  { id: 'page:methodology', file: 'src/pages/methodology.astro' },
  { id: 'page:tools-index', file: 'src/pages/tools/index.astro' },
  { id: 'page:studies-index', file: 'src/pages/studies/index.astro' },
  { id: 'page:hubs', file: 'src/pages/hubs/[category].astro', matchSlugInHub: true },
  { id: 'page:llms-full', file: 'src/pages/llms-full.txt.ts' },
  { id: 'page:llms-txt', file: 'src/lib/llmsTxt.ts' },
];

function toolBlob(tool: (typeof allTools)[number]): string {
  return JSON.stringify({ content: tool.content, relatedSlugs: tool.relatedSlugs });
}

function collectSources(target: Target): string[] {
  const sources = new Set<string>();

  for (const tool of allTools) {
    if (tool.slug === target.slug) continue;
    const blob = toolBlob(tool);
    const hitPath = blob.includes(target.path);
    const hitRelated = (tool.relatedSlugs ?? []).includes(target.slug);
    if (hitPath || hitRelated) sources.add(`tool:${tool.slug}`);
  }

  for (const guide of guides) {
    if (guide.slug === target.slug) continue;
    const blob = JSON.stringify(guide);
    const hitPath = blob.includes(target.path);
    const hitRelated = (guide.relatedToolSlugs ?? []).includes(target.slug);
    if (hitPath || hitRelated) sources.add(`guide:${guide.slug}`);
  }

  for (const page of KEY_PAGES) {
    const text = readFileSync(resolve(ROOT, page.file), 'utf8');
    if (text.includes(target.path)) {
      sources.add(page.id);
      continue;
    }
    if (page.matchSlugInHub) {
      const slugInTable =
        text.includes(`toolSlug: '${target.slug}'`) ||
        text.includes(`toolSlug: "${target.slug}"`) ||
        text.includes(`'${target.slug}'`) ||
        text.includes(`"${target.slug}"`);
      if (slugInTable) sources.add(page.id);
    }
  }

  return [...sources].sort();
}

describe('internal link targets (inbound source pages)', () => {
  for (const target of TOOL_TARGETS) {
    it(`${target.label} has ≥${target.minSources} distinct inbound source pages`, () => {
      const sources = collectSources(target);
      expect(
        sources.length,
        `${target.path} sources (${sources.length}):\n${sources.map((s) => `  ${s}`).join('\n')}`,
      ).toBeGreaterThanOrEqual(target.minSources);
    });
  }

  it(`${STUDY_TARGET.label} has ≥${STUDY_TARGET.minSources} distinct inbound source pages`, () => {
    const sources = collectSources(STUDY_TARGET);
    expect(
      sources.length,
      `${STUDY_TARGET.path} sources (${sources.length}):\n${sources.map((s) => `  ${s}`).join('\n')}`,
    ).toBeGreaterThanOrEqual(STUDY_TARGET.minSources);
  });

  it('contracts hub keeps exact wedding videography contract anchor', () => {
    const hubs = readFileSync(resolve(ROOT, 'src/pages/hubs/[category].astro'), 'utf8');
    expect(hubs).toContain("toolLabel: 'wedding videography contract'");
    expect(hubs).toContain("toolSlug: 'wedding-videography-contract-template'");
  });

  it('wedding videography guide links the wedding template path', () => {
    const wedding = guides.find((g) => g.slug === 'wedding-videography-contract');
    expect(wedding).toBeTruthy();
    const blob = JSON.stringify(wedding);
    expect(blob).toContain('/tools/wedding-videography-contract-template/');
  });
});
