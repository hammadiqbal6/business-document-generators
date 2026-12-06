import { describe, expect, it } from 'vitest';
import { getToolBySlug } from '../src/data/tools';
import { guides, getGuide } from '../src/data/guides';
import { guidesForTool } from '../src/data/toolGuideMap';

describe('wedding videography intent ownership', () => {
  it('assigns wedding template as primary owner and keeps corporate tool distinct', () => {
    const corporate = getToolBySlug('videography-contract')!;
    const wedding = getToolBySlug('wedding-videography-contract-template')!;

    expect(corporate.primaryKeyword).toBe('videography contract');
    expect(wedding.primaryKeyword).toMatch(/wedding/i);
    expect(corporate.title.toLowerCase()).not.toMatch(/wedding/);
    expect(corporate.h1.toLowerCase()).not.toMatch(/wedding/);
    expect(wedding.title.toLowerCase()).toMatch(/wedding/);
    expect(wedding.h1.toLowerCase()).toMatch(/wedding/);

    // Lead must not target wedding-videography queries (GSC cannibalization).
    expect(corporate.answerFirst.toLowerCase()).not.toMatch(/wedding videography/);
    expect(wedding.answerFirst.toLowerCase()).toMatch(/wedding videography/);
  });

  it('routes wedding guide CTA and KEYWORD-MAP-style related tools to the wedding template', () => {
    const guide = getGuide('wedding-videography-contract')!;
    expect(guide.relatedToolSlugs[0]).toBe('wedding-videography-contract-template');
    expect(guidesForTool('wedding-videography-contract-template')).toContain('wedding-videography-contract');
    // Corporate tool should not list the wedding how-to guide.
    expect(guidesForTool('videography-contract')).not.toContain('wedding-videography-contract');
  });

  it('points wedding worked-example CTAs at the wedding template, not the corporate tool', () => {
    const clauses = getGuide('videography-contract-clauses')!;
    const weddingExample = clauses.sections.find((s) => /wedding highlight/i.test(s.heading));
    expect(weddingExample?.body).toContain('/tools/wedding-videography-contract-template/');
    expect(weddingExample?.body).not.toMatch(
      /Map these bullets into the videography contract template at \/tools\/videography-contract\//,
    );
    expect(clauses.relatedToolSlugs).toContain('wedding-videography-contract-template');
  });

  it('keeps both tool URLs in the public catalog (no merge/redirect)', () => {
    expect(getToolBySlug('videography-contract')).toBeTruthy();
    expect(getToolBySlug('wedding-videography-contract-template')).toBeTruthy();
    expect(guides.some((g) => g.slug === 'wedding-videography-contract')).toBe(true);
  });
});
