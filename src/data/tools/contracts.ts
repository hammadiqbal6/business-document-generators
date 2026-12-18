import type { ToolDefinition } from './types';
import { clause } from './line-item-defaults';
import { contractSources, lienWaiverSources, scopeOfWorkSources } from './shared-sources';

const legalNotice =
  'This generator produces editable sample language for discussion. It is not legal advice, not a law-firm product, and not a substitute for an attorney licensed in your jurisdiction. Laws vary by location and situation.';

const lienWaiverStateNote =
  'State lien-waiver forms vary. Some states publish statutory wording (California’s Contractors State License Board is one example). This page is sample language only—not a substitute for your state’s form or advice from a licensed attorney.';

export const photographyContract: ToolDefinition = {
  slug: 'photography-contract-template',
  name: 'Photography Contract Template',
  shortName: 'Photography Contract',
  category: 'contracts',
  primaryKeyword: 'photography contract template',
  secondaryKeywords: [
    'photographer contract template free',
    'wedding photography contract',
    'portrait photography agreement',
  ],
  title: 'Free Photography Contract Template (PDF)',
  metaDescription:
    'Free photography contract template: retainer, deliverables, usage rights, and cancellation. Export PDF/Word—no signup. Not legal advice.',
  h1: 'Free Photography Contract Template',
  answerFirst:
    'A free photography contract template sets the shoot date, location, fee, deliverables, turnaround, cancellation terms, and image usage rights. Customize the editable clauses, preview, and export PDF or DOCX. Not legal advice—review with counsel before signing.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: true,
  documentTitle: 'Photography Services Agreement',
  toolVersion: '1.0',
  fields: [
    { id: 'photographerName', label: 'Photographer / studio', type: 'text', required: true, section: 'Parties' },
    { id: 'photographerAddress', label: 'Photographer address', type: 'textarea', rows: 2, section: 'Parties' },
    { id: 'clientName', label: 'Client name', type: 'text', required: true, section: 'Parties' },
    { id: 'clientEmail', label: 'Client email', type: 'email', section: 'Parties' },
    { id: 'eventType', label: 'Session / event type', type: 'text', required: true, section: 'Engagement' },
    { id: 'eventDate', label: 'Date', type: 'date', required: true, section: 'Engagement' },
    { id: 'startTime', label: 'Start time', type: 'text', placeholder: '10:00 AM', section: 'Engagement' },
    { id: 'durationHours', label: 'Coverage hours', type: 'number', inputMode: 'decimal', min: 0.5, step: 0.5, section: 'Engagement' },
    { id: 'location', label: 'Location(s)', type: 'textarea', rows: 2, required: true, section: 'Engagement' },
    { id: 'fee', label: 'Total fee', type: 'currency', inputMode: 'decimal', required: true, section: 'Fees' },
    { id: 'deposit', label: 'Retainer / deposit', type: 'currency', inputMode: 'decimal', section: 'Fees' },
    { id: 'deliverables', label: 'Deliverables', type: 'textarea', rows: 3, required: true, section: 'Deliverables' },
    { id: 'turnaroundDays', label: 'Delivery timeline (days)', type: 'number', inputMode: 'numeric', min: 1, section: 'Deliverables' },
    { id: 'usageSummary', label: 'Client usage summary', type: 'textarea', rows: 2, section: 'Deliverables' },
    { id: 'clauses', label: 'Clauses', type: 'clauses', section: 'Clauses' },
  ],
  defaults: {
    photographerName: 'Lumen Studio',
    photographerAddress: '450 Gallery Ave, Portland, OR 97209',
    clientName: 'Casey & Morgan Ellis',
    clientEmail: 'casey@client.invalid',
    eventType: 'Wedding day coverage',
    eventDate: '2026-06-14',
    startTime: '1:00 PM',
    durationHours: 8,
    location: 'Ceremony: River House Conservatory; Reception: same venue ballroom',
    fee: 3200,
    deposit: 800,
    deliverables: 'Edited high-resolution digital gallery (minimum 400 images); online gallery for 12 months; print-release for personal use.',
    turnaroundDays: 45,
    usageSummary: 'Client may print and share for personal, non-commercial use. Photographer retains copyright and may use images for portfolio unless client opts out in writing.',
    clauses: [
      clause(
        'scope',
        'Scope of services',
        'Photographer will provide photographic coverage for the event type, date, duration, and locations listed above. Additional hours or locations require a written change order and may incur overtime fees.',
      ),
      clause(
        'payment',
        'Fees and payment',
        'Client agrees to pay the total fee. The retainer is due on signing and is non-refundable except as required by law or if Photographer cancels. Remaining balance is due 7 days before the event date unless otherwise stated in writing.',
      ),
      clause(
        'cancellation',
        'Cancellation and rescheduling',
        'If Client cancels, the retainer is retained as liquidated damages reflecting scheduling costs. Rescheduling is subject to Photographer availability. If Photographer cancels for reasons other than Client breach or force majeure, fees paid will be refunded.',
      ),
      clause(
        'copyright',
        'Copyright and usage',
        'Photographer retains copyright in all images. Client receives the personal usage rights summarized above. Commercial, editorial, or third-party licensing requires a separate written license.',
      ),
      clause(
        'liability',
        'Limitation of liability',
        'Photographer’s total liability under this agreement is limited to fees paid for the engagement, except where prohibited by law. Photographer is not liable for venue restrictions, guest interference, or equipment failure beyond reasonable backup practices.',
      ),
      clause(
        'force',
        'Force majeure',
        'Neither party is liable for delays caused by events beyond reasonable control, including severe weather, illness, or government action. Parties will cooperate in good faith to reschedule or adjust services.',
      ),
    ],
  },
  content: {
    howToUse: [
      'Fill photographer and client details, shoot logistics, and fees.',
      'Edit deliverables and usage summary in plain language.',
      'Toggle or edit clause text; remove clauses that do not apply.',
      'Export PDF/DOCX and have both parties review before signing.',
    ],
    whatToInclude: [
      {
        heading: 'Clause-by-clause: what photographers usually cover',
        body: 'Scope (hours/locations), payment and retainer, cancellation, copyright vs license, model releases for commercial work, backup/shot-list expectations, meal breaks for long weddings, and liability limits. Original clause text here is starting language—not copied from third-party templates.',
      },
      {
        heading: 'Usage rights in plain English',
        body: 'Clients often need print rights and social sharing; photographers typically keep copyright for portfolio use. Spell out commercial bans (stock, billboards, resale) unless licensed separately. Cite U.S. Copyright Office guidance for creators when explaining ownership basics to clients.',
      },
      {
        heading: 'Wedding-day logistics photographers fight about',
        body: 'List ceremony vs reception locations, meal break on long days, second-shooter ownership, and overtime hourly rate before the couple books another vendor. Shot lists belong in an addendum so the fee clause stays short.\n\nWhen a videographer shares the day, keep stills usage here and point video terms to /tools/wedding-videography-contract-template/ so deliverables do not collide.',
      },
      {
        heading: 'Portrait and brand sessions',
        body: 'Headshots and product days need turnaround days, selection limits (“client picks 15 finals”), and studio vs on-location fees in Deliverables. Commercial usage is a separate license line—do not bury “social only” inside a wedding-style personal-use paragraph.',
      },
    ],
    workedExample: {
      heading: 'Worked example: Lumen Studio wedding day (illustrative)',
      body: 'Lumen Studio contracts Casey & Morgan Ellis for wedding day coverage 2026-06-14: eight hours from 1:00 PM at River House Conservatory, $3,200 total with $800 retainer due on signing, balance seven days before the event. Deliverables: minimum 400 edited high-res images, online gallery twelve months, personal print release. Turnaround forty-five days. Copyright stays with the photographer; portfolio use unless opted out in writing.\n\nClauses cover overtime, cancellation (retainer retained as liquidated damages except where law says otherwise), force majeure, and liability capped at fees paid. Swap hours, fee, and deliverables for portrait work—do not reuse wedding defaults on a two-hour headshot without editing usage lines.',
    },
    commonMistakes: [
      'Leaving usage rights vague (“you can use the photos”).',
      'No overtime rate for ceremonies that run long.',
      'Forgetting meal/break expectations on 8+ hour days.',
    ],
    tips: [
      'Attach a shot-list addendum rather than stuffing it into the fee clause.',
      'Collect a separate model release when images will be used in advertising.',
      'Bill the retainer on /tools/deposit-invoice-template/ so the booking PDF matches the invoice number.',
      'Studios that also ink clients keep session risk acknowledgements on /tools/tattoo-consent-form-template/, separate from photo usage rights here.',
    ],
    faq: [
      {
        question: 'Is this photography contract legally binding?',
        answer:
          'A signed agreement can be binding, but enforceability depends on local law and the facts. This tool provides editable sample language only—not legal advice. Have an attorney review before you rely on it.',
      },
      {
        question: 'Who owns the photos—client or photographer?',
        answer:
          'In many U.S. freelance arrangements the photographer owns copyright unless a written transfer says otherwise; clients receive a license. Confirm for your country and work-for-hire situations.',
      },
      {
        question: 'Do I need a separate contract for second shooters?',
        answer:
          'Yes. Use a contractor or second-shooter agreement covering pay, deliverable ownership, and non-solicitation if relevant.',
      },
      {
        question: 'What should a photography cancellation clause cover?',
        answer:
          'State how much of the retainer is refundable, the notice window (for example 14–30 days), reschedule fees, and what happens if the photographer cancels. Clear cancel language prevents day-of disputes.',
      },
      {
        question: 'Should usage rights and deliverables be separate clauses?',
        answer:
          'Yes. Deliverables list counts, formats, and turnaround; usage rights say where the client may publish images. Mixing them makes it hard to price commercial licenses or album add-ons later.',
      },
      {
        question: 'Do I need a model release in addition to the contract?',
        answer:
          'Often yes when images will be used in advertising or third-party promotion. The service contract covers the shoot; a model or property release covers publicity use of likeness or locations.',
      },
      {
        question: 'How should overtime read on a wedding photography contract?',
        answer:
          'State hourly overtime past sold coverage hours and what clock ends the day (reception end, package hours, or venue curfew). Couples assume “until dancing stops” unless you price extra hours in writing.',
      },
    ],
    sources: contractSources,
  },
  relatedSlugs: [
    'videography-contract',
    'event-wedding-vendor-contract',
    'freelance-web-design-contract',
    'wedding-videography-contract-template',
    'deposit-invoice-template',
    'tattoo-consent-form-template',
  ],
  publishedAt: '2026-10-19',
  updatedAt: '2026-12-18',
};

