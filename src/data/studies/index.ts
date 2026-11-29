import { freeInvoiceContractToolsCostStudy } from './free-invoice-contract-tools-cost';
import type { StudyDefinition } from './types';

export type { StudyDefinition, StudyToolRow, StudyFaq, StudySource, Ternary } from './types';

export const allStudies: StudyDefinition[] = [freeInvoiceContractToolsCostStudy];

export function getStudyBySlug(slug: string): StudyDefinition | undefined {
  return allStudies.find((s) => s.slug === slug);
}
