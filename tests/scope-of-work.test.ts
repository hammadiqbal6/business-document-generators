import { describe, expect, it } from 'vitest';
import { buildDocumentBlocks } from '../src/components/generators/documentModel';
import { getToolBySlug, allTools } from '../src/data/tools';
import { guidesForTool } from '../src/data/toolGuideMap';
import { validateForm } from '../src/lib/validation';
import { howToJsonLd, faqPageJsonLd } from '../src/lib/seo';
import { withTodayDateDefaults } from '../src/lib/todayDefaults';

const SLUG = 'scope-of-work-template';

describe('scope of work template generator', () => {
  it('registers with a unique primary keyword and legal-adjacent flag', () => {
    const tool = getToolBySlug(SLUG);
    expect(tool).toBeTruthy();
    expect(tool!.isLegalAdjacent).toBe(true);
    expect(tool!.category).toBe('contracts');
    expect(tool!.primaryKeyword).toBe('scope of work template');
    const matches = allTools.filter((t) => t.primaryKeyword === tool!.primaryKeyword);
    expect(matches).toHaveLength(1);
  });

  it('validates defaults, links guides, and emits HowTo + FAQ JSON-LD', () => {
    const tool = getToolBySlug(SLUG)!;
    expect(validateForm(tool.fields, tool.defaults)).toHaveLength(0);
    expect(guidesForTool(SLUG).length).toBeGreaterThan(0);
    expect(tool.content.faq.length).toBeGreaterThanOrEqual(4);

    const blocks = buildDocumentBlocks(tool, tool.defaults);
    expect(blocks[0]?.type).toBe('heading');
    expect(blocks[0]?.text).toMatch(/Scope of Work/i);
    const text = JSON.stringify(blocks);
    expect(text).toContain('Summit Build');
    expect(text).toMatch(/Work included/i);
    expect(text).toMatch(/Work not included/i);
    expect(text).toMatch(/Payment stages/i);
    expect(text).toMatch(/change order/i);
    expect(text).toMatch(/Signature/i);
    expect(text).toMatch(/not legal advice/i);

    const howTo = howToJsonLd({
      name: `How to use the ${tool.shortName} generator`,
      description: tool.metaDescription,
      url: `https://docuklin.com/tools/${tool.slug}/`,
      steps: tool.content.howToUse,
    });
    expect(howTo?.['@type']).toBe('HowTo');
    expect(faqPageJsonLd(tool.content.faq)?.['@type']).toBe('FAQPage');
  });

  it('keeps payment stage totals from SAMPLE line items', () => {
    const tool = getToolBySlug(SLUG)!;
    const blocks = buildDocumentBlocks(tool, tool.defaults);
    const totals = blocks.find((b) => b.type === 'totals');
    expect(totals?.totals?.find((t) => t.label === 'Total')?.value).toBe('$10,500.00');
  });

  it('omits change-order note when the checkbox is off', () => {
    const tool = getToolBySlug(SLUG)!;
    const blocks = buildDocumentBlocks(tool, {
      ...tool.defaults,
      changesRequireChangeOrder: false,
    });
    const text = JSON.stringify(blocks);
    expect(text).not.toMatch(/requires a signed written change order/i);
  });

  it('shifts document and start dates with withTodayDateDefaults', () => {
    const tool = getToolBySlug(SLUG)!;
    const now = new Date(2026, 11, 9);
    const out = withTodayDateDefaults(tool.fields, tool.defaults, now);
    expect(out.documentDate).toBe('2026-12-09');
    expect(out.startDate).toBe('2026-12-09');
  });

  it('is linked from peer relatedSlugs', () => {
    for (const peer of [
      'service-agreement-template',
      'change-order-template',
      'construction-estimate-template',
      'independent-contractor-agreement',
      'work-order',
    ]) {
      expect(getToolBySlug(peer)!.relatedSlugs, peer).toContain(SLUG);
    }
  });
});