export const videographyContract: ToolDefinition = {
  slug: 'videography-contract',
  name: 'Videography Contract Template',
  shortName: 'Videography Contract',
  category: 'contracts',
  primaryKeyword: 'videography contract',
  secondaryKeywords: [
    'videographer contract template',
    'video contract template',
    'freelance videographer agreement',
    'corporate videography contract',
  ],
  title: 'Free Corporate Videography Contract (PDF)',
  metaDescription:
    'Free corporate videography contract: shoot days, deliverables, deposit, licensing, revisions, cancellation. PDF/Word export. Not legal advice.',
  h1: 'Free Corporate Videography Contract',
  answerFirst:
    'A corporate or commercial videography contract defines shoot days, crew, deliverable formats, revision rounds, payment, and channel licensing for brand films. Ceremony-day couple coverage belongs on the dedicated template linked below—not on this page. For brand milestone films, use the video production contract. Not legal advice.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: true,
  documentTitle: 'Videography Services Agreement',
  toolVersion: '1.0',
  fields: [
    { id: 'companyName', label: 'Videographer / company', type: 'text', required: true, section: 'Parties' },
    { id: 'clientName', label: 'Client', type: 'text', required: true, section: 'Parties' },
    { id: 'projectTitle', label: 'Project title', type: 'text', required: true, section: 'Project' },
    { id: 'shootDates', label: 'Shoot date(s)', type: 'text', required: true, section: 'Project' },
    { id: 'locations', label: 'Locations', type: 'textarea', rows: 2, section: 'Project' },
    { id: 'fee', label: 'Total fee', type: 'currency', inputMode: 'decimal', required: true, section: 'Fees' },
    { id: 'deposit', label: 'Deposit', type: 'currency', inputMode: 'decimal', section: 'Fees' },
    { id: 'deliverables', label: 'Deliverables', type: 'textarea', rows: 3, required: true, section: 'Deliverables' },
    { id: 'revisions', label: 'Included revision rounds', type: 'number', inputMode: 'numeric', min: 0, section: 'Deliverables' },
    { id: 'license', label: 'License summary', type: 'textarea', rows: 2, section: 'Deliverables' },
    { id: 'clauses', label: 'Clauses', type: 'clauses', section: 'Clauses' },
  ],
  defaults: {
    companyName: 'Frame & Field Films',
    clientName: 'North Shore Wellness LLC',
    projectTitle: 'Brand story – 90s hero video',
    shootDates: '2026-11-03 (primary), 2026-11-04 (B-roll weather hold)',
    locations: 'Clinic lobby and two treatment rooms; outdoor plaza',
    fee: 5400,
    deposit: 1800,
    deliverables: '1× 90-second hero video (4K), 3× 15-second cutdowns for social, project files archived 90 days.',
    revisions: 2,
    license: 'Client receives a worldwide, perpetual license for owned channels and paid social. Resale or stock licensing excluded.',
    clauses: [
      clause('scope', 'Scope', 'Company will capture and edit video as described in the project title and deliverables. Client will provide access, releases, and brand assets by agreed deadlines.'),
      clause('payment', 'Payment', 'Deposit is due on signing. Remaining balance is due on delivery of final files unless otherwise agreed in writing.'),
      clause('revisions', 'Revisions', 'Fee includes the stated revision rounds. Additional revisions are billed at an hourly rate disclosed before work continues.'),
      clause('raw', 'Raw footage', 'Raw footage remains Company property unless Client purchases a raw-footage addendum. Raw delivery is not included by default. Project files are archived for 90 days after final delivery unless a longer archive fee is paid.'),
      clause(
        'music',
        'Music licensing',
        'Client is responsible for clearing music for any public, commercial, or broadcast use unless Company provides a named stock track licensed for the stated channels. Client warrants that client-supplied tracks are cleared for the intended use.',
      ),
      clause(
        'walkaway',
        'Walk-away / early end of day',
        'If Client ends coverage early, or asks Company to leave a location before the booked hours finish, the full fee remains due unless a written credit is agreed the same day. Early walk-away does not entitle Client to unused hours as a free reshoot.',
      ),
      clause('cancel', 'Cancellation', 'If Client cancels within 14 days of the first shoot date, deposit is non-refundable. Company cancellation without cause results in a full refund of fees paid.'),
      clause('credit', 'Credits', 'Client will credit Company where customary (website, YouTube description) unless a no-credit addendum is signed.'),
    ],
  },
  content: {
    howToUse: [
      'Enter parties, shoot dates, locations, and fee structure.',
      'Define deliverables, revision rounds, and the license summary in plain language.',
      'Edit deposit, copyright, raw-footage, music licensing, walk-away, cancellation, and weather clauses to match how you work.',
      'Export PDF or Word and have both parties review with their own counsel before signing.',
    ],
    whatToInclude: [
      {
        heading: 'Need a wedding contract? Use our Wedding Videography Contract Template →',
        body: 'Ceremony-to-reception coverage, highlight length, speech cutdowns, and rain plans belong on /tools/wedding-videography-contract-template/—not on this corporate page. Keep this URL for brand films, commercials, and mixed commercial video. Milestone-heavy productions with channel licenses: /tools/video-production-contract/. Couples’ how-to: /guides/wedding-videography-contract/.',
      },
      {
        heading: 'What to include in a corporate videography contract',
        body: 'Name the parties, shoot date(s), locations, crew size if it matters, deliverable formats and runtimes, included revision rounds, total fee, deposit, remaining balance timing, and who owns or licenses the finished film. Add music licensing responsibility, talent or location releases, overtime, walk-away rules if the client ends early, and how cancellations or weather holds work.\n\nThis page is for corporate, commercial, and mixed brand-video jobs only. Free PDF/DOCX—no signup.',
      },
      {
        heading: 'Deposit and payment schedule',
        body: 'Spell out the deposit amount, when it is due, and whether it is refundable. Many commercial videographers take roughly one-third on signing to hold the calendar, with the balance due on delivery or a few days before the shoot. Put the same numbers in the fee fields and the payment clause so the client is not reading two stories.\n\nIf the job has milestones (rough cut, picture lock, final files), tie each invoice to a deliverable. Late-payment pauses on non-critical edits are fine when you state them up front. Bill retainers on /tools/contractor-invoice/ and confirm cleared payments by marking the invoice paid and filing a payment receipt.',
      },
      {
        heading: 'Copyright, licence, and portfolio use',
        body: 'In many freelance U.S. arrangements the videographer keeps copyright and grants the client a license for listed channels. Say whether the license is perpetual, worldwide, and limited to owned sites and paid social—or broader. Commercial resale, stock, or white-label reuse usually needs a separate written license.\n\nPortfolio and showreel use is common; give the client a clear opt-out in writing before the shoot if they need confidentiality (common on unreleased product launches). Credits on YouTube or the project page help when both sides want the work shown. This is general information, not legal advice—confirm ownership rules for your country and any work-for-hire facts.',
      },
      {
        heading: 'Raw footage, music licensing, and walk-away clauses',
        body: 'Raw footage is often excluded unless the client buys an add-on. Say how long project files stay archived (for example 90 days) and what a revision round means versus a new cut. Two included rounds is a common working pattern for brand films; price extras hourly before post starts.\n\nMusic licensing: write who clears tracks for YouTube, ads, or broadcast—client-supplied cleared music versus a stock track you license for named channels. Walk-away / early end of day: if the client ends coverage early, state whether the full fee still applies and that unused hours are not a free reshoot. Longer clause examples live in /guides/videography-contract-clauses/.',
      },
      {
        heading: 'Permits, brand assets, and weather',
        body: 'State who books city film permits, venue permissions, and drone authorizations. Require the client to supply logos, fonts, and product samples by a hard date so post does not stall. Outdoor shoots need a weather hold or backup indoor plan so a washout does not turn into an unpaid reshoot fight.',
      },
    ],
    workedExample: {
      heading: 'Worked example: corporate brand film (illustrative)',
      body: 'Frame & Field Films prices North Shore Wellness a $5,400 brand story: one 90-second 4K hero, three 15-second cutdowns, two revision rounds, and a worldwide license for owned channels and paid social. Deposit $1,800 on signing; balance on final delivery. Raw footage stays with the company unless the client buys an addendum. Weather hold sits on the outdoor plaza day. Numbers are samples—swap your own rates.\n\nPair commercial stills with /tools/photography-contract-template/ when a photographer shares the same brand shoot. Multi-location ceremony days with rain-plan defaults belong on /tools/wedding-videography-contract-template/ instead of stretching this corporate preset.',
    },
    commonMistakes: [
      'Unlimited revisions with no hourly overflow',
      'Silent music license responsibility',
      'Promising raw footage without pricing storage and license limits',
      'No weather or permit language on outdoor or venue-restricted shoots',
    ],
    tips: [
      legalNotice,
      'Attach a shot list or rundown as an exhibit instead of stuffing every beat into the fee clause.',
      'Collect talent and location releases when faces or private property will appear in marketing cuts.',
      'Body-art process films still need a signed studio consent on /tools/tattoo-consent-form-template/ before cameras roll on a session.',
    ],
    faq: [
      {
        question: 'What should a videography contract include?',
        answer:
          'Parties, shoot dates and locations, deliverables and formats, revision rounds, fee and deposit schedule, copyright or license summary, cancellation and weather terms, music licensing responsibility, and whether raw footage is included. Edit the clauses here, then have counsel review before you rely on them.',
      },
      {
        question: 'How much deposit should a videographer ask for?',
        answer:
          'There is no single correct percent. Many shops take about one-third on signing to hold the date, with the balance due before the shoot or on delivery. State the amount, due date, and refund rule in both the fee fields and the payment clause.',
      },
      {
        question: 'Who owns the copyright in the video?',
        answer:
          'In many U.S. freelance jobs the videographer owns copyright unless a written transfer says otherwise; the client receives a license for listed uses. Work-for-hire and employment facts can change that. Confirm for your country—this is not legal advice.',
      },
      {
        question: 'Can the videographer use the film in a portfolio?',
        answer:
          'Often yes when the contract says so. Give the client a written portfolio opt-out before the shoot if they need confidentiality, and note credit expectations on public pages.',
      },
      {
        question: 'Should clients get raw footage?',
        answer:
          'Only if priced and licensed. Raw files increase storage and misuse risk; many videographers sell raw as an add-on and keep project archives for a stated window (for example 90 days).',
      },
      {
        question: 'How many revision rounds should a videography contract include?',
        answer:
          'Two rounds is a common default for branded films. Spell out what counts as a revision versus a new cut, and set an hourly rate for extra rounds before post begins.',
      },
      {
        question: 'What cancellation terms are typical for video shoots?',
        answer:
          'Many agreements make the deposit non-refundable inside about 14 days of the first shoot date, with weather holds for outdoor work. Mirror deposit and cancel math in both the fee and cancellation clauses.',
      },
      {
        question: 'Who handles permits and location access?',
        answer:
          'Say it in writing. Some clients book venue and city permits; some productions include them. Drone, music, and talent releases are easy to forget until a platform takedown or a venue turns the crew away.',
      },
      {
        question: 'What is a walk-away clause in a videography contract?',
        answer:
          'It states what happens if the client ends coverage early or asks the crew to leave before booked hours finish. Many agreements keep the full fee due and clarify that unused hours are not a free reshoot. Edit the sample walk-away clause here; this is not legal advice.',
      },
      {
        question: 'Who is responsible for music licensing on a video?',
        answer:
          'Put it in writing. Common patterns: the client supplies cleared tracks for commercial use, or the videographer licenses a named stock track for listed channels. Silent music clauses cause takedowns. See /guides/videography-contract-clauses/.',
      },
      {
        question: 'Is this page for ceremony-day film coverage?',
        answer:
          'No. Keep this page for corporate and commercial brand jobs. Ceremony-to-reception timeline, highlight film, speech cutdowns, and rain plans live on /tools/wedding-videography-contract-template/. Couples’ how-to narrative is at /guides/wedding-videography-contract/.',
      },
      {
        question: 'Is this videography contract template free?',
        answer:
          'Yes. Edit clauses in the browser, preview live, and export PDF or DOCX with no signup. Not legal advice—have counsel review before you rely on it.',
      },
    ],
    sources: contractSources,
  },
  relatedSlugs: [
    'video-production-contract',
    'photography-contract-template',
    'wedding-videography-contract-template',
    'simple-nda',
    'contractor-invoice',
    'tattoo-consent-form-template',
  ],
  publishedAt: '2026-10-19',
  updatedAt: '2026-12-18',
};

