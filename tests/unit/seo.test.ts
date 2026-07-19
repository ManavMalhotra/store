import { describe, it, expect } from 'vitest';
import { generateStoreJsonLd } from '../../src/lib/jsonld';
import { SEED_STORES, SEED_PRODUCTS } from '../../src/lib/seed-data';

describe('SEO & Schema.org JSON-LD Generation', () => {
  it('should generate valid Schema.org OnlineStore and Product microdata', () => {
    const store = SEED_STORES[0];
    const products = SEED_PRODUCTS.filter(p => p.storeId === store.id);

    const jsonLd = generateStoreJsonLd(store, products);

    expect(jsonLd['@context']).toBe('https://schema.org');
    expect(jsonLd['@type']).toBe('OnlineStore');
    expect(jsonLd.name).toBe('Glam Jewels IG');
    expect(jsonLd.currenciesAccepted).toBe('INR');
    expect(jsonLd.hasOfferCatalog.itemListElement.length).toBe(products.length);
  });
});
