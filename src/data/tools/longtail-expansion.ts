/**
 * Long-tail SEO tool presets (2026-12-18 expansion).
 * Kept in a separate module so peers can edit estimates.ts / contracts.ts without merge fights.
 */
import type { ToolDefinition } from './types';
import { clause } from './line-item-defaults';
import { depositInvoiceSources, estimateSources, formSources } from './shared-sources';

/** Final invoice after a deposit was already collected. */
export const finalInvoiceAfterDeposit: ToolDefinition = {
  slug: 'final-invoice-after-deposit',
  name: 'Final Invoice After Deposit',
  shortName: 'Final Invoice After Deposit',
  category: 'estimates-invoices',
  primaryKeyword: 'final invoice after deposit',
  secondaryKeywords: [
    'balance due invoice after deposit',
    'final invoice deposit credit',
    'invoice remaining balance after deposit',
    'deposit paid balance due invoice',
  ],
  title: 'Final Invoice After Deposit (Free PDF)',
  metaDescription:
    'Final invoice after deposit: full job total, deposit already paid as a credit, balance due now. Free PDF/Word—no signup. Cross-links deposit invoice.',
  h1: 'Final Invoice After Deposit',
  answerFirst:
    'A final invoice after deposit shows the full job total, tax if you collect it, the deposit already paid as a credit, and the balance due now. Fill those figures here, preview live, and export PDF or DOCX—nothing is uploaded. Collect the first ask with /tools/deposit-invoice-template/.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Final Invoice',
  toolVersion: '1.0',
  formulaNote:
    'Tax = full job total × (tax rate ÷ 100). Grand total = job total + tax. Balance due now = grand total − deposit already paid (credit). Deposit paid cannot exceed the grand total on this PDF.',
  fields: [
    { id: 'companyName', label: 'Company name', type: 'text', required: true, section: 'Your business' },
    { id: 'companyAddress', label: 'Company address', type: 'textarea', rows: 2, section: 'Your business' },
    { id: 'companyPhone', label: 'Phone', type: 'tel', section: 'Your business' },
    { id: 'companyEmail', label: 'Email', type: 'email', section: 'Your business' },
    { id: 'invoiceNumber', label: 'Final invoice #', type: 'text', required: true, section: 'Document' },
    { id: 'issueDate', label: 'Issue date', type: 'date', required: true, section: 'Document' },
    { id: 'dueDate', label: 'Due date', type: 'date', required: true, section: 'Document' },
    {
      id: 'jobReference',
      label: 'Job / estimate #',
      type: 'text',
      section: 'Document',
      help: 'Match the accepted estimate or deposit invoice reference.',
    },
    {
      id: 'depositInvoiceRef',
      label: 'Deposit invoice #',
      type: 'text',
      section: 'Document',
      help: 'The deposit PDF you already sent (example: DEP-2026-014).',
    },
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
      section: 'Amounts',
      help: 'Pre-tax contract or accepted estimate total (same base as the deposit invoice).',
    },
    {
      id: 'taxRate',
      label: 'Tax rate (%)',
      type: 'number',
      inputMode: 'decimal',
      min: 0,
      max: 100,
      step: 0.01,
      section: 'Amounts',
    },
    {
      id: 'depositPaid',
      label: 'Deposit already paid',
      type: 'currency',
      inputMode: 'decimal',
      min: 0,
      required: true,
      section: 'Amounts',
      help: 'Credit this amount against the grand total. Should match what cleared from the deposit invoice.',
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
    companyName: 'Summit Build Co.',
    companyAddress: '120 Industrial Way\nDenver, CO 80216',
    companyPhone: '(303) 555-0142',
    companyEmail: 'billing@summitbuild.example',
    invoiceNumber: 'INV-2026-014F',
    issueDate: '2026-12-28',
    dueDate: '2027-01-11',
    jobReference: 'CE-2026-014',
    depositInvoiceRef: 'DEP-2026-014',
    clientName: 'Jordan Lee',
    clientAddress: '88 Cedar Lane, Denver, CO 80220',
    projectDescription:
      'Closing bill for the Cedar Lane kitchen: cabinet boxes set, LVP installed, punch items signed off. Credits deposit DEP-2026-014. Plumbing and electrical stayed with other trades.',
    jobTotal: 12500,
    taxRate: 8.31,
    depositPaid: 6769.38,
    paymentInstructions:
      'ACH to Summit Build Co. or check payable to Summit Build Co. Reference INV-2026-014F. Balance due on receipt / by due date.',
    notes:
      'Sample figures only. Confirm tax treatment with your accountant. Deposit credit matches DEP-2026-014 (50% of grand).',
  },
  content: {
    howToUse: [
      'Enter company and client details, then the final invoice number, issue date, and due date.',
      'Reference the job/estimate and the deposit invoice you already collected.',
      'Set the full job total, tax rate, and the deposit already paid as a credit.',
      'Add payment details, preview the balance due, then export PDF or DOCX.',
    ],
    whatToInclude: [
      {
        heading: 'Final invoice vs deposit invoice',
        body: 'The deposit PDF asks for money up front and shows what remains later. This final invoice closes the job: same full total, deposit already paid as a credit, and the balance due now. Keep party names, job address, and the estimate number identical so AP can match the paper trail.\n\nBuild the first ask on /tools/deposit-invoice-template/. Mid-job percent-complete draws with retainage belong on /tools/progress-invoice/. Open line-item billing without a deposit credit belongs on /tools/contractor-invoice/.',
      },
      {
        heading: 'What belongs on the balance-due PDF',
        body: 'Name both parties, a unique final invoice number, the deposit invoice reference, the accepted estimate or contract number, the full job total, tax if you collect it, the deposit credit, and the balance due with a due date. Put ACH or check instructions on the same page.\n\nIf change orders raised the contract after the deposit, update the full job total here and note the CO numbers in Notes—do not silently shrink the deposit credit.',
      },
    ],
    workedExample: {
      heading: 'Sample: Cedar Lane close-out after the 50% hold (illustrative)',
      body: 'Walkthrough day on Cedar Lane. Summit Build Co. issues INV-2026-014F to Jordan Lee once cabinets and LVP are in and the punch list is signed. Pre-tax job total stays $12,500. Sample tax 8.31% makes the grand $13,538.75. The cleared hold on DEP-2026-014 was $6,769.38, so this PDF credits that amount and asks $6,769.37 by 2027-01-11.\n\nThe deposit PDF asked for money to lock the start week. This one closes the job. Rebuild the defaults, then swap in the amount that actually hit the bank. First ask lives on /tools/deposit-invoice-template/.',
    },
    commonMistakes: [
      'Sending a final total that never shows the deposit credit, so the client thinks they owe the full amount again.',
      'Using a different job number than the deposit PDF, so AP cannot match payments.',
      'Crediting a deposit that never cleared the bank.',
      'Skipping the due date on the balance-due ask.',
    ],
    tips: [
      'Match party names and the job address to the deposit invoice and accepted estimate.',
      'If retainage still sits unpaid, say so in Notes or bill it on a separate progress invoice.',
      'After the balance clears, mark the invoice paid and keep a receipt note with the same document number.',
      'California and other states can cap home-improvement downpayments—confirm local rules before you design the deposit stage.',
    ],
    faq: [
      {
        question: 'What is a final invoice after deposit?',
        answer:
          'It is the closing bill that shows the full job total, subtracts the deposit already paid as a credit, and states the balance due now. Pair it with the earlier deposit invoice so the paper trail stays clear.',
      },
      {
        question: 'Should the deposit credit match the deposit invoice?',
        answer:
          'Yes. Use the amount that actually cleared, not a rounded guess. Reference the deposit invoice number on this PDF so AP can reconcile both documents.',
      },
      {
        question: 'What if change orders raised the job total?',
        answer:
          'Update the full job total to include accepted change orders, keep the original deposit credit, and note the CO numbers. For mid-job draws with retainage, use /tools/progress-invoice/.',
      },
      {
        question: 'Is this the same as a progress invoice?',
        answer:
          'No. Progress invoices bill a percent complete (often with retainage). This page is for the closing balance after a deposit was already collected against the full job.',
      },
      {
        question: 'Can I download a final invoice after deposit for free?',
        answer:
          'Yes. Fill the fields, preview live, and export PDF or Word with no signup and no watermark. Entries stay in your browser.',
      },
    ],
    sources: depositInvoiceSources,
  },
  relatedSlugs: [
    'deposit-invoice-template',
    'contractor-invoice',
    'progress-invoice',
    'quote-estimate-generator',
    'construction-estimate-template',
    'invoice-late-fee-calculator',
  ],
  publishedAt: '2026-12-18',
  updatedAt: '2026-12-28',
};

