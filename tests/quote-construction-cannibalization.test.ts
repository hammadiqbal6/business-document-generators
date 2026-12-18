import { describe, expect, it } from 'vitest';
import { allTools } from '../src/data/tools';
import { buildPageTitle } from '../src/lib/seo';

describe('quote vs construction estimate intent split', () => {
  const quote = allTools.find((t) => t.slug === 'quote-estimate-generator')!;
  const construction = allTools.find((t) => t.slug === 'construction-estimate-template')!;

  it('gives construction quote generator ownership to the construction template', () => {
    expect(construction.secondaryKeywords).toContain('construction quote generator');
    // Title leads with construction estimate (primaryKeyword); quote ownership stays in meta/lead.
    expect(construction.title.toLowerCase().startsWith('construction estimate')).toBe(true);
    expect(construction.title.toLowerCase()).toContain('quote');
    expect(construction.h1.toLowerCase()).toContain('quote');
    expect(construction.metaDescription.toLowerCase()).toContain('construction quote');
    expect(construction.answerFirst.toLowerCase()).toContain('construction quote generator');
  });

  it('keeps the flagship free estimate page off construction-quote ownership', () => {
    expect(quote.primaryKeyword).toBe('free estimate generator');
    expect(quote.title.toLowerCase()).toContain('free estimate');
    expect(quote.title.toLowerCase()).not.toContain('construction');
    expect(quote.h1.toLowerCase()).not.toContain('construction');
    expect(quote.metaDescription.toLowerCase()).toMatch(
      /not remodel construction|not for remodel construction|construction quotes belong/,
    );
    expect(quote.content.faq.some((f) => /construction quote generator/i.test(f.question))).toBe(
      true,
    );
    expect(
      quote.content.whatToInclude.some((s) =>
        /construction quote generator/i.test(`${s.heading} ${s.body}`),
      ),
    ).toBe(true);
    expect(quote.content.whatToInclude.some((s) => /billing quote/i.test(`${s.heading} ${s.body}`))).toBe(
      true,
    );
    expect(
      quote.content.whatToInclude.some((s) => /payment terms/i.test(`${s.heading} ${s.body}`)),
    ).toBe(true);
  });

  it('cross-links each way and keeps branded titles ≤60', () => {
    expect(quote.relatedSlugs).toContain('construction-estimate-template');
    expect(construction.relatedSlugs).toContain('quote-estimate-generator');
    expect(buildPageTitle(quote.title).length).toBeLessThanOrEqual(60);
    expect(buildPageTitle(construction.title).length).toBeLessThanOrEqual(60);
  });
});
