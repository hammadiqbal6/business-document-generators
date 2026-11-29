import { describe, expect, it } from 'vitest';
import { allStudies, getStudyBySlug } from '../src/data/studies';
import { freeInvoiceContractToolsCostStudy } from '../src/data/studies/free-invoice-contract-tools-cost';
import { buildPageTitle } from '../src/lib/seo';
import { expectedIndexablePaths } from '../scripts/lib/expected-sitemap-paths.mjs';

describe('free invoice/contract tools cost study', () => {
  const study = freeInvoiceContractToolsCostStudy;

  it('is registered and discoverable by slug', () => {
    expect(allStudies.some((s) => s.slug === study.slug)).toBe(true);
    expect(getStudyBySlug(study.slug)?.slug).toBe(study.slug);
  });

  it('covers 15–25 tools with sourced rows', () => {
    expect(study.tools.length).toBeGreaterThanOrEqual(15);
    expect(study.tools.length).toBeLessThanOrEqual(25);
    for (const row of study.tools) {
      expect(row.sourceUrl).toMatch(/^(https?:\/\/|\/)/);
      expect(row.checkedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(row.name.length).toBeGreaterThan(1);
    }
  });

  it('keeps title and meta within CI bounds after branding', () => {
    const branded = buildPageTitle(study.title);
    expect(branded.length).toBeGreaterThanOrEqual(25);
    expect(branded.length).toBeLessThanOrEqual(65);
    expect(study.metaDescription.length).toBeGreaterThanOrEqual(70);
    expect(study.metaDescription.length).toBeLessThanOrEqual(160);
  });

  it('has FAQ, sources, and citeable canonical path', () => {
    expect(study.faqs.length).toBeGreaterThanOrEqual(3);
    expect(study.sources.length).toBeGreaterThanOrEqual(study.tools.length - 2);
    expect(study.relatedToolSlugs.length).toBeGreaterThanOrEqual(2);
  });

  it('is listed in expected sitemap paths', () => {
    const { paths } = expectedIndexablePaths();
    expect(paths).toContain('/studies/');
    expect(paths).toContain(`/studies/${study.slug}/`);
  });

  it('records Docuklin as free without signup or watermark', () => {
    const row = study.tools.find((t) => t.name === 'Docuklin');
    expect(row?.freeTier).toBe('yes');
    expect(row?.signupRequired).toBe('no');
    expect(row?.freeBrandingOrWatermark.toLowerCase()).toMatch(/no .*watermark|no docuklin watermark/);
  });

  it('keeps Nov 29 2026 re-verified pricing facts', () => {
    expect(study.updatedAt).toBe('2026-11-29');
    const honey = study.tools.find((t) => t.name === 'HoneyBook');
    expect(honey?.cheapestPaidUsdMonthly).toBe(18);
    expect(honey?.cheapestPaid).toMatch(/\$18\/mo billed yearly/);
    expect(honey?.cheapestPaid).toMatch(/\$29\.50\/mo billed yearly/);
    expect(honey?.cheapestPaid).not.toMatch(/\$29\/mo/);
    expect(honey?.freeTierNote.toLowerCase()).not.toMatch(/30-day/);
    const moxie = study.tools.find((t) => t.name === 'Moxie');
    expect(moxie?.cheapestPaid).toMatch(/\$12\/mo on monthly/);
    expect(moxie?.cheapestPaid).not.toMatch(/\$19\/mo/);
    const joist = study.tools.find((t) => t.name === 'Joist');
    expect(joist?.cheapestPaid).toMatch(/list \$10\/mo/);
    expect(joist?.cheapestPaid).toMatch(/\$7\.50\/mo/);
    expect(joist?.cheapestPaid).not.toMatch(/\$12/);
    const google = study.tools.find((t) => t.name === 'Google Docs / Drive templates');
    expect(google?.cheapestPaid).toMatch(/\$7\/user\/mo/);
    expect(google?.cheapestPaid).not.toMatch(/low tens/);
    const xero = study.tools.find((t) => t.name === 'Xero');
    expect(xero?.notes).toMatch(/Nov 30, 2026/);
  });
});