/** Parental / guardian consent for minor tattoo sessions where local law allows. */
export const minorTattooConsent: ToolDefinition = {
  slug: 'minor-tattoo-consent-form',
  name: 'Minor Tattoo Consent Form',
  shortName: 'Minor Tattoo Consent',
  category: 'forms',
  primaryKeyword: 'minor tattoo consent form',
  secondaryKeywords: [
    'parental consent tattoo form',
    'guardian tattoo consent PDF',
    'underage tattoo release form',
    'tattoo consent for minors',
  ],
  title: 'Minor Tattoo Consent Form (Parent PDF)',
  metaDescription:
    'Minor tattoo consent form for parent/guardian: studio, DOB, guardian ID, risks, aftercare. Free PDF. Not legal/medical advice—many places restrict minors.',
  h1: 'Minor Tattoo Consent Form (Parent / Guardian)',
  answerFirst:
    'A minor tattoo consent form records studio and artist names, the minor’s identity and DOB, guardian authority and ID checks, design and placement, risks, and aftercare before a session. Customize this parental PDF and export PDF or DOCX. Not legal or medical advice—many jurisdictions restrict or ban tattooing minors.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: true,
  documentTitle: 'Minor Tattoo Consent & Guardian Release',
  toolVersion: '1.0',
  fields: [
    { id: 'studioName', label: 'Studio name', type: 'text', required: true, section: 'Studio' },
    { id: 'artistName', label: 'Artist name', type: 'text', required: true, section: 'Studio' },
    { id: 'studioLicense', label: 'Studio / artist license #', type: 'text', section: 'Studio' },
    { id: 'minorName', label: 'Minor legal name', type: 'text', required: true, section: 'Minor' },
    { id: 'minorDob', label: 'Minor date of birth', type: 'date', required: true, section: 'Minor' },
    { id: 'minorPhone', label: 'Minor phone (if any)', type: 'tel', section: 'Minor' },
    { id: 'guardianName', label: 'Parent / guardian legal name', type: 'text', required: true, section: 'Guardian' },
    {
      id: 'guardianRelationship',
      label: 'Relationship to minor',
      type: 'select',
      required: true,
      section: 'Guardian',
      options: [
        { value: 'Parent', label: 'Parent' },
        { value: 'Legal guardian', label: 'Legal guardian' },
        { value: 'Other court-appointed guardian', label: 'Other court-appointed guardian' },
      ],
    },
    { id: 'guardianPhone', label: 'Guardian phone', type: 'tel', required: true, section: 'Guardian' },
    { id: 'guardianEmail', label: 'Guardian email', type: 'email', section: 'Guardian' },
    { id: 'guardianAddress', label: 'Guardian address', type: 'textarea', rows: 2, section: 'Guardian' },
    { id: 'designDescription', label: 'Design description', type: 'textarea', rows: 3, required: true, section: 'Procedure' },
    { id: 'placement', label: 'Placement', type: 'text', required: true, section: 'Procedure' },
    { id: 'sessionDate', label: 'Session date', type: 'date', required: true, section: 'Procedure' },
    {
      id: 'guardianIdVerified',
      label: 'Guardian government ID verified',
      type: 'checkbox',
      section: 'Procedure',
    },
    {
      id: 'minorIdVerified',
      label: 'Minor ID / age proof verified (where applicable)',
      type: 'checkbox',
      section: 'Procedure',
    },
    {
      id: 'aftercareProvided',
      label: 'Aftercare instructions provided to guardian and minor',
      type: 'checkbox',
      section: 'Procedure',
    },
    { id: 'clauses', label: 'Acknowledgements', type: 'clauses', section: 'Acknowledgements' },
  ],
  defaults: {
    studioName: 'Northline Tattoo',
    artistName: 'L. Okonkwo',
    studioLicense: 'BA-MN-7721 (sample)',
    minorName: 'Samira Patel',
    minorDob: '2009-11-02',
    minorPhone: '',
    guardianName: 'Anika Patel',
    guardianRelationship: 'Parent',
    guardianPhone: '(612) 555-0188',
    guardianEmail: 'anika@client.invalid',
    guardianAddress: '918 Lyndale Ave S, Minneapolis, MN 55403',
    designDescription:
      'Small crescent moon, about 1.25 inches, black line only, from an approved stencil. Sample only—confirm local age rules before any session.',
    placement: 'Right ankle, outer side',
    sessionDate: '2026-12-28',
    guardianIdVerified: true,
    minorIdVerified: true,
    aftercareProvided: true,
    clauses: [
      clause(
        'authority',
        'Guardian authority',
        'I confirm I am the parent or legal guardian named above with authority to consent to this body-art procedure for the minor. I have presented valid photo identification. I am signing voluntarily.',
      ),
      clause(
        'age-law',
        'Age and local law',
        'I understand that many jurisdictions restrict or prohibit tattooing minors, or require notarized guardian consent, limited placements, or physician notes. The studio may refuse service when local rules are unclear. This form does not make an illegal procedure lawful.',
      ),
      clause(
        'risks',
        'Risks',
        'I understand tattooing involves puncture of the skin, possible pain, bleeding, scarring, allergic reaction, infection, and dissatisfaction with healed results. I have had an opportunity to ask questions on behalf of the minor.',
      ),
      clause(
        'health',
        'Health disclosure',
        'I have disclosed known allergies, medications, skin conditions, and relevant medical history for the minor to the artist. The minor is not under the influence of alcohol or impairing drugs.',
      ),
      clause(
        'design',
        'Design approval',
        'I approve the stencil placement and design described above for the minor. I understand minor variations can occur as the tattoo heals.',
      ),
      clause(
        'aftercare',
        'Aftercare',
        'I agree that the minor (and I) will follow written aftercare instructions. I understand improper aftercare increases infection and healing risks.',
      ),
      clause(
        'release',
        'Release',
        'To the extent allowed by law, I release the studio and artist from claims arising from risks I have acknowledged, except for gross negligence or willful misconduct. This is not a waiver of rights that cannot be waived under local law.',
      ),
      clause(
        'photos',
        'Photos',
        'I [ ] allow / [ ] decline (mark on signed copy) use of healed-process photos for studio portfolio, with the minor’s face obscured if requested.',
      ),
    ],
  },
  content: {
    howToUse: [
      'Enter studio, artist, minor, and guardian details.',
      'Describe design and placement; confirm guardian and minor ID checkboxes where your rules require them.',
      'Edit acknowledgement clauses to match studio policy and local body-art law.',
      'Export PDF for wet-ink or e-sign—only after you confirm minors are allowed for this procedure in your jurisdiction.',
    ],
    whatToInclude: [
      {
        heading: 'When a minor tattoo consent form applies',
        body: 'Use this page only where local law allows tattooing a minor with parent or guardian consent. Many states and counties ban tattooing under 18, limit placements, or require notarized forms. Adult clients belong on /tools/tattoo-consent-form-template/.\n\nStudio checklist narrative: /guides/tattoo-consent-documentation/. This generator is not a government form and is not legal or medical advice.',
      },
      {
        heading: 'Guardian authority, DOB, and age-law checks',
        body: 'Start with the minor’s date of birth and the guardian’s legal name, relationship, and phone. Check government photo ID for the guardian. Where regulations require it, also verify the minor’s age proof against that DOB. Photocopy only what local rules permit—full ID images may be restricted.\n\nAge-law is the gate, not the artwork. Refuse service when authority is unclear (for example a non-guardian relative without paperwork) or when the county bans tattooing under 18. Keep signed copies per local retention rules; this site does not store client forms.',
      },
      {
        heading: 'Risks, health, design, and aftercare',
        body: 'Ask about allergies, skin conditions, medications, and other disclosures your health department expects. Confirm stencil approval and that written aftercare went to both guardian and minor. Portfolio photo permission should stay optional.\n\nPaperwork never replaces sterile technique or age-law compliance.',
      },
    ],
    workedExample: {
      heading: 'Worked example: Minneapolis guardian session (illustrative)',
      body: 'Northline Tattoo / artist L. Okonkwo books Samira Patel (DOB 2009-11-02) with parent Anika Patel for a small crescent moon on the outer right ankle on 2026-12-28. Front desk writes the DOB on the packet, checks Anika’s photo ID, confirms Samira’s age proof, and only then lets the stencil go on. Aftercare is marked provided to both of them.\n\nNames, DOB, and ages are samples. Confirm your county’s minimum age, guardian presence, and notarization rules before any needle time. If the law bans minors, stop. Adult sessions stay on /tools/tattoo-consent-form-template/.',
    },
    commonMistakes: [
      'Using a minor form in a jurisdiction that bans tattooing under 18.',
      'Skipping guardian ID verification.',
      'Treating this PDF as a substitute for a required notarized state form.',
      'Collecting more medical detail than licensing rules require.',
    ],
    tips: [
      'Not legal or medical advice. Have counsel and your health department review your final form.',
      'Default adult clients to /tools/tattoo-consent-form-template/.',
      'Store signed forms securely; this site does not keep them.',
      'If the guardian needs an interpreter, document that they declined or accepted assistance.',
    ],
    faq: [
      {
        question: 'Can minors get tattoos with parental consent?',
        answer:
          'Only where local law allows it—and often only with specific guardian ID, notarization, or placement limits. Many places prohibit tattooing minors entirely. Check your state or county body-art code before you book.',
      },
      {
        question: 'Is this minor tattoo consent form legal advice?',
        answer:
          'No. It is an editable sample for studios that already know minors are permitted under their licensing rules. Consult a licensed attorney and your health department.',
      },
      {
        question: 'What if my state bans tattooing under 18?',
        answer:
          'Do not use this form to proceed. Refuse the session. Keep adult consent workflows on /tools/tattoo-consent-form-template/ for clients of legal age.',
      },
      {
        question: 'What should a parent tattoo consent form include?',
        answer:
          'Studio and artist identity, minor legal name and date of birth, guardian name/relationship/contact, ID checks, a note that local age law was confirmed, design and placement, risk and health acknowledgements, aftercare confirmation, and signature lines.',
      },
      {
        question: 'Is this minor tattoo consent form free?',
        answer:
          'Yes. Edit in the browser, preview live, and export PDF or DOCX with no signup. Not legal or medical advice.',
      },
    ],
    sources: formSources,
  },
  relatedSlugs: [
    'tattoo-consent-form-template',
    'piercing-consent-form-template',
    'simple-nda',
    'photography-contract-template',
  ],
  publishedAt: '2026-12-18',
  updatedAt: '2026-12-28',
};