/** Wedding-day preset of the videography contract fields — GSC: wedding videography / wedding videographer. */
export const weddingVideographyContract: ToolDefinition = {
  slug: 'wedding-videography-contract-template',
  name: 'Wedding Videography Contract Template',
  shortName: 'Wedding Video Contract',
  category: 'contracts',
  primaryKeyword: 'wedding videography contract template',
  secondaryKeywords: [
    'wedding videography contract',
    'contract for wedding videographer',
    'wedding video agreement',
    'wedding videographer contract',
  ],
  title: 'Wedding Videography Contract Template (Free)',
  metaDescription:
    'Free wedding videography contract: day timeline, highlight film, ceremony audio, deposit, rain plan and cancellation. PDF/Word export. Not legal advice.',
  h1: 'Free Wedding Videography Contract Template',
  answerFirst:
    'A wedding videography contract—also called a contract for wedding videographer, wedding video agreement, or wedding film contract—locks the day timeline, coverage hours, highlight deliverables, deposit, and rain plan before the date is held. Fill this free template, preview live, and export PDF or DOCX. Not legal advice.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: true,
  documentTitle: 'Wedding Videography Services Agreement',
  toolVersion: '1.0',
  fields: [
    { id: 'companyName', label: 'Videographer / company', type: 'text', required: true, section: 'Parties' },
    { id: 'clientName', label: 'Couple / client', type: 'text', required: true, section: 'Parties' },
    { id: 'projectTitle', label: 'Project title', type: 'text', required: true, section: 'Project' },
    { id: 'shootDates', label: 'Wedding date(s)', type: 'text', required: true, section: 'Project' },
    { id: 'locations', label: 'Locations & timeline', type: 'textarea', rows: 3, section: 'Project' },
    { id: 'fee', label: 'Total fee', type: 'currency', inputMode: 'decimal', required: true, section: 'Fees' },
    { id: 'deposit', label: 'Retainer / deposit', type: 'currency', inputMode: 'decimal', section: 'Fees' },
    { id: 'deliverables', label: 'Deliverables', type: 'textarea', rows: 3, required: true, section: 'Deliverables' },
    { id: 'revisions', label: 'Included revision rounds', type: 'number', inputMode: 'numeric', min: 0, section: 'Deliverables' },
    { id: 'license', label: 'License summary', type: 'textarea', rows: 2, section: 'Deliverables' },
    { id: 'clauses', label: 'Clauses', type: 'clauses', section: 'Clauses' },
  ],
  defaults: {
    companyName: 'Evergreen Wedding Films',
    clientName: 'Jordan & Avery Patel',
    projectTitle: 'Wedding day film – highlight + ceremony',
    shootDates: '2026-09-12 (ceremony 3:30pm; reception to 11:00pm)',
    locations:
      'Getting ready: Harbor Inn suite (10:00–13:00). Ceremony: Lakeside Pavilion (15:30). Cocktail + reception: Pavilion ballroom and patio. Travel between venues ≤20 minutes.',
    fee: 4200,
    deposit: 1680,
    deliverables:
      '8 hours of coverage with one lead + one second shooter. 5–7 minute highlight film (1080p/4K download) within 90 days. Full ceremony edit optional add-on. Speech cutdowns for two toasts. Raw footage not included unless purchased.',
    revisions: 2,
    license:
      'Couple receives a personal-use license for sharing with family and on personal social accounts. Commercial use, resale, or stock licensing requires a separate written license.',
    clauses: [
      clause(
        'scope',
        'Scope & timeline',
        'Company will film the wedding day within the stated coverage hours and locations. A shot-list or timeline exhibit may be attached. Overtime beyond package hours is billed at the hourly rate disclosed before the event.',
      ),
      clause(
        'payment',
        'Retainer & balance',
        'Retainer is due on signing to reserve the date. Remaining balance is due 30 days before the wedding unless otherwise agreed in writing. Late balance may pause editing until paid.',
      ),
      clause(
        'revisions',
        'Revisions',
        'Fee includes the stated revision rounds for the highlight film (song choice and length). Additional revisions are billed hourly before work continues.',
      ),
      clause(
        'raw',
        'Raw footage',
        'Raw footage remains Company property unless Client purchases a raw-footage addendum. Project files are archived for 90 days after final delivery.',
      ),
      clause(
        'weather',
        'Weather & venue change',
        'Outdoor segments follow the couple’s rain plan or move indoors at the same venue when weather prevents safe filming. A venue change more than 50 miles may require a travel addendum.',
      ),
      clause(
        'cancel',
        'Cancellation',
        'If Client cancels more than 60 days before the wedding date, retainer is transferable once to a new date within 12 months subject to availability. Cancellation inside 60 days: retainer is non-refundable. Company cancellation without cause results in a full refund of fees paid.',
      ),
      clause(
        'credit',
        'Credits & portfolio',
        'Client will credit Company where customary (YouTube description, wedding website). Company may use short clips in a portfolio unless Client delivers a written portfolio opt-out before the wedding day.',
      ),
    ],
  },
  content: {
    howToUse: [
      'Enter the couple’s names, wedding date, and multi-location timeline.',
      'List coverage hours, highlight length, speech cutdowns, and whether raw footage is sold.',
      'Set retainer, balance due date, rain plan, and cancellation windows in the clauses.',
      'Export PDF or Word and have both parties review with their own counsel before signing.',
    ],
    whatToInclude: [
      {
        heading: 'What a wedding videography contract should lock',
        body: 'Wedding-day video fights usually start with timeline, overtime, and deliverable length—not with fancy legalese. Write getting-ready start, ceremony call time, reception end, and travel between venues. Name crew count (lead + second). State highlight runtime, ceremony edit policy, speech cutdowns, and delivery window in days.\n\nRetainer amount, balance due date, rain or venue-change plan, music licensing responsibility, and personal-vs-commercial usage belong on the same PDF. How-to narrative for couples: /guides/wedding-videography-contract/. Clause vocabulary that also applies to commercial shoots: /guides/videography-contract-clauses/. Corporate brand films (not nuptials) belong on /tools/videography-contract/.',
      },
      {
        heading: 'Retainer, overtime, and rain plans',
        body: 'Many wedding studios take about 40% on signing to hold the calendar, with balance due about 30 days before the event—treat those percents as a working pattern, not a rule. Put overtime hourly rates in writing before the reception runs late. Outdoor vows need a rain plan so a washout does not become an unpaid reshoot.\n\nWhen a stills photographer is on the same day, pair this video agreement with /tools/photography-contract-template/. Other vendors can use /tools/event-wedding-vendor-contract/. Bill the retainer on /tools/contractor-invoice/ and confirm cleared payments by marking the invoice paid and filing a payment receipt.',
      },
      {
        heading: 'Rights for couples vs commercial reuse',
        body: 'Couples usually need personal sharing rights for family and social posts. Commercial reuse (ads, stock, white-label) should be excluded unless priced. Portfolio use is common; give a written opt-out before the day if the couple needs privacy. This is general information, not legal advice.',
      },
      {
        heading: 'Music, speeches, and guest privacy',
        body: 'Say who clears reception playlist tracks if the film will go on YouTube. Note whether speeches are recorded and how many toast cutdowns are included. If the couple wants faces blurred for portfolio clips, write that before the day—do not invent a privacy rule after the fact.',
      },
    ],
    workedExample: {
      heading: 'Worked example: 8-hour wedding highlight package (illustrative)',
      body: 'Evergreen Wedding Films books Jordan & Avery Patel for 8 hours with a lead and second shooter. Sample package: $4,200 total, $1,680 retainer (~40%), balance 30 days before 12 Sep 2026. Timeline: Harbor Inn getting-ready 10:00–13:00, Lakeside Pavilion ceremony 15:30, reception to 11:00. Deliverables: 5–7 minute highlight within 90 days, two speech cutdowns, two revision rounds. Rain plan moves patio vows indoors. Raw footage sold only as an add-on. Swap every number for your own rates before you send the PDF.\n\nCorporate brand films and multi-day commercial shoots use different defaults—start at /tools/videography-contract/ or /tools/video-production-contract/ instead of stretching this wedding preset.',
    },
    commonMistakes: [
      'Coverage hours without ceremony and reception end times.',
      'Silent overtime rate when the reception runs late.',
      'No rain or venue-change language for outdoor segments.',
      'Promising raw footage without pricing storage and license limits.',
    ],
    tips: [
      legalNotice,
      'Attach the day-of timeline as an exhibit instead of stuffing every cue into the fee clause.',
      'Collect location and talent releases when private property or recognizable guests appear in marketing cuts.',
    ],
    faq: [
      {
        question: 'What should a wedding videography contract include?',
        answer:
          'Couple and studio names, wedding date, locations and coverage hours, crew count, highlight and speech deliverables, revision rounds, retainer and balance dates, rain or venue-change plan, usage rights, cancellation window, and whether raw footage is included.',
      },
      {
        question: 'How much retainer should a wedding videographer take?',
        answer:
          'There is no single correct percent. Many studios take about 40% on signing with balance due about 30 days before the wedding. State amount, due date, and refund rules in both the fee fields and the payment clause.',
      },
      {
        question: 'Who owns the wedding video copyright?',
        answer:
          'In many U.S. freelance jobs the videographer owns copyright and grants the couple a personal-use license unless a written transfer says otherwise. Confirm for your country—this is not legal advice.',
      },
      {
        question: 'Should couples get raw footage?',
        answer:
          'Only if priced and licensed. Many wedding videographers sell raw as an add-on and keep project archives for a stated window (for example 90 days).',
      },
      {
        question: 'Is this wedding videography contract template free?',
        answer:
          'Yes. Edit in the browser, preview live, and download PDF or DOCX with no account. Not attorney-reviewed.',
      },
      {
        question: 'Wedding video contract vs corporate videography contract?',
        answer:
          'This page owns wedding-day timeline, rain plan, and personal-use defaults. For corporate or commercial brand films, start at /tools/videography-contract/ or /tools/video-production-contract/.',
      },
      {
        question: 'Where is the wedding videography how-to guide?',
        answer:
          'Read /guides/wedding-videography-contract/ for day-of logistics and deliverable checklists, then draft the signed PDF here. The guide answers “what to include”; this tool is the fillable template.',
      },
    ],
    sources: contractSources,
  },
  relatedSlugs: [
    'videography-contract',
    'video-production-contract',
    'photography-contract-template',
    'event-wedding-vendor-contract',
  ],
  publishedAt: '2026-11-25',
  updatedAt: '2026-12-18',
};

/** Commercial / brand video preset — GSC: video production contract. */
export const videoProductionContract: ToolDefinition = {
  slug: 'video-production-contract',
  name: 'Video Production Contract Template',
  shortName: 'Video Production Contract',
  category: 'contracts',
  primaryKeyword: 'video production contract',
  secondaryKeywords: [
    'video production agreement',
    'video production contract template',
    'freelance videographer contract template',
    'corporate video contract',
  ],
  title: 'Video Production Contract Template (Free)',
  metaDescription:
    'Video production contract for brand films: shoot days, deliverables, milestones, license, revisions and cancellation. Free PDF/Word. Not legal advice.',
  h1: 'Free Video Production Contract Template',
  answerFirst:
    'A video production contract sets shoot days, deliverable runtimes, revision rounds, milestone fees, and channel licenses for commercial or brand films. Fill the form here, preview live, and export PDF or DOCX. Not legal advice—get local counsel before you rely on the PDF.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: true,
  documentTitle: 'Video Production Services Agreement',
  toolVersion: '1.0',
  fields: [
    { id: 'companyName', label: 'Production company', type: 'text', required: true, section: 'Parties' },
    { id: 'clientName', label: 'Client', type: 'text', required: true, section: 'Parties' },
    { id: 'projectTitle', label: 'Project title', type: 'text', required: true, section: 'Project' },
    { id: 'shootDates', label: 'Shoot date(s)', type: 'text', required: true, section: 'Project' },
    { id: 'locations', label: 'Locations', type: 'textarea', rows: 2, section: 'Project' },
    { id: 'fee', label: 'Total fee', type: 'currency', inputMode: 'decimal', required: true, section: 'Fees' },
    { id: 'deposit', label: 'Deposit / kickoff fee', type: 'currency', inputMode: 'decimal', section: 'Fees' },
    { id: 'deliverables', label: 'Deliverables', type: 'textarea', rows: 3, required: true, section: 'Deliverables' },
    { id: 'revisions', label: 'Included revision rounds', type: 'number', inputMode: 'numeric', min: 0, section: 'Deliverables' },
    { id: 'license', label: 'License summary', type: 'textarea', rows: 2, section: 'Deliverables' },
    { id: 'clauses', label: 'Clauses', type: 'clauses', section: 'Clauses' },
  ],
  defaults: {
    companyName: 'Northframe Production Co.',
    clientName: 'BrightLedger Software Inc.',
    projectTitle: 'Product launch – 60s hero + social cutdowns',
    shootDates: '2026-10-08 (studio), 2026-10-09 (customer site B-roll)',
    locations: 'Rented sound stage, Building B; client HQ lobby and open office (floor 3)',
    fee: 12500,
    deposit: 4167,
    deliverables:
      '1× 60-second hero (4K), 4× 15-second vertical cutdowns, captioned masters, project archive 120 days. Rough cut and picture-lock milestones listed in payment clause.',
    revisions: 2,
    license:
      'Client receives a worldwide, perpetual license for owned websites, product UI, and paid social. Broadcast, resale, and white-label redistribution excluded unless amended in writing.',
    clauses: [
      clause(
        'scope',
        'Scope',
        'Company will produce and edit video as described in the project title and deliverables. Client will provide brand assets, product access, releases, and feedback by agreed deadlines.',
      ),
      clause(
        'payment',
        'Milestones & payment',
        'Kickoff deposit is due on signing. Remaining balance is due on delivery of final files unless milestones are listed: rough cut invoice, picture-lock invoice, then final delivery. Work may pause if a milestone invoice is more than 10 business days overdue.',
      ),
      clause(
        'revisions',
        'Revisions',
        'Fee includes the stated revision rounds after the first rough cut. Brand-compliance notes that change approved creative direction may be billed as a new cut at an hourly rate disclosed before work continues.',
      ),
      clause(
        'raw',
        'Raw footage & archives',
        'Raw footage remains Company property unless Client purchases a raw-footage addendum. Project files are archived for 120 days after final delivery, then may be deleted.',
      ),
      clause(
        'music',
        'Music & talent',
        'Client warrants rights to logos and talent likenesses it supplies. Stock music licensed by Company is cleared for the listed channels only; broadcast or paid media upgrades are Client’s responsibility unless added in writing.',
      ),
      clause(
        'cancel',
        'Cancellation',
        'If Client cancels after kickoff, deposit is non-refundable and completed milestone work is invoiced. Company cancellation without cause results in a full refund of unearned fees paid.',
      ),
      clause(
        'credit',
        'Credits',
        'Client will credit Company where customary (YouTube description, case study page) unless a no-credit addendum is signed for confidential launches.',
      ),
    ],
  },
  content: {
    howToUse: [
      'Enter production company and client names, shoot days, and locations.',
      'Define hero runtime, social cutdowns, milestones, and the channel license.',
      'Edit deposit, revision, music, and cancellation clauses to match how you bill.',
      'Export PDF or Word and have both parties review with their own counsel before signing.',
    ],
    whatToInclude: [
      {
        heading: 'What belongs in a video production contract',
        body: 'Commercial video jobs need shoot days, call times, locations, deliverable runtimes and formats, included revision rounds, total fee, kickoff deposit, and milestone billing if you invoice at rough cut and picture lock. Spell out who clears music, logos, and talent releases.\n\nLicense language should name channels (owned web, paid social, broadcast) and exclude resale or white-label reuse unless priced. For wedding-day coverage, use /tools/wedding-videography-contract-template/ instead. For a general videography starting point, use /tools/videography-contract/.',
      },
      {
        heading: 'Milestones vs single delivery payment',
        body: 'Brand films often invoice in stages: kickoff, rough cut, picture lock, final files. Tie each invoice to a deliverable so AP can match the PO. Late-payment pauses on non-critical edits are fine when you state them up front. Put the same dollars in the fee fields and the payment clause.',
      },
      {
        heading: 'License, portfolio, and confidential launches',
        body: 'Say whether the license is perpetual and worldwide for listed channels. Confidential product launches may need a portfolio opt-out and NDA—pair with /tools/simple-nda/ when you only need confidentiality before the full production agreement. This page is sample language, not legal advice.',
      },
    ],
    workedExample: {
      heading: 'Worked example: product launch hero film (illustrative)',
      body: 'Northframe Production Co. prices BrightLedger a $12,500 launch package: 60-second 4K hero, four 15-second vertical cutdowns, two revision rounds, and a worldwide license for owned web and paid social. Kickoff deposit about one-third ($4,167); balance on final delivery (or split across rough-cut and picture-lock invoices if the client’s AP requires it). Music cleared for listed channels only. Swap rates and runtimes for your crew before you send the PDF.',
    },
    commonMistakes: [
      'Unlimited brand revisions with no hourly overflow.',
      'Silent music or talent clearance responsibility.',
      'License that forgets paid social or broadcast limits.',
      'No milestone language when AP will not pay a single balloon invoice.',
    ],
    tips: [
      legalNotice,
      'Attach a shot list or creative brief as an exhibit instead of stuffing every beat into the fee clause.',
      'Collect talent and location releases before marketing cuts go live.',
    ],
    faq: [
      {
        question: 'What should a video production contract include?',
        answer:
          'Parties, shoot dates and locations, deliverable runtimes and formats, revision rounds, fee and deposit or milestone schedule, license channels, music and talent clearance, cancellation terms, and whether raw footage is included.',
      },
      {
        question: 'How is a video production contract different from a wedding video contract?',
        answer:
          'Production agreements emphasize brand deliverables, milestone billing, and channel licenses. Wedding agreements emphasize day timeline, overtime, and personal-use sharing. Use /tools/wedding-videography-contract-template/ for nuptials.',
      },
      {
        question: 'Who owns copyright in a branded video?',
        answer:
          'In many U.S. freelance jobs the production company owns copyright and grants the client a license for listed uses unless a written transfer says otherwise. Work-for-hire facts can change that. Not legal advice.',
      },
      {
        question: 'How many revision rounds should a production contract include?',
        answer:
          'Two rounds after the first rough cut is a common working pattern for brand films. Define what counts as a revision versus a new creative direction, and price extras hourly.',
      },
      {
        question: 'Is this video production contract template free?',
        answer:
          'Yes. Fill it in the browser, preview live, and download PDF or DOCX with no signup. Not attorney-reviewed.',
      },
      {
        question: 'Do I still need an NDA?',
        answer:
          'If you only need confidentiality before pitching, start with /tools/simple-nda/. A production agreement covers scope, payment, and licenses; an NDA does not replace those terms.',
      },
    ],
    sources: contractSources,
  },
  relatedSlugs: [
    'videography-contract',
    'wedding-videography-contract-template',
    'simple-nda',
    'freelance-web-design-contract',
  ],
  publishedAt: '2026-11-25',
  updatedAt: '2026-11-25',
};

