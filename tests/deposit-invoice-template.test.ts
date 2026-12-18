import { describe, expect, it } from 'vitest';
import {
  buildDocumentBlocks,
  computeDepositInvoice,
} from '../src/components/generators/documentModel';
import { getToolBySlug, allTools } from '../src/data/tools';
import { guidesForTool } from '../src/data/toolGuideMap';
import { validateForm } from '../src/lib/validation';
import { howToJsonLd, faqPageJsonLd, buildPageTitle } from '../src/lib/seo';
import { isInvoiceOrReceiptTool, toolDisclaimerBanner } from '../src/lib/disclaimers';
import { withTodayDateDefaults } from '../src/lib/todayDefaults';

const SLUG = 'deposit-invoice-template';

describe('deposit invoice template generator', () => {
  it('registers with a unique primary keyword and guide links', () => {
    const tool = getToolBySlug(SLUG);
    expect(tool).toBeTruthy();
    expect(allTools.filter((t) => t.primaryKeyword === tool!.primaryKeyword)).toHaveLength(1);
    expect(tool!.primaryKeyword).toBe('deposit invoice template');
    expect(tool!.category).toBe('estimates-invoices');
    expect(tool!.isLegalAdjacent).toBe(false);
    expect(guidesForTool(SLUG).length).toBeGreaterThan(0);
    expect(isInvoiceOrReceiptTool(tool!)).toBe(true);
    expect(toolDisclaimerBanner(tool!)).toMatch(/not legal or tax advice/i);
  });

  it('validates defaults and emits HowTo + FAQ JSON-LD', () => {
    const tool = getToolBySlug(SLUG)!;
    expect(validateForm(tool.fields, tool.defaults)).toHaveLength(0);
    expect(buildPageTitle(tool.title).length).toBeGreaterThanOrEqual(25);
    expect(buildPageTitle(tool.title).length).toBeLessThanOrEqual(60);
    expect(tool.metaDescription.length).toBeGreaterThanOrEqual(70);
    expect(tool.metaDescription.length).toBeLessThanOrEqual(160);
    expect(tool.h1).toBe('Free Deposit Invoice Template (50% & Proforma)');

    const howTo = howToJsonLd({
      name: `How to use the ${tool.shortName} generator`,
      description: tool.metaDescription,
      url: `https://docuklin.com/tools/${tool.slug}/`,
      steps: tool.content.howToUse,
    });
    expect(howTo?.['@type']).toBe('HowTo');
    expect(tool.content.faq.length).toBeGreaterThanOrEqual(3);
    expect(faqPageJsonLd(tool.content.faq)?.['@type']).toBe('FAQPage');
  });

  it('computes deposit due and remaining balance from percent mode defaults', () => {
    const tool = getToolBySlug(SLUG)!;
    const billing = computeDepositInvoice(tool.defaults);
    // $12,500 × 8.31% tax = $1,038.75; grand = $13,538.75; 50% deposit = $6,769.38
    expect(billing.tax).toBe(1038.75);
    expect(billing.grandTotal).toBe(13538.75);
    expect(billing.depositDue).toBe(6769.38);
    expect(billing.balanceRemaining).toBe(6769.37);
    expect(billing.isProforma).toBe(false);
  });

  it('supports fixed deposit amount and proforma mode', () => {
    const billing = computeDepositInvoice({
      docType: 'Proforma invoice',
      jobTotal: 10000,
      taxRate: 10,
      depositMode: 'fixed',
      depositAmount: 2500,
    });
    expect(billing.tax).toBe(1000);
    expect(billing.grandTotal).toBe(11000);
    expect(billing.depositDue).toBe(2500);
    expect(billing.balanceRemaining).toBe(8500);
    expect(billing.isProforma).toBe(true);
  });

  it('builds preview blocks with deposit totals and proforma disclaimer', () => {
    const tool = getToolBySlug(SLUG)!;
    const depositBlocks = buildDocumentBlocks(tool, tool.defaults);
    const depositText = JSON.stringify(depositBlocks);
    expect(depositBlocks[0]?.type).toBe('heading');
    expect(depositText).toMatch(/Deposit Invoice/i);
    expect(depositText).toMatch(/Deposit due now/i);
    expect(depositText).toMatch(/Remaining balance/i);
    expect(depositText).toContain('6,769.38');

    const proformaBlocks = buildDocumentBlocks(tool, {
      ...tool.defaults,
      docType: 'Proforma invoice',
    });
    const proformaText = JSON.stringify(proformaBlocks);
    expect(proformaText).toMatch(/Proforma Invoice/i);
    expect(proformaText).toMatch(/not a tax invoice/i);
  });

  it('shifts issue and valid-until dates with withTodayDateDefaults', () => {
    const tool = getToolBySlug(SLUG)!;
    const now = new Date(2026, 11, 9);
    const out = withTodayDateDefaults(tool.fields, tool.defaults, now);
    expect(out.issueDate).toBe('2026-12-09');
    expect(out.validUntil).toBe('2026-12-23');
  });

  it('cites California B&P §7159.5 with a primary URL', () => {
    const tool = getToolBySlug(SLUG)!;
    const sources = tool.content.sources ?? [];
    expect(
      sources.some((s) =>
        /7159\.5/.test(s.label) && /leginfo\.legislature\.ca\.gov/.test(s.url),
      ),
    ).toBe(true);
  });
});
