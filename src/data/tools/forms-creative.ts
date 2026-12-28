import type { ToolDefinition } from './types';
import { clause } from './line-item-defaults';
import { formSources, ftcEndorsements, hudFairHousing, copyrightPhotographers } from './shared-sources';

export const tattooConsent: ToolDefinition = {
  slug: 'tattoo-consent-form-template',
  name: 'Tattoo Consent Form Template',
  shortName: 'Tattoo Consent',
  category: 'forms',
  primaryKeyword: 'tattoo consent form template',
  secondaryKeywords: [
    'tattoo release form',
    'tattoo waiver template',
    'tattoo client consent PDF',
  ],
  title: 'Free Tattoo Consent Form (Printable PDF)',
  metaDescription:
    'Free printable tattoo consent form: ID check, design, health disclosure, aftercare, signature. Export PDF/Word. Not legal or medical advice.',
  h1: 'Free Tattoo Consent Form (Printable)',
  answerFirst:
    'A tattoo consent form (printable PDF) records client identity, design placement, health disclosures, risk and aftercare acknowledgements, and permission to proceed. Customize this studio template and export PDF or DOCX. Not legal or medical advice—follow local body-art licensing rules.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: true,
  documentTitle: 'Tattoo Consent & Release',
  toolVersion: '1.0',
  fields: [
    { id: 'studioName', label: 'Studio name', type: 'text', required: true, section: 'Studio' },
    { id: 'artistName', label: 'Artist name', type: 'text', required: true, section: 'Studio' },
    { id: 'clientName', label: 'Client legal name', type: 'text', required: true, section: 'Client' },
    { id: 'clientDob', label: 'Date of birth', type: 'date', required: true, section: 'Client' },
    { id: 'clientPhone', label: 'Phone', type: 'tel', section: 'Client' },
    { id: 'clientEmail', label: 'Email', type: 'email', section: 'Client' },
    { id: 'designDescription', label: 'Design description', type: 'textarea', rows: 3, required: true, section: 'Procedure' },
    { id: 'placement', label: 'Placement', type: 'text', required: true, section: 'Procedure' },
    { id: 'sessionDate', label: 'Session date', type: 'date', required: true, section: 'Procedure' },
    { id: 'idVerified', label: 'Government ID verified', type: 'checkbox', section: 'Procedure' },
    { id: 'aftercareProvided', label: 'Aftercare instructions provided', type: 'checkbox', section: 'Procedure' },
    { id: 'clauses', label: 'Acknowledgements', type: 'clauses', section: 'Acknowledgements' },
  ],
  defaults: {
    studioName: 'InkHarbor Studio',
    artistName: 'R. Nguyen',
    clientName: 'Jordan Avery',
    clientDob: '1994-03-12',
    clientPhone: '(503) 555-0144',
    clientEmail: 'jordan@client.invalid',
    designDescription: 'Blackwork botanical band, approximately 4 inches wide, based on approved stencil.',
    placement: 'Left forearm',
    sessionDate: '2026-10-25',
    idVerified: true,
    aftercareProvided: true,
    clauses: [
      clause('age', 'Age and identity', 'I confirm I am of legal age to receive a tattoo in this jurisdiction and have presented valid photo identification. I am signing voluntarily.'),
      clause('risks', 'Risks', 'I understand tattooing involves puncture of the skin, possible pain, bleeding, scarring, allergic reaction, infection, and dissatisfaction with healed results. I have had an opportunity to ask questions.'),
      clause('health', 'Health disclosure', 'I have disclosed known allergies, medications, skin conditions, pregnancy/nursing status, and relevant medical history to the artist. I am not under the influence of alcohol or impairing drugs.'),
      clause('design', 'Design approval', 'I approve the stencil placement and design described above. I understand minor variations can occur as the tattoo heals.'),
      clause('aftercare', 'Aftercare', 'I agree to follow written aftercare instructions. I understand improper aftercare increases infection and healing risks.'),
      clause('release', 'Release', 'To the extent allowed by law, I release the studio and artist from claims arising from risks I have acknowledged, except for gross negligence or willful misconduct. This is not a waiver of rights that cannot be waived under local law.'),
      clause('photos', 'Photos', 'I [ ] allow / [ ] decline (mark on signed copy) use of healed-process photos for studio portfolio, with face obscured if requested.'),
    ],
  },
  content: {
    howToUse: [
      'Enter studio, artist, and client details.',
      'Describe design and placement; confirm ID and aftercare checkboxes.',
      'Edit acknowledgement clauses to match studio policy and local rules.',
      'Export PDF for wet-ink or e-sign workflows.',
    ],
    whatToInclude: [
      {
        heading: 'What a tattoo consent form should cover',
        body: 'Identity and age verification, design description and placement, health disclosures, risk acknowledgements, aftercare confirmation, photo/portfolio permission, and a signature block with date and artist name. Adapt language to your state or county body-art codes—do not treat this as a licensed medical or attorney-reviewed form.\n\nStudio checklist narrative lives at /guides/tattoo-consent-documentation/. Generate the fillable PDF here so intake fields match what artists actually ask before the stencil goes on.',
      },
      {
        heading: 'ID check and age / guardian rules',
        body: 'Record that government photo ID was verified (and the ID type where regulations allow) before any stencil. Minors need guardian consent only where local law allows tattooing minors; many areas prohibit certain placements or require notarized guardian forms. Where that work is lawful, use /tools/minor-tattoo-consent-form/ so DOB, guardian ID, and age-law checks sit on their own packet. Write an expired-ID policy so the front desk does not invent one under pressure.\n\nPhotocopy only what regulations permit—full ID images may be restricted in your state. Keep copies per local retention rules in an access-controlled folder; this site does not store client forms.',
      },
      {
        heading: 'Health disclosures and risk acknowledgements',
        body: 'Ask about allergies to inks or metals, skin conditions, bleeding disorders, pregnancy or nursing, immunosuppression, and recent sunburn on the site before you start. Prefer yes/no questions with space for medication names over open-ended boxes clients skip. The form should state that the client answered truthfully and understands risks including infection, scarring, and allergic reaction.\n\nRefuse service when medical risk is unclear and refer clients to a physician when appropriate. Follow your local health department rules and any OSHA bloodborne-pathogen requirements that apply to your studio—national education pages are not a substitute for the body-art regulations that license your shop.',
      },
      {
        heading: 'Design approval, aftercare, and photos',
        body: 'Describe the design and placement in plain language and confirm stencil approval (many shops keep a phone photo of the placed stencil). Document that written aftercare was provided and acknowledged; hand the client a separate aftercare sheet they can take home. Portfolio photography should be a separate allow/decline checkbox so marketing use is optional and faces can be obscured when requested.\n\nRelease language must stay within what local law allows—do not invent irreversible waivers that your board or counsel would reject. Pair sterile technique with the signed form; paperwork never replaces hygiene.',
      },
    ],
    workedExample: {
      heading: 'Worked example: blackwork forearm session (illustrative)',
      body: 'InkHarbor Studio / artist R. Nguyen books Jordan Avery (DOB 1994-03-12) for a left-forearm blackwork botanical band about 4 inches wide, based on an approved stencil, on 2026-10-25. Staff check government ID, mark ID verified and aftercare provided, and leave the risk, health, design, aftercare, release, and photo acknowledgement clauses editable for studio policy.\n\nBefore needle time, Jordan initials health answers, confirms stencil placement on a phone photo filed with the appointment, and marks portfolio photo preference. After the session, the signed PDF sits in the studio’s secure client folder—not on Docuklin. Numbers and names are samples; swap your studio details and follow local licensing checklists.',
    },
    commonMistakes: [
      'Skipping ID verification documentation.',
      'Using irreversible waiver language that local law prohibits.',
      'No record of stencil approval photos.',
      'Collecting more medical detail than licensing rules require.',
      'Leaving portfolio photo permission blank so marketing use is assumed.',
    ],
    tips: [
      'Store signed forms securely per privacy law; this site does not store them.',
      'Not legal or medical advice. Have counsel and your health department review your final form.',
      'Open /guides/tattoo-consent-documentation/ for studio checklists, then generate the PDF here.',
      'Piercing jewelry and placement belong on /tools/piercing-consent-form-template/, not this tattoo packet.',
      'If a client needs an interpreter, document that they declined or accepted interpreter assistance.',
    ],
    faq: [
      {
        question: 'Is a tattoo waiver enough to avoid lawsuits?',
        answer:
          'No form eliminates all liability. Consent forms document informed agreement; they do not excuse unsafe practices. Consult an attorney about enforceable language in your area.',
      },
      {
        question: 'Can minors use this form?',
        answer:
          'Only where local law allows tattooing minors—and then typically with parent/guardian consent and ID rules. Default this tool for adults of legal age. Where minors are allowed, use /tools/minor-tattoo-consent-form/.',
      },
      {
        question: 'Do tattoo consent forms have to meet state or local rules?',
        answer:
          'Yes—many health departments set minimum acknowledgements, age verification, and recordkeeping for body-art studios. Adapt this template to your licensing checklist; it is not a substitute for required government forms.',
      },
      {
        question: 'How long should studios keep signed consent forms?',
        answer:
          'Follow your local body-art regulations and privacy rules; many studios retain records for several years after the session. Store signed PDFs securely—this site does not keep client forms.',
      },
      {
        question: 'Should aftercare instructions be part of consent?',
        answer:
          'Document that aftercare was provided and acknowledged. Separate written aftercare handouts still help clients heal correctly; the consent form proves they received guidance before the session.',
      },
      {
        question: 'What health disclosures belong on a tattoo consent form?',
        answer:
          'Ask only what your local rules and safe practice require—typically allergies, skin conditions, medications, pregnancy status where relevant, and blood-borne pathogen acknowledgements—without collecting unnecessary medical detail.',
      },
      {
        question: 'Should portfolio photos be on the consent form?',
        answer:
          'Yes—use an allow/decline checkbox (and face-obscure option when needed) so marketing use is not assumed. Keep healing-process photos optional and separate from the risk acknowledgements.',
      },
      {
        question: 'Is this tattoo consent form free?',
        answer:
          'Yes. Edit in the browser, preview live, and export PDF or DOCX with no signup. Not legal or medical advice—match your health department checklist before you rely on it.',
      },
    ],
    sources: formSources,
  },
  relatedSlugs: [
    'minor-tattoo-consent-form',
    'piercing-consent-form-template',
    'simple-nda',
    'photography-contract-template',
  ],
  publishedAt: '2026-10-19',
  updatedAt: '2026-12-28',
};

