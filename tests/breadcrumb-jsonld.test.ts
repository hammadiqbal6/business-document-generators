import { describe, expect, it } from 'vitest';
import { breadcrumbJsonLd } from '../src/lib/seo';

describe('breadcrumbJsonLd', () => {
  it('gives every ListItem an explicit name and nested item @id + name', () => {
    const ld = breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Tools', path: '/tools/' },
      { name: 'Simple NDA', path: '/tools/simple-nda/' },
    ]);
    expect(ld['@type']).toBe('BreadcrumbList');
    const items = ld.itemListElement as {
      '@type': string;
      position: number;
      name: string;
      item: { '@type': string; '@id': string; name: string };
    }[];
    expect(items).toHaveLength(3);
    for (const item of items) {
      expect(item['@type']).toBe('ListItem');
      expect(item.name.trim().length).toBeGreaterThan(0);
      expect(item.name).not.toMatch(/unnamed/i);
      expect(item.item['@type']).toBe('WebPage');
      expect(item.item['@id']).toMatch(/^https:\/\//);
      expect(item.item.name).toBe(item.name);
    }
    expect(items[2].name).toBe('Simple NDA');
    expect(items[2].item['@id']).toContain('/tools/simple-nda/');
  });
});
