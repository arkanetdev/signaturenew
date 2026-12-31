import categories from '../../data/store/categories.json';

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  image?: string;
  hoverImage?: string;
  order?: number;
  accent?: string;
  status: 'Active' | 'Inactive';
}

export const DEFAULT_CATEGORIES = categories as CategoryItem[];
export const categoryHref = (slug: string) => '/collection?category=' + encodeURIComponent(slug);
export const legacyCategories: Record<string, string> = {
  gemstones: 'gemstone', lights: 'lights', diffusers: 'home-fragrances',
  'home-fragrance': 'home-fragrances', 'discovery-set': 'discovery-set',
  'power-of-scent': 'pos', 'gemstone-collection': 'gemstone', 'lights-collection': 'lights',
};