export const rentalApplication: ToolDefinition = {
  slug: 'rental-lease-application',
  name: 'Rental / Lease Application Form',
  shortName: 'Rental Application',
  category: 'forms',
  primaryKeyword: 'rental application form',
  secondaryKeywords: [
    'lease application template',
    'tenant application form',
    'residential rental application PDF',
  ],
  title: 'Rental Application Form: Free Template (PDF)',
  metaDescription:
    'Residential rental application with applicant info, employment, rental history, references and screening consent. Free PDF.',
  h1: 'Free Rental Application Form Generator',
  answerFirst:
    'A rental or lease application collects applicant contact details, desired unit, employment/income, rental history, references, and authorization to verify information. Fill this form in your browser and export PDF or DOCX. It is not a lease and must be used in line with fair housing laws.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: true,
  documentTitle: 'Residential Rental Application',
  toolVersion: '1.0',
  fields: [
    { id: 'propertyAddress', label: 'Property address', type: 'text', required: true, section: 'Property' },
    { id: 'unit', label: 'Unit #', type: 'text', section: 'Property' },
    { id: 'desiredMoveIn', label: 'Desired move-in', type: 'date', section: 'Property' },
    { id: 'monthlyRent', label: 'Listed monthly rent', type: 'currency', inputMode: 'decimal', section: 'Property' },
    { id: 'applicantName', label: 'Applicant full name', type: 'text', required: true, section: 'Applicant' },
    { id: 'applicantEmail', label: 'Email', type: 'email', required: true, section: 'Applicant' },
    { id: 'applicantPhone', label: 'Phone', type: 'tel', required: true, section: 'Applicant' },
    { id: 'dob', label: 'Date of birth', type: 'date', section: 'Applicant' },
    { id: 'currentAddress', label: 'Current address', type: 'textarea', rows: 2, required: true, section: 'Housing history' },
    { id: 'currentLandlord', label: 'Current landlord / contact', type: 'text', section: 'Housing history' },
    { id: 'yearsAtAddress', label: 'Years at current address', type: 'number', inputMode: 'decimal', min: 0, step: 0.1, section: 'Housing history' },
    { id: 'employer', label: 'Employer', type: 'text', section: 'Income' },
    { id: 'jobTitle', label: 'Job title', type: 'text', section: 'Income' },
    { id: 'monthlyIncome', label: 'Gross monthly income', type: 'currency', inputMode: 'decimal', section: 'Income' },
    { id: 'otherOccupants', label: 'Other occupants', type: 'textarea', rows: 2, section: 'Household' },
    { id: 'pets', label: 'Pets', type: 'text', section: 'Household' },
    { id: 'references', label: 'References', type: 'textarea', rows: 3, section: 'References' },
    { id: 'authorization', label: 'Applicant authorization statement', type: 'textarea', rows: 3, section: 'Authorization' },
  ],
  defaults: {
    propertyAddress: '912 Maple Ave',
    unit: '2B',
    desiredMoveIn: '2026-12-01',
    monthlyRent: 1650,
    applicantName: 'Avery Quinn',
    applicantEmail: 'avery@applicant.invalid',
    applicantPhone: '(312) 555-0162',
    dob: '1992-07-08',
    currentAddress: '200 W Lake St #4, Chicago, IL 60601',
    currentLandlord: 'Lakeview Properties – (312) 555-0111',
    yearsAtAddress: 2.5,
    employer: 'Bright Analytics',
    jobTitle: 'Operations coordinator',
    monthlyIncome: 5200,
    otherOccupants: 'None',
    pets: 'One cat, 8 lbs, vaccinated',
    references: 'Sam Patel (colleague) (312) 555-0188\nRiley Gomez (prior landlord) (773) 555-0122',
    authorization:
      'I certify that information provided is true and authorize the landlord or agent to verify credit, rental, and employment history as permitted by law. I understand this application is not a lease.',
  },
  content: {
    howToUse: [
      'Enter property and applicant details.',
      'Complete housing, income, and reference sections.',
      'Confirm the authorization statement; export PDF.',
    ],
    whatToInclude: [
      {
        heading: 'Fair and useful rental applications',
        body: 'Ask only for information you will consistently use to evaluate applicants. Follow fair housing rules—do not use the form to discriminate based on protected characteristics. See HUD fair housing resources for baseline obligations.\n\nUse the same questions and screening order for every applicant. Income and employment fields support a consistent “income-to-rent” review pattern you set in writing—not ad hoc rules invented per applicant.',
      },
      {
        heading: 'Housing history and landlord references',
        body: 'Current address, years at address, and prior landlord contact give you someone to call besides the applicant. Note roommate or guarantor expectations in Other occupants when your policy allows cosigners.\n\nIf you charge an application fee, state the amount and what screening it covers where local law requires disclosure. This form is intake paperwork, not a lease—approved tenants still sign a lease drafted for your jurisdiction.',
      },
      {
        heading: 'Authorization and sensitive data',
        body: 'The authorization block should cover credit, rental, and employment checks you actually run, plus how you store copies. Collect government ID numbers only when your screening vendor requires them and you have a secure process.\n\nPets, vehicles, and smoking policies belong on the application when they affect eligibility under your written rules. Do not use optional fields to probe protected characteristics.',
      },
    ],
    workedExample: {
      heading: 'Worked example: unit 2B at Maple Ave (illustrative)',
      body: 'Landlord posts unit 2B at 912 Maple Ave for $1,650/month with a desired 2026-12-01 move-in. Avery Quinn lists two-and-a-half years at 200 W Lake St with landlord Lakeview Properties, gross income $5,200 from Bright Analytics, one cat (8 lbs, vaccinated), and two references. The authorization line covers permitted screening; Avery signs knowing the packet is not a lease.\n\nAfter approval, Avery gets a separate lease—not this PDF. Numbers and names are samples; match fair housing and screening rules in your city before you rely on the form.',
    },
    commonMistakes: [
      'Treating an application as a signed lease.',
      'Collecting unnecessary sensitive data without a secure process.',
    ],
    tips: [
      'Not legal advice. Pair approved applications with a proper lease reviewed for your jurisdiction.',
      'Disclose application fees where required by local law.',
      'Studios that also take walk-in clients keep body-art consent on /tools/tattoo-consent-form-template/, separate from this rental packet.',
    ],
    faq: [
      {
        question: 'Does this create a tenancy?',
        answer:
          'No. An application requests consideration; a lease (or local equivalent) creates tenancy after approval and signing.',
      },
      {
        question: 'Can landlords run credit checks?',
        answer:
          'Often yes with authorization and compliance with credit-reporting and privacy laws. Provide required disclosures for your country/state.',
      },
      {
        question: 'How does fair housing affect rental applications?',
        answer:
          'Use the same questions and screening criteria for every applicant. Do not ask for or use information to discriminate based on protected characteristics—see HUD fair housing resources for U.S. baseline obligations.',
      },
      {
        question: 'What should a rental application include?',
        answer:
          'Applicant contact details, desired unit and move-in, housing history, employment/income, other occupants, pets if relevant, references, and written authorization to verify information as permitted by law.',
      },
      {
        question: 'Are application fees allowed?',
        answer:
          'Many places allow reasonable application or screening fees if disclosed and locally regulated. State the amount and what it covers; some jurisdictions cap fees or require refunds when no screening occurs.',
      },
      {
        question: 'How is a rental application different from a lease?',
        answer:
          'The application is a screening packet; the lease (or local equivalent) is the binding occupancy agreement after approval. Never treat a signed application alone as permission to move in.',
      },
    ],
    sources: formSources,
  },
  relatedSlugs: ['simple-nda', 'quote-estimate-generator', 'tattoo-consent-form-template'],
  publishedAt: '2026-10-19',
  updatedAt: '2026-12-18',
};

