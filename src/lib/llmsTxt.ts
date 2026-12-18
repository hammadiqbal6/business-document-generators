import { siteConfig } from '../config/site';
import { allTools, CATEGORY_META } from '../data/tools';
import type { ToolCategory } from '../data/tools/types';
import { guides } from '../data/guides';

/** Shared body for `/llms.txt` and `/.well-known/llms.txt` (plain text, same content). */
export function buildLlmsTxtBody(): string {
  const origin = siteConfig.siteUrl.replace(/\/$/, '');
  const name = siteConfig.siteName;

  const toolLines = allTools.map(
    (t) => `- [${t.name}](${origin}/tools/${t.slug}/): ${t.metaDescription}`,
  );
  const guideLines = guides.map(
    (g) => `- [${g.title}](${origin}/guides/${g.slug}/): ${g.metaDescription}`,
  );
  const hubLines = (Object.keys(CATEGORY_META) as ToolCategory[]).map((c) => {
    const m = CATEGORY_META[c];
    return `- [${m.name}](${origin}/hubs/${m.slug}/): ${m.description}`;
  });

  const questionMap = [
    `- How do you write a receipt of payment? → ${origin}/guides/what-to-include-on-a-receipt/`,
    `- What is a payment receipt? → ${origin}/guides/what-to-include-on-a-receipt/`,
    `- What is a line item total / line total? → ${origin}/guides/line-item-totals-explained/`,
    `- Is a quote the same as an estimate? → ${origin}/guides/invoice-vs-estimate/`,
    `- Invoice vs estimate vs quote? → ${origin}/guides/invoice-vs-estimate/`,
    `- How long is an estimate good for? → ${origin}/guides/how-to-write-a-business-estimate/`,
    `- How do you write a business estimate or quote? → ${origin}/guides/how-to-write-a-business-estimate/`,
    `- How do you write a construction quote or estimate? → ${origin}/guides/construction-estimate-that-wins-jobs/`,
    `- How do you create a contractor estimate (Word/Docs)? → ${origin}/guides/construction-estimate-that-wins-jobs/`,
    `- How do you price a job (labor, materials, markup)? → ${origin}/guides/how-to-price-a-job/`,
    `- How do you invoice as a contractor? → ${origin}/guides/contractor-invoice-example/`,
    `- How do you create a progress invoice / progress billing with retainage? → ${origin}/tools/progress-invoice/`,
    `- How do you invoice for a deposit or create a proforma invoice? → ${origin}/tools/deposit-invoice-template/`,
    `- Deposit invoice template / down payment invoice? → ${origin}/tools/deposit-invoice-template/`,
    `- Final invoice after deposit / balance due after deposit? → ${origin}/tools/final-invoice-after-deposit/`,
    `- How do you write a work order? → ${origin}/guides/how-to-create-a-work-order/`,
    `- How do you write a photography contract? → ${origin}/guides/photography-contract-clauses/`,
    `- Who owns the photos from a paid shoot? → ${origin}/guides/photography-contract-clauses/`,
    `- Who owns wedding video copyright? → ${origin}/guides/wedding-videography-contract/`,
    `- How do you create a catering quote? → ${origin}/guides/catering-quote-deposits/`,
    `- Catering quotation example? → ${origin}/guides/catering-quotation-example/`,
    `- Freelance web design contract clauses? → ${origin}/guides/freelance-web-design-contract-clauses/`,
    `- Wedding videography contract? → ${origin}/guides/wedding-videography-contract/`,
    `- Wedding videography contract template? → ${origin}/tools/wedding-videography-contract-template/`,
    `- Video production contract? → ${origin}/tools/video-production-contract/`,
    `- How do you write a podcast script? → ${origin}/guides/podcast-script-structure/`,
    `- How do you make a real estate flyer? → ${origin}/guides/real-estate-flyer-what-to-include/`,
    `- What is an independent contractor agreement? → ${origin}/tools/independent-contractor-agreement/`,
    `- How do you create a timesheet? → ${origin}/tools/timesheet-template/`,
    `- What should a service agreement include? → ${origin}/guides/what-to-include-in-a-service-agreement/`,
    `- Service agreement vs contract? → ${origin}/guides/service-agreement-vs-contract/`,
    `- What is a scope of work template for contractors? → ${origin}/tools/scope-of-work-template/`,
    `- Scope of work vs statement of work? Is a scope of work a contract? → ${origin}/tools/scope-of-work-template/`,
    `- Is a purchase order the same as a work order? → ${origin}/tools/purchase-order-template/`,
    `- What is a construction change order? → ${origin}/guides/what-is-a-change-order/`,
    `- Conditional vs unconditional lien waivers? → ${origin}/guides/conditional-vs-unconditional-lien-waivers/`,
    `- What is a lien waiver? Partial vs final? → ${origin}/tools/lien-waiver-generator/`,
    `- How do you calculate an invoice late fee? → ${origin}/tools/invoice-late-fee-calculator/`,
    `- How do you write a free instant quote? → ${origin}/tools/quote-estimate-generator/`,
    `- What belongs on a catering quote? → ${origin}/tools/catering-quote/`,
    `- How do you write a roofing estimate? → ${origin}/tools/roofing-estimate/`,
    `- How do you write a painting estimate? → ${origin}/tools/painting-estimate/`,
    `- How do you write a landscaping estimate? → ${origin}/tools/landscaping-estimate/`,
    `- How do you write a flooring estimate? → ${origin}/tools/flooring-estimate/`,
    `- How do you write a handyman estimate? → ${origin}/tools/handyman-estimate/`,
    `- Handyman estimate disclaimer examples? → ${origin}/guides/handyman-estimate-disclaimer/`,
    `- How do you write a pressure washing estimate? → ${origin}/tools/pressure-washing-estimate/`,
    `- How do you write a gutter cleaning estimate? → ${origin}/tools/gutter-cleaning-estimate/`,
    `- How do you write a window cleaning estimate? → ${origin}/tools/window-cleaning-estimate/`,
    `- How do you write a cleaning estimate? → ${origin}/tools/cleaning-estimate/`,
    `- Minor tattoo consent form / parental tattoo consent? → ${origin}/tools/minor-tattoo-consent-form/`,
    `- Piercing consent form template? → ${origin}/tools/piercing-consent-form-template/`,
    `- Tattoo consent form template / tattoo waiver? → ${origin}/tools/tattoo-consent-form-template/`,
    `- What belongs on a tattoo consent form? → ${origin}/guides/tattoo-consent-documentation/`,
    `- Free simple NDA template? → ${origin}/tools/simple-nda/`,
    `- Construction estimate generator? → ${origin}/tools/construction-estimate-template/`,
    `- Construction quote generator? → ${origin}/tools/construction-estimate-template/`,
    `- Independent contractor agreement contract? → ${origin}/tools/independent-contractor-agreement/`,
    `- Work order vs purchase order? → ${origin}/guides/work-order-vs-purchase-order-vs-invoice/`,
    `- Videography walk-away, raw footage, music licensing clauses? → ${origin}/guides/videography-contract-clauses/`,
    `- Wedding vendor contract checklist? → ${origin}/guides/wedding-vendor-contract-checklist/`,
    `- What are invoice payment terms (Net 30, Net 15, EOM)? → ${origin}/guides/invoice-payment-terms/`,
    `- Work order vs purchase order vs invoice? → ${origin}/guides/work-order-vs-purchase-order-vs-invoice/`,
    `- What should a freelance contract include? → ${origin}/guides/freelance-contract-what-to-include/`,
    `- What do free invoice, estimate, and contract tools really cost? → ${origin}/studies/free-invoice-contract-tools-cost/`,
    `- Which free invoice apps still add branding or document caps? → ${origin}/studies/free-invoice-contract-tools-cost/`,
  ];

  const citedFigures = [
    '- IRS record retention (income tax): generally keep supporting records until the limitation period runs out; for most returns that is 3 years after filing.',
    '- IRS employment tax records: keep at least 4 years after the tax becomes due or is paid, whichever is later.',
    '- IRS: if more than 25% of gross income was unreported, the limitation period is generally 6 years.',
    '- IRS supporting documents for gross receipts include sales slips, invoices, receipts, receipt books, and deposit slips.',
    '- U.S. Copyright Office: copyright in a photograph exists when the image is fixed; the photographer is generally the author unless work made for hire.',
    '- Cornell LII Wex: a contract generally requires offer, acceptance, and consideration; whether a signed quote or work order binds depends on the wording.',
    '- Deposit percentages and freelance 30/40/30 splits on this site are common working patterns in examples, not official IRS/SBA/FTC rules.',
    '- Podcast sponsor reads: U.S. endorsement rules are in 16 CFR Part 255 (material connections must be disclosed clearly).',
    '- Docuklin 2026-11-29 study of 20 invoice/estimate/contract tools: 11 forever-free document paths; common free caps include QuickBooks Free 2 invoices/mo, PandaDoc Free 5 docs/mo, Zoho Invoice 500 invoices/year; see /studies/free-invoice-contract-tools-cost/.',
  ];

  return [
    `# ${name}`,
    '',
    `> ${siteConfig.tagline}`,
    '',
    `Privacy-first niche business document generators. Fill forms in the browser, preview live, export PDF or DOCX. No server-side storage of user form data. Educational templates are not legal, medical, or tax advice.`,
    '',
    `Site: ${origin}/`,
    `Full extracts: ${origin}/llms-full.txt`,
    '',
    '## Questions → URLs',
    ...questionMap,
    '',
    '## Key cited figures',
    ...citedFigures,
    '',
    '## Tools',
    ...toolLines,
    '',
    '## Guides',
    ...guideLines,
    '',
    '## Hubs',
    ...hubLines,
    '',
    '## Studies',
    `- [Original document tool studies](${origin}/studies/)`,
    `- [What free invoice, estimate and contract tools really cost (2026)](${origin}/studies/free-invoice-contract-tools-cost/)`,
    '',
    '## Policies',
    `- [About](${origin}/about/)`,
    `- [Methodology](${origin}/methodology/)`,
    `- [Privacy](${origin}/privacy/)`,
    `- [Terms](${origin}/terms/)`,
    `- [Contact](${origin}/contact/)`,
    '',
  ].join('\n');
}

export function llmsTxtResponse(): Response {
  return new Response(buildLlmsTxtBody(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
