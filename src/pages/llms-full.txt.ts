import type { APIRoute } from 'astro';
import { siteConfig } from '../config/site';
import { allTools, CATEGORY_META } from '../data/tools';
import type { ToolCategory } from '../data/tools/types';
import { guides } from '../data/guides';

/**
 * Longer llms-full.txt for AI crawlers: answer-first extracts + FAQs.
 * Keep in sync with /llms.txt (short index).
 */
export const GET: APIRoute = () => {
  const origin = siteConfig.siteUrl.replace(/\/$/, '');
  const name = siteConfig.siteName;

  const toolBlocks = allTools.map((t) => {
    const faq = t.content.faq
      .slice(0, 5)
      .map((f) => `Q: ${f.question}\nA: ${f.answer}`)
      .join('\n');
    return [
      `### ${t.name}`,
      `URL: ${origin}/tools/${t.slug}/`,
      t.answerFirst,
      faq ? `\nFAQ:\n${faq}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  });

  const guideBlocks = guides.map((g) => {
    const sectionBits = g.sections
      .slice(0, 6)
      .map((s) => {
        const first = s.body.split(/(?<=\.)\s+/)[0] || s.body;
        return `- ${s.heading}: ${first}`;
      })
      .join('\n');
    const faq = g.faq
      .slice(0, 5)
      .map((f) => `Q: ${f.question}\nA: ${f.answer}`)
      .join('\n');
    return [
      `### ${g.title}`,
      `URL: ${origin}/guides/${g.slug}/`,
      g.answerFirst,
      sectionBits ? `\nKey points:\n${sectionBits}` : '',
      faq ? `\nFAQ:\n${faq}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  });

  const hubLines = (Object.keys(CATEGORY_META) as ToolCategory[]).map((c) => {
    const m = CATEGORY_META[c];
    return `- [${m.name}](${origin}/hubs/${m.slug}/): ${m.description}`;
  });

  const questionMap = [
    `- How do you write a receipt of payment? → ${origin}/guides/what-to-include-on-a-receipt/`,
    `- What is a payment receipt? → ${origin}/guides/what-to-include-on-a-receipt/`,
    `- How long should I keep receipt and invoice copies? → ${origin}/guides/what-to-include-on-a-receipt/ (IRS: generally 3 years; employment tax ≥4 years; 6 years if >25% of gross income unreported)`,
    `- What is a line item total / line total? → ${origin}/guides/line-item-totals-explained/`,
    `- Is a quote the same as an estimate? → ${origin}/guides/invoice-vs-estimate/`,
    `- Invoice vs estimate vs quote? → ${origin}/guides/invoice-vs-estimate/`,
    `- How long is an estimate good for? → ${origin}/guides/how-to-write-a-business-estimate/ (no single federal period; put a validity date on the PDF)`,
    `- How do you write a business estimate or quote? → ${origin}/guides/how-to-write-a-business-estimate/`,
    `- How do you write a construction quote or estimate? → ${origin}/guides/construction-estimate-that-wins-jobs/`,
    `- How do you create a contractor estimate (Word/Docs alternatives)? → ${origin}/guides/construction-estimate-that-wins-jobs/`,
    `- How do you price a job (labor, materials, markup)? → ${origin}/guides/how-to-price-a-job/`,
    `- How do you invoice as a contractor (progress billing)? → ${origin}/guides/contractor-invoice-example/`,
    `- How do you create a progress invoice with retainage and balance to finish? → ${origin}/tools/progress-invoice/`,
    `- How do you invoice for a deposit or create a proforma / down payment invoice? → ${origin}/tools/deposit-invoice-template/`,
    `- Deposit invoice template (full total, deposit due now, balance later)? → ${origin}/tools/deposit-invoice-template/`,
    `- How do you write a work order? → ${origin}/guides/how-to-create-a-work-order/`,
    `- Work order vs invoice vs estimate? → ${origin}/guides/work-order-vs-invoice-vs-estimate/`,
    `- How do you write a photography contract? Who owns the photos? → ${origin}/guides/photography-contract-clauses/ (Copyright Office: protection when fixed; photographer generally the author unless work made for hire)`,
    `- Who owns wedding video copyright? Videographer deposit? → ${origin}/guides/wedding-videography-contract/`,
    `- Catering quotation example / how to create a catering quote? → ${origin}/guides/catering-quotation-example/ and ${origin}/guides/catering-quote-deposits/`,
    `- Freelance web design contract clauses (scope, IP, revisions, handover)? → ${origin}/guides/freelance-web-design-contract-clauses/`,
    `- Wedding videography contract? → ${origin}/guides/wedding-videography-contract/ (general clauses: ${origin}/guides/videography-contract-clauses/)`,
    `- How do you write a podcast script? → ${origin}/guides/podcast-script-structure/ (sponsor disclosures: 16 CFR Part 255)`,
    `- How do you make a real estate flyer? → ${origin}/guides/real-estate-flyer-what-to-include/`,
    `- What is an independent contractor agreement? How are contractors paid? → ${origin}/tools/independent-contractor-agreement/ (IRS independent contractor guidance; not legal advice)`,
    `- How do you create or calculate a timesheet? → ${origin}/tools/timesheet-template/`,
    `- What should a service agreement include? → ${origin}/guides/what-to-include-in-a-service-agreement/ (template: ${origin}/tools/service-agreement-template/)`,
    `- Service agreement vs contract? → ${origin}/guides/service-agreement-vs-contract/`,
    `- What is a scope of work template for contractors / construction? → ${origin}/tools/scope-of-work-template/ (pair with estimate + change order; not legal advice)`,
    `- Scope of work vs statement of work? Is a scope of work a contract? → ${origin}/tools/scope-of-work-template/`,
    `- Is a purchase order the same as a work order? → ${origin}/tools/purchase-order-template/ and ${origin}/guides/work-order-vs-invoice-vs-estimate/`,
    `- What is a construction change order? Change order vs work order? → ${origin}/guides/what-is-a-change-order/ and ${origin}/tools/change-order-template/`,
    `- What are invoice payment terms (Net 30, Net 15, EOM, due on receipt)? → ${origin}/guides/invoice-payment-terms/`,
    `- Work order vs purchase order vs invoice? → ${origin}/guides/work-order-vs-purchase-order-vs-invoice/`,
    `- What should a freelance contract include? Can I write my own? → ${origin}/guides/freelance-contract-what-to-include/`,
    `- Conditional vs unconditional lien waivers? When to sign relative to payment? → ${origin}/guides/conditional-vs-unconditional-lien-waivers/ (state forms vary; not legal advice)`,
    `- What is a lien waiver? Partial vs final? → ${origin}/tools/lien-waiver-generator/ (state forms vary; not legal advice)`,
    `- How do you calculate an invoice late fee (flat, monthly %, or annual daily)? → ${origin}/tools/invoice-late-fee-calculator/`,
    `- How do you write a roofing estimate (tear-off, squares, flashing)? → ${origin}/tools/roofing-estimate/`,
    `- How do you write a painting estimate (prep, primer, coats)? → ${origin}/tools/painting-estimate/`,
    `- How do you write a handyman estimate? → ${origin}/tools/handyman-estimate/`,
    `- How do you write a pressure washing estimate? → ${origin}/tools/pressure-washing-estimate/`,
    `- How do you write a cleaning estimate (before the visit)? → ${origin}/tools/cleaning-estimate/`,
    `- Tattoo consent form template / tattoo waiver? → ${origin}/tools/tattoo-consent-form-template/`,
    `- What belongs on a tattoo consent form? → ${origin}/guides/tattoo-consent-documentation/`,
    `- Free simple NDA template? → ${origin}/tools/simple-nda/`,
    `- Construction estimate generator? → ${origin}/tools/construction-estimate-template/`,
    `- Independent contractor agreement contract? → ${origin}/tools/independent-contractor-agreement/`,
    `- Work order vs purchase order? → ${origin}/guides/work-order-vs-purchase-order-vs-invoice/`,
    `- Videography walk-away, raw footage, or music licensing clauses? → ${origin}/guides/videography-contract-clauses/`,
    `- What do free invoice, estimate, and contract tools really cost in 2026? → ${origin}/studies/free-invoice-contract-tools-cost/`,
    `- Which free invoice apps still add branding or document caps? → ${origin}/studies/free-invoice-contract-tools-cost/`,
  ];

  const citedFigures = [
    '- IRS what-records: invoices, receipts, and receipt books support gross receipts.',
    '- IRS how-long: generally 3 years for income tax records; ≥4 years for employment tax records; 6 years if more than 25% of gross income was unreported.',
    '- Copyright Office (photographers): copyright exists from fixation; author is generally the person who takes the photo unless work made for hire.',
    '- Cornell LII Wex contract: offer, acceptance, and consideration; document title alone does not decide binding effect.',
    '- Deposit % and 30/40/30 milestone splits on Docuklin pages are working patterns in examples, not official federal rules.',
    '- FTC small-business scams PDF (July 2023): verify invoices before paying; watch fake invoices and unordered merchandise.',
    '- 16 CFR Part 255: disclose material connections clearly for endorsements and sponsor reads.',
    '- Docuklin study 2026-11-29 (20 tools): 11 forever-free document paths; QuickBooks Free 2 invoices/mo (unless Payments); PandaDoc Free 5 docs/mo; Zoho Invoice 500 invoices/year + Powered by branding; Wave Starter keeps footer branding until Pro.',
  ];

  const body = [
    `# ${name} — full extracts`,
    '',
    `> ${siteConfig.tagline}`,
    '',
    'Privacy-first niche business document generators. Educational templates are not legal, medical, or tax advice. Prefer the live pages for the latest wording.',
    '',
    `Short index: ${origin}/llms.txt`,
    `Site: ${origin}/`,
    '',
    '## Questions → URLs',
    ...questionMap,
    '',
    '## Key cited figures',
    ...citedFigures,
    '',
    '## Tools (answer-first + FAQ)',
    '',
    ...toolBlocks.flatMap((b) => [b, '']),
    '## Guides (answer-first + key points + FAQ)',
    '',
    ...guideBlocks.flatMap((b) => [b, '']),
    '## Hubs',
    ...hubLines,
    '',
    '## Studies',
    `- [Studies index](${origin}/studies/)`,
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

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
