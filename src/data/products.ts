import catalogue from '../../data/store/products.json';

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  subline: string;
  story: string;
  closingLine: string;
  image: string;
  hoverImage?: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  allNotes: string[];
  accent: string;
  size: string;
  personality: string;
  gemstoneHistory: string;
  status?: 'Active' | 'Inactive';
  sku?: string;
  category?: string;
  categoryId?: string;
};

export const PRODUCTS = catalogue as Product[];

export const SLUG_ALIASES: Record<string, string> = {
  'saphire': 'sapphire',
  'saphire-duo': 'sapphire',
  // Aliases for Gemstones
  'jade-duo': 'jade',
  'diamond-duo': 'diamond',
  'amber': 'ambre',
  'amber-duo': 'ambre',
  'ambre-duo': 'ambre',
  'opal-duo': 'opal',
  'sapphire-duo': 'sapphire',
  'onyx-duo': 'onyx',

  // Aliases for Power of Scent
  'rose-duo': 'rose',
  'oud-duo': 'oud',
  'musk-duo': 'musk',
  'santal-duo': 'santal',
  'charm-duo': 'charm',
  'muse-duo': 'muse',
  'paradiso-duo': 'paradiso',
  'paradisio': 'paradiso',
  'paradisio-duo': 'paradiso',
  'aura-duo': 'aura',
  'signature-gold': 'gold',

  // Aliases for Sets
  'ambre-set': 'amber-set',
};

export function getProductBySlug(slug: string): Product | undefined {
  const direct = PRODUCTS.find((p) => p.slug === slug);
  if (direct) return direct;
  const aliased = SLUG_ALIASES[slug];
  if (aliased) {
    return PRODUCTS.find((p) => p.slug === aliased);
  }
  return undefined;
}

export const GEMSTONE_SLUGS = ['jade', 'diamond', 'ambre', 'opal', 'sapphire', 'onyx'] as const;
export const POWER_OF_SCENT_SLUGS = ['oud', 'rose', 'musk', 'santal'] as const;
export const FEMME_HOMME_SLUGS = [
  'femme-ivory',
  'femme-blush',
  'homme-silver',
  'homme-noir',
  'homme-limited-edition',
  'signature-rouge',
] as const;

export type ProductCategory = string;
export type OlfactoryFamily = 'oriental-oud' | 'floral-rose' | 'fresh-citrus';

export const PRODUCT_OLFACTORY_MAP: Record<string, OlfactoryFamily[]> = {
  // Gemstones
  jade: ['fresh-citrus'],
  ambre: ['oriental-oud'],
  diamond: ['oriental-oud'],
  onyx: ['fresh-citrus'],
  sapphire: ['fresh-citrus'],
  opal: ['floral-rose'],

  // Power of Scent
  rose: ['floral-rose'],
  oud: ['oriental-oud'],
  musk: ['floral-rose'],
  santal: ['oriental-oud'],
  charm: ['floral-rose'],
  muse: ['floral-rose'],
  paradiso: ['fresh-citrus'],
  aura: ['fresh-citrus'],
  gold: ['floral-rose'],

  // Luxury Gift Sets
  'jade-set': ['fresh-citrus'],
  'amber-set': ['oriental-oud'],
};

export type ProductCardItem = {
  slug: string;
  name: string;
  tagline: string;
  sub: string;
  image: string;
  hoverImage?: string;
  notes: string;
  category: ProductCategory;
  olfactoryFamilies: OlfactoryFamily[];
};

export function getProductCategory(slug: string): ProductCategory {
  return PRODUCTS.find(p => p.slug === slug)?.categoryId ?? '';
}

export function wishlistName(p: Product) {
  return p.name.replace(/\s*\d+\s*ml.*$/i, '').replace(/^Signature (?!Rouge)/, '').replace(' Reed Diffuser', ' Diffuser').trim();
}

export function getProductCardItem(p: Product): ProductCardItem {
  const category = p.categoryId ?? getProductCategory(p.slug);
  const displayName = p.name.replace(/\s*\d+\s*ml.*$/i, '').trim().toUpperCase();
  const sub = p.size;

  const notesSummary = [
    ...(p.notes?.top || []),
    ...(p.notes?.heart || []),
    ...(p.notes?.base || []),
  ].join(', ');

  return {
    slug: p.slug,
    name: displayName,
    tagline: p.tagline,
    sub,
    image: p.image,
    hoverImage: p.hoverImage,
    notes: notesSummary,
    category,
    olfactoryFamilies: PRODUCT_OLFACTORY_MAP[p.slug] || [],
  };
}

export function getGemstoneProducts(): Product[] {
  return GEMSTONE_SLUGS.map((s) => PRODUCTS.find((p) => p.slug === s)!).filter(Boolean);
}

export function getPowerOfScentProducts(): Product[] {
  return POWER_OF_SCENT_SLUGS.map((s) => PRODUCTS.find((p) => p.slug === s)!).filter(Boolean);
}

export function getFemmeHommeProducts(): Product[] {
  return FEMME_HOMME_SLUGS.map((s) => PRODUCTS.find((p) => p.slug === s)!).filter(Boolean);
}

export function getGiftSetProducts(): Product[] {
  return PRODUCTS.filter((p) => p.slug.endsWith('-set'));
}
