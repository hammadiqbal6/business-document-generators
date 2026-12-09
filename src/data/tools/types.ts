export type ToolCategory =
  | 'estimates-invoices'
  | 'contracts'
  | 'forms'
  | 'creative-templates';

export type FieldType =
  | 'text'
  | 'textarea'
  | 'email'
  | 'tel'
  | 'number'
  | 'date'
  | 'currency'
  | 'select'
  | 'checkbox'
  | 'lineItems'
  | 'clauses';

export interface FieldOption {
  value: string;
  label: string;
}

export interface FieldDef {
  id: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
  help?: string;
  options?: FieldOption[];
  inputMode?: string;
  min?: number;
  max?: number;
  step?: number;
  rows?: number;
  /** Group fields visually in the form */
  section?: string;
  /** Default for clause/line-item templates */
  defaultValue?: string | number | boolean;
}

export interface LineItem {
  description: string;
  quantity: number;
  unit: string;
  rate: number;
}

export interface ClauseItem {
  id: string;
  title: string;
  body: string;
  enabled: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContentSection {
  heading: string;
  /** HTML-safe markdown-ish paragraphs; rendered as paragraphs/lists in Astro */
  body: string;
}

export interface SourceRef {
  label: string;
  url: string;
  /** What this page uses the source for (shown in TrustBlock). */
  usedFor?: string;
}

export interface ToolDefinition {
  slug: string;
  name: string;
  shortName: string;
  category: ToolCategory;
  /** Primary keyword for ranking */
  primaryKeyword: string;
  secondaryKeywords: string[];
  title: string;
  metaDescription: string;
  h1: string;
  /** Answer-first 40–60 word opener for snippets / AI Overviews */
  answerFirst: string;
  applicationCategory: string;
  /** Show legal disclaimer banner */
  isLegalAdjacent: boolean;
  fields: FieldDef[];
  defaults: Record<string, unknown>;
  /** Document title used in preview/export */
  documentTitle: string;
  /** Semver-ish generator version shown in TrustBlock */
  toolVersion?: string;
  /** Plain-language formula / totals note for TrustBlock */
  formulaNote?: string;
  content: {
    howToUse: string[];
    whatToInclude: ContentSection[];
    workedExample: ContentSection;
    commonMistakes: string[];
    tips: string[];
    faq: FaqItem[];
    sources: SourceRef[];
  };
  relatedSlugs: string[];
  publishedAt: string;
  /** Change only when formula, sources, or substantive text changes */
  updatedAt: string;
}

export const CATEGORY_META: Record<
  ToolCategory,
  { slug: string; name: string; description: string }
> = {
  'estimates-invoices': {
    slug: 'estimates-invoices',
    name: 'Estimates & Invoices',
    description:
      'Free quote and estimate generators, construction/roofing/painting/landscaping/flooring estimates, change orders, purchase orders, timesheets, contractor and progress invoices, late fee calculator, cleaning and catering quotes, receipts, and work orders.',
  },
  contracts: {
    slug: 'contracts',
    name: 'Contracts & Agreements',
    description:
      'Videography, wedding video, video production, photography, scope of work, service agreement, freelance/web design, event/wedding vendor, independent contractor, simple NDA, and lien waiver templates — editable samples, not legal advice.',
  },
  forms: {
    slug: 'forms',
    name: 'Forms & Applications',
    description:
      'Fillable tattoo consent and rental application forms with PDF export in your browser.',
  },
  'creative-templates': {
    slug: 'creative-templates',
    name: 'Creative Templates',
    description:
      'Podcast episode script planner and real estate flyer maker you can fill and export as PDF.',
  },
};