/** Body piercing consent / release for licensed studios. */
export const piercingConsent: ToolDefinition = {
  slug: 'piercing-consent-form-template',
  name: 'Piercing Consent Form Template',
  shortName: 'Piercing Consent',
  category: 'forms',
  primaryKeyword: 'piercing consent form template',
  secondaryKeywords: [
    'body piercing consent form',
    'piercing release form',
    'piercing waiver template',
    'earlobe piercing consent PDF',
  ],
  title: 'Piercing Consent Form Template (Free PDF)',
  metaDescription:
    'Piercing consent form template: studio, piercer, jewelry type, placement, ID check, risks, aftercare. Free PDF/Word. Not legal or medical advice.',
  h1: 'Free Piercing Consent Form Template',
  answerFirst:
    'A piercing consent form records client identity, jewelry type and placement, health disclosures, risk and aftercare acknowledgements, and permission to proceed. Customize this studio template and export PDF or DOCX. Not legal or medical advice—follow local body-art licensing rules.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: true,
  documentTitle: 'Piercing Consent & Release',
  toolVersion: '1.0',
  fields: [
    { id: 'studioName', label: 'Studio name', type: 'text', required: true, section: 'Studio' },
    { id: 'piercerName', label: 'Piercer name', type: 'text', required: true, section: 'Studio' },
    { id: 'clientName', label: 'Client legal name', type: 'text', required: true, section: 'Client' },
    { id: 'clientDob', label: 'Date of birth', type: 'date', required: true, section: 'Client' },
    { id: 'clientPhone', label: 'Phone', type: 'tel', section: 'Client' },
    { id: 'clientEmail', label: 'Email', type: 'email', section: 'Client' },
    {
      id: 'jewelryType',
      label: 'Jewelry type / material',
      type: 'text',
      required: true,
      section: 'Procedure',
      help: 'Example: implant-grade titanium labret, 16g.',
    },
    { id: 'placement', label: 'Placement', type: 'text', required: true, section: 'Procedure' },
    { id: 'sessionDate', label: 'Session date', type: 'date', required: true, section: 'Procedure' },
    { id: 'idVerified', label: 'Government ID verified', type: 'checkbox', section: 'Procedure' },
    { id: 'aftercareProvided', label: 'Aftercare instructions provided', type: 'checkbox', section: 'Procedure' },
    { id: 'clauses', label: 'Acknowledgements', type: 'clauses', section: 'Acknowledgements' },
  ],
  defaults: {
    studioName: 'Cartilage & Co. Piercing',
    piercerName: 'S. Brennan',
    clientName: 'Devon Hale',
    clientDob: '1998-08-21',
    clientPhone: '(206) 555-0162',
    clientEmail: 'devon@client.invalid',
    jewelryType: 'Implant-grade titanium circular barbell, 16g (sample)',
    placement: 'Right helix',
    sessionDate: '2026-12-28',
    idVerified: true,
    aftercareProvided: true,
    clauses: [
      clause(
        'age',
        'Age and identity',
        'I confirm I am of legal age to receive a piercing in this jurisdiction and have presented valid photo identification. I am signing voluntarily.',
      ),
      clause(
        'risks',
        'Risks',
        'I understand piercing involves puncture of the skin/tissue, possible pain, bleeding, scarring, allergic reaction to jewelry metals, embedding, migration, infection, and dissatisfaction with healed results. I have had an opportunity to ask questions.',
      ),
      clause(
        'health',
        'Health disclosure',
        'I have disclosed known allergies (including metals), medications, skin conditions, pregnancy/nursing status, bleeding disorders, and relevant medical history to the piercer. I am not under the influence of alcohol or impairing drugs.',
      ),
      clause(
        'jewelry',
        'Jewelry and placement approval',
        'I approve the jewelry type/material and placement described above. I understand healing times vary by site and that downsizing or jewelry changes should follow studio aftercare guidance.',
      ),
      clause(
        'aftercare',
        'Aftercare',
        'I agree to follow written piercing aftercare instructions. I understand improper aftercare, swimming in unclean water, or early jewelry removal increases infection and healing risks.',
      ),
      clause(
        'release',
        'Release',
        'To the extent allowed by law, I release the studio and piercer from claims arising from risks I have acknowledged, except for gross negligence or willful misconduct. This is not a waiver of rights that cannot be waived under local law.',
      ),
      clause(
        'photos',
        'Photos',
        'I [ ] allow / [ ] decline (mark on signed copy) use of healed-process photos for studio portfolio, with face obscured if requested.',
      ),
    ],
  },
  content: {
    howToUse: [
      'Enter studio, piercer, and client details.',
      'Record jewelry type/material and placement; confirm ID and aftercare checkboxes.',
      'Edit acknowledgement clauses to match studio policy and local rules.',
      'Export PDF for wet-ink or e-sign workflows.',
    ],
    whatToInclude: [
      {
        heading: 'What a piercing consent form should cover',
        body: 'Identity and age verification, jewelry type and material, placement, health disclosures, risk acknowledgements, aftercare confirmation, photo permission, and signature lines. Adapt language to your state or county body-art codes.\n\nTattoo sessions use /tools/tattoo-consent-form-template/. Parent/guardian flows (where lawful) use /tools/minor-tattoo-consent-form/.',
      },
      {
        heading: 'Jewelry, metals, and aftercare',
        body: 'Name the jewelry gauge/style and material (for example implant-grade titanium) so allergies and downsizing conversations are on the record. Document that written aftercare was provided. Healing timelines differ by site—lobes are not the same as cartilage or oral piercings.\n\nRelease language must stay within what local law allows. Sterile technique still matters more than the PDF.',
      },
    ],
    workedExample: {
      heading: 'Worked example: adult helix piercing (illustrative)',
      body: 'Cartilage & Co. Piercing / piercer S. Brennan books adult client Devon Hale (DOB 1998-08-21) for a right helix with an implant-grade titanium circular barbell, 16g, on 2026-12-28. Staff check government ID, ask about nickel and other metal allergies, mark aftercare provided, and leave risk, health, jewelry, aftercare, release, and photo clauses editable.\n\nThis packet is about jewelry gauge, placement, and cartilage healing—not ink. Names are samples. Swap your studio details and follow local licensing checklists. Adult tattoo consent stays on /tools/tattoo-consent-form-template/. Guardian tattoo flows, where lawful, stay on /tools/minor-tattoo-consent-form/.',
    },
    commonMistakes: [
      'Skipping metal allergy questions.',
      'Using tattoo-only aftercare language for oral or cartilage sites.',
      'Assuming portfolio photo permission when the checkbox is blank.',
      'Using irreversible waiver language that local law prohibits.',
    ],
    tips: [
      'Not legal or medical advice. Have counsel and your health department review your final form.',
      'Store signed forms securely; this site does not store them.',
      'For minors, confirm local piercing age rules separately—do not assume tattoo rules match.',
      'Pair sterile single-use supplies with the signed form.',
    ],
    faq: [
      {
        question: 'Is a piercing waiver enough to avoid lawsuits?',
        answer:
          'No form eliminates all liability. Consent forms document informed agreement; they do not excuse unsafe practices. Consult an attorney about enforceable language in your area.',
      },
      {
        question: 'What should a piercing consent form include?',
        answer:
          'Client identity and age check, jewelry type/material, placement, health disclosures, risk acknowledgements, aftercare confirmation, optional photo permission, and signatures.',
      },
      {
        question: 'Do piercing consent forms have to meet local rules?',
        answer:
          'Yes—many health departments set minimum acknowledgements, age verification, and recordkeeping for body-art studios. Adapt this template to your licensing checklist.',
      },
      {
        question: 'Can I use the tattoo consent form for piercings?',
        answer:
          'Better to use this piercing-specific PDF so jewelry material and site aftercare are explicit. Keep tattoo sessions on /tools/tattoo-consent-form-template/.',
      },
      {
        question: 'Is this piercing consent form template free?',
        answer:
          'Yes. Edit in the browser, preview live, and export PDF or DOCX with no signup. Not legal or medical advice.',
      },
    ],
    sources: formSources,
  },
  relatedSlugs: [
    'tattoo-consent-form-template',
    'minor-tattoo-consent-form',
    'simple-nda',
    'photography-contract-template',
  ],
  publishedAt: '2026-12-18',
  updatedAt: '2026-12-28',
};