export const podcastScript: ToolDefinition = {
  slug: 'podcast-script-template',
  name: 'Podcast Script Template',
  shortName: 'Podcast Script',
  category: 'creative-templates',
  primaryKeyword: 'podcast script template',
  secondaryKeywords: [
    'podcast episode script',
    'interview podcast outline',
    'podcast show notes template',
  ],
  title: 'Free Podcast Script Template (Episode PDF)',
  metaDescription:
    'Free podcast script template: cold open, segments, interview cues, CTA, and show notes. Live preview; export PDF/DOCX—no signup.',
  h1: 'Free Podcast Script Template',
  answerFirst:
    'A podcast script template outlines the cold open, intro, segments or interview beats, transitions, CTA, and outro so hosts stay on time and on message. Fill this planner in your browser, preview the rundown, and export PDF or DOCX—nothing is uploaded.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Podcast Episode Script',
  toolVersion: '1.0',
  fields: [
    { id: 'showName', label: 'Show name', type: 'text', required: true, section: 'Episode' },
    { id: 'episodeNumber', label: 'Episode #', type: 'text', required: true, section: 'Episode' },
    { id: 'episodeTitle', label: 'Episode title', type: 'text', required: true, section: 'Episode' },
    { id: 'hostName', label: 'Host(s)', type: 'text', required: true, section: 'Episode' },
    { id: 'guestName', label: 'Guest (optional)', type: 'text', section: 'Episode' },
    { id: 'targetMinutes', label: 'Target length (minutes)', type: 'number', inputMode: 'numeric', min: 1, section: 'Episode' },
    { id: 'coldOpen', label: 'Cold open / hook', type: 'textarea', rows: 3, required: true, section: 'Script' },
    { id: 'intro', label: 'Intro & housekeeping', type: 'textarea', rows: 3, section: 'Script' },
    { id: 'segment1', label: 'Segment 1', type: 'textarea', rows: 4, required: true, section: 'Script' },
    { id: 'segment2', label: 'Segment 2', type: 'textarea', rows: 4, section: 'Script' },
    { id: 'segment3', label: 'Segment 3 / interview beats', type: 'textarea', rows: 4, section: 'Script' },
    { id: 'cta', label: 'CTA / sponsor read', type: 'textarea', rows: 2, section: 'Script' },
    { id: 'outro', label: 'Outro', type: 'textarea', rows: 2, section: 'Script' },
    { id: 'showNotes', label: 'Show notes / links', type: 'textarea', rows: 3, section: 'Publish' },
  ],
  defaults: {
    showName: 'Ops in the Open',
    episodeNumber: '42',
    episodeTitle: 'How small teams ship documentation customers actually use',
    hostName: 'Nina Park',
    guestName: 'Dev Patel (docs lead)',
    targetMinutes: 28,
    coldOpen: '“We deleted our 90-page PDF and support tickets dropped—here’s the 3-page system that replaced it.”',
    intro: 'Welcome + guest intro + episode promise. Reminder: subscribe and rate. Disclose if sponsored.',
    segment1: 'Problem framing (5 min): why internal docs rot; quick audience poll question for later social clip.',
    segment2: 'Framework (10 min): job-to-be-done pages, owners, review cadence. Guest story: onboarding doc rewrite.',
    segment3: 'Tactical list (8 min): templates, analytics on doc search, killing zombie pages. Audience Q tease.',
    cta: 'Try the free checklist linked in show notes. Sponsor: time-tracking tool — midroll 60s.',
    outro: 'Credits, next episode tease, how to contact the show.',
    showNotes: '- Guest site\n- Checklist URL\n- Transcript timestamps to add post-edit',
  },
  content: {
    howToUse: [
      'Name the episode and target length.',
      'Write hook, segments, CTA, and outro in plain language (bullet cues are fine).',
      'Export PDF for the recording booth or co-host.',
    ],
    whatToInclude: [
      {
        heading: 'Podcast episode outline',
        body: 'Use this podcast outline template to sequence cold open, intro, segments or interview beats, transitions, CTA, and outro before you record. The same form works as a podcast episode template for show notes after the take.\n\nDeep structure notes: /guides/podcast-script-structure/.',
      },
      {
        heading: 'Script vs outline',
        body: 'Interview shows often use bullet cues; narrative shows need tighter scripts. Either way, mark timed segments, ad slots, and pronunciation notes for names.\n\nPut the FTC-style sponsorship reminder in Intro & housekeeping when a read is paid—disclose before listeners hear the ad, not buried in post-roll show notes.',
      },
      {
        heading: 'Cold open and segment timing',
        body: 'The cold open should promise one concrete takeaway in under ninety seconds so editors can clip it for social. Segment blocks should sum to Target length minus intro, midroll, and outro so you do not overrun a 30-minute slot.\n\nInterview beats work best as question lists with “listen for” notes (stories, numbers the guest will cite) rather than paragraphs the host reads verbatim.',
      },
      {
        heading: 'CTA, outro, and show notes',
        body: 'Place sponsor reads where your ad network expects them—often mid-episode, not after the outro music starts. Outro should name the next episode or mailing list once, not three competing CTAs.\n\nShow notes are for links, guest handles, and transcript timestamps you add in post. Export PDF for the booth; paste finalized links into your host CMS after publish.',
      },
    ],
    workedExample: {
      heading: 'Worked example: Episode 42 interview rundown (illustrative)',
      body: 'Ops in the Open Episode 42 (“How small teams ship documentation customers actually use”) targets 28 minutes. Host Nina Park opens with a forty-five-second cold hook, introduces guest Dev Patel, runs three timed blocks (problem framing ~5 min, framework ~10 min, tactical list ~8 min), inserts a sixty-second sponsor read mid-episode, and closes with credits plus a next-episode tease. Show-notes lines stay blank in the booth PDF and get URLs after edit.\n\nNames and timings are samples—tighten or loosen segments for your format, but keep the sponsor disclosure before the paid read.',
    },
    commonMistakes: ['No timed segments', 'CTA buried after the outro music'],
    tips: [
      'Record cold open twice; pick the better energy in edit.',
      'Use this free podcast script template before you hit record so timed segments and sponsor reads stay visible.',
      'Read the podcast script structure guide for a 28-minute interview outline, then export PDF from this page.',
      'Studio interviews that film tattoo sessions still need /tools/tattoo-consent-form-template/ for client risk acknowledgements—this script is not a waiver.',
    ],
    faq: [
      {
        question: 'Should every podcast be fully scripted?',
        answer:
          'No. Use full scripts for solo storytelling; use run-of-show outlines for interviews so conversation stays natural.',
      },
      {
        question: 'What is a podcast script template?',
        answer:
          'A podcast script template is a timed rundown for hook, intro, segments or interview questions, any sponsor read, and outro. Fill this free template in your browser and export PDF for the booth.',
      },
      {
        question: 'Do I need a word-for-word podcast script?',
        answer:
          'Only for tightly produced narrative or ad reads. Most interview shows work better with timed segment cues and question lists so hosts stay present with the guest.',
      },
      {
        question: 'How long should a 30-minute episode script be?',
        answer:
          'Plan segments that sum to your target—e.g. 1–2 minutes cold open, short intro, two or three content blocks, CTA, and outro. Leave buffer for laughs, tangents, and midroll ads.',
      },
      {
        question: 'What belongs in a podcast intro?',
        answer:
          'Show identity, host/guest names, episode promise, and any required disclosures (sponsorships). Keep housekeeping short so listeners reach the first content beat quickly.',
      },
      {
        question: 'What formats can I export from this template?',
        answer:
          'Export PDF or DOCX for the booth, co-host, or producer. The template is a planning document—not a DAW session—so timings are guides you confirm while recording.',
      },
      {
        question: 'Where do sponsor disclosures go on a podcast script?',
        answer:
          'State paid partnerships in the intro or immediately before the sponsor read, per FTC endorsement guidance. Do not hide disclosures only in uploaded show notes after the episode airs.',
      },
    ],
    sources: [ftcEndorsements],
  },
  relatedSlugs: [
    'real-estate-flyer-template',
    'videography-contract',
    'quote-estimate-generator',
    'tattoo-consent-form-template',
  ],
  publishedAt: '2026-10-19',
  updatedAt: '2026-12-18',
};