export const freelanceWebContract: ToolDefinition = {
  slug: 'freelance-web-design-contract',
  name: 'Freelance / Web Design Contract',
  shortName: 'Web Design Contract',
  category: 'contracts',
  primaryKeyword: 'freelance web design contract',
  secondaryKeywords: ['web design contract template', 'freelance contract template', 'website development agreement'],
  title: 'Free Web Design Contract Template (PDF)',
  metaDescription:
    'Free web design and web development contract: scope, milestones, revisions, IP transfer, and kill fee. Export PDF/Word—no signup. Not legal advice.',
  h1: 'Free Freelance Web Design Contract',
  answerFirst:
    'A freelance web design and web development contract defines scope, milestones, payment schedule, revision limits, and when intellectual property transfers to the client. Use this editable template to draft terms, preview them, and export PDF or DOCX. Not legal advice.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: true,
  documentTitle: 'Freelance Web Design Agreement',
  toolVersion: '1.0',
  fields: [
    { id: 'freelancerName', label: 'Freelancer / studio', type: 'text', required: true, section: 'Parties' },
    { id: 'clientName', label: 'Client', type: 'text', required: true, section: 'Parties' },
    { id: 'projectName', label: 'Project name', type: 'text', required: true, section: 'Project' },
    { id: 'scope', label: 'Scope summary', type: 'textarea', rows: 4, required: true, section: 'Project' },
    { id: 'milestones', label: 'Milestones & payments', type: 'textarea', rows: 4, required: true, section: 'Project' },
    { id: 'totalFee', label: 'Total fee', type: 'currency', inputMode: 'decimal', required: true, section: 'Fees' },
    { id: 'deposit', label: 'Deposit', type: 'currency', inputMode: 'decimal', section: 'Fees' },
    { id: 'timelineWeeks', label: 'Estimated timeline (weeks)', type: 'number', inputMode: 'numeric', min: 1, section: 'Fees' },
    { id: 'clauses', label: 'Clauses', type: 'clauses', section: 'Clauses' },
  ],
  defaults: {
    freelancerName: 'Rivercode Studio',
    clientName: 'Pine & Co. Retail',
    projectName: 'Marketing site redesign (8–10 pages)',
    scope: 'Design and implement a responsive marketing website: home, about, services (3), blog index, contact. Includes CMS training (1 hr). Excludes copywriting, photography, and ongoing SEO retainers.',
    milestones: '30% deposit on signing (wireframes)\n40% on design approval\n30% on launch',
    totalFee: 6800,
    deposit: 2040,
    timelineWeeks: 6,
    clauses: [
      clause('scope', 'Scope and change requests', 'Services are limited to the scope summary. Out-of-scope requests will be estimated in writing before work proceeds.'),
      clause('client', 'Client responsibilities', 'Client will provide content, feedback, and approvals within 5 business days of each request. Delays may extend the timeline.'),
      clause('ip', 'Intellectual property', 'Upon full payment, Freelancer assigns to Client rights in final deliverables created uniquely for Client, excluding third-party tools, fonts, libraries, and Freelancer’s pre-existing frameworks.'),
      clause('portfolio', 'Portfolio use', 'Freelancer may display the work in portfolios and case studies unless Client requests confidentiality in writing before launch.'),
      clause('warranty', 'Warranty', 'For 30 days after launch, Freelancer will fix defects that materially deviate from the approved scope at no charge. New features are billable.'),
      clause('termination', 'Termination', 'Either party may terminate for material breach uncured within 10 days’ notice. Client pays for work completed through the termination date.'),
    ],
  },
  content: {
    howToUse: [
      'Describe scope and milestone payments clearly.',
      'Edit IP and change-request clauses.',
      'Export and review with both parties.',
    ],
    whatToInclude: [
      {
        heading: 'Web project clauses that prevent scope creep',
        body: 'Define page count, browser support, revision rounds, content deadlines, hosting responsibilities, and what “launch” means (DNS cutover vs staging handoff).\n\nName what is out—copywriting, SEO retainers, third-party SaaS fees, and photography—so “website redesign” does not swallow a catalog shoot.',
      },
      {
        heading: 'Milestones tied to approvals',
        body: 'Wireframe, design comp, and launch payments should each name the deliverable that unlocks the next invoice. Client feedback SLAs (e.g. five business days) belong in Client responsibilities so delays are documented.\n\nKill-fee or termination clauses should say the client pays for work completed through the termination date, not an arbitrary percent of the whole project.',
      },
      {
        heading: 'IP, fonts, and portfolio',
        body: 'Assign rights in final unique deliverables after full payment while excluding stock, fonts, frameworks, and your reusable components. Portfolio use is standard unless the client requests confidentiality before launch—mark that in writing.\n\nWarranty windows (e.g. thirty days for defects in approved scope) are separate from new feature requests billed as change orders.',
      },
    ],
    workedExample: {
      heading: 'Worked example: Pine & Co. eight-page redesign (illustrative)',
      body: 'Rivercode Studio agrees with Pine & Co. Retail on an eight-to-ten-page marketing redesign for $6,800 over about six weeks. Scope: responsive pages (home, about, three services, blog index, contact), one hour CMS training; excludes copy, photos, SEO retainer. Milestones: 30% ($2,040) on signing for wireframes, 40% on design approval, 30% on launch. Deposit $2,040 on signing.\n\nIP transfers on full payment for client-specific deliverables; Rivercode keeps third-party tools and pre-existing frameworks. Portfolio display allowed unless Pine requests confidentiality in writing before launch. Numbers are samples—have counsel tune IP and termination language for your state.',
    },
    commonMistakes: ['IP transfer before final payment', 'No feedback-turnaround SLA'],
    tips: [
      legalNotice,
      'Collect the kickoff deposit on /tools/deposit-invoice-template/ so milestone invoices stay sequential.',
      'Comparing free contract PDFs to paid suites? See /studies/free-invoice-contract-tools-cost/.',
    ],
    faq: [
      {
        question: 'Should freelancers use work-for-hire language?',
        answer:
          'It depends on jurisdiction and leverage. Many freelancers assign IP on full payment instead. Ask a lawyer which structure fits your location.',
      },
      {
        question: 'What milestone schedule works for web design contracts?',
        answer:
          'A common pattern is about 30% deposit to start, 40% on design approval, and 30% on launch. Tie each payment to a deliverable so invoices are paperwork, not renegotiation.',
      },
      {
        question: 'How do I limit revision rounds and scope creep?',
        answer:
          'Define page count, included revision rounds, and a written change-request process with new estimates before out-of-scope work. Client feedback deadlines (e.g. five business days) keep timelines honest.',
      },
      {
        question: 'When should IP transfer to the client?',
        answer:
          'Many freelancers assign rights in final unique deliverables only after full payment, while excluding third-party fonts, libraries, and pre-existing frameworks. State that split clearly in the IP clause.',
      },
      {
        question: 'What client responsibilities belong in the contract?',
        answer:
          'Content delivery, timely feedback, hosting or DNS access, and who provides copy or photos. Missing client-duty language is a common cause of “the site is late” disputes.',
      },
      {
        question: 'Should hosting and DNS sit in a web design contract?',
        answer:
          'Say who owns the registrar account, who pays hosting after launch, and whether launch means DNS cutover or handing off a staging URL. Ambiguous “go live” language causes week-three arguments.',
      },
    ],
    sources: contractSources,
  },
  relatedSlugs: [
    'independent-contractor-agreement',
    'simple-nda',
    'service-agreement-template',
    'deposit-invoice-template',
    'tattoo-consent-form-template',
  ],
  publishedAt: '2026-10-19',
  updatedAt: '2026-12-18',
};

export const eventVendorContract: ToolDefinition = {
  slug: 'event-wedding-vendor-contract',
  name: 'Event / Wedding Vendor Contract',
  shortName: 'Event Vendor Contract',
  category: 'contracts',
  primaryKeyword: 'wedding vendor contract',
  secondaryKeywords: ['event vendor contract template', 'wedding vendor agreement', 'vendor services contract'],
  title: 'Wedding Vendor Contract Template (Free PDF)',
  metaDescription:
    'Vendor contract for weddings and events: date, venue, fee, deposit, cancellation, insurance and force majeure. Free PDF/Word.',
  h1: 'Free Wedding & Event Vendor Contract',
  answerFirst:
    'An event or wedding vendor contract locks the event date, service window, fee, deposit, setup/teardown times, and cancellation rules between vendor and client. Customize editable clauses here and export PDF or DOCX. Not legal advice.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: true,
  documentTitle: 'Event Vendor Services Agreement',
  toolVersion: '1.0',
  fields: [
    { id: 'vendorName', label: 'Vendor / business', type: 'text', required: true, section: 'Parties' },
    { id: 'serviceType', label: 'Service type', type: 'text', required: true, section: 'Parties', placeholder: 'e.g. Florist, DJ, Officiant' },
    { id: 'clientName', label: 'Client', type: 'text', required: true, section: 'Parties' },
    { id: 'eventDate', label: 'Event date', type: 'date', required: true, section: 'Event' },
    { id: 'venue', label: 'Venue', type: 'text', required: true, section: 'Event' },
    { id: 'serviceWindow', label: 'Service window', type: 'text', required: true, section: 'Event' },
    { id: 'setupNotes', label: 'Setup / teardown notes', type: 'textarea', rows: 2, section: 'Event' },
    { id: 'fee', label: 'Total fee', type: 'currency', inputMode: 'decimal', required: true, section: 'Fees' },
    { id: 'deposit', label: 'Deposit', type: 'currency', inputMode: 'decimal', section: 'Fees' },
    { id: 'inclusions', label: 'Inclusions', type: 'textarea', rows: 3, required: true, section: 'Scope' },
    { id: 'clauses', label: 'Clauses', type: 'clauses', section: 'Clauses' },
  ],
  defaults: {
    vendorName: 'Petal & Pine Florals',
    serviceType: 'Wedding floral design',
    clientName: 'Casey & Morgan Ellis',
    eventDate: '2026-06-14',
    venue: 'River House Conservatory',
    serviceWindow: 'Setup 9:00 AM–12:00 PM; event 1:00–9:00 PM; strike by 10:00 PM',
    setupNotes: 'Vendor needs loading-dock access and one 6-ft table for prep. No open flame per venue rules.',
    fee: 2100,
    deposit: 700,
    inclusions: 'Bridal bouquet, 6 boutonnieres, 10 centerpieces, ceremony arch florals. Delivery and setup included. Teardown not included unless selected.',
    clauses: [
      clause('date', 'Date hold', 'Vendor reserves the event date upon deposit. Client confirms final guest count and venue rules 14 days prior.'),
      clause('payment', 'Payment', 'Deposit due on signing. Balance due 14 days before the event unless otherwise agreed.'),
      clause('cancel', 'Cancellation', 'Deposits are non-refundable after 7 days from signing except where required by law. If Vendor cannot perform, Vendor will attempt a substitute of similar quality or refund fees paid.'),
      clause('force', 'Force majeure', 'If the venue cancels or a government order prevents the event, parties will attempt to reschedule once within 12 months; deposits transfer to the new date.'),
      clause('damage', 'Property', 'Client is responsible for venue damage deposits. Vendor is responsible for Vendor-owned equipment.'),
    ],
  },
  content: {
    howToUse: [
      'Name the vendor service and event logistics.',
      'List inclusions clearly; edit cancellation clauses.',
      'Export for both parties to sign.',
    ],
    whatToInclude: [
      {
        heading: 'Wedding vendor must-haves',
        body: 'Hard date, rain plan if outdoor, overtime fees, meal provision for vendors, insurance requirements, and who provides tables/power/linens. Run the seven-point review in /guides/wedding-vendor-contract-checklist/ before you pay any deposit.',
      },
      {
        heading: 'Match the contract to the quote and deposit receipt',
        body: 'Compare hours, fees, and deposit dollars to the vendor quote before signing. Catering price math belongs in /tools/catering-quote/. When the deposit clears, keep proof of payment with the signed contract and note what the deposit covers in /guides/what-to-include-on-a-receipt/.',
      },
      {
        heading: 'Florist vs DJ vs officiant specifics',
        body: 'Florists need load-in dock access, water source, teardown responsibility, and guest-count lock date. DJs need power, stage dimensions, and noise curfew. Officiants need ceremony start time and filing rules for licenses—each service type gets its own inclusions paragraph, not “full wedding package.”',
      },
      {
        heading: 'Insurance, meals, and vendor stacking',
        body: 'Venue certificates of insurance (COI) requirements belong in Setup notes or an exhibit. Long service windows should say whether the client provides a hot meal for vendors. When multiple vendors share load-in, list order and table responsibility so florists and caterers do not fight over the same six-foot table.',
      },
    ],
    workedExample: {
      heading: 'Worked example: Petal & Pine florals (illustrative)',
      body: 'Petal & Pine Florals contracts wedding floral design for Casey & Morgan Ellis on 2026-06-14 at River House Conservatory: $2,100 package, $700 deposit on signing, balance fourteen days before the event. Service window setup 9:00 AM–12:00 PM, event 1:00–9:00 PM, strike by 10:00 PM. Inclusions: bridal bouquet, six boutonnieres, ten centerpieces, ceremony arch; delivery/setup included, teardown excluded unless added.\n\nSetup notes require loading-dock access, one six-foot prep table, and no open flame per venue rules. Cancellation clause keeps deposit after seven days from signing except where law requires otherwise; force majeure allows one reschedule within twelve months when venue or government action blocks the date. Figures are samples—not legal advice.',
    },
    commonMistakes: ['No strike/teardown responsibility', 'Vague “full service” inclusions'],
    tips: [
      legalNotice,
      'Store the signed PDF beside the quote and deposit receipt in one event folder.',
      'Collect the date-hold deposit on /tools/deposit-invoice-template/ so the invoice number matches the contract.',
    ],
    faq: [
      {
        question: 'Do vendors need venue COIs?',
        answer:
          'Many venues require certificates of insurance. Ask the venue early and attach requirements as an exhibit.',
      },
      {
        question: 'What should a wedding vendor cancellation clause include?',
        answer:
          'Deposit refund rules, notice windows, substitute-vendor duties if the vendor cannot perform, and how reschedules transfer the deposit. Match the clause to the payment schedule on the quote. Full review checklist: /guides/wedding-vendor-contract-checklist/.',
      },
      {
        question: 'How does force majeure usually work for events?',
        answer:
          'Sample language often allows one reschedule within a set window (for example 12 months) when a venue cancelation or government order blocks the date, with deposits transferring. Have counsel adapt it for your jurisdiction.',
      },
      {
        question: 'Should setup and teardown times be in the contract?',
        answer:
          'Yes—list load-in, service window, and strike deadlines. Venues enforce dock and noise rules; vague “day of” access notes cause overtime and damage-deposit fights.',
      },
      {
        question: 'What inclusions should event vendors spell out?',
        answer:
          'Exact deliverables (e.g. bouquet counts, hours of DJ play), what the client must supply (tables, power, meals), overtime fees, and outdoor rain plans when relevant.',
      },
      {
        question: 'When should wedding vendors use this vs a photo or video contract?',
        answer:
          'Use this agreement for florists, DJs, officiants, and similar event services. Dedicated photo and film terms belong in /tools/photography-contract-template/ and /tools/wedding-videography-contract-template/ so usage rights stay with the right medium.',
      },
    ],
    sources: contractSources,
  },
  relatedSlugs: [
    'photography-contract-template',
    'videography-contract',
    'wedding-videography-contract-template',
    'catering-quote',
    'deposit-invoice-template',
  ],
  publishedAt: '2026-10-19',
  updatedAt: '2026-12-18',
};