/** Trade preset — gutter cleaning estimate. */
export const gutterCleaningEstimate: ToolDefinition = {
  slug: 'gutter-cleaning-estimate',
  name: 'Gutter Cleaning Estimate Template',
  shortName: 'Gutter Cleaning Estimate',
  category: 'estimates-invoices',
  primaryKeyword: 'gutter cleaning estimate template',
  secondaryKeywords: [
    'gutter cleaning estimate',
    'gutter cleaning quote',
    'gutter clean estimate PDF',
    'downspout cleaning estimate',
  ],
  title: 'Gutter Cleaning Estimate Template (Free)',
  metaDescription:
    'Gutter cleaning estimate: linear feet, downspouts, debris haul, tax, deposit. Free PDF/Word—no signup. Live preview in your browser.',
  h1: 'Free Gutter Cleaning Estimate Template',
  answerFirst:
    'A gutter cleaning estimate prices linear feet of gutter, downspout flushes, debris haul-off, and any ladder or travel fee. Build yours here with a live preview and free PDF or DOCX export—no signup. Sample rates are illustrative.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Gutter Cleaning Estimate',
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
    {
      id: 'taxRate',
      label: 'Tax rate (%)',
      type: 'number',
      inputMode: 'decimal',
      min: 0,
      max: 100,
      step: 0.01,
      section: 'Pricing',
    },
    {
      id: 'depositPercent',
      label: 'Deposit required (%)',
      type: 'number',
      inputMode: 'decimal',
      min: 0,
      max: 100,
      section: 'Pricing',
    },
    { id: 'notes', label: 'Notes / exclusions', type: 'textarea', rows: 3, section: 'Notes' },
  ],
  defaults: {
    companyName: 'Maple Ridge Gutter Crew',
    companyAddress: '40 Mill Yard Rd\nGrand Rapids, MI 49503',
    companyPhone: '(616) 555-0139',
    companyEmail: 'bids@mapleridgegutter.example',
    estimateNumber: 'GC-2026-041',
    estimateDate: '2026-12-28',
    validUntil: '2027-01-18',
    clientName: 'Priya Shah',
    clientAddress: '1842 Oak Hollow Dr, Grand Rapids, MI 49506',
    projectName: 'Leaf-season gutter clean + downspout flush – 3 story',
    scope:
      'Hand-clean about 240 linear feet of K-style gutters on a three-story colonial after peak leaf drop. Flush six downspouts and clear outlet clogs at grade. Bag and haul wet leaves off-site. Guard removal, fascia repair, roof wash, and window glass are out unless listed.',
    lineItems: [
      { description: 'Gutter cleaning – K-style (3 story, leaf season)', quantity: 240, unit: 'lf', rate: 2.15 },
      { description: 'Downspout flush / outlet clear', quantity: 6, unit: 'ea', rate: 28 },
      { description: 'Debris haul-off (bagged leaves)', quantity: 1, unit: 'ls', rate: 55 },
      { description: 'Travel / setup (within service area)', quantity: 1, unit: 'ls', rate: 40 },
    ],
    taxRate: 6,
    depositPercent: 0,
    notes:
      'Sample rates only—replace with your production rates. Ice dams or packed elbows may need a return trip on a change order. Excludes gutter guards, repairs, roof work, and window cleaning.',
  },
  content: {
    howToUse: [
      'Enter company and property address, then name the gutter package.',
      'Note stories, linear feet, downspout count, and debris haul.',
      'Price lf, downspouts, haul-off, and travel as separate lines.',
      'Set tax and any deposit, preview totals, export PDF or DOCX.',
    ],
    whatToInclude: [
      {
        heading: 'What a gutter cleaning estimate should spell out',
        body: 'Approximate linear feet, story count, downspout count, whether debris is hauled off, and what is out—guards, repairs, roof wash, windows. Validity matters in leaf season.\n\nPair exterior washes with /tools/pressure-washing-estimate/ and glass work with /tools/window-cleaning-estimate/. After acceptance, bill on /tools/contractor-invoice/.',
      },
      {
        heading: 'Linear feet vs flat packages',
        body: 'Linear-foot lines help clients compare bids. Flat packages work for small townhomes when Notes still list lf and story count. Brittle fascia, bees nests, and glued-in guards are common extras—put unit prices in Notes or on a change order.',
      },
    ],
    workedExample: {
      heading: 'Worked example: Maple Ridge leaf-season clean GC-2026-041 (illustrative)',
      body: 'Maple Ridge Gutter Crew bids Priya Shah at 1842 Oak Hollow Dr in Grand Rapids (valid through 2027-01-18). Scope is a late-fall leaf clean: about 240 lf of three-story K-style, six downspout flushes, bagged haul-off. Guards, fascia, roof wash, and glass stay out. Lines: 240 lf × $2.15; 6 downspouts × $28; haul-off $55; travel $40. Sample tax 6%; no deposit on this seasonal visit.\n\nRates are examples only. Add /tools/window-cleaning-estimate/ if the client wants glass the same week.',
    },
    commonMistakes: [
      'One lump “gutter clean” with no lf or story count.',
      'Forgetting debris haul-off when HOA rules ban curb piles.',
      'Silent ladder/story surcharge.',
      'Bundling guard removal into the base price without a line.',
    ],
    tips: [
      'Photo overflow stains and sagging hangers before you lock a price.',
      'Match lf labels on the later contractor invoice.',
      'For handyman punch lists the same day, use /tools/handyman-estimate/.',
    ],
    faq: [
      {
        question: 'What should a gutter cleaning estimate include?',
        answer:
          'Property address, approximate linear feet, story count, downspout flushes, debris haul, tax, validity date, and exclusions such as guards, repairs, or roof wash.',
      },
      {
        question: 'How do you price gutter cleaning?',
        answer:
          'Many crews price by linear foot plus per-downspout flushes and a haul-off fee. Two-story and steep access often add a surcharge—state it on the PDF.',
      },
      {
        question: 'Is this gutter cleaning estimate template free?',
        answer:
          'Yes. Fill it in the browser, preview live, and download PDF or DOCX with no signup.',
      },
      {
        question: 'Gutter cleaning vs pressure washing estimate?',
        answer:
          'Use this page for gutters and downspouts. House/driveway soft wash belongs on /tools/pressure-washing-estimate/. Window glass belongs on /tools/window-cleaning-estimate/.',
      },
      {
        question: 'Should I take a deposit on a gutter cleaning estimate?',
        answer:
          'Small same-week cleans often skip deposits. Large commercial runs or busy leaf-season calendars may take a booking deposit. State the rule on the PDF.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'pressure-washing-estimate',
    'window-cleaning-estimate',
    'handyman-estimate',
    'cleaning-estimate',
    'quote-estimate-generator',
    'contractor-invoice',
  ],
  publishedAt: '2026-12-18',
  updatedAt: '2026-12-28',
};

/** Trade preset — window cleaning estimate. */
export const windowCleaningEstimate: ToolDefinition = {
  slug: 'window-cleaning-estimate',
  name: 'Window Cleaning Estimate Template',
  shortName: 'Window Cleaning Estimate',
  category: 'estimates-invoices',
  primaryKeyword: 'window cleaning estimate template',
  secondaryKeywords: [
    'window cleaning estimate',
    'window cleaning quote',
    'window wash estimate PDF',
    'interior exterior window cleaning quote',
  ],
  title: 'Window Cleaning Estimate Template (Free)',
  metaDescription:
    'Window cleaning estimate: panes, stories, interior/exterior, tracks, tax, deposit. Free PDF/Word—no signup. Live preview in your browser.',
  h1: 'Free Window Cleaning Estimate Template',
  answerFirst:
    'A window cleaning estimate prices panes or openings by story, interior vs exterior, tracks and screens, plus travel. Build yours here with a live preview and free PDF or DOCX export—no signup. Sample rates are illustrative.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Window Cleaning Estimate',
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
    {
      id: 'taxRate',
      label: 'Tax rate (%)',
      type: 'number',
      inputMode: 'decimal',
      min: 0,
      max: 100,
      step: 0.01,
      section: 'Pricing',
    },
    {
      id: 'depositPercent',
      label: 'Deposit required (%)',
      type: 'number',
      inputMode: 'decimal',
      min: 0,
      max: 100,
      section: 'Pricing',
    },
    { id: 'notes', label: 'Notes / exclusions', type: 'textarea', rows: 3, section: 'Notes' },
  ],
  defaults: {
    companyName: 'Pane & Track Window Co.',
    companyAddress: '88 Warehouse Ave\nBoise, ID 83702',
    companyPhone: '(208) 555-0174',
    companyEmail: 'quotes@panetrack.example',
    estimateNumber: 'WC-2026-071',
    estimateDate: '2026-12-28',
    validUntil: '2027-01-18',
    clientName: 'Elena Cho / Harbor Lane Books',
    clientAddress: '412 Main St, Boise, ID 83702',
    projectName: 'Storefront glass + tracks + screens – ground floor retail',
    scope:
      'Clean 16 large storefront panes (exterior street glass and interior shop glass) on a ground-floor bookstore. Wipe 8 accessible sill tracks. Remove, wash, and rehang 4 operable screens on the side office windows. High atrium glass, hard-water restoration, and vinyl lettering scrape-off are out unless listed. Water from the shop hose bib after close.',
    lineItems: [
      { description: 'Exterior storefront pane clean', quantity: 16, unit: 'pane', rate: 9 },
      { description: 'Interior storefront pane clean', quantity: 16, unit: 'pane', rate: 7.5 },
      { description: 'Track wipe (accessible sills)', quantity: 8, unit: 'opening', rate: 4 },
      { description: 'Screen remove / clean / rehang', quantity: 4, unit: 'ea', rate: 10 },
      { description: 'After-hours travel / setup', quantity: 1, unit: 'ls', rate: 45 },
    ],
    taxRate: 6,
    depositPercent: 25,
    notes:
      'Sample rates only—replace with your production rates. Construction dust or hard-water spots need a separate restoration line. Excludes atrium glass, gutters, and siding wash.',
  },
  content: {
    howToUse: [
      'Enter company and property address, then name the window package.',
      'Count panes or openings; note stories and interior vs exterior.',
      'Price panes, tracks, screens, and travel as separate lines.',
      'Set tax and deposit, preview totals, export PDF or DOCX.',
    ],
    whatToInclude: [
      {
        heading: 'What a window cleaning estimate should spell out',
        body: 'Pane or opening count, story height, interior vs exterior, tracks/screens, water source, and exclusions (skylights, hard-water restoration). Say whether ladder or pole work is included.\n\nGutters: /tools/gutter-cleaning-estimate/. Soft wash: /tools/pressure-washing-estimate/. After acceptance, bill on /tools/contractor-invoice/.',
      },
      {
        heading: 'Pane counts vs flat packages',
        body: 'Per-pane lines help a shop drop interior glass without rewriting the whole bid. Flat packages work for small storefronts when Notes still list pane, track, and screen counts. Construction dust and hard-water spots are common extras—price them separately.',
      },
    ],
    workedExample: {
      heading: 'Worked example: Harbor Lane Books storefront WC-2026-071 (illustrative)',
      body: 'Pane & Track Window Co. bids Elena Cho for Harbor Lane Books at 412 Main St in Boise (valid through 2027-01-18). After close: 16 storefront panes inside and out, 8 sill tracks wiped, 4 office screens washed and rehung. Atrium glass and hard-water restoration stay out. Lines: exterior 16 × $9; interior 16 × $7.50; tracks 8 × $4; screens 4 × $10; after-hours travel $45. Sample tax 6%; 25% deposit to hold the night slot.\n\nRates are examples only. Add /tools/gutter-cleaning-estimate/ if overflow stains need a gutter visit the same week.',
    },
    commonMistakes: [
      'Counting “windows” when the client means panes or lites.',
      'Silent two-story surcharge.',
      'Bundling hard-water restoration into a standard clean.',
      'No note on screens or tracks.',
    ],
    tips: [
      'Photo hard-water stains before you lock a price.',
      'Match pane labels on the later contractor invoice.',
      'For exterior soft wash the same week, use /tools/pressure-washing-estimate/.',
    ],
    faq: [
      {
        question: 'What should a window cleaning estimate include?',
        answer:
          'Property address, pane or opening count, stories, interior vs exterior, tracks/screens, tax, deposit, validity date, water source, and exclusions such as skylights or hard-water restoration.',
      },
      {
        question: 'Interior and exterior on the same quote?',
        answer:
          'Yes—list them as separate lines so the client can accept exterior-only without rewriting the PDF.',
      },
      {
        question: 'Is this window cleaning estimate template free?',
        answer:
          'Yes. Fill it in the browser, preview live, and download PDF or DOCX with no signup.',
      },
      {
        question: 'Window cleaning vs gutter cleaning estimate?',
        answer:
          'Use this page for glass, tracks, and screens. Gutters and downspouts belong on /tools/gutter-cleaning-estimate/. Soft wash of siding belongs on /tools/pressure-washing-estimate/.',
      },
      {
        question: 'Should I take a deposit on a window cleaning estimate?',
        answer:
          'Recurring ground-floor jobs often skip deposits. Multi-story or first-time commercial runs may take a booking deposit. State the rule on the PDF.',
      },
    ],
    sources: estimateSources,
  },
  relatedSlugs: [
    'gutter-cleaning-estimate',
    'pressure-washing-estimate',
    'cleaning-estimate',
    'handyman-estimate',
    'quote-estimate-generator',
    'contractor-invoice',
  ],
  publishedAt: '2026-12-18',
  updatedAt: '2026-12-28',
};
