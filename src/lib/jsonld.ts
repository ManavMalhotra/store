import { Store, Product } from '@/types';

/**
 * Generates Schema.org JSON-LD Microdata for Google Rich Snippets
 */
export function generateStoreJsonLd(store: Store, products: Product[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'OnlineStore',
    name: store.name,
    url: `https://${store.slug}.yourapp.com`,
    currenciesAccepted: store.currency,
    description: store.seoConfig?.metaDescription || store.publishedThemeConfig.subheading,
    image: store.seoConfig?.ogImageUrl || store.publishedThemeConfig.headerBanner,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${store.name} Catalog`,
      itemListElement: products.map((product, idx) => ({
        '@type': 'OfferCatalogItem',
        position: idx + 1,
        item: {
          '@type': 'Product',
          name: product.title,
          description: product.description,
          image: product.images[0],
          offers: {
            '@type': 'Offer',
            price: product.price,
            priceCurrency: store.currency,
            availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          },
        },
      })),
    },
  };
}