export const realEstateFlyer: ToolDefinition = {
  slug: 'real-estate-flyer-template',
  name: 'Real Estate Flyer Template',
  shortName: 'Real Estate Flyer',
  category: 'creative-templates',
  primaryKeyword: 'real estate flyer template',
  secondaryKeywords: [
    'property flyer template',
    'house for sale flyer',
    'open house flyer generator',
  ],
  title: 'Real Estate Flyer Template: Free Listing Maker',
  metaDescription:
    'Free real estate flyer / property flyer maker: beds, baths, features, photos, and agent contact. Live preview and PDF/Word export—no signup.',
  h1: 'Free Real Estate Flyer Template',
  answerFirst:
    'A real estate flyer (property flyer) lists address, beds/baths, key features, photos, and agent contact so buyers can scan the listing fast. Fill this property flyer maker in your browser and export PDF or DOCX—nothing is uploaded.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: false,
  documentTitle: 'Property Flyer',
  toolVersion: '1.0',
  fields: [
    { id: 'headline', label: 'Headline', type: 'text', required: true, section: 'Listing' },
    { id: 'address', label: 'Property address', type: 'text', required: true, section: 'Listing' },
    { id: 'price', label: 'Price', type: 'text', required: true, section: 'Listing', placeholder: '$625,000' },
    { id: 'beds', label: 'Bedrooms', type: 'number', inputMode: 'numeric', min: 0, section: 'Facts' },
    { id: 'baths', label: 'Bathrooms', type: 'number', inputMode: 'decimal', min: 0, step: 0.5, section: 'Facts' },
    { id: 'sqft', label: 'Square feet', type: 'number', inputMode: 'numeric', min: 0, section: 'Facts' },
    { id: 'lotSize', label: 'Lot size', type: 'text', section: 'Facts' },
    { id: 'features', label: 'Feature bullets', type: 'textarea', rows: 4, required: true, section: 'Copy' },
    { id: 'neighborhood', label: 'Neighborhood blurb', type: 'textarea', rows: 2, section: 'Copy' },
    { id: 'openHouse', label: 'Open house', type: 'text', section: 'Showing' },
    { id: 'agentName', label: 'Agent name', type: 'text', required: true, section: 'Agent' },
    { id: 'brokerage', label: 'Brokerage', type: 'text', section: 'Agent' },
    { id: 'agentPhone', label: 'Phone', type: 'tel', required: true, section: 'Agent' },
    { id: 'agentEmail', label: 'Email', type: 'email', section: 'Agent' },
    { id: 'disclaimer', label: 'Equal housing / disclaimer', type: 'textarea', rows: 2, section: 'Agent' },
  ],
  defaults: {
    headline: 'Sunlit Craftsman Near the Park',
    address: '147 Willow Street, Greenville',
    price: '$625,000',
    beds: 3,
    baths: 2,
    sqft: 1680,
    lotSize: '0.18 acre',
    features: '• Updated kitchen with quartz counters\n• Primary suite with walk-in closet\n• Fenced yard + new deck\n• Twin EV-ready garage',
    neighborhood: 'Two blocks from Willow Park and the Saturday market; 12 minutes to downtown.',
    openHouse: 'Sunday 1–3 PM',
    agentName: 'Sam Ortega',
    brokerage: 'Harbor Light Realty',
    agentPhone: '(864) 555-0133',
    agentEmail: 'sam@harborlight.example',
    disclaimer: 'Equal Housing Opportunity. Information deemed reliable but not guaranteed. Verify all details independently.',
  },
  content: {
    howToUse: [
      'Enter listing facts and feature bullets.',
      'Add open-house time and agent contact.',
      'Export PDF for print or email attachment.',
    ],
    whatToInclude: [
      {
        heading: 'Flyer content that converts walkers',
        body: 'Lead with a benefit headline, put price and beds/baths high, use scannable bullets, and make the phone number large. Include equal housing language required in your market.\n\nOpen-house flyers should repeat the date window twice—once near the headline and once beside agent contact—so driveway pick-ups still see when to visit.',
      },
      {
        heading: 'MLS facts vs marketing copy',
        body: 'Square footage, lot size, and school claims should match what your MLS and brokerage allow on print pieces. The disclaimer field is a starting point; your broker may require specific equal housing logo placement.\n\nThis generator focuses on copy layout—you still pair the PDF with approved listing photos under your photography license.',
      },
      {
        heading: 'Neighborhood and feature bullets',
        body: 'One neighborhood blurb beats a wall of adjectives: distance to a park, commute hint, or walkability note clients asked about on showings. Feature bullets should name finished upgrades (quartz counters, new deck) instead of vague “updated throughout.”\n\nIf the listing is land or a condo, swap beds/baths for the fields that matter—HOA fee callouts often live in features or the neighborhood line when your board requires it.',
      },
    ],
    workedExample: {
      heading: 'Worked example: craftsman open-house flyer (illustrative)',
      body: 'Agent Sam Ortega markets 147 Willow Street as “Sunlit Craftsman Near the Park” at $625,000—3 bed, 2 bath, 1,680 sq ft on a 0.18-acre lot. Four bullets call out kitchen quartz, primary suite closet, fenced yard/deck, and EV-ready garage. Neighborhood copy notes Willow Park and the Saturday market. Open house Sunday 1–3 PM appears in Showing and can be echoed in the headline. Harbor Light Realty contact and an equal-housing reliability disclaimer close the page.\n\nVerify every fact against the MLS before print; numbers are samples for layout only.',
    },
    commonMistakes: ['Tiny contact info', 'No equal housing statement where required'],
    tips: ['Pair the PDF with MLS photos; this tool focuses on copy layout you can brand later.'],
    faq: [
      {
        question: 'Can I use this as an official MLS sheet?',
        answer:
          'No. It is a marketing flyer. Follow brokerage and MLS rules for required disclosures and photo usage.',
      },
      {
        question: 'Do I need an Equal Housing / fair housing logo on flyers?',
        answer:
          'Many U.S. markets and brokerages expect equal housing opportunity language or logos on advertising. Follow your brokerage policy and local rules; the disclaimer field is a starting point, not legal clearance.',
      },
      {
        question: 'Who owns the listing photos on a flyer?',
        answer:
          'Photo rights usually stay with the photographer or listing broker under their agreement. Only use images you are licensed to market; do not pull MLS photos into third-party ads without permission.',
      },
      {
        question: 'What should a real estate flyer include?',
        answer:
          'Headline, price, address or neighborhood, beds/baths/sq ft, scannable feature bullets, open-house or tour info, agent contact with brokerage, and required fair-housing or reliability disclaimers for your market.',
      },
      {
        question: 'Can I print this flyer for open houses?',
        answer:
          'Yes—export PDF for print or email. Pair it with approved listing photos and verify facts against the MLS before you hand copies to visitors.',
      },
      {
        question: 'Should the flyer price match the MLS exactly?',
        answer:
          'Yes when price is active on the MLS. If you run a flyer between price changes, update both systems the same day so walkers do not photograph stale numbers.',
      },
    ],
    sources: [hudFairHousing, copyrightPhotographers],
  },
  relatedSlugs: ['podcast-script-template', 'rental-lease-application', 'quote-estimate-generator'],
  publishedAt: '2026-10-19',
  updatedAt: '2026-12-06',
};
