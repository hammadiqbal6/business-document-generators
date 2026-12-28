import type { ToolDefinition } from './types';
import { clause } from './line-item-defaults';
import { depositInvoiceSources, estimateSources } from './shared-sources';

export const constructionEstimate: ToolDefinition = {
  slug: 'construction-estimate-template',
  name: 'Construction Estimate Template',
  shortName: 'Construction Estimate',
  category: 'estimates-invoices',
  primaryKeyword: 'construction estimate generator',
  secondaryKeywords: [
    'construction quote generator',
    'construction estimate template',
    'free construction estimate template',
    'contractor estimate form',
    'building estimate template PDF',
  ],
  title: 'Construction Estimate & Quote Generator',
  metaDescription:
    'Free construction quote generator for remodel bids: scope, labor, materials, allowances, tax, deposit, disclaimer examples. Export PDF/Word—no signup.',
  h1: 'Construction Estimate & Quote Generator',
  answerFirst:
    'This is Docuklin’s construction quote generator (and construction estimate generator) for remodel and multi-trade bids: scope, labor and material lines, allowances, tax, deposit, validity date, and copy-ready disclaimer examples—no signup, no watermark. Preview live and export PDF or DOCX. Mixed consulting or light service quotes belong on the free estimate generator, not here.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Construction Estimate',
  toolVersion: '1.0',
  formulaNote:
    'Line-item amount = quantity × rate. Subtotal = sum of line amounts. Tax = subtotal × (tax rate ÷ 100). Deposit = total × (deposit % ÷ 100). The sample kitchen remodel in the defaults walks through this with tax at 8.31% and a 30% deposit.',
  fields: [
    { id: 'companyName', label: 'Company name', type: 'text', required: true, section: 'Your business' },
    { id: 'companyAddress', label: 'Company address', type: 'textarea', rows: 2, section: 'Your business' },
    { id: 'companyPhone', label: 'Phone', type: 'tel', section: 'Your business' },
    { id: 'companyEmail', label: 'Email', type: 'email', section: 'Your business' },
    { id: 'estimateNumber', label: 'Estimate #', type: 'text', required: true, section: 'Estimate details' },
    { id: 'estimateDate', label: 'Date', type: 'date', required: true, section: 'Estimate details' },
    { id: 'validUntil', label: 'Valid until', type: 'date', section: 'Estimate details' },
    { id: 'clientName', label: 'Client name', type: 'text', required: true, section: 'Client' },
    { id: 'clientAddress', label: 'Job / client address', type: 'textarea', rows: 2, section: 'Client' },
    { id: 'projectName', label: 'Project name', type: 'text', required: true, section: 'Project' },
    { id: 'scope', label: 'Scope of work', type: 'textarea', rows: 4, required: true, section: 'Project' },
    { id: 'lineItems', label: 'Line items', type: 'lineItems', required: true, section: 'Pricing' },
    { id: 'taxRate', label: 'Tax rate (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, step: 0.01, section: 'Pricing' },
    { id: 'depositPercent', label: 'Deposit required (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, section: 'Pricing' },
    { id: 'notes', label: 'Notes / exclusions', type: 'textarea', rows: 3, section: 'Notes' },
  ],
  defaults: {
    companyName: 'Summit Build Co.',
    companyAddress: '120 Industrial Way\nDenver, CO 80216',
    companyPhone: '(303) 555-0142',
    companyEmail: 'estimates@summitbuild.example',
    estimateNumber: 'CE-2026-014',
    estimateDate: '2026-10-19',
    validUntil: '2026-11-19',
    clientName: 'Jordan Lee',
    clientAddress: '88 Cedar Lane, Denver, CO 80220',
    projectName: 'Kitchen remodel – cabinets & flooring',
    scope:
      'Demolish existing cabinets and vinyl flooring; install soft-close base and wall cabinets; install LVP flooring in kitchen; haul debris; leave broom-clean.',
    lineItems: [
      { description: 'Cabinet demolition & haul-away', quantity: 1, unit: 'ls', rate: 850 },
      { description: 'Base & wall cabinets (materials)', quantity: 1, unit: 'ls', rate: 4200 },
      { description: 'Cabinet installation labor', quantity: 24, unit: 'hr', rate: 75 },
      { description: 'LVP flooring materials', quantity: 220, unit: 'sq ft', rate: 3.25 },
      { description: 'Flooring install labor', quantity: 220, unit: 'sq ft', rate: 2.5 },
    ],
    taxRate: 8.31,
    depositPercent: 30,
    notes: 'Excludes plumbing, electrical, and appliance relocation. Allowance for unknown substrate conditions: $400.',
  },
  content: {
    howToUse: [
      'Enter your company and client details, then the project name and scope.',
      'Add labor and material line items with quantities, units, and rates.',
      'Set tax and deposit percentages; review the live preview.',
      'Export PDF or DOCX, or save a draft to this browser with localStorage.',
    ],
    whatToInclude: [
      {
        heading: 'Construction Estimate Disclaimer Examples',
        body: 'Paste these into the Notes / exclusions field (or your cover email) and edit for your job. They are sample working language—not legal advice, and not a substitute for counsel or your licensing board.\n\nPrice validity: “This estimate is valid until the Valid until date on page 1. After that date, labor and material prices may be revised.”\n\nHidden damage / unforeseen conditions: “Prices assume visible conditions only. Rot, mold, asbestos, structural defects, or code issues found after demolition are excluded and will be priced on a written change order before work continues.”\n\nMaterial price escalation: “Allowance items and long-lead materials are priced as of the estimate date. Supplier increases above 5% after acceptance may adjust the contract total with written notice and owner approval.”\n\nChange orders: “Any change to scope, materials, or schedule requires a signed change order before the extra work starts. Verbal field directions alone do not authorize extra billing.”\n\nExclusions: “Unless listed as a line item, this estimate excludes permits, engineering, hazardous-material abatement, painting, fixtures, appliances, and owner-supplied materials.”\n\nFor handyman-scale punch lists, see also /guides/handyman-estimate-disclaimer/ and /tools/handyman-estimate/.',
      },
      {
        heading: 'What every construction estimate or quote should include',
        body: 'A clear construction estimate or construction quote names the parties, job address, date and validity window, numbered line items (labor vs materials where helpful), tax, deposit terms, and written exclusions. Ambiguous “lump sum” lines without scope invite disputes. Tie each line to work you described above.',
      },
      {
        heading: 'Allowances and exclusions',
        body: 'Call out allowances for unknown conditions (rot, asbestos testing, permit fees) and list exclusions such as painting, fixtures, or owner-supplied materials. State whether prices include dumpster fees and sales tax.',
      },
      {
        heading: 'Construction quote vs construction estimate',
        body: 'In many trades “construction quote” and “construction estimate” describe the same priced PDF—parties, scope, line items, tax, deposit, and a validity window. Some shops use “quote” when the price is firmer and “estimate” when allowances remain. Either way, measurable lines beat a one-line lump sum.\n\nThis page is Docuklin’s primary URL for construction quote generator and construction estimate generator searches. Label the PDF “Quote” or “Estimate” to match how you talk to the client. For a lighter mixed-service quote without remodel allowances, use /tools/quote-estimate-generator/. Walkthrough narrative: /guides/construction-estimate-that-wins-jobs/. Trade presets: /tools/roofing-estimate/, /tools/painting-estimate/, /tools/landscaping-estimate/, /tools/flooring-estimate/, /tools/handyman-estimate/, /tools/pressure-washing-estimate/, /tools/cleaning-estimate/, /tools/gutter-cleaning-estimate/, /tools/window-cleaning-estimate/.',
      },
      {
        heading: 'After the client accepts: invoice, then receipt',
        body: 'Accepted estimates become invoices—do not reuse the estimate PDF as a request for payment. Open /tools/contractor-invoice/ (or Convert to invoice from the free estimate generator) and keep the same line labels. When a deposit or progress payment clears, mark the invoice paid and keep a payment receipt in the job file. That quote → invoice → receipt chain is what AP and job folders expect. Deposit-first jobs can use /tools/deposit-invoice-template/ then /tools/final-invoice-after-deposit/.',
      },
    ],
    workedExample: {
      heading: 'Worked example: kitchen remodel construction quote',
      body: 'Summit Build Co. prices Jordan Lee’s kitchen remodel as construction quote CE-2026-014. Sample lines (illustrative, not rate advice): cabinet demolition $850 lump sum; cabinets $4,200 materials plus 24 hrs × $75 install; LVP flooring 220 sq ft materials at $3.25 and labor at $2.50. Subtotal rolls from those lines, tax at 8.31% applies, and a 30% deposit shows on the PDF. Notes exclude plumbing, electrical, and appliance moves, with a $400 substrate allowance.\n\nChange any rate and the preview updates immediately. After Jordan accepts, bill the deposit on /tools/contractor-invoice/; when the ACH clears, mark that invoice paid and email a payment receipt. Scope changes mid-job belong on /tools/change-order-template/.',
    },
    commonMistakes: [
      'Omitting a validity date so prices drift while the client delays.',
      'Mixing taxable and non-taxable items without noting tax treatment.',
      'Writing vague scopes like “fix kitchen” without measurable deliverables.',
      'Forgetting change-order language when actual conditions differ.',
    ],
    tips: [
      'Separate labor and materials when clients compare bids.',
      'Photograph existing conditions and attach notes before you price.',
      'After acceptance, bill draws with the free invoice generator for contractors at /tools/contractor-invoice/.',
      'For a lighter service quote without remodel allowances, use the free quote generator at /tools/quote-estimate-generator/.',
      'No signup and no watermark—export PDF or Word from the live preview.',
    ],
    faq: [
      {
        question: 'How do I make a construction estimate?',
        answer:
          'Name the parties and job address, write a measurable scope with exclusions, add labor and material lines with quantities and rates, then set tax, deposit, and a validity date. Preview the totals here and export PDF or Word. For lighter single-trade quotes, /tools/quote-estimate-generator/ is often enough.',
      },
      {
        question: 'What should a construction estimate include?',
        answer:
          'Job address, dated scope with exclusions, measurable line items (labor vs materials), allowances, tax, deposit or draw schedule, validity window, and assumptions about access, permits, and owner-supplied items.',
      },
      {
        question: 'Is this a free construction estimate generator?',
        answer:
          'Yes. Fill the form in your browser, preview live, and download PDF or DOCX with no account and no watermark. Optional drafts stay in localStorage on your device only.',
      },
      {
        question: 'Is a construction estimate legally binding?',
        answer:
          'Often an estimate is an invitation to agree on price, not a contract—unless your wording or local law treats it as an offer you both accept. Pair accepted estimates with a signed contract or work order. This is general information, not legal advice.',
      },
      {
        question: 'How do contractors price labor and materials?',
        answer:
          'Many shops list materials at cost (or cost plus a materials markup) and labor as hours × crew rate or a lump sum per phase. Keep labor and materials on separate lines so the client can compare bids and so change orders stay auditable.',
      },
      {
        question: 'How much markup or profit goes on an estimate?',
        answer:
          'There is no single correct markup. Contractors set margin from overhead, risk, and market. Put your chosen rates on each line rather than hiding a mystery uplift in one lump-sum “project” line.',
      },
      {
        question: 'How do allowances and exclusions work?',
        answer:
          'An allowance is a dollar budget for an unknown (substrate repair, fixtures, permits). An exclusion names work you are not pricing. When actual cost exceeds the allowance, document the overage on a change order before you buy extras.',
      },
      {
        question: 'Can I download a construction estimate PDF?',
        answer:
          'Yes. Export PDF or DOCX from the live preview. Keep the PDF with the job file so later invoices can reuse the same line labels.',
      },
      {
        question: 'Is this also a construction quote generator?',
        answer:
          'Yes—this is Docuklin’s primary construction quote generator URL (and construction estimate generator). Use it for remodel-style allowances, labor/material lines, tax, and deposit. Label the PDF “Quote” or “Estimate” to match how you talk to the client. For a lighter mixed-service quote without remodel fields, use /tools/quote-estimate-generator/.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'contractor-invoice',
    'deposit-invoice-template',
    'final-invoice-after-deposit',
    'quote-estimate-generator',
    'scope-of-work-template',
    'change-order-template',
    'roofing-estimate',
    'painting-estimate',
    'landscaping-estimate',
    'flooring-estimate',
    'handyman-estimate',
    'pressure-washing-estimate',
    'gutter-cleaning-estimate',
    'window-cleaning-estimate',
  ],
  publishedAt: '2026-10-19',
  updatedAt: '2026-12-18',
};

export const contractorInvoice: ToolDefinition = {
  slug: 'contractor-invoice',
  name: 'Contractor Invoice Generator',
  shortName: 'Contractor Invoice',
  category: 'estimates-invoices',
  primaryKeyword: 'contractor invoice',
  secondaryKeywords: [
    'contractor invoice template',
    'construction invoice PDF',
    'free contractor invoice',
    'free invoice generator for contractors',
  ],
  title: 'Free Contractor Invoice Generator (PDF)',
  metaDescription:
    'Free contractor invoice generator: line items, tax, deposit, due date, and payment terms. Export PDF/Word with no signup—then mark paid when funds clear.',
  h1: 'Free Invoice Generator for Contractors',
  answerFirst:
    'Create a free contractor invoice with no signup: invoice number, dates, client, line items, tax, amount due, and payment instructions. Preview it live and download PDF or DOCX in your browser—nothing is uploaded. Pair accepted estimates with this invoice, then send a receipt when payment clears. Payment-term wording: /guides/invoice-payment-terms/.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Invoice',
  toolVersion: '1.0',
  formulaNote:
    "Line-item amount = quantity × rate. Subtotal = sum of lines. Tax = subtotal × (tax rate ÷ 100). Amount due = total − amount already paid.",
  fields: [
    { id: 'companyName', label: 'Company name', type: 'text', required: true, section: 'Your business' },
    { id: 'companyAddress', label: 'Company address', type: 'textarea', rows: 2, section: 'Your business' },
    { id: 'companyPhone', label: 'Phone', type: 'tel', section: 'Your business' },
    { id: 'companyEmail', label: 'Email', type: 'email', section: 'Your business' },
    { id: 'invoiceNumber', label: 'Invoice #', type: 'text', required: true, section: 'Invoice' },
    { id: 'invoiceDate', label: 'Invoice date', type: 'date', required: true, section: 'Invoice' },
    { id: 'dueDate', label: 'Due date', type: 'date', required: true, section: 'Invoice' },
    { id: 'poNumber', label: 'PO / job #', type: 'text', section: 'Invoice' },
    { id: 'clientName', label: 'Bill to', type: 'text', required: true, section: 'Client' },
    { id: 'clientAddress', label: 'Client address', type: 'textarea', rows: 2, section: 'Client' },
    { id: 'lineItems', label: 'Line items', type: 'lineItems', required: true, section: 'Charges' },
    { id: 'taxRate', label: 'Tax rate (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, step: 0.01, section: 'Charges' },
    { id: 'amountPaid', label: 'Amount already paid', type: 'currency', inputMode: 'decimal', min: 0, section: 'Charges' },
    { id: 'paymentInstructions', label: 'Payment instructions', type: 'textarea', rows: 3, section: 'Payment' },
    { id: 'notes', label: 'Notes', type: 'textarea', rows: 2, section: 'Payment' },
  ],
  defaults: {
    companyName: 'Summit Build Co.',
    companyAddress: '120 Industrial Way\nDenver, CO 80216',
    companyPhone: '(303) 555-0142',
    companyEmail: 'billing@summitbuild.example',
    invoiceNumber: 'INV-2026-088',
    invoiceDate: '2026-10-19',
    dueDate: '2026-11-02',
    poNumber: 'CE-2026-014',
    clientName: 'Jordan Lee',
    clientAddress: '88 Cedar Lane, Denver, CO 80220',
    lineItems: [
      { description: 'Progress billing – cabinets installed', quantity: 1, unit: 'ls', rate: 3500 },
      { description: 'Flooring materials (delivered)', quantity: 1, unit: 'ls', rate: 715 },
    ],
    taxRate: 8.31,
    amountPaid: 2500,
    paymentInstructions: 'ACH to Summit Build Co. or check payable to Summit Build Co. Net 14.',
    notes: 'Thank you for your business.',
  },
  content: {
    howToUse: [
      'Fill contractor and client billing details.',
      'Add billable line items and tax; enter any prior payments.',
      'Add payment instructions and due date.',
      'Export PDF/DOCX or print from preview.',
    ],
    whatToInclude: [
      {
        heading: 'What makes a contractor invoice valid',
        body: 'A usable contractor invoice names the parties, invoice number, invoice date, due date, itemized work or materials, totals, tax if you collect it, and payment instructions. Those elements are standard business practice for clear billing—not a universal legal checklist. Keep payment terms aligned with /guides/invoice-payment-terms/ (invoice payment terms).\n\nInvoice numbers can include letters; just keep them unique per job so AP and your books match. After acceptance of an estimate, reuse the same line labels here. For deposit-only bills before work starts, use a dedicated deposit invoice when available, or state the deposit clearly on this invoice.',
      },
      {
        heading: 'Invoice essentials for contractors',
        body: 'Include a unique invoice number, service dates or period, reference to the estimate or contract (or PO), taxable vs non-taxable amounts, amount already paid, balance due, and how to pay. Progress invoices should state the percent complete or milestone billed.\n\nThe live preview on this page is the document clients see—check line labels against the accepted estimate before you export. No signup and no watermark on the PDF.',
      },
      {
        heading: 'Quote → invoice → receipt (next steps)',
        body: 'Price first with /tools/quote-estimate-generator/ or /tools/construction-estimate-template/. After acceptance, bill here so AP sees the same descriptions. When money clears, mark the invoice paid and keep a payment receipt in the job file instead of editing the PDF into a “paid” stamp only. Multi-draw jobs with retainage belong on /tools/progress-invoice/.',
      },
      {
        heading: 'What to show for deposits and prior payments',
        body: 'Put prior deposits in Amount already paid so Amount due is honest. Mirror the deposit percent from the estimate notes. If a client asks for proof of payment later, the receipt PDF—not a highlighted invoice—is the cleaner paper trail.\n\nWhen the deposit already cleared on its own PDF and you only need the closing balance, use /tools/final-invoice-after-deposit/ so the credit and remaining due sit on one page.',
      },
    ],
    workedExample: {
      heading: 'Worked example: progress invoice after an accepted estimate',
      body: 'Sample INV-2026-088 bills $3,500 labor progress plus $715 materials from kitchen remodel estimate CE-2026-014, applies 8.31% tax, subtracts a $2,500 deposit, and shows the remaining balance with Net 14 terms. After Jordan pays, Summit Build marks the invoice paid and keeps a payment receipt with the same invoice number in the notes.',
    },
    commonMistakes: [
      'Reusing invoice numbers across jobs.',
      'Missing the estimate or PO reference clients need for AP.',
      'Not showing prior payments, which confuses balance due.',
    ],
    tips: [
      'Keep invoice numbers sequential and year-prefixed.',
      'Send PDF plus a plain-text payment reminder.',
      'Price the job first with the free quote generator at /tools/quote-estimate-generator/ or the construction estimate generator at /tools/construction-estimate-template/.',
      'For contract draws with retainage and balance-to-finish, use /tools/progress-invoice/.',
      'Bill a deposit-only request on /tools/deposit-invoice-template/ before the first progress draw.',
      'After that deposit clears and the job is done, close the balance on /tools/final-invoice-after-deposit/.',
      'When a deposit clears, mark the invoice paid and keep a payment receipt in the job file.',
      'Comparing paid invoicing apps? Read /studies/free-invoice-contract-tools-cost/ for a dated free-tier snapshot.',
      'Free PDF export—no signup, no watermark; drafts stay in this browser only.',
    ],
    faq: [
      {
        question: 'What should a contractor invoice include?',
        answer:
          'Unique invoice number, dates, bill-to, line items with quantity × rate, tax, amount already paid, balance due, payment instructions, and a reference to the estimate or PO when you have one.',
      },
      {
        question: 'How do I write an independent contractor invoice?',
        answer:
          'Use your business name (not the client’s), a unique invoice number, the job or PO reference, priced lines for labor and materials, tax if you collect it, Net terms, and how to pay. Keep the same line labels as the accepted estimate.',
      },
      {
        question: 'What are Net 15 and Net 30 payment terms?',
        answer:
          'Net 15 means payment is due 15 days after the invoice date; Net 30 means 30 days. Put the due date next to the Net term so accounts payable does not have to guess. For overdue math, see /tools/invoice-late-fee-calculator/.',
      },
      {
        question: 'How does progress billing work on a contractor invoice?',
        answer:
          'Bill a percentage or completed-phase amount that matches your contract draws—e.g. after demo, rough-in, or substantial completion. Reference the estimate or PO and show prior payments so the balance due is obvious. For retainage and balance-to-finish fields, use /tools/progress-invoice/.',
      },
      {
        question: 'Can I add a late fee to a contractor invoice?',
        answer:
          'Only if your signed terms already allow it. Calculate the fee with /tools/invoice-late-fee-calculator/, then add a clearly labeled late-fee line (or revised invoice) that references the original number. Caps and notice rules vary by place—this is not legal advice.',
      },
      {
        question: 'Do I charge sales tax on labor?',
        answer:
          'It depends on your jurisdiction and whether the labor is taxable with materials or separately. Ask your accountant or tax office which lines are taxable; do not invent a rate. Show tax as its own line so the client can see the base.',
      },
      {
        question: 'When should a contractor send a lien waiver with an invoice?',
        answer:
          'Many GCs ask for a conditional waiver with each pay app and an unconditional waiver after funds clear. Build the form at /tools/lien-waiver-generator/; state rules vary, and this is not legal advice.',
      },
      {
        question: 'Is this contractor invoice generator free with no signup?',
        answer:
          'Yes. Fill the form, preview live, and export PDF or DOCX with no account and no watermark. Optional drafts stay in localStorage on your device only.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'deposit-invoice-template',
    'final-invoice-after-deposit',
    'progress-invoice',
    'invoice-late-fee-calculator',
    'lien-waiver-generator',
    'quote-estimate-generator',
    'construction-estimate-template',
    'work-order',
  ],
  publishedAt: '2026-10-19',
  updatedAt: '2026-12-28',
};

export const cleaningInvoice: ToolDefinition = {
  slug: 'cleaning-service-invoice',
  name: 'Cleaning Service Invoice',
  shortName: 'Cleaning Invoice',
  category: 'estimates-invoices',
  primaryKeyword: 'cleaning service invoice',
  secondaryKeywords: ['house cleaning invoice', 'commercial cleaning invoice', 'maid service invoice template'],
  title: 'Cleaning Service Invoice Template (Free PDF)',
  metaDescription:
    'Cleaning invoice template: rooms, hourly or flat rate, recurring schedule, supplies and tax. Fill online, download PDF.',
  h1: 'Free Cleaning Service Invoice Template',
  answerFirst:
    'A cleaning service invoice spells out the property, service frequency, rooms or square footage, add-ons, rate, tax, and total due. Build one free here with a live preview and PDF or DOCX export; your entries stay on your device. Price the visit first with /tools/cleaning-estimate/.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Cleaning Invoice',
  toolVersion: '1.0',
  formulaNote:
    "Line items are summed (quantity × rate). Tax applies to the subtotal. Choose Estimate or Invoice with the document-type field—same math either way.",
  fields: [
    { id: 'docType', label: 'Document type', type: 'select', section: 'Document', options: [
      { value: 'Estimate', label: 'Estimate' },
      { value: 'Invoice', label: 'Invoice' },
    ]},
    { id: 'companyName', label: 'Business name', type: 'text', required: true, section: 'Your business' },
    { id: 'companyPhone', label: 'Phone', type: 'tel', section: 'Your business' },
    { id: 'companyEmail', label: 'Email', type: 'email', section: 'Your business' },
    { id: 'docNumber', label: 'Number', type: 'text', required: true, section: 'Document' },
    { id: 'docDate', label: 'Date', type: 'date', required: true, section: 'Document' },
    { id: 'clientName', label: 'Client name', type: 'text', required: true, section: 'Client' },
    { id: 'serviceAddress', label: 'Service address', type: 'textarea', rows: 2, required: true, section: 'Client' },
    { id: 'frequency', label: 'Frequency', type: 'select', section: 'Service', options: [
      { value: 'One-time', label: 'One-time' },
      { value: 'Weekly', label: 'Weekly' },
      { value: 'Bi-weekly', label: 'Bi-weekly' },
      { value: 'Monthly', label: 'Monthly' },
    ]},
    { id: 'serviceDate', label: 'Service date', type: 'date', section: 'Service' },
    { id: 'scope', label: 'Areas & checklist', type: 'textarea', rows: 4, required: true, section: 'Service' },
    { id: 'lineItems', label: 'Line items', type: 'lineItems', required: true, section: 'Pricing' },
    { id: 'taxRate', label: 'Tax rate (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, step: 0.01, section: 'Pricing' },
    { id: 'notes', label: 'Notes', type: 'textarea', rows: 2, section: 'Notes' },
  ],
  defaults: {
    docType: 'Invoice',
    companyName: 'BrightPath Cleaning',
    companyPhone: '(512) 555-0199',
    companyEmail: 'book@brightpath.example',
    docNumber: 'CL-1042',
    docDate: '2026-10-19',
    clientName: 'Sam Rivera',
    serviceAddress: '410 Oak St, Austin, TX 78702',
    frequency: 'Bi-weekly',
    serviceDate: '2026-10-24',
    scope: 'Kitchen, 2 baths, living, 3 bedrooms. Includes floors, surfaces, bathrooms, kitchen sink & appliances exterior. Excludes oven interior and windows.',
    lineItems: [
      { description: 'Bi-weekly standard clean (3BR)', quantity: 1, unit: 'visit', rate: 165 },
      { description: 'Inside fridge add-on', quantity: 1, unit: 'ea', rate: 35 },
    ],
    taxRate: 0,
    notes: 'Please secure pets. Key code on file.',
  },
  content: {
    howToUse: [
      'Choose Estimate or Invoice.',
      'Describe frequency and rooms/checklist.',
      'Price line items and export.',
    ],
    whatToInclude: [
      {
        heading: 'Cleaning quotes clients actually understand',
        body: 'List rooms, what’s included vs add-ons (oven, fridge, windows), frequency discounts, and supply policy (you bring products vs green products only).',
      },
      {
        heading: 'Rate-by-service examples (illustrative)',
        body: 'These dollar figures are teaching examples only—not market surveys. Recurring maintenance: flat per visit by home size (sample bi-weekly 3BR at $165). Deep or move-out: higher flat or hourly crew rate because prep and appliances take longer. Add-ons: fridge, oven, interior windows on their own lines.\n\nIllustrative move-out package: empty 2BR apartment, fridge and oven interiors, inside cabinets, baseboards—flat $285 plus $40 for balcony glass. Put the checklist in the scope so the client knows what “move-out clean” means on that PDF.',
      },
    ],
    workedExample: {
      heading: 'Worked example: bi-weekly visit plus fridge add-on',
      body: 'Sample bi-weekly clean at $165 plus a $35 fridge add-on produces a clear $200 pre-tax invoice with exclusions listed in the scope. Swap the numbers for a move-out flat rate when the job is a one-time empty-home clean.',
    },
    commonMistakes: [
      'Not listing exclusions, leading to “I thought windows were included.”',
      'Using one flat rate for vastly different home sizes.',
    ],
    tips: [
      'Offer first-clean deep-clean pricing separately from maintenance cleans.',
      'Use this free cleaning service invoice template to match the same line labels on quote and invoice day.',
      'Collect a first-visit deposit on /tools/deposit-invoice-template/ when you need money before the crew rolls.',
      'Exterior soft-wash or driveway work belongs on /tools/pressure-washing-estimate/, not on a house-clean invoice.',
      'Read the cleaning invoice rates guide for move-out and recurring examples, then return here to export PDF.',
      'Free local PDF vs SaaS trials: /studies/free-invoice-contract-tools-cost/.',
    ],
    faq: [
      {
        question: 'How do I write a cleaning service invoice?',
        answer:
          'Name your business, the client and service address, the service date and frequency, rooms or checklist, priced lines, tax if you collect it, and how to pay. Keep the same labels you used on the quote.',
      },
      {
        question: 'Should I charge per hour or per room?',
        answer:
          'Flat per-visit or per-room packages are easier for homeowners to approve. Hourly crew rates fit deep cleans or unknown mess. Many shops use flat for recurring visits and hourly (or a higher flat) for move-outs.',
      },
      {
        question: 'What should a cleaning invoice include?',
        answer:
          'Business name and contact, invoice number and date, client and service address, frequency, scope or rooms cleaned, priced line items, tax if applicable, amount due, and payment instructions.',
      },
      {
        question: 'How should recurring cleans appear on an invoice?',
        answer:
          'Show frequency (weekly, bi-weekly, monthly), the service date, and the same line labels used on the original quote. Note any skipped visits, holiday fees, or one-time add-ons on separate lines.',
      },
      {
        question: 'Should supplies be separate on a cleaning invoice?',
        answer:
          'State whether pricing includes supplies or if the client provides preferred products. Call out eco-friendly product upcharges on their own line so the base visit rate stays comparable.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'cleaning-estimate',
    'deposit-invoice-template',
    'pressure-washing-estimate',
    'invoice-late-fee-calculator',
    'quote-estimate-generator',
    'catering-quote',
  ],
  publishedAt: '2026-10-19',
  updatedAt: '2026-12-18',
};

export const cateringQuote: ToolDefinition = {
  slug: 'catering-quote',
  name: 'Catering Quote Generator',
  shortName: 'Catering Quote',
  category: 'estimates-invoices',
  primaryKeyword: 'catering quote',
  secondaryKeywords: [
    'catering quote template',
    'catering quotation template',
    'catering estimate template',
    'event catering quote',
    'per guest catering quote',
  ],
  title: 'Free Catering Quote Generator (Per Guest)',
  metaDescription:
    'Free catering quote generator: guest count, per-head packages, service fee, tax, and deposit. Sample quote included—export PDF/Word, no signup.',
  h1: 'Free Catering Quote Generator',
  answerFirst:
    'A catering quote lists event date, guest count, menu, per-guest or package pricing, staff or delivery fees, service charge versus gratuity, tax, and deposit terms. Fill those fields here, preview live, and export PDF or DOCX in your browser. Deposit percents in the sample are a working pattern for that job, not an official rule.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Catering Quote',
  toolVersion: '1.1',
  formulaNote:
    'Per-guest or package lines use quantity × rate. Staff and fees are additional lines. Service fee % applies to the food subtotal in the sample math; tax and deposit % apply to the computed totals you configure.',
  fields: [
    { id: 'companyName', label: 'Caterer name', type: 'text', required: true, section: 'Business' },
    { id: 'companyPhone', label: 'Phone', type: 'tel', section: 'Business' },
    { id: 'companyEmail', label: 'Email', type: 'email', section: 'Business' },
    { id: 'quoteNumber', label: 'Quote #', type: 'text', required: true, section: 'Event' },
    { id: 'quoteDate', label: 'Quote date', type: 'date', required: true, section: 'Event' },
    { id: 'clientName', label: 'Client name', type: 'text', required: true, section: 'Event' },
    { id: 'eventName', label: 'Event name', type: 'text', required: true, section: 'Event' },
    { id: 'eventDate', label: 'Event date', type: 'date', required: true, section: 'Event' },
    { id: 'venue', label: 'Venue', type: 'text', section: 'Event' },
    { id: 'guestCount', label: 'Guest count', type: 'number', inputMode: 'numeric', min: 1, required: true, section: 'Event' },
    { id: 'menuSummary', label: 'Menu summary', type: 'textarea', rows: 4, required: true, section: 'Menu' },
    { id: 'lineItems', label: 'Pricing lines', type: 'lineItems', required: true, section: 'Pricing' },
    { id: 'serviceFeePercent', label: 'Service fee (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, step: 0.1, section: 'Pricing' },
    { id: 'taxRate', label: 'Tax rate (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, step: 0.01, section: 'Pricing' },
    { id: 'depositPercent', label: 'Deposit (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, section: 'Pricing' },
    { id: 'notes', label: 'Terms / notes', type: 'textarea', rows: 3, section: 'Notes' },
  ],
  defaults: {
    companyName: 'Hearth & Table Catering',
    companyPhone: '(206) 555-0177',
    companyEmail: 'events@hearthtable.example',
    quoteNumber: 'CQ-226',
    quoteDate: '2026-10-19',
    clientName: 'Alex Chen',
    eventName: 'Company autumn lunch',
    eventDate: '2026-11-12',
    venue: 'Pier 56 Conference Room B',
    guestCount: 60,
    menuSummary: 'Buffet: herb chicken, roasted vegetables, grain salad, rolls, cookies. Water & iced tea included. Dietary: 6 vegetarian, 2 gluten-free plated.',
    lineItems: [
      { description: 'Buffet package per guest', quantity: 60, unit: 'guest', rate: 28 },
      { description: 'On-site staff (4 hrs)', quantity: 3, unit: 'staff', rate: 45 },
      { description: 'Delivery & setup', quantity: 1, unit: 'ls', rate: 125 },
    ],
    serviceFeePercent: 18,
    taxRate: 10.25,
    depositPercent: 40,
    notes: 'Final guest count due 7 days prior. Cancellation within 72 hours forfeits deposit.',
  },
  content: {
    howToUse: [
      'Enter caterer details, quote number, client, event date, venue, and guest count.',
      'Summarize the menu, service style, and dietary notes.',
      'Add per-guest or package lines, staff, delivery, service fee, tax, and deposit percent.',
      'Preview the totals, export PDF or DOCX, then file the quote with your event folder.',
    ],
    whatToInclude: [
      {
        heading: 'What to include on a catering quote',
        body: 'Name the event, date, service window, venue, and guaranteed guest count. State buffet versus plated (or stations), menu package, dietary accommodations, and who provides linens, dinnerware, and bar. Price food as per-guest or package lines, then add staff hours, delivery or setup, rentals, service charge versus gratuity, tax, overage rules, tasting policy, and deposit or cancellation notes.\n\nClients compare caterers on that package, not on a single per-guest number alone. After acceptance, pair the quote with a signed vendor agreement when cancellation and insurance language matter—start from /tools/event-wedding-vendor-contract/ and review /guides/wedding-vendor-contract-checklist/.',
      },
      {
        heading: 'Illustrative per-head pricing examples',
        body: 'The dollar figures below are illustrative working examples for teaching the math in this generator. They are not market surveys, official rates, or recommended prices. Set your own rates from labor, food cost, and margin.\n\nCorporate buffet lunch (illustrative): 60 guests × $28 per guest = $1,680 food. Add three staff for four hours at $45/hour = $540, plus $125 delivery. An 18% service fee on the food line and local tax on taxable items, then a 40% deposit on the grand total, match the sample defaults above.\n\nWedding plated dinner (illustrative): 120 guests × $65 per guest = $7,800 food. Children’s meals at a lower per-guest rate, cake-cutting as a flat add-on, and bar as a separate package keep the PDF readable. Put the final-count deadline and overage rate in Notes so the kitchen can scale.',
      },
      {
        heading: 'Sample catering quote layout',
        body: 'A readable sample quote usually has four blocks: event header (client, date, venue, guarantee), menu summary with dietary counts, priced lines (food, labor, delivery), and fees (service charge, tax, deposit). Keep service charge and gratuity on separate lines with short definitions.\n\nFor a longer walkthrough with a full corporate lunch quotation you can copy line by line, see /guides/catering-quotation-example/. Deposit timing patterns live in /guides/catering-quote-deposits/. When a deposit clears, mark the invoice paid, keep a payment receipt, and use the field list in /guides/what-to-include-on-a-receipt/.',
      },
      {
        heading: 'Service fee, tax, and deposit notes',
        body: 'Label administrative or service fees separately from voluntary gratuity, and apply tax only to taxable subtotals under local rules. Ask your accountant which lines are taxable. Deposit size is a working pattern for that job—state the percent, due date, and refund rule on the PDF rather than in a text thread.',
      },
    ],
    workedExample: {
      heading: 'Worked example: corporate lunch quote (illustrative)',
      body: 'Hearth & Table Catering issues quote CQ-226 for Alex Chen’s company autumn lunch on 12 Nov at Pier 56. Guest count 60. Menu: buffet herb chicken, roasted vegetables, grain salad, rolls, cookies; water and iced tea; six vegetarian and two gluten-free plated meals.\n\nIllustrative math (not a rate recommendation): food 60 × $28 = $1,680; staff 3 × 4 hrs × $45 = $540; delivery $125. Service fee 18% on the food line; tax at the local rate you confirm; deposit 40% of the grand total to hold the date, with final count due seven days prior. Enter the same lines in this generator, preview, and export. After the deposit clears, mark the invoice paid and keep a payment receipt in the job file.',
    },
    commonMistakes: [
      'Forgetting overtime staff rates for late events.',
      'Not locking a final guest-count deadline.',
      'Mixing service charge and gratuity on one unlabeled line.',
      'Leaving children’s meals, cake cutting, or bar packages off the PDF.',
    ],
    tips: [
      'Separate food, labor, and rentals so clients can trim scope cleanly.',
      'Store the accepted quote beside the signed vendor contract and deposit receipt.',
      'Bill the hold-the-date deposit on /tools/deposit-invoice-template/ so AP sees the same quote number.',
      'Re-quote after the validity window if food or labor costs change.',
    ],
    faq: [
      {
        question: 'How do I write a catering quote?',
        answer:
          'List event date, venue, guest guarantee, menu package, per-guest or package lines, staff and delivery, service charge vs gratuity, tax, deposit, and the final-count deadline. Export PDF from this generator, then pair accepted quotes with a signed vendor agreement when cancellation language matters.',
      },
      {
        question: 'What deposit should I put on a catering quote?',
        answer:
          'There is no official federal percentage. State the percent, due date, and refund rule on the PDF. For deposit timing patterns and sample wording, see /guides/catering-quote-deposits/.',
      },
      {
        question: 'What is the difference between a service charge and gratuity?',
        answer:
          'A service charge is often a house fee that may go to the business; gratuity is typically a tip for staff. Label each clearly. More deposit and fee language: /guides/catering-quote-deposits/.',
      },
      {
        question: 'Is a catering quote a contract?',
        answer:
          'Usually not until the client accepts and pays a deposit under clear terms. Convert accepted quotes into a catering or event agreement covering cancellation and force majeure—see /tools/event-wedding-vendor-contract/. This is general information, not legal advice.',
      },
      {
        question: 'How do I price catering per head?',
        answer:
          'Add a line with unit “guest,” quantity equal to the guarantee, and your per-guest rate. Keep children’s meals, staff meals, and bar packages on separate lines so the client can trim without rewriting the whole PDF.',
      },
      {
        question: 'Where can I see a full sample catering quotation?',
        answer:
          'Open /guides/catering-quotation-example/ for a line-by-line corporate lunch sample, then recreate the fields in this generator and export PDF or DOCX.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'event-wedding-vendor-contract',
    'quote-estimate-generator',
    'deposit-invoice-template',
  ],
  publishedAt: '2026-10-19',
  updatedAt: '2026-12-18',
};

export const quoteEstimate: ToolDefinition = {
  slug: 'quote-estimate-generator',
  name: 'Free Estimate Generator',
  shortName: 'Free Estimate',
  category: 'estimates-invoices',
  primaryKeyword: 'free estimate generator',
  secondaryKeywords: [
    'estimate generator free',
    'quote estimate generator',
    'business quote template',
    'service estimate PDF',
    'free quote generator',
    'free instant quote',
    'billing quote',
  ],
  title: 'Free Estimate & Quote Generator (PDF)',
  metaDescription:
    'Free estimate and quote generator: line items, tax, validity date, PDF/Word—no signup or watermark. Service quotes only; not remodel construction bids.',
  h1: 'Free Estimate & Quote Generator',
  answerFirst:
    'Use this free estimate generator for general service quotes and billing quotes—consulting, cleaning, catering handoffs, IT, and mixed scopes—with no signup and no watermark: parties, job description, line items, tax, total, and how long the price holds. Remodel construction quotes with allowances belong on the construction quote generator. Preview live, then export PDF or Word.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Estimate',
  toolVersion: '1.3',
  formulaNote:
    'Each line is quantity × rate. Subtotal sums lines; tax = subtotal × (tax rate ÷ 100). Validity date is informational.',
  fields: [
    { id: 'docLabel', label: 'Label', type: 'select', section: 'Document', options: [
      { value: 'Estimate', label: 'Estimate' },
      { value: 'Quote', label: 'Quote' },
      { value: 'Proposal', label: 'Proposal' },
    ]},
    {
      id: 'companyLogo',
      label: 'Logo (optional)',
      type: 'logo',
      section: 'Business',
      help: 'Stays in this browser only as a data URL (localStorage). Shown in the live preview; PDF includes it when the image format is supported. Never uploaded to a server.',
    },
    { id: 'companyName', label: 'Business name', type: 'text', required: true, section: 'Business' },
    { id: 'companyEmail', label: 'Email', type: 'email', section: 'Business' },
    { id: 'companyPhone', label: 'Phone', type: 'tel', section: 'Business' },
    { id: 'docNumber', label: 'Number', type: 'text', required: true, section: 'Document' },
    { id: 'docDate', label: 'Date', type: 'date', required: true, section: 'Document' },
    { id: 'validUntil', label: 'Valid until', type: 'date', section: 'Document', help: 'Expiry date shown on the estimate (how long the price holds).' },
    { id: 'clientName', label: 'Client', type: 'text', required: true, section: 'Client' },
    { id: 'clientEmail', label: 'Client email', type: 'email', section: 'Client' },
    { id: 'projectTitle', label: 'Project / job title', type: 'text', required: true, section: 'Details' },
    { id: 'description', label: 'Description', type: 'textarea', rows: 3, section: 'Details' },
    { id: 'lineItems', label: 'Line items', type: 'lineItems', required: true, section: 'Pricing' },
    { id: 'taxRate', label: 'Tax rate (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, step: 0.01, section: 'Pricing' },
    { id: 'notes', label: 'Notes', type: 'textarea', rows: 2, section: 'Notes' },
  ],
  defaults: {
    docLabel: 'Estimate',
    companyLogo: '',
    companyName: 'Northwind Services',
    companyEmail: 'hello@northwind.example',
    companyPhone: '(312) 555-0108',
    docNumber: 'E-901',
    docDate: '2026-10-19',
    validUntil: '2026-11-02',
    clientName: 'Taylor Brooks',
    clientEmail: 'taylor@client.example',
    projectTitle: 'Office network upgrade consult',
    description: 'On-site assessment, equipment recommendations, and configuration plan for a 25-person office.',
    lineItems: [
      { description: 'On-site assessment (half day)', quantity: 1, unit: 'day', rate: 450 },
      { description: 'Configuration documentation', quantity: 4, unit: 'hr', rate: 95 },
    ],
    taxRate: 0,
    notes: 'Hardware costs quoted separately after assessment.',
  },
  content: {
    howToUse: [
      'Choose Estimate or Quote as the document label.',
      'Optionally add a logo (stays in this browser only), then enter business and client details and describe the job.',
      'Add priced line items, set tax and a valid-until (expiry) date, and preview the totals.',
      'Export PDF or DOCX, save a draft in localStorage, or use Convert to invoice to carry line items into the contractor invoice tool.',
    ],
    whatToInclude: [
      {
        heading: 'Estimate vs quote: which should you send?',
        body: 'Both propose price before work. A quote is often treated as a firmer offer; an estimate signals the total may move after discovery. Label the PDF clearly, set a valid-until date, and say whether prices can change. Whether either document becomes binding depends on wording and local law—general information only, not legal advice.\n\nFor remodel construction quotes with allowances, use /tools/construction-estimate-template/ (construction estimate generator). Deep comparison: /guides/invoice-vs-estimate/.',
      },
      {
        heading: 'What a free estimate generator should fill in',
        body: 'Parties, a measurable job description, line items with quantity × rate, tax if you collect it, a grand total, and a validity (expiry) date. Optional logo brands the preview locally. Switch the label to Quote when your industry expects that word—the math stays the same. Walk through the full process in /guides/how-to-write-a-business-estimate/.',
      },
      {
        heading: 'Free instant quote in the browser',
        body: 'This page is built for a free instant quote without signup: fill the form, watch the live preview update, and export PDF or DOCX before you leave the tab. Entries stay in your browser; optional drafts and logos use localStorage on your device only.\n\nUse a short validity window when materials or labor rates move quickly. Number every quote and archive the PDF so you can compare what the client accepted later on the invoice.',
      },
      {
        heading: 'Can an estimate be used as an invoice?',
        body: 'No. An estimate or quote proposes price before work; it is not a request for payment. After the client accepts, create a separate invoice (use Convert to invoice on this page, or open /tools/contractor-invoice/) that references the estimate number. Full comparison: /guides/invoice-vs-estimate/.',
      },
      {
        heading: 'Convert to invoice (browser handoff)',
        body: 'Convert to invoice copies company, client, line items, and tax into the contractor invoice tool via localStorage on this device, then opens /tools/contractor-invoice/?from=estimate#handoff. Nothing is uploaded. Adjust invoice number, due date, and payment instructions before you export.',
      },
      {
        heading: 'When to leave this page for a construction quote',
        body: 'Keep this page for consulting, IT, mixed services, and light single-trade scopes that do not need remodel allowances. Construction quote generator and multi-trade remodel searches belong on /tools/construction-estimate-template/ (scope, labor/materials, allowances, deposit) with the walkthrough at /guides/construction-estimate-that-wins-jobs/.\n\nIf a client only needs a tiny punch-list with clear units, you can still label this PDF “Quote”—just do not treat this URL as the construction quote landing page.',
      },
      {
        heading: 'Industry variants that reuse the same form',
        body: 'Consulting and IT: fixed assessment day plus hourly documentation, as in the sample defaults. Landscaping or handyman: units such as sq ft, hour, or lump sum with a site-visit exclusion. Cleaning: flat visit plus add-on lines—when you bill after the visit, switch to /tools/cleaning-service-invoice/. Catering events belong in /tools/catering-quote/ so guest count and service fee fields stay filled.\n\nQuote vs estimate wording: quotes are often firmer offers; estimates signal approximate cost. Say whether totals may change after discovery. After acceptance, reuse lines in /tools/contractor-invoice/ and mark the invoice paid and keep a payment receipt in the job file.',
      },
      {
        heading: 'By trade: when to switch to a dedicated template',
        body: 'Painting interiors with prep, primer, and sq ft coats: /tools/painting-estimate/. Roof tear-off and shingles by the square: /tools/roofing-estimate/. Handyman punch lists: /tools/handyman-estimate/. Pressure washing by the sq ft or building face: /tools/pressure-washing-estimate/. Recurring house cleans before you invoice: /tools/cleaning-estimate/. Multi-trade remodel bids with allowances: /tools/construction-estimate-template/. Per-guest catering with service fee: /tools/catering-quote/. Stay on this page for mixed services, consulting, and light single-trade scopes that do not need those niche fields.',
      },
      {
        heading: 'Catering, cleaning, and construction quote examples',
        body: 'Catering: guest count × per-head package plus service fee belongs on /tools/catering-quote/ (see also /guides/catering-quotation-example/). On this general form you can sketch a simple flat event fee, but you will miss guest-count fields.\n\nCleaning: a one-time deep-clean quote can use rooms or hours here; recurring visit packages and add-ons fit better on /tools/cleaning-estimate/, then bill with /tools/cleaning-service-invoice/.\n\nConstruction: kitchen remodels, multi-trade scopes, allowances, and “construction quote generator” searches must use /tools/construction-estimate-template/—not this page. This URL stays the free service estimate / billing quote generator.',
      },
      {
        heading: 'Billing quote wording and payment terms',
        body: 'A billing quote is still a pre-work price: label the PDF Quote or Estimate, show the total, and say how the client accepts (reply, deposit, or signed acceptance). Put deposit percent or a flat deposit amount in Notes, plus when the balance is due after work starts.\n\nAfter acceptance, Convert to invoice and set invoice payment terms (due on receipt, Net 15, Net 30, or EOM) on /tools/contractor-invoice/. Plain-English term definitions: /guides/invoice-payment-terms/. Do not paste Net 30 onto the estimate unless you mean the invoice will use the same clock—clients confuse “price valid until” with “payment due.”',
      },
      {
        heading: 'Next step after acceptance: invoice, then receipt',
        body: 'When the client accepts, use Convert to invoice (or open /tools/contractor-invoice/) so line items match what they approved. After a deposit or final payment clears, mark the invoice paid and keep a payment receipt in the job file. Keep estimate number → invoice number → receipt notes in the same job folder.',
      },
    ],
    workedExample: {
      heading: 'Worked example: free instant quote (consulting)',
      body: 'Sample estimate E-901 prices a half-day office network assessment at $450 plus four hours of configuration documentation at $95/hr for an $830 pre-tax total, valid 14 days. Change the label to Quote for a free instant quote PDF the client can approve by email. Hardware stays in Notes as “quoted separately after assessment.”\n\nKitchen remodels, multi-trade bids, and construction quote searches should use /tools/construction-estimate-template/ instead of stretching this consulting sample.\n\nAfter Taylor accepts, Convert to invoice carries the lines into /tools/contractor-invoice/ with Net 15 (or whatever you agreed—see /guides/invoice-payment-terms/); when the deposit clears, /guides/what-to-include-on-a-receipt/ confirms payment.',
    },
    commonMistakes: [
      'No validity date',
      'Treating an estimate PDF as an invoice instead of issuing a separate invoice',
      'Scope that cannot be measured',
      'Mixing catering or full remodel fields into a general estimate instead of the niche tool',
    ],
    tips: [
      'Number every estimate and archive the exported file.',
      'After acceptance, use Convert to invoice (or open /tools/contractor-invoice/) so line items match what the client approved.',
      'When you need money before work starts, bill the deposit on /tools/deposit-invoice-template/, then mark it paid when funds clear.',
      'For full remodel bids with allowances, switch to the construction estimate template at /tools/construction-estimate-template/.',
      'Comparing free PDF tools to paid invoice apps? See /studies/free-invoice-contract-tools-cost/.',
    ],
    faq: [
      {
        question: 'How do I write an estimate for a job?',
        answer:
          'Name the parties, describe measurable scope, add line items with quantity × rate, set tax if you collect it, show a grand total, and put a valid-until date. Say whether prices can change after discovery. Full walkthrough: /guides/how-to-write-a-business-estimate/.',
      },
      {
        question: 'What is the difference between an estimate and a quote?',
        answer:
          'Both propose price before work. Quotes are often firmer offers; estimates signal approximate cost that may move after discovery. Label the document clearly and say which rules apply. See /guides/invoice-vs-estimate/.',
      },
      {
        question: 'Is a quote legally binding?',
        answer:
          'It depends on your wording and local law. Many quotes become binding only when the client accepts (and often pays a deposit) under clear terms. Pair accepted pricing with a signed contract when the job needs one. This is general information, not legal advice.',
      },
      {
        question: 'How long should an estimate be valid (30 days)?',
        answer:
          'Many service businesses use about 14–30 days. Material-heavy jobs may need a shorter window when supplier prices move. Put a calendar date on the PDF rather than “valid for a while.”',
      },
      {
        question: 'Should I use hourly or flat rate on an estimate?',
        answer:
          'Flat (or unit) rates work when scope is clear. Hourly fits discovery, T&M, or unknown conditions—cap hours or note a not-to-exceed figure so the client is not surprised. You can mix both on one estimate.',
      },
      {
        question: 'How much deposit should I ask for?',
        answer:
          'There is no single correct percent. Common working patterns are enough to cover materials or reserve the calendar (often roughly 20–50% depending on the trade). State the amount, due date, and refund rule on the estimate.',
      },
      {
        question: 'Is this free with no signup and no watermark?',
        answer:
          'Yes. Fill the form, preview live, and export PDF or Word with no account and no watermark. Optional drafts and logos use localStorage on your device only; nothing is uploaded to a server.',
      },
      {
        question: 'Can an estimate be used as an invoice?',
        answer:
          'No. An estimate proposes price; it does not request payment. Issue a separate invoice after acceptance—use Convert to invoice on this page or /tools/contractor-invoice/, and keep the estimate number as a reference. See /guides/invoice-vs-estimate/.',
      },
      {
        question: 'Is this a construction quote generator?',
        answer:
          'No. This page is the free general estimate / service quote / billing quote generator. For a construction quote generator with remodel allowances, labor/material lines, and deposit math, use /tools/construction-estimate-template/.',
      },
      {
        question: 'Where do payment terms like Net 30 go?',
        answer:
          'Put price validity on the estimate (valid-until date). Put Net 15 / Net 30 / due-on-receipt language on the invoice after acceptance. Definitions and examples: /guides/invoice-payment-terms/.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'contractor-invoice',
    'deposit-invoice-template',
    'construction-estimate-template',
    'roofing-estimate',
    'painting-estimate',
    'landscaping-estimate',
    'flooring-estimate',
    'handyman-estimate',
    'pressure-washing-estimate',
    'cleaning-estimate',
    'catering-quote',
  ],
  publishedAt: '2026-10-19',
  updatedAt: '2026-12-18',
};

export const receiptGenerator: ToolDefinition = {
  slug: 'receipt-generator',
  name: 'Receipt Generator',
  shortName: 'Receipt',
  category: 'estimates-invoices',
  primaryKeyword: 'receipt generator',
  secondaryKeywords: [
    'free receipt maker',
    'payment receipt template',
    'how to write a receipt of payment',
    'service receipt PDF',
    'PDF receipt generator',
  ],
  title: 'Free Receipt Generator: Payment Receipt PDF',
  metaDescription:
    'Make a payment receipt in seconds: payer, amount, date, method and itemised lines. Free PDF, no signup.',
  h1: 'Free Receipt Generator (Cash, Card or Transfer)',
  answerFirst:
    'A payment receipt confirms who paid whom, when, how much, for what, and by which method. Generate a clean receipt here, preview it live, and download PDF or DOCX without sending data to a server. Pair it with the field checklist in the payment receipt guide.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Receipt',
  toolVersion: '1.2',
  formulaNote:
    'Amount received is what you enter; line items (if any) should match that total for your records. Remaining balance is informational.',
  fields: [
    { id: 'companyName', label: 'Business name', type: 'text', required: true, section: 'Business' },
    { id: 'companyAddress', label: 'Address', type: 'textarea', rows: 2, section: 'Business' },
    { id: 'receiptNumber', label: 'Receipt #', type: 'text', required: true, section: 'Receipt' },
    { id: 'receiptDate', label: 'Date', type: 'date', required: true, section: 'Receipt' },
    {
      id: 'invoiceRef',
      label: 'Invoice / reference #',
      type: 'text',
      section: 'Receipt',
      help: 'Link this receipt of payment to the invoice or estimate it pays (for example INV-1042).',
    },
    { id: 'clientName', label: 'Received from', type: 'text', required: true, section: 'Payment' },
    { id: 'paymentMethod', label: 'Payment method', type: 'select', section: 'Payment', options: [
      { value: 'Cash', label: 'Cash' },
      { value: 'Card', label: 'Card' },
      { value: 'Check', label: 'Check' },
      { value: 'Bank transfer', label: 'Bank transfer' },
      { value: 'Other', label: 'Other' },
    ]},
    { id: 'lineItems', label: 'Items', type: 'lineItems', required: true, section: 'Items' },
    { id: 'taxRate', label: 'Tax rate (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, step: 0.01, section: 'Items' },
    { id: 'amountPaid', label: 'Amount paid', type: 'currency', inputMode: 'decimal', min: 0, required: true, section: 'Payment' },
    {
      id: 'balanceRemaining',
      label: 'Balance remaining',
      type: 'currency',
      inputMode: 'decimal',
      min: 0,
      section: 'Payment',
      help: 'For deposits or partial payments, enter what is still owed. Use 0 when paid in full.',
    },
    { id: 'notes', label: 'Notes', type: 'textarea', rows: 2, section: 'Notes' },
  ],
  defaults: {
    companyName: 'Northwind Services',
    companyAddress: '200 W Madison, Chicago, IL 60606',
    receiptNumber: 'RCPT-551',
    receiptDate: '2026-11-13',
    invoiceRef: 'INV-1042',
    clientName: 'Taylor Brooks',
    paymentMethod: 'Card',
    lineItems: [
      { description: 'Consulting – October retainer', quantity: 1, unit: 'mo', rate: 800 },
    ],
    taxRate: 0,
    amountPaid: 800,
    balanceRemaining: 0,
    notes: 'Paid in full toward invoice INV-1042. Thank you.',
  },
  content: {
    howToUse: [
      'Enter your business name, a unique receipt number, and the payment date.',
      'Add the Invoice / reference # that this receipt of payment applies to (for example INV-1042).',
      'Name who paid, choose the payment method, and itemize what was covered.',
      'Enter Amount paid and Balance remaining (0 if paid in full), preview, then export PDF or DOCX.',
    ],
    whatToInclude: [
      {
        heading: 'How to write a receipt of payment',
        body: 'Show who paid whom, the date, a unique receipt number, the amount, the payment method, and what it covers. If the payment pays an invoice, fill Invoice / reference # so both documents link. Example: $1,200 by card toward invoice 1047, tax shown on the invoice lines, balance remaining if anything is still owed.\n\nKeep a PDF copy with your income records. The IRS lists receipts and receipt books among supporting documents for gross receipts. For the longer field-by-field walkthrough, see /guides/what-to-include-on-a-receipt/.',
      },
      {
        heading: 'How to fill out a receipt of payment in this form',
        body: 'Use Business name and Received from for the parties. Receipt # and Date identify the payment event. Invoice / reference # points at the prior bill or estimate. Items describe what was paid for. Amount paid is cash received; Balance remaining is what is still due after this payment (use 0 and “paid in full” in Notes when the job is settled).',
      },
      {
        heading: 'Deposits from estimates, invoices, and catering quotes',
        body: 'When a client pays a deposit on an accepted estimate from /tools/quote-estimate-generator/ or a contractor invoice from /tools/contractor-invoice/, put the quote or invoice number in Invoice / reference # and the still-owed balance in Balance remaining.\n\nCatering deposits from /tools/catering-quote/ should reference the catering quote number the same way. Wedding planners comparing vendor PDFs can keep deposit receipts beside contracts using /guides/wedding-vendor-contract-checklist/.',
      },
      {
        heading: 'Partial payments and paid-in-full',
        body: 'When the payer covers only a deposit, put cash received in Amount paid and the still-owed figure in Balance remaining (and say so in Notes). When settled, set balance remaining to 0 so the PDF stands alone as proof of payment. Issue the receipt the same day money clears so client expense reports match the bank date.',
      },
    ],
    workedExample: {
      heading: 'Worked example: how to fill out a receipt of payment',
      body: 'Northwind issues receipt RCPT-551 to Taylor Brooks for $800 by card against Invoice / reference # INV-1042 (October consulting retainer). Line items total $800, tax 0%, amount paid $800, balance remaining $0, notes “Paid in full toward invoice INV-1042.” Export the PDF and file it with the invoice.\n\nFor a $2,000 job with a $500 deposit, amount paid would be $500 and balance remaining $1,500 with the same invoice reference. After the final payment, issue a second receipt (or a paid-in-full note) so both payments have serial numbers. More examples: /guides/what-to-include-on-a-receipt/.',
    },
    commonMistakes: [
      'No receipt number',
      'Amount paid not matching line totals without explanation',
      'Missing invoice reference when the payment is against a prior bill',
      'Omitting remaining balance on partial deposits',
    ],
    tips: [
      'Keep PDF copies for bookkeeping alongside bank deposits.',
      'Link deposits to the free quote generator at /tools/quote-estimate-generator/ or the free invoice generator for contractors at /tools/contractor-invoice/.',
      'Read the companion guide at /guides/what-to-include-on-a-receipt/ before you train staff on defaults.',
    ],
    faq: [
      {
        question: 'How do I write a payment receipt?',
        answer:
          'Enter your business name, the payer, a unique receipt number, the date, what was paid for, amount paid, and payment method. Add an invoice reference when the payment applies to a prior bill. Preview, then export PDF.',
      },
      {
        question: 'What should be on a receipt?',
        answer:
          'Unique receipt number, date, business name, payer name, description of goods or services, amount paid, payment method, tax if shown, invoice reference when applicable, and remaining balance if the payment was partial. Full checklist: /guides/what-to-include-on-a-receipt/.',
      },
      {
        question: 'Is a receipt legally required?',
        answer:
          'Rules vary by place and payment type. Many businesses issue receipts as proof of payment and for bookkeeping even when not strictly required. The IRS lists receipts among supporting documents for gross receipts. This is general information, not legal or tax advice.',
      },
      {
        question: 'How is a receipt different from an invoice?',
        answer:
          'An estimate or quote proposes price; an invoice requests payment; a receipt confirms money was received. Price with /tools/quote-estimate-generator/, bill with /tools/contractor-invoice/, then receipt here.',
      },
      {
        question: 'Can I make a rent or cash receipt?',
        answer:
          'Yes. Choose Cash (or another method), name the payer, describe the period or unit in the line items, and set amount paid. For rent, note the month covered and any balance remaining.',
      },
      {
        question: 'Is this receipt generator free with no signup?',
        answer:
          'Yes. Build the receipt in your browser, preview live, and download PDF or DOCX with no account. Optional drafts stay in localStorage on your device.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'contractor-invoice',
    'invoice-late-fee-calculator',
    'quote-estimate-generator',
    'catering-quote',
  ],
  publishedAt: '2026-10-19',
  updatedAt: '2026-11-22',
};

export const workOrder: ToolDefinition = {
  slug: 'work-order',
  name: 'Work Order Generator',
  shortName: 'Work Order',
  category: 'estimates-invoices',
  primaryKeyword: 'work order',
  secondaryKeywords: ['work order template', 'job work order form', 'service work order PDF'],
  title: 'Work Order Template: Free Generator (PDF)',
  metaDescription:
    'Free work order template: job address, scope, assigned tech, parts list, and customer sign-off. Live preview plus PDF/Word export—no signup.',
  h1: 'Free Work Order Generator',
  answerFirst:
    'A work order authorizes and tracks a job: who requested it, where, what tasks, who is assigned, materials, and customer approval. Fill this template in your browser, preview it, and export PDF or DOCX without uploading.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Work Order',
  toolVersion: '1.0',
  formulaNote:
    "Labor and material lines use quantity × rate for planned cost; the work order itself is an assignment ticket, not a tax invoice.",
  fields: [
    { id: 'companyName', label: 'Company', type: 'text', required: true, section: 'Business' },
    { id: 'woNumber', label: 'Work order #', type: 'text', required: true, section: 'Job' },
    { id: 'woDate', label: 'Date', type: 'date', required: true, section: 'Job' },
    { id: 'priority', label: 'Priority', type: 'select', section: 'Job', options: [
      { value: 'Normal', label: 'Normal' },
      { value: 'High', label: 'High' },
      { value: 'Emergency', label: 'Emergency' },
    ]},
    { id: 'clientName', label: 'Customer', type: 'text', required: true, section: 'Customer' },
    { id: 'siteAddress', label: 'Job site', type: 'textarea', rows: 2, required: true, section: 'Customer' },
    { id: 'contactPhone', label: 'On-site contact phone', type: 'tel', section: 'Customer' },
    { id: 'assignedTo', label: 'Assigned to', type: 'text', section: 'Assignment' },
    { id: 'scheduledDate', label: 'Scheduled date', type: 'date', section: 'Assignment' },
    { id: 'problem', label: 'Problem / request', type: 'textarea', rows: 3, required: true, section: 'Work' },
    { id: 'tasks', label: 'Tasks to perform', type: 'textarea', rows: 4, required: true, section: 'Work' },
    { id: 'lineItems', label: 'Parts / labor lines', type: 'lineItems', section: 'Parts & labor' },
    { id: 'customerAuth', label: 'Customer authorization name', type: 'text', section: 'Authorization' },
    { id: 'notes', label: 'Technician notes', type: 'textarea', rows: 2, section: 'Authorization' },
  ],
  defaults: {
    companyName: 'Summit Build Co.',
    woNumber: 'WO-331',
    woDate: '2026-10-19',
    priority: 'Normal',
    clientName: 'Jordan Lee',
    siteAddress: '88 Cedar Lane, Denver, CO 80220',
    contactPhone: '(303) 555-0190',
    assignedTo: 'Crew A – M. Ortiz',
    scheduledDate: '2026-10-21',
    problem: 'Soft close hinge on cabinet #4 not latching; client requests adjustment before final walkthrough.',
    tasks: '1) Inspect hinge and door alignment\n2) Adjust or replace hinge\n3) Test all soft-close doors\n4) Photo completion for file',
    lineItems: [
      { description: 'Service call labor', quantity: 1, unit: 'hr', rate: 85 },
      { description: 'Soft-close hinge', quantity: 1, unit: 'ea', rate: 18 },
    ],
    customerAuth: 'Jordan Lee',
    notes: '',
  },
  content: {
    howToUse: [
      'Log job site and priority.',
      'Describe the problem and task list.',
      'Optionally price parts/labor; export for the crew.',
    ],
    whatToInclude: [
      {
        heading: 'Work order vs purchase order',
        body: 'A work order tells your crew what to do; a purchase order tells a supplier what to ship. Compare both against invoices in /guides/work-order-vs-purchase-order-vs-invoice/.',
      },
      {
        heading: 'Work order fields crews need',
        body: 'Clear problem statement, site access notes, assigned tech, scheduled window, parts list, and a signature/authorization line so work is approved before overtime starts.',
      },
    ],
    workedExample: {
      heading: 'Worked example: Summit Build cabinet callback (illustrative)',
      body: 'Summit Build Co. opens WO-331 dated 2026-10-19 for Jordan Lee at 88 Cedar Lane, Denver: normal priority, assigned Crew A – M. Ortiz for 2026-10-21. Problem: soft-close hinge on cabinet #4 not latching before final walkthrough. Tasks: inspect alignment, adjust or replace hinge, test all soft-close doors, photo completion. Parts line: one soft-close hinge at $18; labor one hour at $85. Customer authorization Jordan Lee before work starts.\n\nContrast a facilities HVAC ticket on the same form: twelve rooftop units on a checklist, roof access and lockout notes, filters on the parts table—client-facing price stays on the estimate, not buried in crew instructions. Numbers are samples.',
    },
    commonMistakes: ['Vague problem descriptions', 'No on-site contact number'],
    tips: [
      'Link WO numbers to the original estimate number.',
      'After the crew signs off, bill completed lines on /tools/contractor-invoice/.',
      'Collect a materials deposit on /tools/deposit-invoice-template/ before you dispatch the work order when parts must be ordered first.',
    ],
    faq: [
      {
        question: 'What is a work order?',
        answer:
          'A work order is a job ticket that authorizes and tracks work: who requested it, the site address, the problem, tasks, assigned tech, parts, and sign-off. It is not a bill.',
      },
      {
        question: 'How do I fill out a work order?',
        answer:
          'Enter customer and site address, priority, problem statement, task list, assigned tech, scheduled window, parts/labor lines, and an authorization name. Export PDF for the crew.',
      },
      {
        question: 'Is a work order the same as an invoice?',
        answer:
          'No. A work order directs the job; an invoice bills for it afterward. Many shops convert completed work orders into invoices.',
      },
      {
        question: 'What should a work order include?',
        answer:
          'Customer and site address, on-site contact, priority, problem statement, task list, assigned tech, scheduled window, parts/labor lines, and an authorization signature line before overtime starts.',
      },
      {
        question: 'How do I convert a work order into an invoice?',
        answer:
          'Copy completed labor and parts lines into /tools/contractor-invoice/, drop unused estimates, add tax and payment terms, and reference the work-order number so AP can match the job ticket.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'quote-estimate-generator',
    'construction-estimate-template',
    'contractor-invoice',
    'deposit-invoice-template',
    'purchase-order-template',
    'change-order-template',
    'scope-of-work-template',
  ],
  publishedAt: '2026-10-19',
  updatedAt: '2026-12-18',
};

export const timesheetTemplate: ToolDefinition = {
  slug: 'timesheet-template',
  name: 'Timesheet Template',
  shortName: 'Timesheet',
  category: 'estimates-invoices',
  primaryKeyword: 'timesheet template',
  secondaryKeywords: [
    'timesheet generator',
    'weekly timesheet template',
    'employee timesheet PDF',
  ],
  title: 'Free Timesheet Template: Hours Calculator',
  metaDescription:
    'Free weekly timesheet template: hours by day, hourly rate, overtime, and totals. Fill online and download PDF or Word—nothing uploaded.',
  h1: 'Free Timesheet Template',
  answerFirst:
    'A timesheet template records who worked, which days, how many hours, the hourly rate, and the period total so payroll or client billing can match time to money. Enter hours by day below, review the live total, and export PDF or DOCX in your browser.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Timesheet',
  toolVersion: '1.0',
  formulaNote:
    'Hours total = sum of daily hour quantities. Amount = hours total × hourly rate (or per-line rate × hours when rates differ by day). Tax is not applied on this timesheet; move approved hours to an invoice if you bill clients.',
  fields: [
    { id: 'companyName', label: 'Company', type: 'text', required: true, section: 'Business' },
    { id: 'companyAddress', label: 'Company address', type: 'textarea', rows: 2, section: 'Business' },
    { id: 'employeeName', label: 'Worker / employee name', type: 'text', required: true, section: 'Worker' },
    { id: 'employeeRole', label: 'Role / department', type: 'text', section: 'Worker' },
    { id: 'periodStart', label: 'Period start', type: 'date', required: true, section: 'Period' },
    { id: 'periodEnd', label: 'Period end', type: 'date', required: true, section: 'Period' },
    { id: 'hourlyRate', label: 'Default hourly rate', type: 'currency', inputMode: 'decimal', min: 0, section: 'Period' },
    {
      id: 'lineItems',
      label: 'Hours by day',
      type: 'lineItems',
      required: true,
      section: 'Hours',
      help: 'Use description for the date/day, quantity for hours, unit “hr”, and rate for the hourly pay or bill rate.',
    },
    { id: 'notes', label: 'Notes / project codes', type: 'textarea', rows: 2, section: 'Notes' },
    { id: 'approverName', label: 'Approver name', type: 'text', section: 'Approval' },
  ],
  defaults: {
    companyName: 'Summit Build Co.',
    companyAddress: '120 Industrial Way\nDenver, CO 80216',
    employeeName: 'M. Ortiz',
    employeeRole: 'Carpenter – Crew A',
    periodStart: '2026-11-09',
    periodEnd: '2026-11-15',
    hourlyRate: 42,
    lineItems: [
      { description: 'Mon 2026-11-09 — site framing', quantity: 8, unit: 'hr', rate: 42 },
      { description: 'Tue 2026-11-10 — site framing', quantity: 8, unit: 'hr', rate: 42 },
      { description: 'Wed 2026-11-11 — material run + install', quantity: 7.5, unit: 'hr', rate: 42 },
      { description: 'Thu 2026-11-12 — punch list', quantity: 8, unit: 'hr', rate: 42 },
      { description: 'Fri 2026-11-13 — punch list', quantity: 6, unit: 'hr', rate: 42 },
    ],
    notes: 'Job CE-2026-014 kitchen remodel. Lunch unpaid; OT not applicable this week.',
    approverName: 'A. Nguyen, Superintendent',
  },
  content: {
    howToUse: [
      'Enter the company, worker name, and pay period start/end dates.',
      'Add one line per day (or shift) with hours in quantity and the hourly rate.',
      'Review the hours total and dollar total in the live preview.',
      'Export PDF/DOCX for payroll or client billing, or save a draft in this browser.',
    ],
    whatToInclude: [
      {
        heading: 'Line item totals',
        body: 'Hour rows should multiply cleanly into a billable subtotal. See /guides/line-item-totals-explained/ for quantity × rate math before you push hours onto a /tools/work-order/ or /tools/contractor-invoice/.',
      },
      {
        heading: 'What belongs on a timesheet',
        body: 'Name the worker, the pay or billing period, each day worked with hours, and the rate used for that time. Add job or project codes in the description or notes so the sheet ties back to an estimate, work order, or invoice. An approver line helps when a supervisor must sign before payroll runs.',
      },
      {
        heading: 'Hours, rates, and totals',
        body: 'Put hours in the quantity column and the hourly rate in the rate column so each line amount is hours × rate. Summing those lines gives the period total. This template does not invent overtime multipliers—if your policy pays time-and-a-half after a threshold, add a separate OT line with the OT rate rather than burying the math.',
      },
      {
        heading: 'Timesheets next to invoices and work orders',
        body: 'Field crews often log hours on a timesheet, then office staff copy billable lines onto a contractor invoice or mark a work order complete. Keep the same job number across estimate, timesheet, and invoice so accounts payable can match the file. IRS recordkeeping guidance lists documents that support income and expenses; approved timesheets help explain labor costs when you need them.',
      },
    ],
    workedExample: {
      heading: 'Worked example: five-day crew timesheet',
      body: 'M. Ortiz logs 8 + 8 + 7.5 + 8 + 6 = 37.5 hours at $42/hr for job CE-2026-014. Line amounts sum to $1,575 before any payroll taxes or burden. Change a day’s hours and the preview recalculates immediately.',
    },
    commonMistakes: [
      'One lump “40 hours” line with no daily detail when the client or payroll needs day-level proof.',
      'Mixing bill rates and pay rates on the same sheet without labeling which is which.',
      'Forgetting the period end date so sheets overlap pay cycles.',
      'Skipping supervisor approval on client-billable T&M jobs.',
    ],
    tips: [
      'Use the same job number as your construction estimate or work order.',
      'Export PDF for the worker file and keep a DOCX if payroll edits descriptions.',
    ],
    faq: [
      {
        question: 'How do you calculate a timesheet total?',
        answer:
          'Add the hours for each day, then multiply by the hourly rate—or sum each line’s hours × rate when rates differ. This generator shows both the hour total and the dollar total from your lines.',
      },
      {
        question: 'How do I create a weekly timesheet?',
        answer:
          'Set the period start and end (often Monday–Sunday), add one line per workday with hours and rate, note the job code, and have a supervisor approve before you export the PDF.',
      },
      {
        question: 'How should overtime appear on a timesheet?',
        answer:
          'When your policy uses a different OT rate, keep regular hours on their lines and add OT hours at the OT rate so the math stays auditable. This template does not invent OT multipliers for you.',
      },
      {
        question: 'Can contractors use this timesheet?',
        answer:
          'Yes. Freelancers and field crews can log hours by day, then copy billable lines onto a contractor invoice after approval. Keep the same job number across estimate, timesheet, and invoice.',
      },
      {
        question: 'Is this a substitute for Excel or Google Sheets?',
        answer:
          'It is a fill-online PDF/Word timesheet, not a spreadsheet workbook. If your payroll team lives in Excel or Sheets, export PDF for the signed copy and keep your spreadsheet for formulas they already trust.',
      },
      {
        question: 'Is a timesheet the same as an invoice?',
        answer:
          'No. A timesheet proves time; an invoice bills for it. Many contractors copy approved hours into /tools/contractor-invoice/ after the period closes.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: ['contractor-invoice', 'work-order'],
  publishedAt: '2026-11-13',
  updatedAt: '2026-12-06',
};

export const purchaseOrderTemplate: ToolDefinition = {
  slug: 'purchase-order-template',
  name: 'Purchase Order Template',
  shortName: 'Purchase Order',
  category: 'estimates-invoices',
  primaryKeyword: 'purchase order template',
  secondaryKeywords: [
    'purchase order form',
    'PO template free',
    'business purchase order PDF',
  ],
  title: 'Purchase Order Template (Free PDF & Word)',
  metaDescription:
    'Free purchase order template: PO number, vendor, ship-to address, line items, tax, and terms. Preview live and export PDF or Word—no signup.',
  h1: 'Free Purchase Order Template',
  answerFirst:
    'A purchase order (PO) tells a vendor what to supply: PO number, dates, bill-to and ship-to addresses, line items with quantities and rates, tax, and a total. Fill this template in your browser, preview the PO, and download PDF or DOCX without uploading data.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Purchase Order',
  toolVersion: '1.0',
  formulaNote:
    'Line amount = quantity × rate. Subtotal = sum of line amounts. Tax = subtotal × (tax rate ÷ 100). Total = subtotal + tax.',
  fields: [
    { id: 'companyName', label: 'Buyer company', type: 'text', required: true, section: 'Buyer' },
    { id: 'companyAddress', label: 'Bill-to address', type: 'textarea', rows: 2, section: 'Buyer' },
    { id: 'companyPhone', label: 'Phone', type: 'tel', section: 'Buyer' },
    { id: 'companyEmail', label: 'Email', type: 'email', section: 'Buyer' },
    { id: 'poNumber', label: 'PO number', type: 'text', required: true, section: 'Order' },
    { id: 'poDate', label: 'PO date', type: 'date', required: true, section: 'Order' },
    { id: 'neededBy', label: 'Need-by date', type: 'date', section: 'Order' },
    { id: 'vendorName', label: 'Vendor', type: 'text', required: true, section: 'Vendor' },
    { id: 'vendorAddress', label: 'Vendor address', type: 'textarea', rows: 2, section: 'Vendor' },
    { id: 'shipToName', label: 'Ship-to name', type: 'text', required: true, section: 'Ship-to' },
    { id: 'shipToAddress', label: 'Ship-to address', type: 'textarea', rows: 3, required: true, section: 'Ship-to' },
    { id: 'lineItems', label: 'Line items', type: 'lineItems', required: true, section: 'Items' },
    { id: 'taxRate', label: 'Tax rate (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, step: 0.01, section: 'Items' },
    { id: 'paymentInstructions', label: 'Payment / shipping terms', type: 'textarea', rows: 2, section: 'Terms' },
    { id: 'notes', label: 'Notes', type: 'textarea', rows: 2, section: 'Terms' },
  ],
  defaults: {
    companyName: 'Summit Build Co.',
    companyAddress: '120 Industrial Way\nDenver, CO 80216',
    companyPhone: '(303) 555-0142',
    companyEmail: 'purchasing@summitbuild.example',
    poNumber: 'PO-2026-441',
    poDate: '2026-11-13',
    neededBy: '2026-11-20',
    vendorName: 'Front Range Millwork Supply',
    vendorAddress: '400 Lumber Yard Rd, Aurora, CO 80011',
    shipToName: 'Summit Build Co. – Job CE-2026-014',
    shipToAddress: '88 Cedar Lane, Denver, CO 80220\nAttn: M. Ortiz / Crew A',
    lineItems: [
      { description: 'Soft-close cabinet hinges (pair)', quantity: 24, unit: 'ea', rate: 8.5 },
      { description: '3/4" plywood sheet (4x8)', quantity: 10, unit: 'ea', rate: 62 },
      { description: 'Delivery to job site', quantity: 1, unit: 'ls', rate: 95 },
    ],
    taxRate: 8.31,
    paymentInstructions: 'Net 30 from invoice. Reference PO-2026-441 on packing slip and invoice.',
    notes: 'Call superintendent 30 minutes before delivery. Forklift not on site—tailgate delivery OK.',
  },
  content: {
    howToUse: [
      'Enter buyer details, PO number, and date.',
      'Add vendor and ship-to addresses (they often differ from bill-to).',
      'List quantities, units, and rates; set tax if it applies.',
      'Export PDF/DOCX and send the PO to the vendor before goods ship.',
    ],
    whatToInclude: [
      {
        heading: 'Work order vs purchase order vs invoice',
        body: 'POs buy materials; work orders dispatch labor; invoices collect payment. See /guides/work-order-vs-purchase-order-vs-invoice/ before you mix the three on one PDF.',
      },
      {
        heading: 'Purchase order fields vendors need',
        body: 'A usable PO has a unique number, date, buyer bill-to, vendor name, ship-to address, line items with quantities and prices, tax treatment, and payment or shipping terms. Job-site ship-to lines should name the superintendent or receiving contact so trucks are not turned away.',
      },
      {
        heading: 'PO vs invoice vs work order',
        body: 'A purchase order is the buyer’s offer to buy; the vendor’s invoice bills for what shipped; a work order directs crews to perform labor. Earlier Docuklin research and the work-order guide treat those as three different documents—keep the PO number on the packing slip and the later invoice so receiving can three-way match.',
      },
      {
        heading: 'Totals and records',
        body: 'Line amount equals quantity × rate; tax usually applies to the taxable subtotal. Keep issued POs with receiving notes and vendor invoices. IRS small-business recordkeeping materials highlight invoices and related papers as support for purchases and expenses.',
      },
    ],
    workedExample: {
      heading: 'Worked example: millwork PO to a job site',
      body: 'PO-2026-441 orders 24 hinge pairs, 10 plywood sheets, and delivery to 88 Cedar Lane for kitchen remodel CE-2026-014. Subtotal is calculated from the lines, 8.31% tax is applied, and Net 30 terms reference the same PO number the vendor must print on the invoice.',
    },
    commonMistakes: [
      'Shipping to the office bill-to when materials must land on the job site.',
      'Reusing PO numbers across jobs.',
      'Omitting the need-by date on long-lead items.',
      'No instruction to put the PO number on the vendor invoice.',
    ],
    tips: [
      'Match PO numbers into your contractor invoice “PO / job #” field when billing owners for reimbursable materials.',
      'If quantities change after issue, send a revised PO or a short change note—do not silently alter receiving copies.',
    ],
    faq: [
      {
        question: 'What is a purchase order?',
        answer:
          'A purchase order is a buyer-issued document that authorizes a vendor to supply listed goods or services at stated quantities and prices, usually with bill-to and ship-to details.',
      },
      {
        question: 'Is a purchase order the same as a work order?',
        answer:
          'No. A PO buys materials or services from a vendor; a work order assigns labor tasks to a crew. Some shops reference both numbers on the same job file.',
      },
      {
        question: 'What should every purchase order include?',
        answer:
          'Unique PO number, date, buyer and vendor, ship-to address, line items with qty/price, tax if applicable, and payment or shipping terms—plus a note to reference the PO on invoices.',
      },
      {
        question: 'Do I need tax on a purchase order?',
        answer:
          'Follow your jurisdiction and whether the purchase is taxable. Many POs show an estimated tax rate; the vendor invoice may adjust based on actual tax rules.',
      },
      {
        question: 'Can I edit a purchase order after sending it?',
        answer:
          'Issue a revised PO with the same number and a revision note, or a new PO that supersedes the old one. Tell the vendor which document is active so receiving is not stuck with two totals.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: ['work-order', 'contractor-invoice', 'quote-estimate-generator'],
  publishedAt: '2026-11-13',
  updatedAt: '2026-11-22',
};

export const changeOrderTemplate: ToolDefinition = {
  slug: 'change-order-template',
  name: 'Change Order Template',
  shortName: 'Change Order',
  category: 'estimates-invoices',
  primaryKeyword: 'change order template',
  secondaryKeywords: [
    'construction change order template',
    'change order form',
    'contract change order PDF',
  ],
  title: 'Change Order Template (Free PDF & Word)',
  metaDescription:
    'Document a construction change order: original contract, scope change, cost and schedule impact and signatures. Free PDF/Word.',
  h1: 'Free Change Order Template',
  answerFirst:
    'A change order records a written change to an existing contract or estimate: the original reference, what is changing, the cost impact, any schedule impact, and signatures from both parties. Fill this template, preview it, and export PDF or DOCX before the extra work starts.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Change Order',
  toolVersion: '1.0',
  formulaNote:
    'Optional line items use quantity × rate. Cost impact fields should match the sum of added (or credited) lines when you price the change that way.',
  fields: [
    { id: 'companyName', label: 'Contractor / company', type: 'text', required: true, section: 'Parties' },
    { id: 'companyAddress', label: 'Company address', type: 'textarea', rows: 2, section: 'Parties' },
    { id: 'clientName', label: 'Client / owner', type: 'text', required: true, section: 'Parties' },
    { id: 'clientAddress', label: 'Project address', type: 'textarea', rows: 2, section: 'Parties' },
    { id: 'coNumber', label: 'Change order #', type: 'text', required: true, section: 'Reference' },
    { id: 'coDate', label: 'Change order date', type: 'date', required: true, section: 'Reference' },
    { id: 'originalContractRef', label: 'Original contract / estimate #', type: 'text', required: true, section: 'Reference' },
    { id: 'originalContractDate', label: 'Original contract date', type: 'date', section: 'Reference' },
    { id: 'projectName', label: 'Project name', type: 'text', required: true, section: 'Change' },
    { id: 'changeDescription', label: 'Description of change', type: 'textarea', rows: 4, required: true, section: 'Change' },
    { id: 'reason', label: 'Reason / discovery', type: 'textarea', rows: 2, section: 'Change' },
    { id: 'originalAmount', label: 'Original contract amount', type: 'currency', inputMode: 'decimal', required: true, section: 'Impact' },
    { id: 'priorChangeOrdersTotal', label: 'Prior change orders total', type: 'currency', inputMode: 'decimal', section: 'Impact' },
    { id: 'costImpact', label: 'Cost impact (+/−)', type: 'currency', inputMode: 'decimal', required: true, section: 'Impact' },
    { id: 'scheduleDays', label: 'Schedule impact (days)', type: 'number', inputMode: 'numeric', section: 'Impact' },
    { id: 'revisedTotal', label: 'Revised contract total', type: 'currency', inputMode: 'decimal', section: 'Impact' },
    { id: 'lineItems', label: 'Price breakdown (optional)', type: 'lineItems', section: 'Impact' },
    { id: 'notes', label: 'Notes / exclusions', type: 'textarea', rows: 2, section: 'Impact' },
    { id: 'contractorSigner', label: 'Contractor signer name', type: 'text', section: 'Signatures' },
    { id: 'clientSigner', label: 'Client signer name', type: 'text', section: 'Signatures' },
  ],
  defaults: {
    companyName: 'Summit Build Co.',
    companyAddress: '120 Industrial Way\nDenver, CO 80216',
    clientName: 'Jordan Lee',
    clientAddress: '88 Cedar Lane, Denver, CO 80220',
    coNumber: 'CO-03',
    coDate: '2026-11-13',
    originalContractRef: 'CE-2026-014 / Contract 2026-10-19',
    originalContractDate: '2026-10-19',
    projectName: 'Kitchen remodel – cabinets & flooring',
    changeDescription:
      'Replace damaged subfloor in the pantry (approx. 32 sq ft) discovered after vinyl removal; install matching LVP; haul debris. Work was not in the original scope exclusions for unknown substrate conditions beyond the $400 allowance.',
    reason: 'Concealed water damage under existing vinyl; photo log attached to job file.',
    originalAmount: 12400,
    priorChangeOrdersTotal: 2150,
    costImpact: 980,
    scheduleDays: 2,
    revisedTotal: 0,
    lineItems: [
      { description: 'Subfloor repair labor', quantity: 6, unit: 'hr', rate: 75 },
      { description: 'Plywood & fasteners', quantity: 1, unit: 'ls', rate: 180 },
      { description: 'LVP materials (pantry)', quantity: 32, unit: 'sq ft', rate: 3.25 },
      { description: 'Haul-off & disposal', quantity: 1, unit: 'ls', rate: 120 },
    ],
    notes: 'Allowance of $400 on original estimate is exhausted; this CO is additive. No plumbing changes included.',
    contractorSigner: 'A. Nguyen, Summit Build Co.',
    clientSigner: 'Jordan Lee',
  },
  content: {
    howToUse: [
      'Reference the original estimate or contract number and project name.',
      'Describe the change and why it appeared (discovery, owner request, code).',
      'Enter cost impact, schedule days, and optional priced line items.',
      'Export PDF/DOCX and collect contractor and client signatures before starting the extra work.',
    ],
    whatToInclude: [
      {
        heading: 'Why change orders sit next to construction estimates',
        body: 'Estimates and contracts describe the work you priced. When conditions differ—rot, owner upgrades, or code corrections—a change order documents the new scope, money, and time so the job file stays aligned. Link CO numbers back to the construction estimate and later contractor invoices.',
      },
      {
        heading: 'Cost, time, and signatures',
        body: 'State the dollar impact as a positive add or a credit, the calendar days added to substantial completion, and whether a prior allowance is exhausted. Signature lines for contractor and client (or owner’s rep) show authorization before crews order materials. Optional line items make the cost impact auditable.',
      },
      {
        heading: 'Change order vs work order',
        body: 'A change order amends the commercial deal; a work order tells the crew what to do on site. Issue the signed change order first when price or time shifts, then update the work order tasks. Autocomplete noise often mixes “change order” with software UI phrases—this template is the construction document, not an Outlook or QuickBooks menu label.',
      },
    ],
    workedExample: {
      heading: 'Worked example: pantry subfloor change order',
      body: 'CO-03 adds $980 and two schedule days after vinyl removal revealed damaged pantry subfloor on kitchen remodel CE-2026-014. Labor, plywood, LVP, and haul-off lines support the cost impact, and both parties sign before repair starts. The original $400 substrate allowance is noted as exhausted.',
    },
    commonMistakes: [
      'Starting extra work on a verbal OK with no signed CO.',
      'Omitting schedule impact when material lead times slip.',
      'Forgetting to reference the original estimate or contract number.',
      'Cost impact that does not match the priced breakdown lines.',
    ],
    tips: [
      'Photo the condition before covering it up; note the photo log in the reason field.',
      'After signature, update the next progress invoice to include the CO number.',
      'If the change needs money before materials ship, bill that portion on /tools/deposit-invoice-template/.',
    ],
    faq: [
      {
        question: 'What is a construction change order?',
        answer:
          'It is a written amendment to an existing construction contract or accepted estimate that describes new or changed work, the price adjustment, and any change to the schedule, with authorization signatures.',
      },
      {
        question: 'How do I write a change order?',
        answer:
          'Reference the original contract or estimate, describe the change and why it appeared, enter cost and schedule impact, add priced lines if helpful, then collect contractor and client signatures before the extra work starts.',
      },
      {
        question: 'Is a change order legally binding?',
        answer:
          'A signed change order can amend the deal when it meets your jurisdiction’s contract rules, but enforceability depends on local law and the facts. This template is general information, not legal advice.',
      },
      {
        question: 'Who pays for a change order?',
        answer:
          'Usually the party that requested the change, or the owner when concealed conditions exceed a stated allowance—follow the original contract. Spell out the dollar impact and who authorizes payment on the CO itself.',
      },
      {
        question: 'Is a change order the same as a work order?',
        answer:
          'No. Change orders amend price and scope on the contract; work orders direct field labor. Many jobs need both: a signed CO, then an updated work order for the crew.',
      },
      {
        question: 'Do both parties need to sign?',
        answer:
          'Yes whenever you expect the change to be enforceable as part of the deal. Unsigned “field tickets” often turn into payment disputes at the end of the job.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'quote-estimate-generator',
    'construction-estimate-template',
    'contractor-invoice',
    'deposit-invoice-template',
    'progress-invoice',
    'work-order',
    'lien-waiver-generator',
    'scope-of-work-template',
  ],
  publishedAt: '2026-11-13',
  updatedAt: '2026-12-18',
};

export const progressInvoice: ToolDefinition = {
  slug: 'progress-invoice',
  name: 'Progress Invoice Generator',
  shortName: 'Progress Invoice',
  category: 'estimates-invoices',
  primaryKeyword: 'progress invoice',
  secondaryKeywords: [
    'progress billing invoice',
    'progress invoice template',
    'retainage invoice',
    'construction progress invoice',
  ],
  title: 'Progress Invoice Generator: % Complete Billing',
  metaDescription:
    'Bill a contract in stages: contract value, % or $ complete, prior billings, retainage and balance due. Free PDF and Word.',
  h1: 'Free Progress Invoice Generator',
  answerFirst:
    'A progress invoice bills one contract draw: contract value, work done this period (percent or dollars), previously billed, retainage, amount due now, and balance to finish. Fill the fields, preview the schedule, and export PDF or DOCX—nothing leaves your browser.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Progress Invoice',
  toolVersion: '1.0',
  formulaNote:
    'Work this period = percent of contract (contract value × percent ÷ 100) or the dollar amount you enter. Retainage this period = work this period × (retainage % ÷ 100). Amount due = work this period − retainage. Balance to finish = contract value − (previously billed + work this period). Previously billed is prior gross work billed, not retainage held.',
  fields: [
    { id: 'companyName', label: 'Company name', type: 'text', required: true, section: 'Your business' },
    { id: 'companyAddress', label: 'Company address', type: 'textarea', rows: 2, section: 'Your business' },
    { id: 'companyPhone', label: 'Phone', type: 'tel', section: 'Your business' },
    { id: 'companyEmail', label: 'Email', type: 'email', section: 'Your business' },
    { id: 'invoiceNumber', label: 'Invoice / application #', type: 'text', required: true, section: 'Invoice' },
    { id: 'invoiceDate', label: 'Invoice date', type: 'date', required: true, section: 'Invoice' },
    { id: 'dueDate', label: 'Due date', type: 'date', required: true, section: 'Invoice' },
    { id: 'periodStart', label: 'Period start', type: 'date', section: 'Invoice' },
    { id: 'periodEnd', label: 'Period end', type: 'date', section: 'Invoice' },
    { id: 'poNumber', label: 'Contract / job #', type: 'text', required: true, section: 'Invoice' },
    { id: 'clientName', label: 'Bill to', type: 'text', required: true, section: 'Client' },
    { id: 'clientAddress', label: 'Client / job address', type: 'textarea', rows: 2, section: 'Client' },
    { id: 'projectName', label: 'Project name', type: 'text', section: 'Client' },
    {
      id: 'contractValue',
      label: 'Contract value',
      type: 'currency',
      inputMode: 'decimal',
      min: 0,
      required: true,
      section: 'Progress billing',
      help: 'Original (or revised) contract sum you are billing against.',
    },
    {
      id: 'completeMode',
      label: 'Complete this period as',
      type: 'select',
      required: true,
      section: 'Progress billing',
      options: [
        { value: 'percent', label: 'Percent of contract' },
        { value: 'amount', label: 'Dollar amount' },
      ],
    },
    {
      id: 'percentComplete',
      label: 'Percent complete this period',
      type: 'number',
      inputMode: 'decimal',
      min: 0,
      max: 100,
      step: 0.01,
      section: 'Progress billing',
      help: 'Used when mode is percent. Example: 25 means 25% of the contract value this draw.',
    },
    {
      id: 'amountComplete',
      label: 'Amount complete this period',
      type: 'currency',
      inputMode: 'decimal',
      min: 0,
      section: 'Progress billing',
      help: 'Used when mode is dollar amount. Enter the gross work for this period before retainage.',
    },
    {
      id: 'previouslyBilled',
      label: 'Previously billed',
      type: 'currency',
      inputMode: 'decimal',
      min: 0,
      required: true,
      section: 'Progress billing',
      help: 'Gross work billed on prior progress invoices (before this period).',
    },
    {
      id: 'retainagePercent',
      label: 'Retainage (%)',
      type: 'number',
      inputMode: 'decimal',
      min: 0,
      max: 100,
      step: 0.01,
      section: 'Progress billing',
      help: 'Percent withheld from this period’s work. Use 0 if your contract has no retainage.',
    },
    {
      id: 'workDescription',
      label: 'Work completed this period',
      type: 'textarea',
      rows: 3,
      section: 'Progress billing',
      help: 'Short note for the owner or GC (phase, rooms, or schedule-of-values lines).',
    },
    { id: 'paymentInstructions', label: 'Payment instructions', type: 'textarea', rows: 3, section: 'Payment' },
    { id: 'notes', label: 'Notes', type: 'textarea', rows: 2, section: 'Payment' },
  ],
  defaults: {
    companyName: 'Summit Build Co.',
    companyAddress: '120 Industrial Way\nDenver, CO 80216',
    companyPhone: '(303) 555-0142',
    companyEmail: 'billing@summitbuild.example',
    invoiceNumber: 'INV-2026-091 / App 2',
    invoiceDate: '2026-11-19',
    dueDate: '2026-12-03',
    periodStart: '2026-11-01',
    periodEnd: '2026-11-19',
    poNumber: 'CE-2026-014',
    clientName: 'Jordan Lee',
    clientAddress: '88 Cedar Lane, Denver, CO 80220',
    projectName: 'Kitchen remodel – cabinets & flooring',
    contractValue: 42000,
    completeMode: 'percent',
    percentComplete: 25,
    amountComplete: 0,
    previouslyBilled: 12600,
    retainagePercent: 10,
    workDescription:
      'Cabinet boxes set and secured; countertop template complete; flooring delivered and staged. Matches schedule-of-values lines for cabinetry labor and flooring materials for this draw.',
    paymentInstructions: 'ACH to Summit Build Co. or check payable to Summit Build Co. Net 14. Reference INV-2026-091.',
    notes: 'Retainage held per contract §4. Release of retainage billed on substantial completion.',
  },
  content: {
    howToUse: [
      'Enter contractor and client details, invoice number, and the contract or job reference.',
      'Set the contract value, choose percent or dollar complete for this period, and enter previously billed plus retainage %.',
      'Add a short work description and payment instructions.',
      'Preview amount due and balance to finish, then export PDF/DOCX or print.',
    ],
    whatToInclude: [
      {
        heading: 'What a progress invoice has to show',
        body: 'Owners and GCs expect the contract sum, what you are billing this period, what you already billed, retainage held, and what is still left on the job. Put the contract or estimate number on every draw so accounts payable can match applications. If you switched modes mid-job (percent one month, lump amount the next), say so in the work description so nobody re-runs the wrong math.',
      },
      {
        heading: 'Retainage vs balance to finish',
        body: 'Retainage is money earned but held back until a later release date in the contract. Balance to finish is the unpaid contract work still ahead—not the same as retainage sitting in escrow. This generator subtracts retainage from the current period only; track cumulative retainage in your ledger if the contract requires a running total.',
      },
      {
        heading: 'When to use this vs a line-item contractor invoice',
        body: 'Use progress billing when the deal is a fixed contract with draws. Use the regular contractor invoice when you are billing open line items, T&M extras, or a one-off deposit without a percent-complete schedule. Price the job first with /tools/quote-estimate-generator/ (or /tools/construction-estimate-template/ for remodel allowances) so the contract value on this draw matches what the client accepted. After a signed change order raises the contract sum, update the contract value here before the next draw.',
      },
    ],
    workedExample: {
      heading: 'Worked example: kitchen remodel App 2',
      body: 'Contract value $42,000. Previously billed $12,600. This period is 25% of the contract ($10,500). At 10% retainage, $1,050 is held and $9,450 is due. Total completed to date is $23,100, so balance to finish is $18,900. Rebuild the same numbers in the form defaults, then change the percent and watch amount due move.',
    },
    commonMistakes: [
      'Billing percent of the original contract after a change order raised the sum—update contract value first.',
      'Treating previously billed as net-of-retainage when your earlier invoices showed gross work.',
      'Leaving retainage at zero when the signed contract still holds 5–10%.',
      'Sending a progress draw that does not name the period or the work completed.',
    ],
    tips: [
      'Keep application numbers sequential (App 1, App 2) even if invoice prefixes differ.',
      'Mirror the same party names and job address you used on the estimate and change orders.',
      'When the draw clears, mark the invoice paid and keep a payment receipt in the job file.',
      'For open line-item billing without percent complete, use /tools/contractor-invoice/ instead.',
      'Kickoff deposits before App 1 belong on /tools/deposit-invoice-template/, not as a fake percent-complete draw.',
      'A simple deposit-then-balance job with no retainage draws belongs on /tools/final-invoice-after-deposit/ after the hold clears.',
    ],
    faq: [
      {
        question: 'What is a progress invoice?',
        answer:
          'It is a payment application against a fixed contract that shows contract value, work completed this period, prior billings, retainage, amount due now, and balance left to finish.',
      },
      {
        question: 'How does percent-complete billing work?',
        answer:
          'You bill a percent of the contract value for this period (or a dollar amount for a phase). Previously billed plus this period should not exceed the contract sum. Pick percent or dollar mode per invoice and stick to it on that PDF.',
      },
      {
        question: 'What is retainage on a progress invoice?',
        answer:
          'Retainage is money earned but held back until a later release date in the contract. Amount due equals work this period minus retainage for this period. Track cumulative retainage in your ledger if the contract requires a running total.',
      },
      {
        question: 'How is a progress invoice different from a regular invoice?',
        answer:
          'A regular contractor invoice is built for open line items, tax, and deposits. A progress invoice is built for contract draws with percent complete, prior billings, retainage, and balance to finish. See /tools/contractor-invoice/ for line-item billing.',
      },
      {
        question: 'What is a schedule of values?',
        answer:
          'A schedule of values breaks the contract into priced phases or line items so each draw can cite what percent of each phase is complete. Put a short note in the work-description field that matches those lines.',
      },
      {
        question: 'Can I download a progress invoice PDF?',
        answer:
          'Yes. Preview updates as you edit, then export PDF or Word. Entries stay on your device; nothing is uploaded to our servers.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'quote-estimate-generator',
    'contractor-invoice',
    'deposit-invoice-template',
    'invoice-late-fee-calculator',
    'change-order-template',
    'lien-waiver-generator',
    'construction-estimate-template',
  ],
  publishedAt: '2026-11-19',
  updatedAt: '2026-12-28',
};

export const depositInvoiceTemplate: ToolDefinition = {
  slug: 'deposit-invoice-template',
  name: 'Deposit Invoice Template',
  shortName: 'Deposit Invoice',
  category: 'estimates-invoices',
  primaryKeyword: 'deposit invoice template',
  secondaryKeywords: [
    'deposit invoice',
    'down payment invoice',
    'proforma invoice template',
    'how to invoice for a deposit',
  ],
  title: 'Deposit Invoice: Free 50% & Proforma PDF',
  metaDescription:
    'Make a deposit invoice showing the full total, deposit due now and balance due later. Includes a final-invoice example. Free PDF/Word, no signup.',
  h1: 'Free Deposit Invoice Template (50% & Proforma)',
  answerFirst:
    'Build a deposit or proforma invoice that shows the full job total, the deposit due now (often 30–50%), the balance due later, refund terms, and a validity date. Preview live and export PDF or DOCX—nothing is uploaded. For the balance after the deposit clears, use the final invoice after deposit tool.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Deposit Invoice',
  toolVersion: '1.0',
  formulaNote:
    'Tax = full job total × (tax rate ÷ 100). Grand total = job total + tax. Deposit due now = percent of grand total, or the fixed amount you enter. Remaining balance = grand total − deposit due. Proforma mode adds “This is not a tax invoice” and keeps the valid-until date on the PDF.',
  fields: [
    {
      id: 'docType',
      label: 'Document type',
      type: 'select',
      required: true,
      section: 'Document',
      options: [
        { value: 'Deposit invoice', label: 'Deposit invoice' },
        { value: 'Proforma invoice', label: 'Proforma invoice' },
      ],
    },
    { id: 'companyName', label: 'Company name', type: 'text', required: true, section: 'Your business' },
    { id: 'companyAddress', label: 'Company address', type: 'textarea', rows: 2, section: 'Your business' },
    { id: 'companyPhone', label: 'Phone', type: 'tel', section: 'Your business' },
    { id: 'companyEmail', label: 'Email', type: 'email', section: 'Your business' },
    { id: 'docNumber', label: 'Invoice / proforma #', type: 'text', required: true, section: 'Document' },
    { id: 'issueDate', label: 'Issue date', type: 'date', required: true, section: 'Document' },
    {
      id: 'validUntil',
      label: 'Valid until',
      type: 'date',
      required: true,
      section: 'Document',
      help: 'Especially important for proforma PDFs so the client knows when the ask expires.',
    },
    { id: 'jobReference', label: 'Job / estimate #', type: 'text', section: 'Document' },
    { id: 'clientName', label: 'Bill to', type: 'text', required: true, section: 'Client' },
    { id: 'clientAddress', label: 'Client address', type: 'textarea', rows: 2, section: 'Client' },
    {
      id: 'projectDescription',
      label: 'Project description',
      type: 'textarea',
      rows: 3,
      required: true,
      section: 'Project',
    },
    {
      id: 'jobTotal',
      label: 'Full job total',
      type: 'currency',
      inputMode: 'decimal',
      min: 0,
      required: true,
      section: 'Deposit math',
      help: 'Pre-tax contract or accepted estimate total you are collecting against.',
    },
    {
      id: 'depositMode',
      label: 'Deposit as',
      type: 'select',
      required: true,
      section: 'Deposit math',
      options: [
        { value: 'percent', label: 'Percent of grand total' },
        { value: 'fixed', label: 'Fixed amount' },
      ],
    },
    {
      id: 'depositPercent',
      label: 'Deposit (%)',
      type: 'number',
      inputMode: 'decimal',
      min: 0,
      max: 100,
      step: 0.01,
      section: 'Deposit math',
      help: 'Used when mode is percent. Example: 30 means 30% of the grand total (job + tax).',
    },
    {
      id: 'depositAmount',
      label: 'Deposit amount',
      type: 'currency',
      inputMode: 'decimal',
      min: 0,
      section: 'Deposit math',
      help: 'Used when mode is fixed amount.',
    },
    {
      id: 'taxRate',
      label: 'Tax rate (%)',
      type: 'number',
      inputMode: 'decimal',
      min: 0,
      max: 100,
      step: 0.01,
      section: 'Deposit math',
    },
    {
      id: 'depositSecures',
      label: 'What the deposit secures',
      type: 'textarea',
      rows: 2,
      section: 'Terms',
      help: 'Example: calendar hold, materials order, or start of fabrication.',
    },
    {
      id: 'refundTerms',
      label: 'Refund terms',
      type: 'select',
      required: true,
      section: 'Terms',
      options: [
        { value: 'Non-refundable once paid', label: 'Non-refundable once paid' },
        {
          value: 'Refundable if cancelled 14+ days before start',
          label: 'Refundable if cancelled 14+ days before start',
        },
        {
          value: 'Credited in full toward the final invoice',
          label: 'Credited in full toward the final invoice',
        },
        {
          value: 'Partial refund per written agreement',
          label: 'Partial refund per written agreement',
        },
        { value: 'As stated in the signed contract', label: 'As stated in the signed contract' },
      ],
    },
    {
      id: 'balanceDueTrigger',
      label: 'Balance due trigger',
      type: 'select',
      required: true,
      section: 'Terms',
      options: [
        { value: 'Due on substantial completion', label: 'Due on substantial completion' },
        { value: 'Due on delivery / install day', label: 'Due on delivery / install day' },
        { value: 'Net 15 after final invoice', label: 'Net 15 after final invoice' },
        { value: 'Net 30 after final invoice', label: 'Net 30 after final invoice' },
        { value: 'Per written payment schedule', label: 'Per written payment schedule' },
      ],
    },
    {
      id: 'paymentInstructions',
      label: 'Payment details',
      type: 'textarea',
      rows: 3,
      required: true,
      section: 'Payment',
    },
    { id: 'notes', label: 'Notes', type: 'textarea', rows: 2, section: 'Payment' },
  ],
  defaults: {
    docType: 'Deposit invoice',
    companyName: 'Summit Build Co.',
    companyAddress: '120 Industrial Way\nDenver, CO 80216',
    companyPhone: '(303) 555-0142',
    companyEmail: 'billing@summitbuild.example',
    docNumber: 'DEP-2026-014',
    issueDate: '2026-12-09',
    validUntil: '2026-12-23',
    jobReference: 'CE-2026-014',
    clientName: 'Jordan Lee',
    clientAddress: '88 Cedar Lane, Denver, CO 80220',
    projectDescription:
      'Kitchen remodel deposit against accepted estimate CE-2026-014: cabinets, LVP flooring, and related labor. Excludes plumbing and electrical.',
    jobTotal: 12500,
    depositMode: 'percent',
    depositPercent: 50,
    depositAmount: 0,
    taxRate: 8.31,
    depositSecures:
      'Holds the start week on the calendar and covers cabinet order lead time before fabrication.',
    refundTerms: 'Credited in full toward the final invoice',
    balanceDueTrigger: 'Due on substantial completion',
    paymentInstructions:
      'ACH to Summit Build Co. or check payable to Summit Build Co. Reference DEP-2026-014. Deposit due on receipt.',
    notes: 'Sample figures only. Confirm tax treatment with your accountant.',
  },
  content: {
    howToUse: [
      'Choose Deposit invoice or Proforma invoice, then fill your company and client details.',
      'Enter the invoice number, issue date, valid-until date, and a short project description.',
      'Set the full job total, deposit as a percent (try 50%) or fixed amount, and tax rate if you collect tax.',
      'Add what the deposit secures, refund terms, when the balance is due, and payment details—then export PDF/DOCX.',
    ],
    whatToInclude: [
      {
        heading: 'Show the full total, deposit due now, and balance due later',
        body: 'A deposit invoice (or 50% deposit invoice) should never hide the math. Put three numbers on the same page: (1) the full job total before or after tax, (2) the deposit due now—percent or fixed amount—and (3) the remaining balance due later with a plain-English trigger (substantial completion, delivery day, Net 15). Clients and banks wire deposits faster when those three lines sit together.\n\nSwitch Document type to Proforma invoice when you need a booking preview that is not yet a tax invoice. After the deposit clears and work finishes, bill the remainder on /tools/final-invoice-after-deposit/ (or open line items on /tools/contractor-invoice/).',
      },
      {
        heading: 'Deposit invoice vs proforma vs final invoice',
        body: 'A deposit invoice asks for money before (or as) work starts and should show the full job total, deposit due now, and remaining balance. A proforma invoice is a preview of those figures—useful for booking or customs—and this tool stamps “This is not a tax invoice” when you pick Proforma. A final invoice after deposit credits the amount already paid and asks only for the balance. Progress draws with retainage belong on /tools/progress-invoice/.',
      },
      {
        heading: 'Worked final-invoice example (after a 50% deposit)',
        body: 'Illustrative only: accepted job grand total $10,000. Deposit invoice took 50% ($5,000) to hold the calendar. On completion day the final invoice lists job total $10,000, less deposit paid $5,000, balance due $5,000—same party names and job reference as the deposit PDF. Rebuild the deposit half here, then open /tools/final-invoice-after-deposit/ for the credit/balance half so AP sees a clean trail.',
      },
      {
        heading: 'What belongs on a deposit ask',
        body: 'Name both parties, a unique number, the accepted estimate or contract reference, what the deposit buys (calendar hold, materials, fabrication), refund rules in plain English, and when the balance is due. Put ACH or check instructions on the same page so AP does not hunt through email threads.',
      },
      {
        heading: 'Deposit caps and local rules',
        body: 'Deposit limits vary by trade and jurisdiction. For California home improvement contracts, Business & Professions Code §7159.5 caps a downpayment at the lesser of $1,000 or 10% of the contract amount (bond exemptions and other paragraphs apply—read the statute). A “50% deposit” pattern used in some creative trades may be illegal for certain home-improvement jobs—check your licensing board before you collect. This page is not legal or tax advice.',
      },
    ],
    workedExample: {
      heading: 'Sample: 50% deposit, then final invoice for the balance',
      body: 'Sample DEP-2026-014 bills against a $12,500 pre-tax kitchen remodel (estimate CE-2026-014). Tax at 8.31% brings the grand total to $13,538.75. A 50% deposit is $6,769.38 due now; $6,769.37 remains until substantial completion. The PDF says the deposit holds the start week and cabinet order, credits in full toward the final invoice, and lists ACH instructions.\n\nWhen the job finishes, open /tools/final-invoice-after-deposit/, credit the $6,769.38 already paid, and bill the remaining balance with the same job reference. Rebuild the deposit half here first (switch deposit % to 50 in the form); use Proforma mode only when you need a “not a tax invoice” preview.',
    },
    commonMistakes: [
      'Sending a deposit PDF that never states the full job total, so the client cannot see what the percent applies to.',
      'Calling a proforma a tax invoice when local rules require a separate tax invoice later.',
      'Skipping refund language—clients assume deposits are always refundable.',
      'Collecting a home-improvement downpayment that exceeds a statutory cap in your state.',
    ],
    tips: [
      'Match party names and the job address to the accepted estimate so AP can connect the paper trail.',
      'Price the job first with /tools/quote-estimate-generator/ or /tools/construction-estimate-template/, then bill the deposit here.',
      'After the deposit clears, mark payment in your ledger and keep a receipt note with the same document number.',
      'Mid-job draws with retainage belong on /tools/progress-invoice/; open line items belong on /tools/contractor-invoice/.',
      'California home-improvement downpayments: lesser of $1,000 or 10% under B&P Code §7159.5—confirm the current statute text before you collect.',
    ],
    faq: [
      {
        question: 'Do I need to invoice for a deposit?',
        answer:
          'Yes if you want a clear paper trail. A deposit invoice (or a clearly labeled deposit line on a contractor invoice) shows what was agreed, what is due now, and what remains. Clients and banks often ask for that PDF before they wire funds.',
      },
      {
        question: 'Is a deposit refundable?',
        answer:
          'Only if your written terms say so. Put the rule on the PDF—non-refundable, credited toward the final invoice, or refundable when cancelled by a stated date. Local consumer and contractor rules can override informal email promises; this is not legal advice.',
      },
      {
        question: 'What is a proforma invoice?',
        answer:
          'A proforma is a priced preview used for booking, approval, or planning—not a final tax invoice in many places. Switch Document type to Proforma invoice here to show “This is not a tax invoice” plus a valid-until date.',
      },
      {
        question: 'How do I invoice for a down payment?',
        answer:
          'Show the full job total, tax if you collect it, the deposit as a percent or fixed amount, remaining balance, what the money secures, and how to pay. Export PDF/DOCX from this page, or add a deposit line on /tools/contractor-invoice/ after work is underway.',
      },
      {
        question: 'Are there legal caps on contractor deposits?',
        answer:
          'Sometimes. California home improvement contracts under B&P Code §7159.5 limit a downpayment to the lesser of $1,000 or 10% of the contract amount (with bond-related exceptions in the statute). Other states and trades differ—check your licensing board. Caps are not inventable “industry norms.”',
      },
      {
        question: 'Can I download a deposit invoice PDF for free?',
        answer:
          'Yes. Fill the fields, preview live, and export PDF or Word with no signup and no watermark. Entries stay in your browser.',
      },
    ],
    sources: depositInvoiceSources,
  },
  relatedSlugs: [
    'final-invoice-after-deposit',
    'contractor-invoice',
    'progress-invoice',
    'quote-estimate-generator',
    'construction-estimate-template',
    'catering-quote',
    'invoice-late-fee-calculator',
  ],
  publishedAt: '2026-12-09',
  updatedAt: '2026-12-18',
};

export const invoiceLateFeeCalculator: ToolDefinition = {
  slug: 'invoice-late-fee-calculator',
  name: 'Invoice Late Fee Calculator',
  shortName: 'Late Fee Calculator',
  category: 'estimates-invoices',
  primaryKeyword: 'invoice late fee calculator',
  secondaryKeywords: [
    'late fee calculator invoice',
    'invoice overdue fee',
    'late payment fee calculator',
    'invoice interest calculator',
  ],
  title: 'Invoice Late Fee Calculator: Interest & Penalty',
  metaDescription:
    'Calculate a late fee from invoice amount, due date and rate (flat or % per month). Copy the wording for your invoice terms.',
  h1: 'Invoice Late Fee Calculator',
  answerFirst:
    'Enter the unpaid amount, due date, payment date (or today), fee type, and optional grace days. Get days late, the fee, the new total, and copy-ready reminder wording. Caps vary by state and country—this is math, not legal advice.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Late Fee Calculation',
  toolVersion: '1.0',
  formulaNote:
    'Days past due = calendar days from due date to payment date. Chargeable days = max(0, days past due − grace). Flat fee applies once when chargeable days > 0. Monthly % = amount × (rate ÷ 100) × (chargeable days ÷ 30). Annual daily = amount × (annual % ÷ 100 ÷ 365) × chargeable days. Results round to cents.',
  fields: [
    { id: 'companyName', label: 'Your business name', type: 'text', section: 'Parties' },
    { id: 'clientName', label: 'Client name', type: 'text', section: 'Parties' },
    { id: 'invoiceNumber', label: 'Invoice #', type: 'text', section: 'Invoice' },
    {
      id: 'invoiceAmount',
      label: 'Invoice amount due',
      type: 'currency',
      inputMode: 'decimal',
      required: true,
      min: 0,
      section: 'Invoice',
      help: 'Unpaid balance before any late fee.',
    },
    {
      id: 'invoiceDueDate',
      label: 'Due date',
      type: 'date',
      required: true,
      section: 'Invoice',
    },
    {
      id: 'paymentDate',
      label: 'Payment date (or today)',
      type: 'date',
      required: true,
      section: 'Invoice',
      help: 'Use today’s date to see what is owed if they paid right now.',
    },
    {
      id: 'gracePeriodDays',
      label: 'Grace period (days)',
      type: 'number',
      inputMode: 'numeric',
      min: 0,
      max: 365,
      step: 1,
      section: 'Fee terms',
      help: 'Days after the due date before a fee starts. 0 means fees start the day after due.',
    },
    {
      id: 'feeType',
      label: 'Fee type',
      type: 'select',
      required: true,
      section: 'Fee terms',
      options: [
        { value: 'flat', label: 'Flat fee' },
        { value: 'monthly_percent', label: '% per month (prorated)' },
        { value: 'annual_daily', label: 'Annual rate → daily' },
      ],
    },
    {
      id: 'flatFeeAmount',
      label: 'Flat fee amount',
      type: 'currency',
      inputMode: 'decimal',
      min: 0,
      section: 'Fee terms',
      help: 'Used when fee type is Flat fee.',
    },
    {
      id: 'monthlyPercent',
      label: 'Monthly rate (%)',
      type: 'number',
      inputMode: 'decimal',
      min: 0,
      max: 100,
      step: 0.01,
      section: 'Fee terms',
      help: 'Used when fee type is % per month. Prorated by chargeable days ÷ 30.',
    },
    {
      id: 'annualPercent',
      label: 'Annual rate (%)',
      type: 'number',
      inputMode: 'decimal',
      min: 0,
      max: 100,
      step: 0.01,
      section: 'Fee terms',
      help: 'Used when fee type is Annual rate → daily (÷ 365 × chargeable days).',
    },
    {
      id: 'notes',
      label: 'Internal notes',
      type: 'textarea',
      rows: 2,
      section: 'Notes',
      help: 'Optional—stays on the exported summary for your file.',
    },
  ],
  defaults: {
    companyName: 'Summit Build Co.',
    clientName: 'Jordan Lee',
    invoiceNumber: 'INV-2026-088',
    invoiceAmount: 4250,
    invoiceDueDate: '2026-10-01',
    paymentDate: '2026-11-13',
    gracePeriodDays: 5,
    feeType: 'monthly_percent',
    flatFeeAmount: 50,
    monthlyPercent: 1.5,
    annualPercent: 18,
    notes: 'Sample only—confirm the fee matches the signed terms before you bill it.',
  },
  content: {
    howToUse: [
      'Enter the unpaid invoice amount, due date, and payment date (or today’s date).',
      'Set any grace period your contract allows, then pick flat fee, monthly %, or annual→daily.',
      'Fill the matching rate or flat amount; leave unused rate fields alone.',
      'Copy the suggested late-fee line or reminder from the preview, or export PDF/DOCX for your file.',
    ],
    whatToInclude: [
      {
        heading: 'Invoice payment terms',
        body: 'Late fees only stick when the invoice already states due dates and grace periods. Pair this calculator with /guides/invoice-payment-terms/ before you send the PDF.',
      },
      {
        heading: 'What this calculator outputs',
        body: 'You get calendar days past due, chargeable days after grace, the fee in dollars, and the new total (original amount + fee). The preview also drafts a one-line late-fee charge and a short payment reminder you can paste into email or onto a revised invoice from /tools/contractor-invoice/ or /tools/cleaning-service-invoice/.',
      },
      {
        heading: 'Pick a fee method that matches your contract',
        body: 'Flat fees are simple—“$50 after net 15”—and easy for clients to understand. A monthly percent fits many service agreements; this tool prorates by chargeable days ÷ 30 so a partial month is not billed as a full month. An annual rate converted daily suits interest-style clauses: annual % ÷ 100 ÷ 365 × chargeable days. Use the same method that already appears in your signed terms; do not invent a harsher rule after the fact.',
      },
      {
        heading: 'Grace periods and legal caps',
        body: 'A grace period is calendar days after the due date before chargeable days start. Caps, notice rules, and whether late fees are enforceable vary by state and country—and consumer jobs can differ from B2B. This page does arithmetic only. It is not legal or tax advice. If you are unsure whether your rate is allowed, ask a licensed attorney or accountant where you operate before you send the reminder.',
      },
    ],
    workedExample: {
      heading: 'Worked example: 1.5% per month after a 5-day grace',
      body: 'INV-2026-088 still shows $4,250 due. Due date 2026-10-01; payment date 2026-11-13 = 43 days past due. With a 5-day grace, chargeable days = 38. At 1.5% per month prorated: $4,250 × 0.015 × (38 ÷ 30) = $80.75. New total = $4,330.75. Paste the preview’s late-fee line onto a revised contractor invoice, or send the reminder text first and keep the receipt tool ready when payment clears.',
    },
    commonMistakes: [
      'Charging a fee that was never in the estimate, contract, or invoice terms.',
      'Counting grace days wrong—or applying a full month when your terms say prorate.',
      'Skipping the original invoice number so AP cannot match the balance.',
      'Treating this calculator’s output as a legal opinion on usury or consumer-credit caps.',
    ],
    tips: [
      'Put the late-fee rule on the original invoice so the reminder is not a surprise.',
      'After they pay, mark the invoice paid and keep a payment receipt that references the same invoice number.',
      'Keep the calculation PDF with the invoice in your records—IRS guidance expects documents that support gross receipts.',
      'Deposit-first jobs should collect on /tools/deposit-invoice-template/ before you chase late fees on the balance.',
    ],
    faq: [
      {
        question: 'How do you calculate an invoice late fee?',
        answer:
          'Measure calendar days from the due date to the payment date (or today). Subtract any grace days. Then apply your agreed method: a flat dollar amount, a monthly percent prorated by chargeable days ÷ 30, or an annual percent converted to a daily rate × chargeable days. This tool does that math and rounds to cents.',
      },
      {
        question: 'What is a grace period on an overdue invoice?',
        answer:
          'Grace is the number of days after the due date before a late fee starts. If the due date was the 1st and grace is 5, chargeable days begin on the 7th. Set grace to 0 if your terms start fees the day after due.',
      },
      {
        question: 'Flat fee vs monthly percent vs annual daily—which should I use?',
        answer:
          'Use whatever your signed terms already say. Flat fees are predictable. Monthly percent scales with the balance and, here, prorates partial months. Annual→daily mirrors interest-style wording. Switching methods after the invoice went out invites disputes.',
      },
      {
        question: 'Are late fees legal? What caps apply?',
        answer:
          'It depends on where you and the client are, the contract language, and whether the job is consumer or commercial. Some places cap fees or require clear disclosure. This calculator does not check caps and is not legal advice—confirm local rules before you bill a fee.',
      },
      {
        question: 'Can I add the fee to my contractor or cleaning invoice?',
        answer:
          'Yes. Copy the suggested late-fee line into notes or as its own line item on /tools/contractor-invoice/ or /tools/cleaning-service-invoice/, keep the same invoice number (or issue a clearly labeled revision), and export a fresh PDF.',
      },
      {
        question: 'Does this store my client data?',
        answer:
          'No. Calculation, preview, and export run in your browser. Optional drafts use localStorage on your device only.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'contractor-invoice',
    'deposit-invoice-template',
    'progress-invoice',
    'cleaning-service-invoice',
  ],
  publishedAt: '2026-11-19',
  updatedAt: '2026-12-18',
};

/** Trade preset of the construction estimate fields — roofing defaults only. */
export const roofingEstimate: ToolDefinition = {
  slug: 'roofing-estimate',
  name: 'Roofing Estimate Template',
  shortName: 'Roofing Estimate',
  category: 'estimates-invoices',
  primaryKeyword: 'roofing estimate template',
  secondaryKeywords: [
    'roofing estimate',
    'roof replacement estimate',
    'roofing quote template',
    'shingle roof estimate PDF',
  ],
  title: 'Roofing Estimate Template (Free Tear-Off)',
  metaDescription:
    'Free roofing estimate template: tear-off, underlayment, shingles, flashing, labor, permits, and tax. Export PDF/Word with a live preview—no signup.',
  h1: 'Free Roofing Estimate Template',
  answerFirst:
    'A roofing estimate prices a reroof or repair by the square: tear-off, underlayment, shingles, flashing, disposal, and any decking allowance. Fill those lines here, preview the totals, and export PDF or DOCX in your browser. Sample rates are illustrative—use your supplier quotes.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Roofing Estimate',
  toolVersion: '1.0',
  formulaNote:
    'Line-item amount = quantity × rate. Subtotal = sum of line amounts. Tax = subtotal × (tax rate ÷ 100). Deposit = total × (deposit % ÷ 100). One roofing square = 100 sq ft of roof surface.',
  fields: [
    { id: 'companyName', label: 'Company name', type: 'text', required: true, section: 'Your business' },
    { id: 'companyAddress', label: 'Company address', type: 'textarea', rows: 2, section: 'Your business' },
    { id: 'companyPhone', label: 'Phone', type: 'tel', section: 'Your business' },
    { id: 'companyEmail', label: 'Email', type: 'email', section: 'Your business' },
    { id: 'estimateNumber', label: 'Estimate #', type: 'text', required: true, section: 'Estimate details' },
    { id: 'estimateDate', label: 'Date', type: 'date', required: true, section: 'Estimate details' },
    { id: 'validUntil', label: 'Valid until', type: 'date', section: 'Estimate details' },
    { id: 'clientName', label: 'Client name', type: 'text', required: true, section: 'Client' },
    { id: 'clientAddress', label: 'Job / client address', type: 'textarea', rows: 2, section: 'Client' },
    { id: 'projectName', label: 'Project name', type: 'text', required: true, section: 'Project' },
    { id: 'scope', label: 'Scope of work', type: 'textarea', rows: 4, required: true, section: 'Project' },
    { id: 'lineItems', label: 'Line items', type: 'lineItems', required: true, section: 'Pricing' },
    { id: 'taxRate', label: 'Tax rate (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, step: 0.01, section: 'Pricing' },
    { id: 'depositPercent', label: 'Deposit required (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, section: 'Pricing' },
    { id: 'notes', label: 'Notes / exclusions', type: 'textarea', rows: 3, section: 'Notes' },
  ],
  defaults: {
    companyName: 'RidgeLine Roofing',
    companyAddress: '450 Commerce Blvd\nFort Collins, CO 80525',
    companyPhone: '(970) 555-0164',
    companyEmail: 'bids@ridgeline.example',
    estimateNumber: 'RF-2026-031',
    estimateDate: '2026-11-19',
    validUntil: '2026-12-03',
    clientName: 'Morgan Ellis',
    clientAddress: '19 Willow Court, Fort Collins, CO 80521',
    projectName: 'Full reroof – architectural shingles',
    scope:
      'Remove one layer of asphalt shingles to the deck on the main house (approx. 24 squares measured). Inspect decking; replace damaged sheets at the unit price below. Install synthetic underlayment, ice-and-water shield at eaves and valleys, new drip edge and step flashing, architectural shingles with ridge vent, and magnetic nail sweep of the yard. Gutters not included.',
    lineItems: [
      { description: 'Tear-off, 1 layer, haul-off & disposal', quantity: 24, unit: 'sq', rate: 95 },
      { description: 'Synthetic underlayment + ice & water (eaves/valleys)', quantity: 24, unit: 'sq', rate: 55 },
      { description: 'Architectural shingles installed (incl. waste)', quantity: 26, unit: 'sq', rate: 385 },
      { description: 'Drip edge & step flashing', quantity: 210, unit: 'ln ft', rate: 4.5 },
      { description: 'Dumpster / disposal fee', quantity: 1, unit: 'ls', rate: 450 },
      { description: 'Decking replacement allowance (OSB sheets)', quantity: 4, unit: 'ea', rate: 85 },
    ],
    taxRate: 7.55,
    depositPercent: 30,
    notes:
      'Rates are sample figures for this PDF—replace with your supplier quotes. Extra decking beyond the 4-sheet allowance billed at the unit price after tear-off photos. Excludes gutters, skylights, chimney rebuild, and permit fees paid by owner.',
  },
  content: {
    howToUse: [
      'Enter your company and the homeowner’s job address, then name the roof project.',
      'Write scope: layers to remove, product line, ventilation, and what is excluded.',
      'Price tear-off, underlayment, shingles by the square, flashing, disposal, and decking allowance.',
      'Set tax and deposit, preview totals, then export PDF or DOCX.',
    ],
    whatToInclude: [
      {
        heading: 'What belongs on a roofing estimate',
        body: 'Start with roof size in squares (100 sq ft each), pitch notes, and how many layers come off. Separate tear-off and disposal from the new roof so a lay-over bid does not look cheaper for the wrong reason. Name the shingle line and color, underlayment, ice-and-water locations, drip edge, flashing, and ridge vent. Put rotten decking on a per-sheet unit price—you will not see every soft spot until the shingles are gone.\n\nState cleanup (magnetic nail sweep), warranty length for materials and workmanship, and whether gutters or skylights are in or out. Validity matters when asphalt and labor move; two weeks is a common working window on material-heavy reroofs, not a rule.',
      },
      {
        heading: 'Squares, waste, and allowances',
        body: 'Measure planes, adjust for pitch, then add waste for hips, valleys, and cuts. Many crews show field shingles a little higher than measured squares so the waste is visible on the PDF. Keep the decking allowance small and honest; photograph bad sheets before you cover them and bill extras with a change order when the count climbs.\n\nFor a general remodel layout with allowances outside roofing, use /tools/construction-estimate-template/. After the homeowner accepts, bill the deposit on /tools/contractor-invoice/.',
      },
      {
        heading: 'What “per square” means on a roofing estimate',
        body: 'One roofing square equals 100 sq ft of roof surface. Price tear-off, underlayment, and shingles by the square so homeowners can compare bids on the same unit. Field shingle quantity is often a few squares higher than measured area to cover waste on hips, valleys, and starter. Say whether permit fees sit on the estimate or are paid by the owner.',
      },
    ],
    workedExample: {
      heading: 'Worked example: 24-square asphalt reroof (illustrative)',
      body: 'RidgeLine Roofing prices Morgan Ellis’s main-house reroof at about 24 measured squares. Sample math only: tear-off 24 × $95, underlayment 24 × $55, shingles with waste 26 × $385, flashing 210 ln ft × $4.50, dumpster $450, and four OSB sheets at $85. Tax at a local rate you confirm; 30% deposit on the grand total to order materials. Swap every rate for your yard quotes before you send the PDF.',
    },
    commonMistakes: [
      'Bundling tear-off into the shingle line so the client cannot compare bids.',
      'Skipping a decking unit price, then arguing about rotten sheets mid-job.',
      'Forgetting waste on cut-up roofs and running short on bundles.',
      'Leaving gutters or chimney flashing ambiguous in the scope.',
    ],
    tips: [
      'Photo the existing roof and attic ventilation before you price.',
      'Match line labels on the later contractor invoice so AP can follow the job.',
      'When scope shifts after tear-off, use /tools/change-order-template/ before ordering extras.',
      'Soft-wash or driveway cleaning next to the reroof belongs on /tools/pressure-washing-estimate/, not buried in shingle lines.',
    ],
    faq: [
      {
        question: 'What should a roofing estimate include?',
        answer:
          'Job address, roof size in squares, layers to remove, product names, line items for tear-off, underlayment, shingles, flashing, disposal, decking unit price, tax, deposit, validity date, cleanup, and clear exclusions.',
      },
      {
        question: 'How big is a roofing square?',
        answer:
          'One square is 100 square feet of roof surface. Price materials and tear-off by the square so homeowners can compare bids on the same unit.',
      },
      {
        question: 'Should tear-off be a separate line?',
        answer:
          'Yes. Tear-off cost depends on layers, pitch, and dump fees. A separate line shows why a full tear-off differs from a lay-over quote.',
      },
      {
        question: 'How do I handle rotten decking on the estimate?',
        answer:
          'Include a small sheet allowance and a per-sheet unit price. After tear-off, photo extras and bill them on a signed change order before you cover the roof.',
      },
      {
        question: 'Is this roofing estimate template free?',
        answer:
          'Yes. Edit in the browser, preview live, and download PDF or DOCX with no account. Entries stay on your device.',
      },
      {
        question: 'Roofing estimate vs construction estimate?',
        answer:
          'Use this page for reroof and roof-repair bids with squares and flashing lines. For kitchen or bath remodels with mixed trades, start at /tools/construction-estimate-template/.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'construction-estimate-template',
    'quote-estimate-generator',
    'contractor-invoice',
    'change-order-template',
    'painting-estimate',
    'landscaping-estimate',
    'flooring-estimate',
    'pressure-washing-estimate',
  ],
  publishedAt: '2026-11-19',
  updatedAt: '2026-12-18',
};

/** Trade preset of the construction estimate fields — painting defaults only. */
export const paintingEstimate: ToolDefinition = {
  slug: 'painting-estimate',
  name: 'Painting Estimate Template',
  shortName: 'Painting Estimate',
  category: 'estimates-invoices',
  primaryKeyword: 'painting estimate template',
  secondaryKeywords: [
    'painting estimate',
    'house painting quote',
    'interior painting estimate',
    'painter estimate PDF',
  ],
  title: 'Free Painting Estimate Generator (PDF)',
  metaDescription:
    'Free painting estimate generator: prep, primer, coats, sq ft or rooms, materials, labor, and tax. Export PDF/Word—no signup.',
  h1: 'Free Painting Estimate Generator',
  answerFirst:
    'A painting estimate lists prep, primer, finish coats, rooms or square footage, and materials so the client sees what is in the price. Build yours here with a live preview and PDF or DOCX export. Sample rates teach the math—swap in your labor and paint costs.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Painting Estimate',
  toolVersion: '1.0',
  formulaNote:
    'Line-item amount = quantity × rate. Subtotal = sum of line amounts. Tax = subtotal × (tax rate ÷ 100). Deposit = total × (deposit % ÷ 100).',
  fields: [
    { id: 'companyName', label: 'Company name', type: 'text', required: true, section: 'Your business' },
    { id: 'companyAddress', label: 'Company address', type: 'textarea', rows: 2, section: 'Your business' },
    { id: 'companyPhone', label: 'Phone', type: 'tel', section: 'Your business' },
    { id: 'companyEmail', label: 'Email', type: 'email', section: 'Your business' },
    { id: 'estimateNumber', label: 'Estimate #', type: 'text', required: true, section: 'Estimate details' },
    { id: 'estimateDate', label: 'Date', type: 'date', required: true, section: 'Estimate details' },
    { id: 'validUntil', label: 'Valid until', type: 'date', section: 'Estimate details' },
    { id: 'clientName', label: 'Client name', type: 'text', required: true, section: 'Client' },
    { id: 'clientAddress', label: 'Job / client address', type: 'textarea', rows: 2, section: 'Client' },
    { id: 'projectName', label: 'Project name', type: 'text', required: true, section: 'Project' },
    { id: 'scope', label: 'Scope of work', type: 'textarea', rows: 4, required: true, section: 'Project' },
    { id: 'lineItems', label: 'Line items', type: 'lineItems', required: true, section: 'Pricing' },
    { id: 'taxRate', label: 'Tax rate (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, step: 0.01, section: 'Pricing' },
    { id: 'depositPercent', label: 'Deposit required (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, section: 'Pricing' },
    { id: 'notes', label: 'Notes / exclusions', type: 'textarea', rows: 3, section: 'Notes' },
  ],
  defaults: {
    companyName: 'ClearCoat Painting',
    companyAddress: '88 Depot Street\nBoise, ID 83702',
    companyPhone: '(208) 555-0133',
    companyEmail: 'jobs@clearcoat.example',
    estimateNumber: 'PT-2026-118',
    estimateDate: '2026-11-19',
    validUntil: '2026-12-10',
    clientName: 'Taylor Brooks',
    clientAddress: '412 Maple Ave, Boise, ID 83706',
    projectName: 'Interior repaint – living, hall, 2 bedrooms',
    scope:
      'Prep walls and trim in living room, hallway, and two bedrooms (approx. 1,100 sq ft wall area). Patch nail holes and hairline cracks, caulk trim gaps, sand glossy spots, spot-prime patches, then one full primer coat on repaired areas and two finish coats of eggshell latex on walls. Semi-gloss on trim and doors in those rooms. Move light furniture; client clears closets and small items. Ceilings, kitchen, and baths not included.',
    lineItems: [
      { description: 'Surface prep (patch, caulk, sand, mask)', quantity: 1, unit: 'ls', rate: 480 },
      { description: 'Primer – patched & bare areas', quantity: 1, unit: 'ls', rate: 220 },
      { description: 'Wall finish – 2 coats eggshell (labor)', quantity: 1100, unit: 'sq ft', rate: 1.15 },
      { description: 'Trim & doors – 2 coats semi-gloss (labor)', quantity: 4, unit: 'room', rate: 175 },
      { description: 'Paint & supplies (client-approved colors)', quantity: 1, unit: 'ls', rate: 390 },
    ],
    taxRate: 6,
    depositPercent: 25,
    notes:
      'Sample rates for the template only—replace with your crew and material costs. Color changes after the first coat may need an extra finish coat billed separately. Excludes ceilings, cabinets, wallpaper removal, and exterior work.',
  },
  content: {
    howToUse: [
      'Fill company and client details, then name the rooms or elevation you are painting.',
      'Spell out prep, primer, coat count, sheen, and what the client must clear.',
      'Add line items for prep, primer, finish labor (sq ft or rooms), and materials.',
      'Set tax and deposit, check the preview, and export PDF or DOCX.',
    ],
    whatToInclude: [
      {
        heading: 'How to quote a job before you paint',
        body: 'Labor hours, materials, and markup should be decided before the PDF goes out. Walk through /guides/how-to-price-a-job/ (how to quote a job), then fill this painting estimate template.',
      },
      {
        heading: 'What a painting estimate should spell out',
        body: 'Name every room or exterior elevation. Say how much prep is included—patch size limits, caulk, sanding, masking—and whether primer is full-field or spot only. State coat count and sheen for walls versus trim. Clients fight over “I thought the ceiling was in” more than they fight over the gallon price.\n\nMaterials can sit on their own line when the client picks the brand, or fold into a package rate when you supply a standard line. Note furniture moving, protection of floors, and drying time between coats if the house will be occupied.',
      },
      {
        heading: 'Sq ft vs per-room pricing',
        body: 'Wall square footage works when openings are simple and rooms are similar. Per-room packages read cleaner on small interiors with lots of doors and trim. Either way, keep prep and materials visible so a low labor number is not hiding a thin scope.\n\nFor mixed remodel bids that include paint as one trade among many, the construction estimate template at /tools/construction-estimate-template/ may fit better. Bill accepted painting work on /tools/contractor-invoice/.',
      },
    ],
    workedExample: {
      heading: 'Worked example: four-room interior (illustrative)',
      body: 'ClearCoat Painting quotes Taylor Brooks for living, hall, and two bedrooms—about 1,100 sq ft of wall. Sample math: prep lump sum $480, primer $220, wall labor 1,100 × $1.15, trim four rooms × $175, materials $390. Tax at the local rate you use; 25% deposit to schedule the crew. Change every figure to your own costs before you send it.',
    },
    commonMistakes: [
      'Writing “paint house” without rooms, sheen, or coat count.',
      'Omitting prep limits, then eating large patch work for free.',
      'Forgetting trim and doors when the client expected them.',
      'No note on color changes after the first coat.',
    ],
    tips: [
      'Walk the job with a moisture meter on suspect exterior trim before you lock a price.',
      'Take before photos of existing damage so punch-list debates stay fair.',
      'If the client adds a room mid-job, use /tools/change-order-template/ instead of a verbal yes.',
      'Wash siding or decks before paint day with /tools/pressure-washing-estimate/ so prep is priced, not assumed.',
    ],
    faq: [
      {
        question: 'What should a painting estimate include?',
        answer:
          'Rooms or elevations, prep limits, primer scope, coat count and sheen, labor lines (sq ft or rooms), materials, tax, deposit, validity date, and exclusions such as ceilings or cabinets.',
      },
      {
        question: 'Do I price paint jobs by the room or by square foot?',
        answer:
          'Both work. Use sq ft when wall area is easy to measure; use per-room packages when trim and doors dominate. Show prep and materials either way so the scope stays clear.',
      },
      {
        question: 'Should primer be a separate line?',
        answer:
          'Often yes on repaints with patches or stain-blocking needs. Spot primer on repairs can be a smaller lump sum; full-field primer on new drywall deserves its own line.',
      },
      {
        question: 'Is this painting estimate template free?',
        answer:
          'Yes. Fill it in the browser, preview live, and download PDF or DOCX with no signup. Nothing uploads to our servers.',
      },
      {
        question: 'How long should a painting estimate stay valid?',
        answer:
          'Many painters use two to four weeks. Shorten the window when paint or labor costs are moving, and put the calendar date on the PDF.',
      },
      {
        question: 'Painting estimate vs general quote generator?',
        answer:
          'This preset ships with prep, primer, and coat-oriented defaults. For mixed non-paint services, use /tools/quote-estimate-generator/; for multi-trade remodels, use /tools/construction-estimate-template/.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'construction-estimate-template',
    'quote-estimate-generator',
    'contractor-invoice',
    'roofing-estimate',
    'landscaping-estimate',
    'flooring-estimate',
    'pressure-washing-estimate',
  ],
  publishedAt: '2026-11-19',
  updatedAt: '2026-12-18',
};

/** Trade preset — landscaping / hardscape estimate (supports estimate cluster; long-tail). */
export const landscapingEstimate: ToolDefinition = {
  slug: 'landscaping-estimate',
  name: 'Landscaping Estimate Template',
  shortName: 'Landscaping Estimate',
  category: 'estimates-invoices',
  primaryKeyword: 'landscaping estimate template',
  secondaryKeywords: [
    'landscaping estimate',
    'landscape quote template',
    'lawn and hardscape estimate',
    'landscaping quote PDF',
  ],
  title: 'Landscaping Estimate Template (Free Quote PDF)',
  metaDescription:
    'Landscaping estimate with demo, grading, plants, mulch, hardscape and labor lines. Free PDF/Word template with a worked backyard example.',
  h1: 'Free Landscaping Estimate Template',
  answerFirst:
    'A landscaping estimate prices demo, grading, plant material, mulch, hardscape, and labor so the client sees what is in the bid. Build yours here with a live preview and PDF or DOCX export. Sample rates are illustrative—swap in your nursery and crew costs.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Landscaping Estimate',
  toolVersion: '1.0',
  formulaNote:
    'Line-item amount = quantity × rate. Subtotal = sum of line amounts. Tax = subtotal × (tax rate ÷ 100). Deposit = total × (deposit % ÷ 100).',
  fields: [
    { id: 'companyName', label: 'Company name', type: 'text', required: true, section: 'Your business' },
    { id: 'companyAddress', label: 'Company address', type: 'textarea', rows: 2, section: 'Your business' },
    { id: 'companyPhone', label: 'Phone', type: 'tel', section: 'Your business' },
    { id: 'companyEmail', label: 'Email', type: 'email', section: 'Your business' },
    { id: 'estimateNumber', label: 'Estimate #', type: 'text', required: true, section: 'Estimate details' },
    { id: 'estimateDate', label: 'Date', type: 'date', required: true, section: 'Estimate details' },
    { id: 'validUntil', label: 'Valid until', type: 'date', section: 'Estimate details' },
    { id: 'clientName', label: 'Client name', type: 'text', required: true, section: 'Client' },
    { id: 'clientAddress', label: 'Job / client address', type: 'textarea', rows: 2, section: 'Client' },
    { id: 'projectName', label: 'Project name', type: 'text', required: true, section: 'Project' },
    { id: 'scope', label: 'Scope of work', type: 'textarea', rows: 4, required: true, section: 'Project' },
    { id: 'lineItems', label: 'Line items', type: 'lineItems', required: true, section: 'Pricing' },
    { id: 'taxRate', label: 'Tax rate (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, step: 0.01, section: 'Pricing' },
    { id: 'depositPercent', label: 'Deposit required (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, section: 'Pricing' },
    { id: 'notes', label: 'Notes / exclusions', type: 'textarea', rows: 3, section: 'Notes' },
  ],
  defaults: {
    companyName: 'GreenEdge Landscapes',
    companyAddress: '210 Nursery Road\nBend, OR 97701',
    companyPhone: '(541) 555-0142',
    companyEmail: 'bids@greenedge.example',
    estimateNumber: 'LS-2026-044',
    estimateDate: '2026-11-25',
    validUntil: '2026-12-16',
    clientName: 'Riley Nguyen',
    clientAddress: '88 Cascade Ave, Bend, OR 97702',
    projectName: 'Backyard refresh – beds, mulch, patio pavers',
    scope:
      'Remove existing bark and spent shrubs in rear beds (approx. 420 sq ft). Regrade low spots for drainage away from the foundation. Install drip irrigation repair on two zones, plant list per attached exhibit (18 shrubs, 24 perennials), 3 yards of dark mulch, and a 120 sq ft permeable paver patio pad. Sod and tree removal not included.',
    lineItems: [
      { description: 'Demo & haul-off (beds + scrap hardscape)', quantity: 1, unit: 'ls', rate: 680 },
      { description: 'Fine grading & soil amend', quantity: 420, unit: 'sq ft', rate: 1.35 },
      { description: 'Plant material (shrubs & perennials)', quantity: 1, unit: 'ls', rate: 1450 },
      { description: 'Mulch install (delivered)', quantity: 3, unit: 'yd', rate: 95 },
      { description: 'Permeable paver patio (incl. base)', quantity: 120, unit: 'sq ft', rate: 18.5 },
      { description: 'Irrigation repair – 2 zones', quantity: 1, unit: 'ls', rate: 420 },
    ],
    taxRate: 0,
    depositPercent: 30,
    notes:
      'Sample rates for the template only—replace with nursery quotes and crew costs. Plant warranty (if any) should match your nursery policy. Excludes tree work, sod, lighting, and HOA permit fees paid by owner.',
  },
  content: {
    howToUse: [
      'Enter company and job address, then name the landscape project.',
      'Write scope: demo, grading, plant list, hardscape, irrigation, and exclusions.',
      'Add line items for labor and materials with units (sq ft, yards, lump sum).',
      'Set tax and deposit, preview totals, then export PDF or DOCX.',
    ],
    whatToInclude: [
      {
        heading: 'What belongs on a landscaping estimate',
        body: 'Separate demo and haul-off from new plant material and hardscape so the client can compare bids. Name plant counts or attach a plant list exhibit. Show mulch by the yard, patio or path by the square foot, and irrigation as its own line when zones change.\n\nState access notes (gate width, material staging), watering responsibility after install, and a validity window—nursery stock and fuel move. For mixed remodel bids with landscaping as one trade among many, use /tools/construction-estimate-template/. For a quick mixed-service quote, use /tools/quote-estimate-generator/.',
      },
      {
        heading: 'Hardscape vs softscape lines',
        body: 'Pavers, walls, and concrete read clearer as hardscape lines with unit prices. Softscape (plants, sod, mulch) should show quantities the client can count on delivery day. Allowances for rock or specialty specimens keep change orders honest when the client upgrades mid-job.\n\nBill accepted work on /tools/contractor-invoice/. Scope shifts after dig day belong on /tools/change-order-template/.',
      },
    ],
    workedExample: {
      heading: 'Worked example: backyard beds + patio pad (illustrative)',
      body: 'GreenEdge Landscapes quotes Riley Nguyen for bed refresh and a 120 sq ft paver pad. Sample math: demo $680, grading 420 × $1.35, plants $1,450, mulch 3 yd × $95, pavers 120 × $18.50, irrigation repair $420. Tax as applicable in your area; 30% deposit to order materials. Replace every rate with your yard quotes before you send the PDF.',
    },
    commonMistakes: [
      'Bundling plants into a single “landscaping” lump sum with no counts.',
      'Skipping haul-off so dump fees surprise the client.',
      'No note on watering or plant warranty after install.',
      'Forgetting access limits that force hand-carry pricing.',
    ],
    tips: [
      'Photo existing grades and irrigation heads before you dig.',
      'Match line labels on the later contractor invoice so AP can follow the job.',
      'When the client adds a retaining wall mid-job, use /tools/change-order-template/.',
      'Patio and driveway wash-downs before hardscape day: /tools/pressure-washing-estimate/.',
    ],
    faq: [
      {
        question: 'What should a landscaping estimate include?',
        answer:
          'Job address, scope (demo, grading, plants, mulch, hardscape, irrigation), unit-priced lines, tax, deposit, validity date, access notes, and clear exclusions such as tree work or sod.',
      },
      {
        question: 'Should plants be lump sum or itemized?',
        answer:
          'Itemize or attach a plant list when counts matter. A lump sum is fine for small refresh jobs if the PDF still names species counts in the scope.',
      },
      {
        question: 'Is this landscaping estimate template free?',
        answer:
          'Yes. Edit in the browser, preview live, and download PDF or DOCX with no account. Entries stay on your device.',
      },
      {
        question: 'Landscaping estimate vs construction estimate?',
        answer:
          'Use this page for yard and hardscape bids. For multi-trade remodels with allowances, start at /tools/construction-estimate-template/.',
      },
      {
        question: 'How long should a landscaping estimate stay valid?',
        answer:
          'Many crews use two to four weeks while nursery stock and fuel are stable. Put the calendar date on the PDF.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'construction-estimate-template',
    'quote-estimate-generator',
    'painting-estimate',
    'flooring-estimate',
    'contractor-invoice',
    'pressure-washing-estimate',
  ],
  publishedAt: '2026-11-25',
  updatedAt: '2026-12-18',
};

/** Trade preset — flooring estimate (supports estimate / quote long-tails). */
export const flooringEstimate: ToolDefinition = {
  slug: 'flooring-estimate',
  name: 'Flooring Estimate Template',
  shortName: 'Flooring Estimate',
  category: 'estimates-invoices',
  primaryKeyword: 'flooring estimate template',
  secondaryKeywords: [
    'flooring estimate',
    'flooring quote template',
    'hardwood flooring estimate',
    'LVP flooring quote',
  ],
  title: 'Flooring Estimate Template (Free Sq Ft Pricing)',
  metaDescription:
    'Flooring estimate with tear-out, underlayment, material, labor and trim. Free PDF/Word template with a worked LVP example.',
  h1: 'Free Flooring Estimate Template',
  answerFirst:
    'A flooring estimate lists tear-out, prep, underlayment, material by the square foot, labor, and trim so the client can compare bids. Build yours here with live totals and PDF or DOCX export. Sample rates teach the math—use your supplier quotes.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Flooring Estimate',
  toolVersion: '1.0',
  formulaNote:
    'Line-item amount = quantity × rate. Subtotal = sum of line amounts. Tax = subtotal × (tax rate ÷ 100). Deposit = total × (deposit % ÷ 100). Add waste to material quantity when the product line requires it.',
  fields: [
    { id: 'companyName', label: 'Company name', type: 'text', required: true, section: 'Your business' },
    { id: 'companyAddress', label: 'Company address', type: 'textarea', rows: 2, section: 'Your business' },
    { id: 'companyPhone', label: 'Phone', type: 'tel', section: 'Your business' },
    { id: 'companyEmail', label: 'Email', type: 'email', section: 'Your business' },
    { id: 'estimateNumber', label: 'Estimate #', type: 'text', required: true, section: 'Estimate details' },
    { id: 'estimateDate', label: 'Date', type: 'date', required: true, section: 'Estimate details' },
    { id: 'validUntil', label: 'Valid until', type: 'date', section: 'Estimate details' },
    { id: 'clientName', label: 'Client name', type: 'text', required: true, section: 'Client' },
    { id: 'clientAddress', label: 'Job / client address', type: 'textarea', rows: 2, section: 'Client' },
    { id: 'projectName', label: 'Project name', type: 'text', required: true, section: 'Project' },
    { id: 'scope', label: 'Scope of work', type: 'textarea', rows: 4, required: true, section: 'Project' },
    { id: 'lineItems', label: 'Line items', type: 'lineItems', required: true, section: 'Pricing' },
    { id: 'taxRate', label: 'Tax rate (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, step: 0.01, section: 'Pricing' },
    { id: 'depositPercent', label: 'Deposit required (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, section: 'Pricing' },
    { id: 'notes', label: 'Notes / exclusions', type: 'textarea', rows: 3, section: 'Notes' },
  ],
  defaults: {
    companyName: 'LevelLine Floors',
    companyAddress: '55 Mill Street\nColumbus, OH 43215',
    companyPhone: '(614) 555-0198',
    companyEmail: 'estimates@levelline.example',
    estimateNumber: 'FL-2026-207',
    estimateDate: '2026-11-25',
    validUntil: '2026-12-09',
    clientName: 'Sam Ortiz',
    clientAddress: '419 Oak Street, Columbus, OH 43206',
    projectName: 'Main floor LVP – living, hall, kitchen',
    scope:
      'Remove existing sheet vinyl in living, hall, and kitchen (approx. 680 sq ft measured). Prep slab, skim minor cracks, install underlayment as required by product, and install waterproof LVP with manufacturer-recommended waste. Reinstall existing base where reusable; new quarter-round included. Stairs, closets behind doors, and upstairs rooms not included.',
    lineItems: [
      { description: 'Tear-out & disposal – sheet vinyl', quantity: 680, unit: 'sq ft', rate: 1.1 },
      { description: 'Slab prep / skim & level (minor)', quantity: 1, unit: 'ls', rate: 350 },
      { description: 'Underlayment', quantity: 680, unit: 'sq ft', rate: 0.45 },
      { description: 'LVP material (incl. ~8% waste)', quantity: 735, unit: 'sq ft', rate: 3.85 },
      { description: 'Install labor – LVP', quantity: 680, unit: 'sq ft', rate: 2.75 },
      { description: 'Quarter-round & transitions', quantity: 1, unit: 'ls', rate: 280 },
    ],
    taxRate: 7.5,
    depositPercent: 35,
    notes:
      'Sample rates only—replace with your supplier and labor costs. Extra leveling beyond minor skim billed at a unit price after prep photos. Excludes furniture moving beyond light pieces, stairs, and moisture mitigation systems.',
  },
  content: {
    howToUse: [
      'Fill company and client details, then name the rooms and product line.',
      'Spell out tear-out, prep limits, underlayment, waste percent, and trim.',
      'Price material with waste and labor by the square foot (or by room).',
      'Set tax and deposit, check the preview, and export PDF or DOCX.',
    ],
    whatToInclude: [
      {
        heading: 'What a flooring estimate should spell out',
        body: 'List every room and measured square footage. Say what comes out (carpet, vinyl, hardwood), how much prep is included, and which underlayment the product requires. Show material quantity with waste so a low labor number is not hiding thin coverage.\n\nTransitions, stair nosings, and base/quarter-round create punch-list fights—name them. Moisture testing on slabs belongs in scope when the product warranty requires it. For multi-trade remodels, the construction estimate or construction quote path at /tools/construction-estimate-template/ may fit better.',
      },
      {
        heading: 'Waste, stairs, and change orders',
        body: 'Add manufacturer waste (often 5–10% on plank products) on the material line, not as a surprise on install day. Stairs and landings usually need separate labor rates. When the client upgrades plank thickness mid-job, use /tools/change-order-template/ before you order more boxes.\n\nAfter acceptance, bill the deposit on /tools/contractor-invoice/. Line-item math is explained in /guides/line-item-totals-explained/.',
      },
    ],
    workedExample: {
      heading: 'Worked example: 680 sq ft LVP main floor (illustrative)',
      body: 'LevelLine Floors quotes Sam Ortiz for living, hall, and kitchen—about 680 measured sq ft. Sample math: tear-out 680 × $1.10, prep $350, underlayment 680 × $0.45, material 735 × $3.85 (waste included), labor 680 × $2.75, trim $280. Tax at a local rate you confirm; 35% deposit to order product. Change every figure to your costs before you send it.',
    },
    commonMistakes: [
      'Material quantity that matches measured area with no waste.',
      'Omitting transitions and quarter-round.',
      'No prep limit, then eating major leveling for free.',
      'Silent stair exclusion when the client expected them.',
    ],
    tips: [
      'Photo slab cracks and moisture meter readings before you lock a price.',
      'Match product SKU on the estimate and the later invoice.',
      'For a mixed service quote outside flooring, use /tools/quote-estimate-generator/.',
    ],
    faq: [
      {
        question: 'What should a flooring estimate include?',
        answer:
          'Rooms and sq ft, tear-out, prep limits, underlayment, material with waste, install labor, trim/transitions, tax, deposit, validity date, and exclusions such as stairs.',
      },
      {
        question: 'How much waste should I add?',
        answer:
          'Follow the manufacturer. Many plank products need about 5–10% extra for cuts and defects. Show the higher material quantity on the PDF.',
      },
      {
        question: 'Is this flooring estimate template free?',
        answer:
          'Yes. Fill it in the browser, preview live, and download PDF or DOCX with no signup.',
      },
      {
        question: 'Flooring estimate vs construction quote?',
        answer:
          'Use this preset for floor-only bids. For whole-home remodels with allowances across trades, use /tools/construction-estimate-template/ (also used as a construction quote generator).',
      },
      {
        question: 'Should tear-out be a separate line?',
        answer:
          'Yes. Tear-out cost depends on the existing floor and disposal. A separate line helps clients compare remodel vs overlay bids.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'construction-estimate-template',
    'quote-estimate-generator',
    'landscaping-estimate',
    'painting-estimate',
    'contractor-invoice',
  ],
  publishedAt: '2026-11-25',
  updatedAt: '2026-11-25',
};

/** Trade preset — handyman / odd-job estimate. */
export const handymanEstimate: ToolDefinition = {
  slug: 'handyman-estimate',
  name: 'Handyman Estimate Template',
  shortName: 'Handyman Estimate',
  category: 'estimates-invoices',
  primaryKeyword: 'handyman estimate template',
  secondaryKeywords: [
    'handyman estimate',
    'handyman quote template',
    'handyman job estimate PDF',
    'odd job estimate',
  ],
  title: 'Handyman Estimate Template (Free Quote PDF)',
  metaDescription:
    'Handyman estimate with punch-list labor, materials, trip fee, tax and deposit. Free PDF/Word—no signup. Live preview in your browser.',
  h1: 'Free Handyman Estimate Template',
  answerFirst:
    'A handyman estimate prices a punch list: labor hours or flat tasks, materials, trip fee, tax, and how long the price holds. Fill those lines here, preview live, and export PDF or DOCX with no signup. Sample rates are illustrative—use your own costs.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Handyman Estimate',
  toolVersion: '1.0',
  formulaNote:
    'Line-item amount = quantity × rate. Subtotal = sum of line amounts. Tax = subtotal × (tax rate ÷ 100). Deposit = total × (deposit % ÷ 100).',
  fields: [
    { id: 'companyName', label: 'Company name', type: 'text', required: true, section: 'Your business' },
    { id: 'companyAddress', label: 'Company address', type: 'textarea', rows: 2, section: 'Your business' },
    { id: 'companyPhone', label: 'Phone', type: 'tel', section: 'Your business' },
    { id: 'companyEmail', label: 'Email', type: 'email', section: 'Your business' },
    { id: 'estimateNumber', label: 'Estimate #', type: 'text', required: true, section: 'Estimate details' },
    { id: 'estimateDate', label: 'Date', type: 'date', required: true, section: 'Estimate details' },
    { id: 'validUntil', label: 'Valid until', type: 'date', section: 'Estimate details' },
    { id: 'clientName', label: 'Client name', type: 'text', required: true, section: 'Client' },
    { id: 'clientAddress', label: 'Job / client address', type: 'textarea', rows: 2, section: 'Client' },
    { id: 'projectName', label: 'Project name', type: 'text', required: true, section: 'Project' },
    { id: 'scope', label: 'Scope of work', type: 'textarea', rows: 4, required: true, section: 'Project' },
    { id: 'lineItems', label: 'Line items', type: 'lineItems', required: true, section: 'Pricing' },
    { id: 'taxRate', label: 'Tax rate (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, step: 0.01, section: 'Pricing' },
    { id: 'depositPercent', label: 'Deposit required (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, section: 'Pricing' },
    { id: 'notes', label: 'Notes / exclusions', type: 'textarea', rows: 3, section: 'Notes' },
  ],
  defaults: {
    companyName: 'FixRight Handyman Co.',
    companyAddress: '14 Alley Way\nMadison, WI 53703',
    companyPhone: '(608) 555-0177',
    companyEmail: 'jobs@fixright.example',
    estimateNumber: 'HM-2026-118',
    estimateDate: '2026-11-29',
    validUntil: '2026-12-13',
    clientName: 'Casey Morgan',
    clientAddress: '902 Maple St, Madison, WI 53704',
    projectName: 'Punch list – doors, shelves, faucet',
    scope:
      'Replace two interior door hinges and adjust latch; install four floating shelves (client-supplied brackets); replace kitchen faucet (client-supplied fixture); caulk around tub surround. Drywall patching, painting, and electrical beyond swapping the faucet supply lines not included.',
    lineItems: [
      { description: 'Trip / minimum service fee', quantity: 1, unit: 'ls', rate: 75 },
      { description: 'Door hinge & latch adjust (2 doors)', quantity: 2, unit: 'hr', rate: 85 },
      { description: 'Floating shelf install (4 shelves)', quantity: 2.5, unit: 'hr', rate: 85 },
      { description: 'Kitchen faucet swap (labor)', quantity: 1.5, unit: 'hr', rate: 95 },
      { description: 'Hardware & consumables (screws, caulk, tape)', quantity: 1, unit: 'ls', rate: 42 },
    ],
    taxRate: 5.5,
    depositPercent: 0,
    notes:
      'Sample rates only—replace with your crew costs. Client supplies shelves, brackets, and faucet. Extra parts billed at cost with receipts. Excludes permits, painting, and drywall repair.',
  },
  content: {
    howToUse: [
      'Enter company and job address, then name the punch-list project.',
      'Write each task in scope and note what the client supplies.',
      'Price trip fee, labor hours or flat tasks, and materials separately.',
      'Set tax and any deposit, preview totals, then export PDF or DOCX.',
    ],
    whatToInclude: [
      {
        heading: 'What belongs on a handyman estimate',
        body: 'List each task so the client can check them off on job day. Separate trip or minimum fees from labor hours. Call out client-supplied parts versus materials you buy. State access notes (pets, locked rooms) and a short validity window—hardware prices move.\n\nCopy-ready Notes language for validity, unforeseen conditions, and change orders lives at /guides/handyman-estimate-disclaimer/. For full remodel bids with allowances, use /tools/construction-estimate-template/. For a mixed-service quote without a punch list, use /tools/quote-estimate-generator/. After acceptance, bill on /tools/contractor-invoice/ and mark the invoice paid and keep a payment receipt in the job file.',
      },
      {
        heading: 'Hourly vs flat task lines',
        body: 'Hourly fits discovery work and unknown wall conditions. Flat task lines fit faucet swaps and shelf installs when you have done the same job before. Mixing both on one PDF is fine when Notes say which tasks are T&M.\n\nWhen the client adds three more rooms mid-visit, use /tools/change-order-template/ or a revised estimate before you buy extras.',
      },
    ],
    workedExample: {
      heading: 'Worked example: Madison punch list HM-2026-118 (illustrative)',
      body: 'FixRight Handyman quotes Casey Morgan at 902 Maple St (valid until 2026-12-13): replace/adjust hinges on two interior doors, install four floating shelves with client-supplied brackets, swap a client-supplied kitchen faucet, caulk tub surround—no drywall, paint, or extra electrical. Lines: $75 trip; 2 hr door work at $85/hr; 2.5 hr shelf install at $85/hr; 1.5 hr faucet labor at $95/hr; $42 consumables lump. Tax 5.5% in the sample; deposit 0% on this small job.\n\nNotes say client supplies shelves, brackets, and fixture; extra parts at cost with receipts. After acceptance, dispatch /tools/work-order/ with the same task names before you invoice on /tools/contractor-invoice/. Rates are examples only.',
    },
    commonMistakes: [
      'One “handyman labor” lump with no task list.',
      'Silent trip fee that surprises the client on the invoice.',
      'Forgetting to mark client-supplied fixtures.',
      'No note on drywall or paint exclusions after hardware installs.',
    ],
    tips: [
      'Photo existing hinges and supply lines before you price.',
      'Match line labels on the later contractor invoice.',
      'Paste validity and exclusion lines from /guides/handyman-estimate-disclaimer/ into Notes before you export.',
      'For pressure-washing-only bids, open /tools/pressure-washing-estimate/; for house cleans, use /tools/cleaning-estimate/.',
    ],
    faq: [
      {
        question: 'What should a handyman estimate include?',
        answer:
          'Job address, task list, trip or minimum fee, labor or flat task lines, materials, tax, validity date, and clear exclusions such as painting or permits.',
      },
      {
        question: 'Should handyman work be hourly or flat rate?',
        answer:
          'Flat rates work when the task is familiar. Hourly fits unknown conditions—cap hours or note T&M in Notes. You can mix both on one estimate.',
      },
      {
        question: 'Is this handyman estimate template free?',
        answer:
          'Yes. Edit in the browser, preview live, and download PDF or DOCX with no account. Entries stay on your device.',
      },
      {
        question: 'Handyman estimate vs construction estimate?',
        answer:
          'Use this page for punch lists and small repairs. For multi-trade remodels with allowances, start at /tools/construction-estimate-template/.',
      },
      {
        question: 'Do I need a deposit on a handyman estimate?',
        answer:
          'Small same-week jobs often skip deposits. Material-heavy visits may take enough to cover parts. State the rule on the PDF.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'quote-estimate-generator',
    'construction-estimate-template',
    'pressure-washing-estimate',
    'gutter-cleaning-estimate',
    'window-cleaning-estimate',
    'cleaning-estimate',
    'contractor-invoice',
    'work-order',
  ],
  publishedAt: '2026-11-29',
  updatedAt: '2026-12-28',
};

/** Trade preset — pressure washing estimate. */
export const pressureWashingEstimate: ToolDefinition = {
  slug: 'pressure-washing-estimate',
  name: 'Pressure Washing Estimate Template',
  shortName: 'Pressure Washing Estimate',
  category: 'estimates-invoices',
  primaryKeyword: 'free pressure washing estimate',
  secondaryKeywords: [
    'pressure washing estimate template',
    'pressure washing quote template',
    'pressure washing quote',
    'pressure washing estimate',
    'power washing estimate PDF',
    'house wash estimate',
  ],
  title: 'Pressure Washing Estimate & Quote Template',
  metaDescription:
    'Pressure washing estimate and quote template: house wash, driveway, deck, soft wash, tax, deposit. Free PDF/Word—no signup.',
  h1: 'Pressure Washing Estimate & Quote Template',
  answerFirst:
    'A pressure washing estimate (or pressure washing quote template) prices surfaces by the square foot or elevation: house wash, driveway, deck, soft wash, and any detergent or travel fee. Build yours here with a live preview and free PDF or DOCX export—no signup. Sample rates are illustrative.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Pressure Washing Estimate',
  toolVersion: '1.0',
  formulaNote:
    'Line-item amount = quantity × rate. Subtotal = sum of line amounts. Tax = subtotal × (tax rate ÷ 100). Deposit = total × (deposit % ÷ 100).',
  fields: [
    { id: 'companyName', label: 'Company name', type: 'text', required: true, section: 'Your business' },
    { id: 'companyAddress', label: 'Company address', type: 'textarea', rows: 2, section: 'Your business' },
    { id: 'companyPhone', label: 'Phone', type: 'tel', section: 'Your business' },
    { id: 'companyEmail', label: 'Email', type: 'email', section: 'Your business' },
    { id: 'estimateNumber', label: 'Estimate #', type: 'text', required: true, section: 'Estimate details' },
    { id: 'estimateDate', label: 'Date', type: 'date', required: true, section: 'Estimate details' },
    { id: 'validUntil', label: 'Valid until', type: 'date', section: 'Estimate details' },
    { id: 'clientName', label: 'Client name', type: 'text', required: true, section: 'Client' },
    { id: 'clientAddress', label: 'Job / client address', type: 'textarea', rows: 2, section: 'Client' },
    { id: 'projectName', label: 'Project name', type: 'text', required: true, section: 'Project' },
    { id: 'scope', label: 'Scope of work', type: 'textarea', rows: 4, required: true, section: 'Project' },
    { id: 'lineItems', label: 'Line items', type: 'lineItems', required: true, section: 'Pricing' },
    { id: 'taxRate', label: 'Tax rate (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, step: 0.01, section: 'Pricing' },
    { id: 'depositPercent', label: 'Deposit required (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, section: 'Pricing' },
    { id: 'notes', label: 'Notes / exclusions', type: 'textarea', rows: 3, section: 'Notes' },
  ],
  defaults: {
    companyName: 'SprayLine Wash Co.',
    companyAddress: '19 Yard Gate\nRaleigh, NC 27603',
    companyPhone: '(919) 555-0155',
    companyEmail: 'bids@sprayline.example',
    estimateNumber: 'PW-2026-088',
    estimateDate: '2026-12-28',
    validUntil: '2027-01-18',
    clientName: 'Marcus Webb',
    clientAddress: '67 Pinecrest Ln, Raleigh, NC 27609',
    projectName: 'Brick ranch wash + driveway + flagstone patio',
    scope:
      'Soft wash single-story brick ranch walls (approx. 1,850 sq ft wall surface). Pressure wash concrete driveway (~640 sq ft) and rear flagstone patio (~280 sq ft). Pre-treat mildew with house-wash detergent; rinse shrubs after. Gutters, roof, and window glass not included. Water from client hose bib.',
    lineItems: [
      { description: 'House soft wash – brick ranch walls', quantity: 1850, unit: 'sq ft', rate: 0.32 },
      { description: 'Driveway pressure wash', quantity: 640, unit: 'sq ft', rate: 0.26 },
      { description: 'Flagstone patio wash', quantity: 280, unit: 'sq ft', rate: 0.42 },
      { description: 'Detergent / biocide package', quantity: 1, unit: 'ls', rate: 58 },
      { description: 'Travel / setup (within service area)', quantity: 1, unit: 'ls', rate: 38 },
    ],
    taxRate: 7.25,
    depositPercent: 25,
    notes:
      'Sample rates for the template only—replace with your production rates. Soft wash pressure kept low on painted trim. Excludes roof, gutters, window glass, oil-stain remediation, and HOA permit fees.',
  },
  content: {
    howToUse: [
      'Enter company and property address, then name the wash package.',
      'Describe surfaces, soft-wash vs high-pressure areas, and water source.',
      'Price each surface by sq ft or elevation, plus detergent and travel.',
      'Set tax and deposit, check the preview, export PDF or DOCX.',
    ],
    whatToInclude: [
      {
        heading: 'What a pressure washing estimate or quote template should spell out',
        body: 'Name every surface (siding, driveway, deck, fence) with approximate square footage or story count. Say soft wash versus high pressure so vinyl and painted wood are not treated like concrete. Note detergent, plant protection, water source, and what is out—roof, gutters, windows.\n\nA pressure washing quote template is the same PDF when you label it “Quote” and keep the price firmer; an estimate leaves more room for discovery. Validity matters in rainy seasons. After acceptance, bill the deposit on /tools/contractor-invoice/. Pair same-day gutter or glass work with /tools/gutter-cleaning-estimate/ and /tools/window-cleaning-estimate/. For landscaping that follows a wash day, see /tools/landscaping-estimate/.',
      },
      {
        heading: 'Sq ft vs package pricing',
        body: 'Square-foot lines help clients compare bids. Package prices work for small townhomes when Notes still list what is included. Oil stains, rust, and rusted furniture marks are common extras—put unit prices in Notes or on a change order.\n\nCrew tickets for the day can ride on /tools/work-order/.',
      },
    ],
    workedExample: {
      heading: 'Worked example: SprayLine Raleigh ranch wash PW-2026-088 (illustrative)',
      body: 'SprayLine Wash Co. bids Marcus Webb at 67 Pinecrest Ln in Raleigh (valid through 2027-01-18): soft wash ~1,850 sq ft brick ranch walls; pressure wash ~640 sq ft driveway and ~280 sq ft flagstone patio; pre-treat mildew; rinse shrubs; water from the hose bib. Roof, gutters, and glass stay out. Lines: walls 1850 × $0.32/sq ft; driveway 640 × $0.26; patio 280 × $0.42; detergent $58; travel $38. Sample tax 7.25%; 25% deposit to hold the calendar.\n\nThis bid is square-foot siding and flatwork, not linear-foot gutters or pane counts. Pair those jobs with /tools/gutter-cleaning-estimate/ and /tools/window-cleaning-estimate/. Bill the deposit on /tools/contractor-invoice/ after acceptance. Every rate is illustrative.',
    },
    commonMistakes: [
      'Using high pressure on vinyl without saying soft wash.',
      'Skipping plant rinse notes after detergent.',
      'Bundling driveway oil stains into the base wash.',
      'No water-source note when the hose bib is locked.',
    ],
    tips: [
      'Photo mildew and oil stains before you lock a price.',
      'Match surface labels on the later invoice.',
      'For handyman punch lists the same day, use /tools/handyman-estimate/.',
      'Read /studies/free-invoice-contract-tools-cost/ if you are comparing paid estimate apps to this free PDF path.',
    ],
    faq: [
      {
        question: 'What should a pressure washing estimate include?',
        answer:
          'Property address, surfaces and approx. sq ft, soft wash vs high pressure, detergent, travel, tax, deposit, validity date, water source, and exclusions such as roof or gutters.',
      },
      {
        question: 'Where can I get a pressure washing quote template?',
        answer:
          'This page is the free pressure washing quote template (and estimate). Label the PDF “Quote” when the price is firm, fill surfaces and rates, then export PDF or Word with no signup.',
      },
      {
        question: 'Soft wash or pressure wash on house siding?',
        answer:
          'Many vinyl and painted surfaces use a soft wash (lower pressure plus detergent). Concrete driveways often take higher pressure. Say which method applies to each surface on the PDF.',
      },
      {
        question: 'Is this pressure washing estimate template free?',
        answer:
          'Yes. Fill it in the browser, preview live, and download PDF or DOCX with no signup.',
      },
      {
        question: 'How do I price a house wash?',
        answer:
          'Measure or estimate wall surface, choose soft wash or high pressure, add detergent and travel, then apply tax. Show each surface as its own line so clients can drop the deck without rewriting the whole bid.',
      },
      {
        question: 'Pressure washing estimate vs cleaning estimate?',
        answer:
          'Use this page for exterior wash bids. Interior house cleaning belongs on /tools/cleaning-estimate/ before the visit and /tools/cleaning-service-invoice/ after.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'gutter-cleaning-estimate',
    'window-cleaning-estimate',
    'handyman-estimate',
    'cleaning-estimate',
    'landscaping-estimate',
    'quote-estimate-generator',
    'contractor-invoice',
    'work-order',
  ],
  publishedAt: '2026-11-29',
  updatedAt: '2026-12-28',
};

/** Trade preset — cleaning estimate (pre-visit quote; invoice after). */
export const cleaningEstimate: ToolDefinition = {
  slug: 'cleaning-estimate',
  name: 'Cleaning Estimate Template',
  shortName: 'Cleaning Estimate',
  category: 'estimates-invoices',
  primaryKeyword: 'cleaning estimate template',
  secondaryKeywords: [
    'cleaning estimate',
    'house cleaning estimate',
    'cleaning quote template',
    'maid service estimate PDF',
  ],
  title: 'Cleaning Estimate Template (Free Quote PDF)',
  metaDescription:
    'Cleaning estimate with rooms, flat or hourly rates, add-ons, tax and deposit. Free PDF/Word—no signup. Switch to invoice after the visit.',
  h1: 'Free Cleaning Estimate Template',
  answerFirst:
    'A cleaning estimate proposes price before the visit: property size, rooms or hours, add-ons, tax, and validity. Build yours here with a live preview and free PDF or DOCX export—no signup. After the clean, bill with the cleaning service invoice tool.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Cleaning Estimate',
  toolVersion: '1.0',
  formulaNote:
    'Line-item amount = quantity × rate. Subtotal = sum of line amounts. Tax = subtotal × (tax rate ÷ 100). Deposit = total × (deposit % ÷ 100).',
  fields: [
    { id: 'companyName', label: 'Company name', type: 'text', required: true, section: 'Your business' },
    { id: 'companyAddress', label: 'Company address', type: 'textarea', rows: 2, section: 'Your business' },
    { id: 'companyPhone', label: 'Phone', type: 'tel', section: 'Your business' },
    { id: 'companyEmail', label: 'Email', type: 'email', section: 'Your business' },
    { id: 'estimateNumber', label: 'Estimate #', type: 'text', required: true, section: 'Estimate details' },
    { id: 'estimateDate', label: 'Date', type: 'date', required: true, section: 'Estimate details' },
    { id: 'validUntil', label: 'Valid until', type: 'date', section: 'Estimate details' },
    { id: 'clientName', label: 'Client name', type: 'text', required: true, section: 'Client' },
    { id: 'clientAddress', label: 'Job / client address', type: 'textarea', rows: 2, section: 'Client' },
    { id: 'projectName', label: 'Project name', type: 'text', required: true, section: 'Project' },
    { id: 'scope', label: 'Scope of work', type: 'textarea', rows: 4, required: true, section: 'Project' },
    { id: 'lineItems', label: 'Line items', type: 'lineItems', required: true, section: 'Pricing' },
    { id: 'taxRate', label: 'Tax rate (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, step: 0.01, section: 'Pricing' },
    { id: 'depositPercent', label: 'Deposit required (%)', type: 'number', inputMode: 'decimal', min: 0, max: 100, section: 'Pricing' },
    { id: 'notes', label: 'Notes / exclusions', type: 'textarea', rows: 3, section: 'Notes' },
  ],
  defaults: {
    companyName: 'BrightSide Home Cleaning',
    companyAddress: '220 Laundry Lane\nAustin, TX 78702',
    companyPhone: '(512) 555-0190',
    companyEmail: 'book@brightside.example',
    estimateNumber: 'CL-EST-2026-077',
    estimateDate: '2026-11-29',
    validUntil: '2026-12-13',
    clientName: 'Jordan Hale',
    clientAddress: '18 Barton Springs Rd, Austin, TX 78704',
    projectName: 'Biweekly clean – 3 bed / 2 bath',
    scope:
      'Biweekly standard clean for a 3-bed, 2-bath home (~1,650 sq ft). Kitchen (counters, sink, appliance exteriors), baths (sinks, toilets, tub/shower), floors vacuum/mop, dust reachable surfaces. Inside oven, fridge, and windows not included unless add-on lines are accepted.',
    lineItems: [
      { description: 'Standard biweekly clean – 3bd/2ba', quantity: 1, unit: 'visit', rate: 165 },
      { description: 'Inside oven (add-on)', quantity: 1, unit: 'ea', rate: 45 },
      { description: 'Inside fridge (add-on)', quantity: 1, unit: 'ea', rate: 40 },
      { description: 'Eco supply kit surcharge', quantity: 1, unit: 'visit', rate: 12 },
    ],
    taxRate: 8.25,
    depositPercent: 0,
    notes:
      'Sample rates only—replace with your package pricing. First visit may need a deep-clean rate if the home has not been serviced recently. Excludes laundry, dishes, and inside cabinets.',
  },
  content: {
    howToUse: [
      'Enter company and property details, then name the clean package.',
      'List rooms or square footage and which add-ons are included.',
      'Price the visit (flat or hours) plus add-ons; set tax and validity.',
      'Export the estimate PDF; after the visit, bill with /tools/cleaning-service-invoice/.',
    ],
    whatToInclude: [
      {
        heading: 'What belongs on a cleaning estimate',
        body: 'Property size or room count, frequency (one-time, weekly, biweekly), what is in a “standard” clean, priced add-ons, tax, and how long the quote holds. Say whether supplies are included.\n\nThis page is the pre-visit quote. After you clean, send /tools/cleaning-service-invoice/ so AP sees an invoice—not a reused estimate. Line-item habits: /guides/cleaning-invoice-rates-line-items/.',
      },
      {
        heading: 'Estimate vs invoice for cleaning',
        body: 'Estimates propose; invoices request payment. Keep package names identical across both PDFs so recurring clients recognize the charge. Deposits for move-out cleans belong on the estimate; balance due belongs on the invoice. Receipts for card payments: /guides/what-to-include-on-a-receipt/.',
      },
    ],
    workedExample: {
      heading: 'Worked example: BrightSide biweekly clean CL-EST-2026-077 (illustrative)',
      body: 'BrightSide Home Cleaning quotes Jordan Hale at 18 Barton Springs Rd, Austin (~1,650 sq ft, 3 bed / 2 bath) for biweekly service (valid until 2026-12-13). Scope: standard clean—kitchen counters/sink/appliance exteriors, baths, floors, dust reachable surfaces; no inside oven/fridge/windows unless add-ons are accepted. Base visit $165; optional inside oven $45 and inside fridge $40; eco supply surcharge $12/visit. Sample tax 8.25%; no deposit on recurring work in this example.\n\nNotes warn first visits may need a deep-clean rate if the home was neglected. After the clean, bill the same package names on /tools/cleaning-service-invoice/, not a relabeled estimate PDF.',
    },
    commonMistakes: [
      'Sending an estimate labeled as an invoice after the clean.',
      'Vague “standard clean” with no room list.',
      'Add-ons mentioned verbally but missing from the PDF.',
      'No first-visit deep-clean note for neglected homes.',
    ],
    tips: [
      'Walk through once before locking a recurring rate.',
      'Match package names on the later cleaning invoice.',
      'For exterior washes, use /tools/pressure-washing-estimate/. Leaf-season gutters belong on /tools/gutter-cleaning-estimate/; storefront or house glass belongs on /tools/window-cleaning-estimate/.',
    ],
    faq: [
      {
        question: 'What should a cleaning estimate include?',
        answer:
          'Property size or rooms, frequency, standard-clean checklist, add-on prices, tax, validity date, supply policy, and exclusions such as laundry or inside oven.',
      },
      {
        question: 'Cleaning estimate vs cleaning invoice?',
        answer:
          'Use this estimate before the visit to propose price. After the clean, bill with /tools/cleaning-service-invoice/. Do not reuse the estimate PDF as a request for payment.',
      },
      {
        question: 'Is this cleaning estimate template free?',
        answer:
          'Yes. Edit in the browser, preview live, and download PDF or DOCX with no account.',
      },
      {
        question: 'Flat rate or hourly for house cleaning?',
        answer:
          'Flat packages suit recurring homes you know. Hourly fits first visits and deep cleans with unknown clutter—cap hours in Notes when you use T&M.',
      },
      {
        question: 'Should I take a deposit on a cleaning estimate?',
        answer:
          'Recurring biweekly jobs often skip deposits. Move-out and deep cleans may take a booking deposit. State the rule on the PDF.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'cleaning-service-invoice',
    'quote-estimate-generator',
    'pressure-washing-estimate',
    'gutter-cleaning-estimate',
    'window-cleaning-estimate',
    'handyman-estimate',
    'contractor-invoice',
  ],
  publishedAt: '2026-11-29',
  updatedAt: '2026-12-28',
};