export const simpleNda: ToolDefinition = {
  slug: 'simple-nda',
  name: 'Simple NDA Generator',
  shortName: 'Simple NDA',
  category: 'contracts',
  primaryKeyword: 'simple NDA',
  secondaryKeywords: ['NDA template free', 'non disclosure agreement template', 'mutual NDA generator'],
  title: 'Simple NDA: Free 1-Page Mutual or One-Way',
  metaDescription:
    'Free simple NDA template: mutual or one-way, definitions, exclusions, term and return rules. PDF/Word. Not legal advice—laws vary by jurisdiction.',
  h1: 'Simple NDA (Non-Disclosure Agreement) Generator',
  answerFirst:
    'A simple NDA defines confidential information, permitted use, exclusions, and how long secrecy lasts. Draft a mutual or one-way NDA here, preview live, and export PDF or DOCX. Not legal advice and no attorney-client relationship—laws vary by jurisdiction; consult a licensed attorney before you rely on it.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: true,
  documentTitle: 'Non-Disclosure Agreement',
  toolVersion: '1.1',
  fields: [
    { id: 'ndaType', label: 'NDA type', type: 'select', section: 'Type', options: [
      { value: 'Mutual', label: 'Mutual' },
      { value: 'One-way (Discloser → Recipient)', label: 'One-way' },
    ]},
    { id: 'partyA', label: 'Party A (Discloser)', type: 'text', required: true, section: 'Parties' },
    { id: 'partyB', label: 'Party B (Recipient)', type: 'text', required: true, section: 'Parties' },
    { id: 'effectiveDate', label: 'Effective date', type: 'date', required: true, section: 'Parties' },
    { id: 'purpose', label: 'Purpose of disclosure', type: 'textarea', rows: 3, required: true, section: 'Terms' },
    { id: 'termYears', label: 'Confidentiality term (years)', type: 'number', inputMode: 'numeric', min: 1, max: 10, section: 'Terms' },
    { id: 'governingState', label: 'Governing law (state/country)', type: 'text', section: 'Terms' },
    { id: 'clauses', label: 'Clauses', type: 'clauses', section: 'Clauses' },
  ],
  defaults: {
    ndaType: 'Mutual',
    partyA: 'Rivercode Studio',
    partyB: 'Pine & Co. Retail',
    effectiveDate: '2026-10-19',
    purpose: 'Evaluating a potential website redesign engagement and exchanging brand strategy materials.',
    termYears: 3,
    governingState: 'State of Oregon, USA',
    clauses: [
      clause('def', 'Definition of confidential information', 'Confidential Information means non-public business, technical, or financial information disclosed by a party that is marked confidential or that a reasonable person would understand to be confidential given its nature.'),
      clause('exclusions', 'Exclusions', 'Confidential Information does not include information that is public through no fault of the recipient, independently developed, rightfully received from a third party without duty, or required to be disclosed by law (with notice where legally permitted).'),
      clause('use', 'Use and care', 'Recipient will use Confidential Information only for the stated purpose and will protect it with reasonable care, no less than the care used for its own similar information.'),
      clause('term', 'Term', 'Obligations continue for the confidentiality term stated above after disclosure, except for trade secrets which remain protected while they qualify as trade secrets under applicable law.'),
      clause('return', 'Return or destruction', 'Upon written request, Recipient will return or destroy Confidential Information, except archival copies retained under ordinary backup policies, which remain subject to this NDA.'),
    ],
  },
  content: {
    howToUse: [
      'Choose Mutual or One-way so both parties know who is bound.',
      'Name the parties, effective date, and a narrow purpose (for example evaluating a website redesign).',
      'Set the confidentiality term in years and governing law / state or country.',
      'Edit the definition, exclusions, use-and-care, term, and return clauses to match your deal.',
      'Export PDF or DOCX and have a licensed attorney review before you rely on the sample.',
    ],
    whatToInclude: [
      {
        heading: 'Clause-by-clause: what each section does',
        body: 'Definition of confidential information draws the boundary—marked secrets plus information a reasonable person would treat as secret. Exclusions keep public facts, independent development, lawful third-party receipt, and compelled disclosure (with notice where allowed) outside the duty. Use and care limits the recipient to the stated purpose and a reasonable care standard. Term sets how many years after disclosure the duty lasts, while trade secrets may need longer treatment under applicable law. Return or destruction covers offboarding, with ordinary backups still bound.\n\nDo not overload a simple NDA with non-compete, non-solicit, or IP assignment unless counsel says those belong here. Payment and deliverables belong in /tools/freelance-web-design-contract/, /tools/service-agreement-template/, or /tools/independent-contractor-agreement/.',
      },
      {
        heading: 'Jurisdiction and governing-law note',
        body: 'Fill Governing law with the state or country your counsel recommends. Enforceability of confidentiality, trade-secret survival, and injunctive-relief language varies by jurisdiction. This generator does not verify that any clause is valid where you live or where the other party sits. Docuklin is not a law firm and does not create an attorney-client relationship.\n\nFor a plain-English reading checklist before you sign a client paper, see /guides/nda-basics-for-freelancers/. Start the editable draft here on the contracts hub path /hubs/contracts/ → Simple NDA.',
      },
      {
        heading: 'Freelancer one-page checklist',
        body: 'Keep discovery NDAs short when you can: parties, effective date, narrow purpose, definition, exclusions, care standard, term in years, return-or-destruction. One-way fits when only the client shares brand strategy or pricing. Mutual fits when you also disclose process docs, rates, or unreleased work. Mark the type at the top so nobody signs the wrong flavor.',
      },
      {
        heading: 'When a simple NDA is the wrong tool',
        body: 'Investors often refuse broad NDAs. Employees usually need invention-assignment and confidentiality inside employment documents. Paid build work needs a services or freelance contract for fees and IP—pair confidentiality here, then open the matching services template. Unreleased product films may also need /tools/video-production-contract/ for licenses once the NDA is signed.',
      },
    ],
    workedExample: {
      heading: 'Worked example: mutual NDA before a web redesign (illustrative)',
      body: 'Effective 2026-10-19, Rivercode Studio and Pine & Co. Retail execute a mutual NDA with a three-year confidentiality term under Oregon governing law. Purpose: “Evaluating a potential website redesign engagement and exchanging brand strategy materials.” Party A and Party B may disclose roadmap decks, pricing models, and unreleased UI—not customer PII or full email lists unless a later SOW permits it.\n\nStandard exclusions apply (public domain, independent development, lawful third-party receipt, compelled disclosure with notice). On written request, each side returns or destroys materials except ordinary backups still bound by the NDA. When Pine hires Rivercode, fee, milestones, and IP move into /tools/freelance-web-design-contract/ instead of bloating the NDA. Figures and Oregon choice-of-law are samples—consult a licensed attorney for your jurisdiction.',
    },
    commonMistakes: [
      'Eternal NDAs with no exclusions',
      'Using NDAs instead of employment/IP agreements',
      'A purpose so broad that ordinary business chat becomes “confidential”',
      'Skipping governing-law review for multi-state deals',
    ],
    tips: [
      legalNotice,
      'Pair a signed NDA with the service or freelance contract that actually describes the paid work.',
      'Read /guides/nda-basics-for-freelancers/ before you send the booking link.',
      'Client health disclosures for body-art sessions belong on /tools/tattoo-consent-form-template/, not inside an NDA.',
      'Comparing free NDA PDFs to paid contract apps? See /studies/free-invoice-contract-tools-cost/.',
    ],
    faq: [
      {
        question: 'How do I write a simple NDA?',
        answer:
          'Name the parties, choose mutual or one-way, state a narrow purpose, define confidential information with exclusions, set the term and governing law, and add return-or-destruction. Export PDF from this generator and have a licensed attorney review before you rely on it.',
      },
      {
        question: 'What is the difference between a mutual and one-way NDA?',
        answer:
          'One-way protects disclosures from one party (often the client). Mutual protects both sides when each will share confidential materials—common when a freelancer and a brand exchange strategy docs.',
      },
      {
        question: 'How long should an NDA last?',
        answer:
          'Many freelance NDAs use a 2–5 year term after disclosure, with trade secrets protected longer while they remain secrets under applicable law. Eternal terms without exclusions are often hard to negotiate. Confirm for your jurisdiction.',
      },
      {
        question: 'Do NDA rules vary by state or country?',
        answer:
          'Yes. Governing law, trade-secret definitions, and remedy language differ. Fill the governing-law field with counsel’s advice for your deal. This page is general information, not legal advice.',
      },
      {
        question: 'Is an NDA enforceable without a signature?',
        answer:
          'Usually you want a signed writing. Some places recognize other forms of agreement, but an unsigned PDF is a weak place to stand in a dispute. This is general information, not legal advice.',
      },
      {
        question: 'What is excluded from confidential information?',
        answer:
          'Typical exclusions: information that is public through no fault of the recipient, independently developed, rightfully received from a third party without duty, or required to be disclosed by law (with notice where legally permitted).',
      },
      {
        question: 'Is a simple NDA enough for investors or employees?',
        answer:
          'Often no. Investors may refuse broad NDAs; employees usually need invention-assignment and confidentiality in employment docs. Seek counsel.',
      },
      {
        question: 'Where do I start on Docuklin for a free simple NDA?',
        answer:
          'This page is the fillable simple NDA template. Open it from /hubs/contracts/ (Share confidential info → Simple NDA), or continue from /guides/nda-basics-for-freelancers/ after you read the clause checklist.',
      },
    ],
    sources: contractSources,
  },
  relatedSlugs: [
    'freelance-web-design-contract',
    'independent-contractor-agreement',
    'service-agreement-template',
    'video-production-contract',
    'tattoo-consent-form-template',
  ],
  publishedAt: '2026-10-19',
  updatedAt: '2026-12-18',
};

