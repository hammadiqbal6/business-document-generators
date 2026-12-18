import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildPageTitle } from '../src/lib/seo';
import { allTools } from '../src/data/tools';
import { guides } from '../src/data/guides';
import { allStudies } from '../src/data/studies';

const hubSrc = readFileSync(resolve('src/pages/hubs/[category].astro'), 'utf8');
const hubTitles = [...hubSrc.matchAll(/title:\s*'((?:\\'|[^'])*)'/g)].map((m) => m[1]);

const staticTitles = [
  'Free Estimate, Invoice & Contract Generators',
  'Free Business Document Generators',
  'Guides: Estimates, Invoices & Contracts',
  'Original Document Tool Studies',
  'About Docuklin',
  'Contact Docuklin – Email and Corrections',
  'Methodology & Correction Log | Docuklin',
];

describe('branded page titles ≤60 chars', () => {
  it('keeps every tool title ≤60 with brand and no ellipsis', () => {
    for (const tool of allTools) {
      const branded = buildPageTitle(tool.title);
      expect(branded, tool.slug).not.toContain('…');
      expect(branded.length, `${tool.slug}: ${branded}`).toBeLessThanOrEqual(60);
      expect(branded.length, tool.slug).toBeGreaterThanOrEqual(25);
    }
  });

  it('keeps every guide title ≤60 with brand and no ellipsis', () => {
    for (const guide of guides) {
      const branded = buildPageTitle(guide.title);
      expect(branded, guide.slug).not.toContain('…');
      expect(branded.length, `${guide.slug}: ${branded}`).toBeLessThanOrEqual(60);
    }
  });

  it('keeps hub, study, and key static titles ≤60 with brand', () => {
    for (const title of [...hubTitles, ...staticTitles, ...allStudies.map((s) => s.title)]) {
      const branded = buildPageTitle(title);
      expect(branded, title).not.toContain('…');
      expect(branded.length, branded).toBeLessThanOrEqual(60);
    }
  });

  it('keeps priority ranking phrases first in construction and pressure-washing titles', () => {
    const construction = allTools.find((t) => t.slug === 'construction-estimate-template')!;
    const pressure = allTools.find((t) => t.slug === 'pressure-washing-estimate')!;
    const quote = allTools.find((t) => t.slug === 'quote-estimate-generator')!;
    // Own construction estimate + quote; do not lead with the general free-estimate phrase.
    expect(construction.title.toLowerCase().startsWith('construction estimate')).toBe(true);
    expect(construction.title.toLowerCase()).toContain('quote');
    expect(quote.title.toLowerCase().startsWith('free estimate')).toBe(true);
    expect(quote.title.toLowerCase()).not.toContain('construction');
    expect(pressure.title.toLowerCase()).toContain('pressure washing estimate');
    expect(pressure.title.toLowerCase()).toContain('quote');
    expect(construction.primaryKeyword).toBe('construction estimate generator');
    expect(pressure.primaryKeyword).toBe('free pressure washing estimate');
    expect(buildPageTitle(construction.title).length).toBeLessThanOrEqual(60);
    expect(buildPageTitle(pressure.title).length).toBeLessThanOrEqual(60);
    expect(buildPageTitle(quote.title).length).toBeLessThanOrEqual(60);
  });
});
