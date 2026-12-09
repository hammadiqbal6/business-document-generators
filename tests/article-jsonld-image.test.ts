import { describe, expect, it } from 'vitest';
import { articleJsonLd } from '../src/lib/seo';

describe('articleJsonLd image', () => {
  it('includes the guide OG image as Article.image', () => {
    const ld = articleJsonLd({
      title: 'How to Quote a Job: Labor, Materials & Markup',
      description: 'Test description long enough for schema.',
      path: '/guides/how-to-price-a-job/',
      publishedAt: '2026-11-19',
      updatedAt: '2026-12-09',
      image: '/og/guide-how-to-price-a-job.png',
    });
    expect(ld['@type']).toBe('Article');
    expect(ld.image).toEqual(['https://docuklin.com/og/guide-how-to-price-a-job.png']);
  });
});
