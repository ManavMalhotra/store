import { ThemeConfig } from '@/types';

export const DEFAULT_SECTION_BLOCKS = [
  { id: 'sec-1', type: 'announcement' as const, title: 'Announcement Top Bar', enabled: true },
  { id: 'sec-2', type: 'hero' as const, title: 'Hero Banner & Headline', enabled: true },
  { id: 'sec-3', type: 'featured_grid' as const, title: 'Featured Product Catalog', enabled: true },
  { id: 'sec-4', type: 'trust_badges' as const, title: 'Trust & Authenticity Badges', enabled: true },
  { id: 'sec-5', type: 'reviews' as const, title: 'Customer Reviews & Social Proof', enabled: true },
];

export const THEME_PRESETS: Record<string, ThemeConfig> = {
  jewelry: {
    themeId: 'jewelry',
    themeName: 'Luxury Jewelry',
    primaryColor: '#064e3b', // Emerald Green
    accentColor: '#d97706', // Gold Amber
    backgroundColor: '#f8fafc',
    fontFamily: 'serif',
    headerBanner: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&q=80',
    welcomeHeading: 'Haute Joaillerie & Fine Craftsmanship',
    subheading: 'Handcrafted luxury pieces delivered directly to your doorstep.',
    badgeText: '✨ Certified Authentic Handcrafted Collection',
    sectionBlocks: DEFAULT_SECTION_BLOCKS,
  },
  digital: {
    themeId: 'digital',
    themeName: 'Digital Vault',
    primaryColor: '#0f172a', // Midnight Dark Slate
    accentColor: '#8b5cf6', // Electric Violet
    backgroundColor: '#090d16',
    fontFamily: 'mono',
    headerBanner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80',
    welcomeHeading: 'Premium Digital Assets & Creator Resources',
    subheading: 'Instant digital delivery upon payment completion.',
    badgeText: '⚡ 1-Click Instant Download Available',
    sectionBlocks: DEFAULT_SECTION_BLOCKS,
  },
  fashion: {
    themeId: 'fashion',
    themeName: 'Artisanal Boutique',
    primaryColor: '#881337', // Deep Rose Red
    accentColor: '#f43f5e', // Vibrant Coral
    backgroundColor: '#fff1f2',
    fontFamily: 'sans',
    headerBanner: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80',
    welcomeHeading: 'Curated Designer Wear & Street Style',
    subheading: 'Exclusive limited-edition drops for fashion enthusiasts.',
    badgeText: '🔥 New Season Drop - Limited Stock',
    sectionBlocks: DEFAULT_SECTION_BLOCKS,
  },
  minimalist: {
    themeId: 'minimalist',
    themeName: 'Modern Minimalist',
    primaryColor: '#18181b', // Zinc Black
    accentColor: '#3f3f46', // Cool Charcoal
    backgroundColor: '#ffffff',
    fontFamily: 'sans',
    headerBanner: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80',
    welcomeHeading: 'Essential Goods for Everyday Living',
    subheading: 'Clean aesthetics, uncompromised quality.',
    badgeText: '🌿 Sustainable & Eco-Friendly Packaging',
    sectionBlocks: DEFAULT_SECTION_BLOCKS,
  },
};

export function getThemeConfig(themeId: string, customConfig?: Partial<ThemeConfig>): ThemeConfig {
  const base = THEME_PRESETS[themeId] || THEME_PRESETS.minimalist;
  return {
    ...base,
    ...customConfig,
    sectionBlocks: customConfig?.sectionBlocks || base.sectionBlocks || DEFAULT_SECTION_BLOCKS,
  };
}