export const independentContractorAgreement: ToolDefinition = {
  slug: 'independent-contractor-agreement',
  name: 'Independent Contractor Agreement',
  shortName: 'Contractor Agreement',
  category: 'contracts',
  primaryKeyword: 'independent contractor agreement',
  secondaryKeywords: [
    'independent contractor agreement contract',
    'independent contractor agreement template',
    'contractor agreement form',
    'freelance contractor contract',
  ],
  title: 'Independent Contractor Agreement Contract (Free)',
  metaDescription:
    'Independent contractor agreement contract with scope, pay, IP, confidentiality and termination. Free PDF/Word—no signup. Not legal advice.',
  h1: 'Free Independent Contractor Agreement Contract',
  answerFirst:
    'An independent contractor agreement contract names the parties, describes the work, sets pay and invoices, clarifies who owns deliverables, and states how either side can end the engagement. Customize the editable clauses below—no signup—preview live, and export PDF or DOCX. Not legal advice—classification and wording depend on your facts and jurisdiction.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: true,
  documentTitle: 'Independent Contractor Agreement',
  toolVersion: '1.0',
  fields: [
    { id: 'clientName', label: 'Client / hiring company', type: 'text', required: true, section: 'Parties' },
    { id: 'clientAddress', label: 'Client address', type: 'textarea', rows: 2, section: 'Parties' },
    { id: 'contractorName', label: 'Contractor name / business', type: 'text', required: true, section: 'Parties' },
    { id: 'contractorAddress', label: 'Contractor address', type: 'textarea', rows: 2, section: 'Parties' },
    { id: 'effectiveDate', label: 'Effective date', type: 'date', required: true, section: 'Engagement' },
    { id: 'projectName', label: 'Project / engagement title', type: 'text', required: true, section: 'Engagement' },
    { id: 'scope', label: 'Scope of work', type: 'textarea', rows: 4, required: true, section: 'Engagement' },
    { id: 'fee', label: 'Fee / rate', type: 'currency', inputMode: 'decimal', required: true, section: 'Payment' },
    { id: 'paySchedule', label: 'Payment schedule', type: 'textarea', rows: 3, required: true, section: 'Payment' },
    { id: 'expenses', label: 'Expense policy', type: 'textarea', rows: 2, section: 'Payment' },
    { id: 'termSummary', label: 'Term / end date', type: 'text', section: 'Engagement' },
    { id: 'governingState', label: 'Governing law (state/country)', type: 'text', section: 'Engagement' },
    { id: 'clauses', label: 'Clauses', type: 'clauses', section: 'Clauses' },
  ],
  defaults: {
    clientName: 'Pine & Co. Retail',
    clientAddress: '210 Market Street, Portland, OR 97204',
    contractorName: 'Rivercode Studio LLC',
    contractorAddress: '88 Alberta St, Portland, OR 97211',
    effectiveDate: '2026-11-13',
    projectName: 'Q1 catalog microsite build',
    scope:
      'Design and implement a five-page marketing microsite (home, catalog, about, FAQ, contact), including staging handoff and one hour of CMS training. Excludes ongoing SEO retainers, paid ads setup, and photography.',
    fee: 4800,
    paySchedule:
      '40% ($1,920) due on signing; 40% ($1,920) on design approval; 20% ($960) on launch. Contractor invoices Net 14.',
    expenses: 'Pre-approved third-party costs (fonts, stock) billed at cost with receipts. Travel not included.',
    termSummary: 'Through project launch or 90 days from the effective date, whichever comes first, unless extended in writing.',
    governingState: 'State of Oregon, USA',
    clauses: [
      clause(
        'status',
        'Independent contractor status',
        'Contractor is an independent contractor, not an employee, partner, or agent of Client. Contractor controls the means and methods of performing the work, supplies tools unless otherwise agreed, and is responsible for taxes, insurance, and licenses required for the services.',
      ),
      clause(
        'scope',
        'Scope and change requests',
        'Services are limited to the scope of work above. Out-of-scope requests require a written change order with revised fees and timeline before work proceeds.',
      ),
      clause(
        'payment',
        'Fees and invoicing',
        'Client will pay the fee according to the payment schedule. Late amounts may accrue interest only if stated in a signed writing and allowed by applicable law. Contractor will provide invoices with enough detail for Client accounts payable.',
      ),
      clause(
        'ip',
        'Work product and intellectual property',
        'Upon full payment, Contractor assigns to Client rights in final deliverables created uniquely for Client under this agreement, excluding Contractor’s pre-existing tools, templates, libraries, and third-party materials. Third-party licenses remain subject to their terms.',
      ),
      clause(
        'confidential',
        'Confidentiality',
        'Each party will protect non-public business information received from the other and use it only to perform this engagement, except for information that is public, independently developed, or required to be disclosed by law.',
      ),
      clause(
        'termination',
        'Termination',
        'Either party may terminate for material breach uncured within 10 days after written notice. Client may terminate for convenience with 7 days’ notice and will pay for work satisfactorily completed through the termination date.',
      ),
    ],
  },
  content: {
    howToUse: [
      'Enter client and contractor names, addresses, and the effective date.',
      'Describe the project scope, fee, and payment schedule in plain language.',
      'Review and edit the independent-contractor, IP, and termination clauses.',
      'Export PDF or DOCX and have both parties review with their own counsel before signing.',
    ],
    whatToInclude: [
      {
        heading: 'What an independent contractor agreement usually covers',
        body: 'Start with the legal names of both parties, a clear scope, deliverables, deadlines, and how invoices get paid. Add who owns the work product after payment, how confidential information is handled, and how either side can end the job. The IRS explains that worker classification turns on facts such as behavioral control, financial control, and the relationship of the parties—not on the document title alone—so treat this template as discussion language, not a classification stamp.\n\nChecklist people search for under “independent contractor agreement contract”: parties, effective date, scope, fee and invoice schedule, expense rules, IP assignment after payment, confidentiality, termination notice, and governing law.',
      },
      {
        heading: 'Payment, expenses, and records',
        body: 'Spell out fixed fees versus hourly rates, milestone triggers, Net terms, and whether expenses need pre-approval. Keep signed agreements with invoices and payment records. IRS small-business recordkeeping guidance treats invoices and related papers as support for gross receipts and expenses; retention periods vary with the type of tax record.\n\nBill milestones with /tools/contractor-invoice/ and confirm cleared payments by marking the invoice paid and filing a payment receipt. For creative scopes with revision rounds, cross-check /tools/freelance-web-design-contract/ or /guides/freelance-contract-what-to-include/.',
      },
      {
        heading: 'IP, confidentiality, and change orders',
        body: 'Say when rights in unique deliverables transfer (often after full payment) and what stays with the contractor—frameworks, libraries, and pre-existing templates. Keep confidentiality proportional to what you actually share. Route scope changes through a short written change order so fee and timeline disputes do not start as verbal “quick adds.”',
      },
      {
        heading: 'Agreement vs service agreement vs employee offer',
        body: 'Use this page when you are documenting a 1099-style engagement with a defined project or term. Ongoing retainer-style services may fit /tools/service-agreement-template/ better. Neither document turns someone into a contractor if the real working relationship looks like employment—see IRS classification materials in Sources. Compare wording in /guides/service-agreement-vs-contract/.',
      },
    ],
    workedExample: {
      heading: 'Worked example: catalog microsite engagement',
      body: 'Pine & Co. Retail hires Rivercode Studio LLC for a $4,800 five-page microsite. The sample uses a 40/40/20 invoice schedule, Oregon governing law, assignment of unique deliverables after full payment, and a convenience-termination clause that still pays completed work. Swap the scope and fee for consulting, design, or trade subcontracting—then re-read the classification and tax clauses with counsel. After signing, Rivercode invoices each milestone from /tools/contractor-invoice/.',
    },
    commonMistakes: [
      'Calling someone a contractor while controlling hours, tools, and methods like an employee.',
      'Leaving IP transfer vague until after launch day.',
      'Skipping written change orders when the client expands scope mid-project.',
      'Omitting invoice timing so accounts payable cannot match milestones.',
    ],
    tips: [
      legalNotice,
      'Pair this agreement with a W-9 (U.S.) collection process when Client will issue Form 1099-NEC.',
      'If the work is creative or web-related, cross-check milestones against your quote PDF.',
      'Tattoo artists booking as 1099s still use /tools/tattoo-consent-form-template/ for client risk acknowledgements—this ICA does not replace studio consent.',
    ],
    faq: [
      {
        question: 'What is an independent contractor agreement?',
        answer:
          'It is a written understanding between a hiring company and a self-employed worker that sets scope, pay, ownership of deliverables, confidentiality, and exit terms. It is not, by itself, proof of contractor status for tax or labor law.',
      },
      {
        question: 'How is an independent contractor different from an employee?',
        answer:
          'U.S. tax guidance looks at behavioral control, financial control, and the type of relationship. Employees are typically directed on how to work and receive employment tax withholding; contractors usually control methods, invoice for services, and pay their own self-employment taxes. Facts matter more than labels—see IRS and Cornell LII materials linked in Sources.',
      },
      {
        question: 'How are independent contractors usually paid?',
        answer:
          'Common patterns are fixed project fees with milestone invoices, hourly rates with weekly or biweekly invoices, or retainers. State Net terms, expense rules, and what triggers each invoice so payment is paperwork, not renegotiation.',
      },
      {
        question: 'How do you terminate an independent contractor agreement?',
        answer:
          'Follow the notice and cure periods in the signed writing. Many forms allow termination for uncured breach and a shorter convenience termination that still pays completed work. Do not invent penalties after the fact.',
      },
      {
        question: 'Is this independent contractor agreement legally binding?',
        answer:
          'A signed agreement can be binding if it meets your jurisdiction’s contract requirements, but enforceability and worker classification depend on local law and the real working relationship. This generator is not legal advice and is not a substitute for an attorney.',
      },
      {
        question: 'What belongs in an independent contractor agreement contract?',
        answer:
          'Parties, effective date, measurable scope, fee and payment schedule, expense rules, IP ownership after payment, confidentiality, termination notice, and governing law. Edit the sample clauses here, then have counsel review before you rely on them.',
      },
      {
        question: 'Is this independent contractor agreement template free?',
        answer:
          'Yes. Fill it in the browser, preview live, and export PDF or DOCX with no signup. Not legal advice.',
      },
    ],
    sources: contractSources,
  },
  relatedSlugs: [
    'scope-of-work-template',
    'freelance-web-design-contract',
    'simple-nda',
    'service-agreement-template',
    'contractor-invoice',
    'quote-estimate-generator',
    'tattoo-consent-form-template',
  ],
  publishedAt: '2026-11-13',
  updatedAt: '2026-12-18',
};

export const serviceAgreementTemplate: ToolDefinition = {
  slug: 'service-agreement-template',
  name: 'Service Agreement Template',
  shortName: 'Service Agreement',
  category: 'contracts',
  primaryKeyword: 'service agreement template',
  secondaryKeywords: [
    'service agreement form',
    'service contract template',
    'business service agreement',
  ],
  title: 'Free Service Agreement Template (PDF)',
  metaDescription:
    'Free service agreement template: parties, scope of work, fees, term, IP, and termination. Export Word or PDF in your browser. Not legal advice.',
  h1: 'Free Service Agreement Template',
  answerFirst:
    'A service agreement template sets who is hiring whom, what services are included, how fees and invoices work, how long the term runs, and what happens if either party ends early. Fill the fields, edit clauses, and export PDF or DOCX in your browser. Not legal advice.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: true,
  documentTitle: 'Service Agreement',
  toolVersion: '1.0',
  fields: [
    { id: 'providerName', label: 'Service provider', type: 'text', required: true, section: 'Parties' },
    { id: 'providerAddress', label: 'Provider address', type: 'textarea', rows: 2, section: 'Parties' },
    { id: 'clientName', label: 'Client', type: 'text', required: true, section: 'Parties' },
    { id: 'clientAddress', label: 'Client address', type: 'textarea', rows: 2, section: 'Parties' },
    { id: 'effectiveDate', label: 'Effective date', type: 'date', required: true, section: 'Services' },
    { id: 'serviceType', label: 'Service type', type: 'text', required: true, section: 'Services' },
    { id: 'scope', label: 'Services / scope', type: 'textarea', rows: 4, required: true, section: 'Services' },
    { id: 'serviceLocation', label: 'Service location', type: 'text', section: 'Services' },
    { id: 'fee', label: 'Fee', type: 'currency', inputMode: 'decimal', required: true, section: 'Fees' },
    { id: 'deposit', label: 'Deposit', type: 'currency', inputMode: 'decimal', section: 'Fees' },
    { id: 'billingTerms', label: 'Billing terms', type: 'textarea', rows: 3, required: true, section: 'Fees' },
    { id: 'termSummary', label: 'Term / renewal', type: 'textarea', rows: 2, section: 'Term' },
    { id: 'governingState', label: 'Governing law', type: 'text', section: 'Term' },
    { id: 'clauses', label: 'Clauses', type: 'clauses', section: 'Clauses' },
  ],
  defaults: {
    providerName: 'ClearPath Facilities LLC',
    providerAddress: '55 Harbor Ave, Seattle, WA 98104',
    clientName: 'North Shore Wellness LLC',
    clientAddress: '900 Cascade Blvd, Seattle, WA 98109',
    effectiveDate: '2026-11-13',
    serviceType: 'Monthly facilities maintenance',
    scope:
      'Scheduled monthly walkthrough, filter changes on HVAC units listed in Exhibit A, lightbulb and ballast replacements in common areas, and written punch-list after each visit. Excludes major repairs, roofing, and after-hours emergency response unless separately quoted.',
    serviceLocation: 'North Shore Wellness clinic – Cascade Blvd',
    fee: 1200,
    deposit: 0,
    billingTerms: 'Flat $1,200 per month, invoiced on the 1st, Net 15. Materials under $75 included; larger parts billed at cost with prior email approval.',
    termSummary: 'Initial term 12 months; then month-to-month until either party gives 30 days’ written notice.',
    governingState: 'State of Washington, USA',
    clauses: [
      clause(
        'services',
        'Services',
        'Provider will perform the services described in the scope above in a professional manner. Services outside that scope require a written change order or separate quote.',
      ),
      clause(
        'fees',
        'Fees and payment',
        'Client will pay fees and approved expenses according to the billing terms. Provider may pause non-critical work if invoices remain unpaid beyond the stated Net period after written notice.',
      ),
      clause(
        'access',
        'Access and client duties',
        'Client will provide reasonable site access, keys or codes, and a point of contact. Delays caused by denied access may shift the schedule without penalty to Provider.',
      ),
      clause(
        'warranty',
        'Limited warranty',
        'Provider will re-perform defective services reported within 30 days of the visit at no extra labor charge when the defect stems from Provider workmanship. Parts warranties follow the manufacturer.',
      ),
      clause(
        'liability',
        'Limitation of liability',
        'Except where prohibited by law, Provider’s total liability under this agreement is limited to fees paid for the three months preceding the claim. Neither party is liable for indirect or consequential damages.',
      ),
      clause(
        'termination',
        'Term and termination',
        'The term summary above controls renewal and notice. Either party may terminate for material breach uncured within 15 days after written notice.',
      ),
    ],
  },
  content: {
    howToUse: [
      'Name the provider and client, then the service type and location.',
      'Write a measurable scope and billing terms (flat, hourly, or retainer).',
      'Edit warranty, access, and termination clauses to match how you actually work.',
      'Export PDF/DOCX for both parties to review—this is not legal advice.',
    ],
    whatToInclude: [
      {
        heading: 'Service agreement checklist (what to include)',
        body: 'Identify the parties, effective date, service description, location, fees, invoice timing, term or renewal, and exit notice. Add access duties, warranty limits, IP or work-product ownership if deliverables are unique, and how change orders work. Cornell LII’s contract overview still centers offer, acceptance, and consideration—your PDF should make those elements obvious in plain language rather than hiding them in jargon.',
      },
      {
        heading: 'Services you sell: retainers and maintenance',
        body: 'Use this template when you sell ongoing services—monthly maintenance, consulting retainers, facilities visits, landscaping rounds, or IT support blocks. Flat monthly fees, hourly buckets, and retainer-plus-overage all fit if the billing terms say how invoices run.\n\nWrite the visit list or hours included so “general maintenance” is not a blank check. Attach an exhibit for equipment lists or response-time targets instead of stuffing every SLA metric into one paragraph.',
      },
      {
        heading: 'Service agreement vs niche contracts',
        body: 'Use this general service agreement when the work is ongoing maintenance, consulting, or multi-visit services that do not already fit a specialized Docuklin template (photography, videography, wedding vendor, or web design). If the relationship is clearly a project freelance build with IP handoff, prefer the freelance web design contract. If worker classification is the main risk, start from the independent contractor agreement.',
      },
      {
        heading: 'Deposits, renewals, and proof',
        body: 'If you take a deposit, say whether it applies to the first invoice or is refundable. For renewals, state notice windows in calendar days. Keep signed PDFs with invoices; IRS recordkeeping pages list invoices and related papers among records that support business income and expenses.',
      },
    ],
    workedExample: {
      heading: 'Worked example: monthly facilities service',
      body: 'ClearPath Facilities bills North Shore Wellness $1,200 per month for scheduled HVAC filter changes and common-area lighting, with materials under $75 included and larger parts pre-approved by email. The sample runs 12 months, then month-to-month with 30 days’ notice. Replace the scope lines for IT support, landscaping, or coaching retainers.',
    },
    commonMistakes: [
      'Vague scopes like “general maintenance” with no visit list.',
      'No Net terms or late-invoice pause language.',
      'Warranty promises that outrun what manufacturers cover on parts.',
      'Treating this educational template as attorney-reviewed counsel.',
    ],
    tips: [
      legalNotice,
      'Attach an exhibit for equipment lists or SLAs instead of stuffing them into one paragraph.',
      'If you need contractor vs employee language, start from the independent contractor agreement.',
      'Comparing free service PDFs to paid contract suites? See /studies/free-invoice-contract-tools-cost/.',
      'Chair-rental studios that also ink clients keep consent paperwork on /tools/tattoo-consent-form-template/, not inside the services retainer.',
    ],
    faq: [
      {
        question: 'What should a service agreement include?',
        answer:
          'Parties, effective date, detailed services, fees and invoice timing, term or renewal, client access duties, warranty or re-performance limits, change-order rules, and termination notice. Add governing law only after counsel confirms it fits your situation.',
      },
      {
        question: 'Is a service agreement the same as a contract?',
        answer:
          'A signed service agreement is a type of contract when it has offer, acceptance, and consideration under your local rules. People often say “contract” for any signed deal; this template is the commercial services version. Enforceability depends on jurisdiction and facts—not legal advice.',
      },
      {
        question: 'Can freelancers use a service agreement?',
        answer:
          'Yes for ongoing services you sell (retainers, maintenance, consulting). If classification, IP assignment, or 1099 issues are central, use /tools/independent-contractor-agreement/ or /tools/freelance-web-design-contract/ instead.',
      },
      {
        question: 'How do retainer or maintenance fees work in a service agreement?',
        answer:
          'State the monthly or periodic fee, what visits or hours are included, what counts as overage, and when invoices go out (for example Net 15). Recurring maintenance often skips a large deposit and relies on clear Net terms.',
      },
      {
        question: 'Is a service agreement legally binding?',
        answer:
          'A signed agreement can be binding if it meets your jurisdiction’s contract requirements, but enforceability depends on local law and the real relationship. This generator is editable sample language only—not legal advice.',
      },
      {
        question: 'How long should a service agreement last?',
        answer:
          'Pick a term that matches the work: a fixed 6–12 months with renewal notice, or month-to-month after an initial period. Put the notice window in calendar days so neither side is guessing.',
      },
    ],
    sources: contractSources,
  },
  relatedSlugs: [
    'scope-of-work-template',
    'independent-contractor-agreement',
    'freelance-web-design-contract',
    'simple-nda',
    'quote-estimate-generator',
    'tattoo-consent-form-template',
  ],
  publishedAt: '2026-11-13',
  updatedAt: '2026-12-18',
};

