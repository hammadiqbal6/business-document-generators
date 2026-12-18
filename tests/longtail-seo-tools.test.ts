import { describe, expect, it } from 'vitest';
import {
  buildDocumentBlocks,
  computeFinalInvoiceAfterDeposit,
} from '../src/components/generators/documentModel';
import { getToolBySlug, allTools } from '../src/data/tools';
import { getGuide } from '../src/data/guides';
import { guidesForTool } from '../src/data/toolGuideMap';
import { buildPageTitle } from '../src/lib/seo';
import { validateForm } from '../src/lib/validation';

const LONGTAIL_TOOL_SLUGS = [
  'final-invoice-after-deposit',
  'minor-tattoo-consent-form',
  'piercing-consent-form-template',
  'gutter-cleaning-estimate',
  'window-cleaning-estimate',
] as const;

const EXPECTED_PRIMARY: Record<(typeof LONGTAIL_TOOL_SLUGS)[number], string> = {
  'final-invoice-after-deposit': 'final invoice after deposit',
  'minor-tattoo-consent-form': 'minor tattoo consent form',
  'piercing-consent-form-template': 'piercing consent form template',
  'gutter-cleaning-estimate': 'gutter cleaning estimate template',
  'window-cleaning-estimate': 'window cleaning estimate template',
};

describe('long-tail SEO tools (2026-12-18 expansion)', () => {
  it('registers each tool with a unique primary keyword', () => {
    const keywords = allTools.map((t) => t.primaryKeyword);
    for (const slug of LONGTAIL_TOOL_SLUGS) {
      const tool = getToolBySlug(slug);
      expect(tool, slug).toBeTruthy();
      expect(tool!.primaryKeyword).toBe(EXPECTED_PRIMARY[slug]);
      expect(keywords.filter((k) => k === tool!.primaryKeyword)).toHaveLength(1);
      expect(guidesForTool(slug).length).toBeGreaterThan(0);
    }
  });

  it('keeps branded page titles at or under 60 characters', () => {
    for (const slug of LONGTAIL_TOOL_SLUGS) {
      const tool = getToolBySlug(slug)!;
      const branded = buildPageTitle(tool.title);
      expect(branded.length, `${slug}: ${branded}`).toBeLessThanOrEqual(60);
      expect(branded.length).toBeGreaterThanOrEqual(25);
      expect(branded).toMatch(/Docuklin/);
    }
    const guide = getGuide('handyman-estimate-disclaimer');
    expect(guide).toBeTruthy();
    const guideTitle = buildPageTitle(guide!.title);
    expect(guideTitle.length).toBeLessThanOrEqual(60);
    expect(guideTitle).toMatch(/Docuklin/);
  });

  it('validates defaults and builds previews for commercial gutter/window estimates', () => {
    for (const slug of ['gutter-cleaning-estimate', 'window-cleaning-estimate'] as const) {
      const tool = getToolBySlug(slug)!;
      expect(tool.category).toBe('estimates-invoices');
      expect(validateForm(tool.fields, tool.defaults)).toHaveLength(0);
      const blocks = buildDocumentBlocks(tool, tool.defaults);
      expect(blocks[0]?.type).toBe('heading');
      expect(JSON.stringify(blocks)).toMatch(/Line items|Subtotal|Total/i);
    }
  });

  it('computes final-invoice deposit credit math from defaults', () => {
    const tool = getToolBySlug('final-invoice-after-deposit')!;
    expect(validateForm(tool.fields, tool.defaults)).toHaveLength(0);
    // Matches deposit-invoice-template 50% sample: $12,500 × 8.31% tax = $1,038.75; grand = $13,538.75
    // deposit paid $6,769.38 → balance $6,769.37
    const billing = computeFinalInvoiceAfterDeposit(tool.defaults);
    expect(billing.jobTotal).toBe(12500);
    expect(billing.tax).toBe(1038.75);
    expect(billing.grandTotal).toBe(13538.75);
    expect(billing.depositPaid).toBe(6769.38);
    expect(billing.balanceDue).toBe(6769.37);

    const blocks = buildDocumentBlocks(tool, tool.defaults);
    const text = JSON.stringify(blocks);
    expect(text).toMatch(/Final Invoice/i);
    expect(text).toMatch(/Deposit already paid/i);
    expect(text).toMatch(/Balance due now/i);
    expect(text).toContain('6,769.37');
  });

  it('builds minor tattoo and piercing consent previews with legal-adjacent flags', () => {
    for (const slug of ['minor-tattoo-consent-form', 'piercing-consent-form-template'] as const) {
      const tool = getToolBySlug(slug)!;
      expect(tool.category).toBe('forms');
      expect(tool.isLegalAdjacent).toBe(true);
      expect(validateForm(tool.fields, tool.defaults)).toHaveLength(0);
      const blocks = buildDocumentBlocks(tool, tool.defaults);
      expect(blocks.length).toBeGreaterThan(2);
      expect(JSON.stringify(blocks)).toMatch(/signature/i);
    }
  });

  it('wires the handyman disclaimer guide to the handyman tool', () => {
    const guide = getGuide('handyman-estimate-disclaimer')!;
    expect(guide.relatedToolSlugs[0]).toBe('handyman-estimate');
    expect(guide.legalNote).toMatch(/not legal advice/i);
    expect(guidesForTool('handyman-estimate')).toContain('handyman-estimate-disclaimer');
  });
});
