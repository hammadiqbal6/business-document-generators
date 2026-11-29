export type Ternary = 'yes' | 'no' | 'unknown' | 'limited';

export interface StudySource {
  label: string;
  url: string;
  checkedAt: string; // YYYY-MM-DD
}

export interface StudyToolRow {
  name: string;
  category: 'invoicing' | 'accounting' | 'client-mgmt' | 'esign' | 'templates' | 'docuklin';
  freeTier: Ternary;
  freeTierNote: string;
  signupRequired: Ternary;
  documentLimits: string;
  freeBrandingOrWatermark: string;
  eSign: Ternary;
  eSignNote: string;
  pdfExport: Ternary;
  contractsFreeVsPaid: string;
  cheapestPaid: string;
  cheapestPaidUsdMonthly: number | null;
  sourceUrl: string;
  checkedAt: string;
  notes?: string;
}

export interface StudyFaq {
  question: string;
  answer: string;
}

export interface StudyDefinition {
  slug: string;
  title: string;
  h1: string;
  metaDescription: string;
  publishedAt: string;
  updatedAt: string;
  answerFirst: string;
  primaryKeyword: string;
  tools: StudyToolRow[];
  faqs: StudyFaq[];
  sources: StudySource[];
  relatedToolSlugs: string[];
  relatedGuideSlugs: string[];
}