export const lienWaiverGenerator: ToolDefinition = {
  slug: 'lien-waiver-generator',
  name: 'Lien Waiver Generator',
  shortName: 'Lien Waiver',
  category: 'contracts',
  primaryKeyword: 'lien waiver generator',
  secondaryKeywords: [
    'lien waiver template',
    'conditional lien waiver',
    'unconditional lien waiver',
    'partial lien waiver',
    'final lien waiver',
  ],
  title: 'Free Lien Waiver Generator (Conditional/Final)',
  metaDescription:
    'Fill a conditional or unconditional, partial or final lien waiver for construction pay apps. Free PDF export. State rules vary; not legal advice.',
  h1: 'Free Lien Waiver Generator',
  answerFirst:
    'A lien waiver releases mechanic’s-lien rights for a stated payment—conditional until funds clear or unconditional after payment, and partial through a date or final at closeout. Pick the type, fill parties and amount, preview, export PDF or DOCX. State forms vary; not legal advice.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: true,
  documentTitle: 'Lien Waiver and Release',
  toolVersion: '1.0',
  fields: [
    {
      id: 'waiverCondition',
      label: 'Conditional or unconditional',
      type: 'select',
      required: true,
      section: 'Waiver type',
      options: [
        { value: 'Conditional', label: 'Conditional (effective when payment is received)' },
        { value: 'Unconditional', label: 'Unconditional (effective when signed)' },
      ],
      help: 'Use conditional before the payment clears. Save unconditional for after you have the money.',
    },
    {
      id: 'waiverScope',
      label: 'Partial or final',
      type: 'select',
      required: true,
      section: 'Waiver type',
      options: [
        { value: 'Partial', label: 'Partial / progress (through a date)' },
        { value: 'Final', label: 'Final (job closeout payment)' },
      ],
    },
    { id: 'claimantName', label: 'Claimant (who is waiving)', type: 'text', required: true, section: 'Parties' },
    { id: 'claimantAddress', label: 'Claimant address', type: 'textarea', rows: 2, section: 'Parties' },
    {
      id: 'claimantRole',
      label: 'Claimant role',
      type: 'select',
      section: 'Parties',
      options: [
        { value: 'General contractor', label: 'General contractor' },
        { value: 'Subcontractor', label: 'Subcontractor' },
        { value: 'Supplier / materialman', label: 'Supplier / materialman' },
        { value: 'Laborer', label: 'Laborer' },
        { value: 'Other', label: 'Other' },
      ],
    },
    { id: 'customerName', label: 'Customer / owner / GC receiving waiver', type: 'text', required: true, section: 'Parties' },
    { id: 'projectName', label: 'Project name', type: 'text', required: true, section: 'Job' },
    { id: 'propertyAddress', label: 'Property / job address', type: 'textarea', rows: 2, required: true, section: 'Job' },
    { id: 'jobNumber', label: 'Job / contract #', type: 'text', section: 'Job' },
    { id: 'invoiceNumber', label: 'Invoice / pay app #', type: 'text', section: 'Job' },
    { id: 'paymentAmount', label: 'Payment amount covered', type: 'currency', inputMode: 'decimal', required: true, section: 'Payment' },
    {
      id: 'throughDate',
      label: 'Through date (partial waivers)',
      type: 'date',
      section: 'Payment',
      help: 'Labor and materials furnished through this date. Leave blank on final waivers if you prefer.',
    },
    { id: 'waiverDate', label: 'Waiver date', type: 'date', required: true, section: 'Payment' },
    {
      id: 'exceptions',
      label: 'Exceptions (retainage, disputed items)',
      type: 'textarea',
      rows: 3,
      section: 'Payment',
      help: 'Call out unpaid retainage, punch-list holdbacks, or disputed extras you are not releasing.',
    },
    { id: 'governingState', label: 'Project state / jurisdiction', type: 'text', section: 'Payment' },
    {
      id: 'releaseText',
      label: 'Release language (editable)',
      type: 'textarea',
      rows: 5,
      section: 'Release',
      help: 'Defaults update when you change conditional/unconditional and partial/final. Edit for your job—replace with a statutory form when your state requires one.',
    },
    { id: 'signerName', label: 'Signer name', type: 'text', section: 'Signatures' },
    { id: 'signerTitle', label: 'Signer title', type: 'text', section: 'Signatures' },
  ],
  defaults: {
    waiverCondition: 'Conditional',
    waiverScope: 'Partial',
    claimantName: 'North Ridge Electric LLC',
    claimantAddress: '410 Industrial Court, Denver, CO 80216',
    claimantRole: 'Subcontractor',
    customerName: 'Summit Build Co.',
    projectName: 'Lee residence – kitchen remodel',
    propertyAddress: '88 Cedar Lane, Denver, CO 80220',
    jobNumber: 'SB-2026-014',
    invoiceNumber: 'NRE-118',
    paymentAmount: 4200,
    throughDate: '2026-11-15',
    waiverDate: '2026-11-19',
    exceptions:
      'Does not release unpaid retainage of $600 or any change-order work not yet invoiced.',
    governingState: 'Colorado, USA',
    releaseText:
      'Upon actual receipt of the payment amount stated above, Claimant waives and releases mechanic’s-lien, stop-notice, and payment-bond rights for labor, services, equipment, or materials furnished to the project through the through date, only to the extent of that payment. This waiver is conditional on payment clearing. Rights for retainage, disputed amounts, and work after the through date are reserved as listed in Exceptions.',
    signerName: 'M. Ortiz',
    signerTitle: 'Member / Manager, North Ridge Electric LLC',
  },
  content: {
    howToUse: [
      'Choose conditional vs unconditional and partial vs final for this pay cycle.',
      'Enter the claimant, customer, job address, payment amount, and through date when the waiver is partial.',
      'Edit exceptions for retainage or disputed extras; adjust the release paragraph if your GC needs different wording.',
      'Preview, export PDF or DOCX, and sign only the type that matches whether payment has actually cleared.',
    ],
    whatToInclude: [
      {
        heading: 'Conditional vs unconditional, in job-site English',
        body: 'Conditional means the release kicks in when the stated payment is actually received. Unconditional means you are saying you already got paid—or you are giving up lien rights the moment you sign. On progress draws I almost never sign unconditional until the deposit hits the bank. If a GC pushes for unconditional before funding, ask for a joint check or wait until the wire clears. Longer comparison: /guides/conditional-vs-unconditional-lien-waivers/.',
      },
      {
        heading: 'Partial (progress) vs final',
        body: 'Partial waivers cover work through a named date and a named dollar amount. Final waivers sit with closeout: last payment, punch list settled, retainage released per the contract. Mixing them up is how people accidentally wipe rights on unpaid extras. Keep the invoice number and job number on the PDF so AP can match the pay app.',
      },
      {
        heading: 'State forms are not interchangeable',
        body: 'A mechanic’s lien is a statutory interest that secures payment for improving property; the details live in state law, not in a national “standard” PDF. California’s Contractors State License Board publishes conditional and unconditional progress and final waiver forms; other states use different wording or require substantial compliance with a statute. If your project state has a prescribed form, use that form. This generator is a fill-in starting draft for discussion, not a replacement for statutory paper.',
      },
    ],
    workedExample: {
      heading: 'Worked example: conditional partial waiver on a kitchen remodel',
      body: 'North Ridge Electric bills Summit Build $4,200 on invoice NRE-118 through 2026-11-15 for rough-in on the Lee kitchen job. They issue a conditional partial waiver for that amount, carve out $600 retainage plus uninvoiced change-order work, and hold the unconditional version until the check clears. Same numbers later show up on the progress invoice and change-order file so the job folder stays consistent.',
    },
    commonMistakes: [
      'Signing an unconditional waiver before the payment clears.',
      'Using a final waiver on a mid-job progress payment.',
      'Leaving retainage and disputed extras out of the exceptions box.',
      'Assuming one PDF works in every state when the project state publishes its own form.',
    ],
    tips: [
      legalNotice,
      lienWaiverStateNote,
      'Read /guides/conditional-vs-unconditional-lien-waivers/ before you pick conditional vs unconditional on a live pay app.',
      'Pair each waiver with the matching contractor invoice or pay app in your records.',
      'Photo or PDF the signed waiver with the deposit confirmation when you switch from conditional to unconditional.',
    ],
    faq: [
      {
        question: 'What is a lien waiver?',
        answer:
          'It is a written release of mechanic’s-lien (and often related stop-notice or bond-claim) rights for labor or materials tied to a stated payment on a construction job. Owners and GCs collect them so a paid invoice does not turn into a surprise lien later.',
      },
      {
        question: 'What is the difference between conditional and unconditional lien waivers?',
        answer:
          'A conditional waiver takes effect only when the listed payment is actually received. An unconditional waiver is effective when signed, so you should use it after payment has cleared—not as a promise that you will get paid later. Longer walkthrough: /guides/conditional-vs-unconditional-lien-waivers/.',
      },
      {
        question: 'When should I use a partial vs final lien waiver?',
        answer:
          'Use a partial (progress) waiver for a draw that covers work through a date while the job continues. Use a final waiver with the last payment when you intend to release remaining lien rights for the job, subject to any exceptions you still list.',
      },
      {
        question: 'Do lien waiver forms differ by state?',
        answer:
          'Yes. Some states prescribe statutory forms or safe-harbor wording. California’s CSLB, for example, explains conditional and unconditional progress and final releases. Always check the project state’s rules and swap in a required form when the statute says you must.',
      },
      {
        question: 'Is this lien waiver generator legal advice?',
        answer:
          'No. It produces editable sample language for discussion. It is not a law-firm product, not attorney-reviewed, and not a substitute for counsel or for a statutory form your state requires.',
      },
      {
        question: 'Should subcontractors sign unconditional waivers before payday?',
        answer:
          'Usually no. Sign conditional with the pay app, then issue unconditional after the funds clear if the GC still needs one. Giving up lien rights before payment leaves you with fewer remedies if a check bounces or a bankruptcy hits mid-stream. See /guides/conditional-vs-unconditional-lien-waivers/.',
      },
    ],
    sources: lienWaiverSources,
  },
  relatedSlugs: [
    'progress-invoice',
    'contractor-invoice',
    'change-order-template',
    'construction-estimate-template',
  ],
  publishedAt: '2026-11-19',
  updatedAt: '2026-12-09',
};

