import { describe, expect, it } from 'vitest';
import { allTools } from '../src/data/tools';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

describe('tool page answer-first leads', () => {
  it('does not word-trim answerFirst in tools/[slug].astro', () => {
    const src = readFileSync(resolve('src/pages/tools/[slug].astro'), 'utf8');
    expect(src).not.toMatch(/function shortLead/);
    expect(src).toMatch(/tool\.answerFirst\.trim\(\)/);
  });

  it('keeps every tool answerFirst ending on a complete sentence', () => {
    for (const tool of allTools) {
      const lead = tool.answerFirst.trim();
      expect(lead.length, tool.slug).toBeGreaterThan(40);
      expect(lead, tool.slug).toMatch(/[.!?]$/);
      // Spot mid-sentence cutoffs that previously shipped from shortLead(40).
      expect(lead, tool.slug).not.toMatch(/\b(and|a|or|the|to|of|for)\.$/i);
    }
  });
});
