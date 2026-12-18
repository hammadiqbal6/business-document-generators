import type { ToolCategory, ToolDefinition } from './types';
import { CATEGORY_META } from './types';
import { isHiddenToolGone } from '../hidden-pages';
import {
  cateringQuote,
  changeOrderTemplate,
  cleaningInvoice,
  constructionEstimate,
  contractorInvoice,
  flooringEstimate,
  handymanEstimate,
  progressInvoice,
  depositInvoiceTemplate,
  invoiceLateFeeCalculator,
  landscapingEstimate,
  paintingEstimate,
  pressureWashingEstimate,
  cleaningEstimate,
  purchaseOrderTemplate,
  quoteEstimate,
  receiptGenerator,
  roofingEstimate,
  timesheetTemplate,
  workOrder,
} from './estimates';
import {
  eventVendorContract,
  freelanceWebContract,
  independentContractorAgreement,
  lienWaiverGenerator,
  photographyContract,
  scopeOfWorkTemplate,
  serviceAgreementTemplate,
  simpleNda,
  videoProductionContract,
  videographyContract,
  weddingVideographyContract,
} from './contracts';
import {
  podcastScript,
  realEstateFlyer,
  rentalApplication,
  tattooConsent,
} from './forms-creative';
import {
  finalInvoiceAfterDeposit,
  gutterCleaningEstimate,
  minorTattooConsent,
  piercingConsent,
  windowCleaningEstimate,
} from './longtail-expansion';

/**
 * Tool definitions kept in source but omitted from routes/sitemap (policy hide).
 * See docs/hidden-pages.md — do not delete these exports.
 */
export const disabledTools: ToolDefinition[] = [receiptGenerator];

const catalogTools: ToolDefinition[] = [
  constructionEstimate,
  contractorInvoice,
  photographyContract,
  videographyContract,
  podcastScript,
  realEstateFlyer,
  tattooConsent,
  minorTattooConsent,
  piercingConsent,
  freelanceWebContract,
  cleaningInvoice,
  cateringQuote,
  eventVendorContract,
  rentalApplication,
  simpleNda,
  workOrder,
  receiptGenerator,
  quoteEstimate,
  independentContractorAgreement,
  timesheetTemplate,
  serviceAgreementTemplate,
  scopeOfWorkTemplate,
  purchaseOrderTemplate,
  changeOrderTemplate,
  lienWaiverGenerator,
  progressInvoice,
  depositInvoiceTemplate,
  finalInvoiceAfterDeposit,
  invoiceLateFeeCalculator,
  roofingEstimate,
  paintingEstimate,
  landscapingEstimate,
  flooringEstimate,
  handymanEstimate,
  pressureWashingEstimate,
  cleaningEstimate,
  gutterCleaningEstimate,
  windowCleaningEstimate,
  weddingVideographyContract,
  videoProductionContract,
];

/** Public tools only — hidden/gone slugs are excluded so routes 404. */
export const allTools: ToolDefinition[] = catalogTools.filter((t) => !isHiddenToolGone(t.slug));

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return allTools.find((t) => t.slug === slug);
}

/** Lookup including disabled (gone) tools — restore / audits only. */
export function getToolBySlugIncludingDisabled(slug: string): ToolDefinition | undefined {
  return catalogTools.find((t) => t.slug === slug) ?? disabledTools.find((t) => t.slug === slug);
}

/**
 * Explicit featured set for home + footer.
 * Do not derive from allTools.slice — array order hid money pages from global chrome.
 * Do not list hidden/gone slugs here.
 */
export const featuredToolSlugs = [
  'quote-estimate-generator',
  'construction-estimate-template',
  'contractor-invoice',
  'catering-quote',
  'photography-contract-template',
  'wedding-videography-contract-template',
] as const;

export function getFeaturedTools(): ToolDefinition[] {
  return featuredToolSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolDefinition => Boolean(t));
}

export function getToolsByCategory(category: ToolCategory): ToolDefinition[] {
  return allTools.filter((t) => t.category === category);
}

export function getRelatedTools(tool: ToolDefinition): ToolDefinition[] {
  return tool.relatedSlugs
    .filter((slug) => !isHiddenToolGone(slug))
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolDefinition => Boolean(t));
}

export { CATEGORY_META };
export type { ToolDefinition, ToolCategory };