export const scopeOfWorkTemplate: ToolDefinition = {
  slug: 'scope-of-work-template',
  name: 'Scope of Work Template',
  shortName: 'Scope of Work',
  category: 'contracts',
  primaryKeyword: 'scope of work template',
  secondaryKeywords: [
    'scope of work template for contractor',
    'scope of work for construction',
    'scope of work generator',
  ],
  title: 'Scope of Work Template for Contractors (Free)',
  metaDescription:
    'Build a scope of work for a job: included and excluded work, materials, access, allowances, schedule and payment stages. Free PDF/Word, no signup.',
  h1: 'Free Scope of Work Template Generator',
  answerFirst:
    'A scope of work lists what a contractor will and will not do on a job—materials, access, allowances, schedule, and payment stages—so both sides share one checklist before signing. Fill the fields, preview, export PDF or Word. Not legal advice.',
  applicationCategory: 'BusinessApplication',
  isLegalAdjacent: true,
  documentTitle: 'Scope of Work',
  toolVersion: '1.0',
  fields: [
    { id: 'contractorName', label: 'Contractor / company', type: 'text', required: true, section: 'Parties' },
    { id: 'contractorAddress', label: 'Contractor address', type: 'textarea', rows: 2, section: 'Parties' },
    { id: 'customerName', label: 'Customer / owner', type: 'text', required: true, section: 'Parties' },
    { id: 'projectAddress', label: 'Project address', type: 'textarea', rows: 2, required: true, section: 'Parties' },
    { id: 'documentDate', label: 'Document date', type: 'date', required: true, section: 'Project' },
    { id: 'jobNumber', label: 'Project / job #', type: 'text', section: 'Project' },
    {
      id: 'projectSummary',
      label: 'Project summary',
      type: 'textarea',
      rows: 3,
      required: true,
      section: 'Project',
      help: 'One short paragraph describing the job in plain language.',
    },
    { id: 'includedWork', label: 'Work included', type: 'clauses', section: 'Included work' },
    { id: 'notIncluded', label: 'Work not included', type: 'clauses', section: 'Not included' },
    {
      id: 'materialsProvidedBy',
      label: 'Who supplies materials',
      type: 'select',
      required: true,
      section: 'Materials',
      options: [
        { value: 'Contractor supplies listed materials', label: 'Contractor supplies listed materials' },
        { value: 'Customer supplies listed materials', label: 'Customer supplies listed materials' },
        { value: 'Split — see materials notes', label: 'Split — see materials notes' },
      ],
    },
    {
      id: 'materialsNotes',
      label: 'Materials list / notes',
      type: 'textarea',
      rows: 3,
      section: 'Materials',
      help: 'Brand, grade, color, or “owner-supplied fixture” lines belong here.',
    },
    { id: 'startDate', label: 'Planned start date', type: 'date', section: 'Site access & schedule' },
    { id: 'duration', label: 'Estimated duration', type: 'text', placeholder: '8–10 working days', section: 'Site access & schedule' },
    {
      id: 'workingHours',
      label: 'Working hours',
      type: 'text',
      placeholder: 'Mon–Fri 8:00 AM–5:00 PM',
      section: 'Site access & schedule',
    },
    {
      id: 'siteAccess',
      label: 'Site access notes',
      type: 'textarea',
      rows: 2,
      section: 'Site access & schedule',
      help: 'Keys, codes, parking, pets, occupied home rules.',
    },
    {
      id: 'allowances',
      label: 'Allowances',
      type: 'textarea',
      rows: 3,
      section: 'Allowances',
      help: 'Dollar caps for selections still open (tile, fixtures). Label sample figures as examples.',
    },
    {
      id: 'customerResponsibilities',
      label: 'Customer responsibilities',
      type: 'clauses',
      section: 'Customer responsibilities',
    },
    {
      id: 'permitsResponsibility',
      label: 'Permits',
      type: 'select',
      required: true,
      section: 'Permits & changes',
      options: [
        { value: 'Contractor pulls required permits', label: 'Contractor pulls required permits' },
        { value: 'Customer obtains required permits', label: 'Customer obtains required permits' },
        { value: 'No permit required for this scope', label: 'No permit required for this scope' },
        { value: 'To be confirmed before start', label: 'To be confirmed before start' },
      ],
    },
    {
      id: 'changesRequireChangeOrder',
      label: 'Changes require a signed written change order before extra work starts',
      type: 'checkbox',
      section: 'Permits & changes',
      help: 'Keep mid-job upgrades on a change-order form (price + schedule) instead of a text thread.',
    },
    {
      id: 'completionCriteria',
      label: 'Completion criteria',
      type: 'textarea',
      rows: 3,
      required: true,
      section: 'Completion & payment',
      help: 'What “done” looks like—punch list, clean-up, final walkthrough.',
    },
    {
      id: 'lineItems',
      label: 'Payment stages',
      type: 'lineItems',
      section: 'Completion & payment',
      help: 'Use description for the stage name; quantity × rate for the stage amount (SAMPLE figures only).',
    },
    { id: 'contractorSigner', label: 'Contractor signer name', type: 'text', section: 'Signatures' },
    { id: 'customerSigner', label: 'Customer signer name', type: 'text', section: 'Signatures' },
  ],
  defaults: {
    contractorName: 'Summit Build Co.',
    contractorAddress: '120 Industrial Way\nDenver, CO 80216',
    customerName: 'Jordan Lee',
    projectAddress: '88 Cedar Lane, Denver, CO 80220',
    documentDate: '2026-12-09',
    jobNumber: 'SOW-2026-088',
    projectSummary:
      'Hall bath remodel: demo existing tub/shower surround, install new alcove tub and tile surround, replace vanity and toilet, paint walls. Guest bath only; no master bath work.',
    includedWork: [
      clause(
        'demo',
        'Demo and haul-off',
        'Remove existing tub, surround, vanity, and toilet. Haul debris to a licensed disposal site. Protect hallway floors with ram board during demo.',
      ),
      clause(
        'plumbing-rough',
        'Plumbing rough-in for tub and vanity',
        'Re-use existing supply and drain locations unless a change order moves fixtures. Pressure-test before close-up.',
      ),
      clause(
        'tile',
        'Tub surround tile',
        'Install owner-selected ceramic tile on three walls to 72 in above the tub deck, with cement board and waterproofing membrane. Include soap niche centered on the long wall.',
      ),
      clause(
        'fixtures',
        'Vanity, faucet, and toilet set',
        'Install customer-supplied 36 in vanity, faucet, and elongated toilet. Include supply stops and braided lines. Caulk wet edges.',
      ),
      clause(
        'paint',
        'Paint walls and ceiling',
        'Two coats latex on walls and ceiling after patching demo scars. Color per customer selection sample.',
      ),
    ],
    notIncluded: [
      clause(
        'electrical',
        'Electrical upgrades',
        'No new circuits, GFCI swaps, or lighting changes. Fan replacement is out of scope unless added by change order.',
      ),
      clause(
        'flooring',
        'Flooring outside the bath',
        'Hall and bedroom flooring repairs are excluded. Bath floor tile only as listed in materials notes.',
      ),
      clause(
        'unknown',
        'Concealed damage beyond allowance',
        'Rot, mold remediation, or framing repairs beyond the substrate allowance require a written change order before repair starts.',
      ),
    ],
    materialsProvidedBy: 'Split — see materials notes',
    materialsNotes:
      'SAMPLE materials list (illustrative, not a price quote): contractor supplies cement board, thinset, grout, waterproofing, and paint. Customer supplies tub, tile, vanity, faucet, and toilet. Unused owner materials remain customer property.',
    startDate: '2026-12-15',
    duration: '8–10 working days after start (SAMPLE)',
    workingHours: 'Mon–Fri 8:00 AM–5:00 PM',
    siteAccess:
      'Customer provides garage keypad code and clears vanity cabinets before day one. Dog will be crated during work hours.',
    allowances:
      'SAMPLE allowances (illustrative only): $400 substrate / framing repair allowance after demo; $250 tile overage for waste and cuts. Selections above allowance are billed on a signed change order.',
    customerResponsibilities: [
      clause(
        'selections',
        'Finish selections',
        'Provide final tile, paint, and fixture selections at least five business days before start so materials can arrive on site.',
      ),
      clause(
        'clear-access',
        'Clear access and utilities',
        'Keep a path from the garage to the bath clear. Water and power stay on during work hours unless the crew asks for a shutoff.',
      ),
      clause(
        'decisions',
        'Same-day decisions',
        'Name one decision-maker reachable by phone for site questions so crews are not idle waiting on texts.',
      ),
    ],
    permitsResponsibility: 'Contractor pulls required permits',
    changesRequireChangeOrder: true,
    completionCriteria:
      'Substantial completion when tub, vanity, and toilet function; tile grouted; walls painted; bath broom-clean; and a joint punch list is signed. Final payment follows punch-list close-out per the payment stages.',
    lineItems: [
      { description: 'Deposit on signing (SAMPLE)', quantity: 1, unit: 'ls', rate: 3500 },
      { description: 'Progress draw after waterproofing inspection (SAMPLE)', quantity: 1, unit: 'ls', rate: 4200 },
      { description: 'Final payment after punch list (SAMPLE)', quantity: 1, unit: 'ls', rate: 2800 },
    ],
    contractorSigner: 'A. Nguyen, Summit Build Co.',
    customerSigner: 'Jordan Lee',
  },
  content: {
    howToUse: [
      'Name the contractor, customer, and project address, then summarize the job in one short paragraph.',
      'Toggle included and excluded work clauses; edit materials, access, allowances, and permits.',
      'Set payment stages as line items and keep the change-order checkbox on when extras need written approval.',
      'Export PDF or DOCX for both parties to review—this is not legal advice.',
    ],
    whatToInclude: [
      {
        heading: 'What a contractor scope of work should spell out',
        body: 'List parties and the job address, then what is in, what is out, who buys materials, how you reach the site, open allowances, customer duties, permits, how changes get approved, what “done” means, and how payment stages line up with the work. Vague phrases like “remodel bathroom as discussed” are how punch-list fights start.\n\nI keep exclusions next to inclusions on the same PDF so the owner cannot miss them. If a selection is still open, put a dollar allowance on it instead of hoping everyone remembers the showroom conversation.',
      },
      {
        heading: 'Scope of work vs service agreement vs statement of work',
        body: 'A scope of work (SOW) is the job checklist: tasks, boundaries, schedule cues, and often payment stages for that project. A service agreement usually covers the ongoing commercial relationship—term, fees, termination, IP—across visits or a retainer. “Statement of work” is the phrase many consulting and IT shops use for the same project checklist idea.\n\nOn a one-off remodel I want a signed SOW (or SOW exhibit) plus a contract or service agreement that carries the legal boilerplate. Use /tools/service-agreement-template/ when you are selling ongoing maintenance. Use this page when you need to pin down one construction or trade job before crews roll.',
      },
      {
        heading: 'Pair the SOW with estimates and change orders',
        body: 'Price the job on /tools/construction-estimate-template/ (or a trade estimate), then lock the accepted scope here so the estimate lines and the field checklist match. When the owner upgrades tile mid-job or demo exposes rotten framing past the allowance, stop and issue /tools/change-order-template/ before ordering extras. Crew direction for a single day still belongs on /tools/work-order/.',
      },
    ],
    workedExample: {
      heading: 'Worked example: hall bath remodel (SAMPLE figures)',
      body: 'Summit Build drafts SOW-2026-088 for Jordan Lee’s hall bath: demo, tub surround tile, vanity/toilet set, and paint are in; electrical upgrades and hallway flooring are out. Materials are split—crew buys mud and paint; owner buys tub, tile, and fixtures. SAMPLE payment stages (illustrative only, not rate advice): $3,500 deposit, $4,200 after waterproofing inspection, $2,800 after punch list. A $400 substrate allowance and a signed-change-order rule sit in the PDF so concealed damage does not turn into a verbal freebie.',
    },
    commonMistakes: [
      'Writing “complete bathroom remodel” with no exclusion list.',
      'Leaving allowances blank when finishes are still being shopped.',
      'Starting extras on a text OK instead of a signed change order.',
      'Treating this educational template as attorney-reviewed counsel.',
    ],
    tips: [
      legalNotice,
      'Put SAMPLE or illustrative on example dollar amounts so nobody treats demo figures as a bid.',
      'Link payment stages to visible milestones (inspection, punch list), not calendar vibes.',
      'If door-to-door home solicitation rules might apply, read the FTC Cooling-Off Rule in Sources—many ordinary booked remodel jobs are outside that rule, but some sales meetings are not.',
      'Share confidential drawings under /tools/simple-nda/ before you circulate a priced SOW.',
    ],
    faq: [
      {
        question: 'Is a scope of work a contract?',
        answer:
          'A signed scope of work can be part of a binding deal when it shows offer, acceptance, and consideration under your local rules, especially if it is attached to or referenced by a contract. A SOW alone may be incomplete if payment, termination, or liability terms live elsewhere. Cornell LII’s contract overview is a starting point—not legal advice.',
      },
      {
        question: 'What is the difference between a scope of work and a statement of work?',
        answer:
          'In the field they usually mean the same thing: a written description of project work, boundaries, and often milestones. “Statement of work” shows up more in consulting and IT; tradespeople often say “scope of work.” Pick clear inclusions and exclusions either way.',
      },
      {
        question: 'What should a scope of work template for a contractor include?',
        answer:
          'Parties, project address, included and excluded work, materials responsibility, site access and schedule cues, allowances, customer duties, permits, change-order rules, completion criteria, and payment stages. Add signature lines so both sides acknowledge the checklist.',
      },
      {
        question: 'How is a construction scope of work different from an estimate?',
        answer:
          'An estimate prices the job. A scope of work defines what that price covers. Many jobs need both: a construction estimate for dollars and a SOW (or SOW section inside the contract) for boundaries. When scope shifts, use a change order rather than rewriting history on the estimate.',
      },
      {
        question: 'Do I still need a service agreement if I have a scope of work?',
        answer:
          'Often yes for the commercial terms—how invoices run, how either side ends the relationship, IP, and liability limits. The SOW can be an exhibit. Ongoing retainers may fit /tools/service-agreement-template/ better than a one-job SOW.',
      },
      {
        question: 'Is this scope of work generator legal advice?',
        answer:
          'No. It produces editable sample language for discussion. It is not a law-firm product, not attorney-reviewed, and not a substitute for a licensed attorney or for required permit or consumer notices in your jurisdiction.',
      },
    ],
    sources: scopeOfWorkSources,
  },
  relatedSlugs: [
    'service-agreement-template',
    'change-order-template',
    'construction-estimate-template',
    'independent-contractor-agreement',
    'work-order',
    'simple-nda',
  ],
  publishedAt: '2026-12-09',
  updatedAt: '2026-12-18',
};
