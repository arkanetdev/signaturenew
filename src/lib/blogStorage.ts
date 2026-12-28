import { ALL_ARTICLES_DATA, ArticleData } from '@/data/blogArticles';

const BLOG_STORAGE_KEY = 'sillage_cms_blog_articles_v1';
const DELETED_BLOG_KEY = 'sillage_cms_deleted_articles_v1';

// Preset luxury blog hero & thumbnail images
export const PRESET_ARTICLE_IMAGES = [
  { label: 'Rose & Flacon Scene', url: '/roseimage.webp' },
  { label: 'Diamond Flacon Still Life', url: '/Signature/diamond-bottle-main.webp' },
  { label: 'Travel Refill Set', url: '/Signature/aura-travel-refill-studio.webp' },
  { label: 'Santal Masterpiece', url: '/Signature/santal-black-bottle-main.webp' },
  { label: 'Onyx Flacon Art', url: '/images/products/onyx-og-bottle.webp' },
  { label: 'Opal Flacon Art', url: '/images/products/opal-og-bottle.webp' },
  { label: 'Amber Flacon Art', url: '/images/products/amber-og-bottle.webp' },
  { label: 'Boutique Editorial Hero', url: '/hero-blog.webp' },
];

export const PRESET_ARTICLE_CATEGORIES = [
  'The Signature Collection',
  'The Power of Scent',
  'Precious Gemstones',
  'French Haute Parfumerie',
  'Brand Heritage & Story',
  'Behind The Craft',
  'Ingredients & Extraction',
  'Hair Mists & Rituals',
  'Fragrance Guide',
  'Layering Guide',
  'Oud Heritage',
  'Fragrance Tips',
  'Signature Gold Edition',
];

export const PRESET_BLOG_TAGS = [
  // Official Brand & Collections
  "Signature by Sillage d'Orient",
  "Sillage d'Orient",
  "The Signature Collection",
  "The Power of Scent",
  "Signature Gold Edition",
  // Gemstone Perfumes
  "Signature Jade",
  "Signature Amber",
  "Signature Diamond",
  "Signature Onyx",
  "Signature Opal",
  "Signature Sapphire",
  // Power of Scent Perfumes
  "Signature Rose",
  "Signature Oud",
  "Signature Musk",
  "Signature Santal",
  // Product Formats & Rituals
  "Signature Hair Mists",
  "Refillable Travel Spray",
  "Eau de Parfum",
  "Scent Layering Ritual",
  // Heritage & Craft (from PDF)
  "French Haute Parfumerie",
  "French Art of Perfume",
  "Court of Louis XV",
  "Precious Gemstone Fragrances",
  "Artisanal Maceration",
  "French Glassmaking",
  "To Wear It Is To Wield Its Power",
  "Passion & Seduction",
  "Power & Regal",
  "Purity & Perfection",
  "Enduring Purity",
  "Immortal Spirit of the East",
  // Olfactory Notes & Accords (from PDF)
  "Arabian Rose",
  "Dark Oud",
  "Musky Ambergris",
  "Calabrian Bergamot",
  "Smoky Papyrus",
  "African Tonka Beans",
  "Blond Tobacco",
  "Precious Resins",
  "Somalian Incense",
  "Grasse Jasmine",
];

let isSyncingArticles = false;

/**
 * Background sync with the server API (/api/articles) to ensure all browsers have latest articles
 */
export async function syncArticlesWithServer(): Promise<ArticleData[]> {
  if (typeof window === 'undefined' || isSyncingArticles) return getStoredArticles();
  try {
    isSyncingArticles = true;
    const res = await fetch('/api/articles', {
      method: 'GET',
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-cache' },
    });

    if (res.ok) {
      const data = await res.json();
      if (data && data.success && Array.isArray(data.articles) && data.articles.length > 0) {
        localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(data.articles));
        window.dispatchEvent(new Event('sillage_articles_updated'));
        return data.articles;
      }
    }
  } catch (err) {
    console.warn('[Sync] Could not reach /api/articles, using local cache:', err);
  } finally {
    isSyncingArticles = false;
  }
  return getStoredArticles();
}

/**
 * Persist articles list to both localStorage and the server backend (/api/articles)
 */
export function saveStoredArticles(articles: ArticleData[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(articles));
    window.dispatchEvent(new Event('sillage_articles_updated'));

    // Asynchronously save to server backend (/data/store/articles.json)
    fetch('/api/articles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(articles),
    }).catch((err) => {
      console.error('[API] Failed to persist articles to server:', err);
    });
  } catch (error) {
    console.error('Failed to save stored articles:', error);
  }
}

/**
 * Get all stored articles, reconciled with seed articles
 */
export function getStoredArticles(): ArticleData[] {
  if (typeof window === 'undefined') {
    return Object.values(ALL_ARTICLES_DATA);
  }

  try {
    const rawDeleted = localStorage.getItem(DELETED_BLOG_KEY);
    const deletedSlugs: string[] = rawDeleted ? JSON.parse(rawDeleted) : [];

    const raw = localStorage.getItem(BLOG_STORAGE_KEY);
    if (!raw) {
      // First load: seed with default articles minus any deleted ones
      const seedArticles = Object.values(ALL_ARTICLES_DATA).filter(
        (a) => !deletedSlugs.includes(a.slug)
      );
      localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(seedArticles));
      
      return seedArticles;
    }

    const stored: ArticleData[] = JSON.parse(raw);
    const storedSlugs = new Set(stored.map((a) => a.slug));

    // Ensure any article in stored has contentHtml and tags populated if available in seed
    let mutated = false;
    let enriched = stored.map((item) => {
      const seed = ALL_ARTICLES_DATA[item.slug];
      let updated = { ...item };
      if (seed && seed.contentHtml && !item.contentHtml) {
        mutated = true;
        updated.contentHtml = seed.contentHtml;
      }
      if (seed && seed.tags) {
        const isGeneric =
          !item.tags ||
          item.tags.length === 0 ||
          item.tags.includes('Luxury Fragrance') ||
          item.tags.includes('Niche Perfume');
        if (isGeneric) {
          mutated = true;
          updated.tags = seed.tags;
        }
      }
      return updated;
    });

    // Reconcile: ensure all official seed articles exist unless deleted
    const missingSeeds = Object.values(ALL_ARTICLES_DATA).filter(
      (a) => !storedSlugs.has(a.slug) && !deletedSlugs.includes(a.slug)
    );

    if (missingSeeds.length > 0) {
      enriched = [...enriched, ...missingSeeds];
      mutated = true;
    }

    if (mutated) {
      localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(enriched));
    }

    return enriched;
  } catch (error) {
    console.error('Failed to read stored articles from localStorage:', error);
    return Object.values(ALL_ARTICLES_DATA);
  }
}

/**
 * Get single article by slug
 */
export function getStoredArticleBySlug(slug: string): ArticleData | undefined {
  const articles = getStoredArticles();
  return articles.find((a) => a.slug === slug);
}

/**
 * Add new article
 */
export function addStoredArticle(article: ArticleData): ArticleData[] {
  if (typeof window === 'undefined') return Object.values(ALL_ARTICLES_DATA);

  try {
    const current = getStoredArticles();
    const existingIndex = current.findIndex((a) => a.slug === article.slug);

    let updated: ArticleData[];
    if (existingIndex >= 0) {
      updated = [...current];
      updated[existingIndex] = article;
    } else {
      updated = [article, ...current];
    }

    // Remove from deleted list if re-added
    const rawDeleted = localStorage.getItem(DELETED_BLOG_KEY);
    if (rawDeleted) {
      const deletedSlugs: string[] = JSON.parse(rawDeleted);
      const filteredDeleted = deletedSlugs.filter((s) => s !== article.slug);
      localStorage.setItem(DELETED_BLOG_KEY, JSON.stringify(filteredDeleted));
    }

    saveStoredArticles(updated);
    return updated;
  } catch (error) {
    console.error('Failed to add article:', error);
    return getStoredArticles();
  }
}

/**
 * Update existing article
 */
export function updateStoredArticle(slug: string, articleUpdates: Partial<ArticleData>): ArticleData[] {
  if (typeof window === 'undefined') return Object.values(ALL_ARTICLES_DATA);

  try {
    const current = getStoredArticles();
    const index = current.findIndex((a) => a.slug === slug);

    if (index >= 0) {
      const updated = [...current];
      updated[index] = { ...updated[index], ...articleUpdates };
      saveStoredArticles(updated);
      return updated;
    }
    return current;
  } catch (error) {
    console.error('Failed to update article:', error);
    return getStoredArticles();
  }
}

/**
 * Delete article by slug
 */
export function deleteStoredArticle(slug: string): ArticleData[] {
  if (typeof window === 'undefined') return Object.values(ALL_ARTICLES_DATA);

  try {
    const current = getStoredArticles();
    const articleToDelete = current.find((a) => a.slug === slug);
    const filtered = current.filter((a) => a.slug !== slug);

    // Track deleted slug
    const rawDeleted = localStorage.getItem(DELETED_BLOG_KEY);
    const deletedSlugs: string[] = rawDeleted ? JSON.parse(rawDeleted) : [];
    if (!deletedSlugs.includes(slug)) {
      deletedSlugs.push(slug);
      localStorage.setItem(DELETED_BLOG_KEY, JSON.stringify(deletedSlugs));
    }

    // Call server DELETE endpoint and pass image paths for server cleanup
    fetch(`/api/articles/${encodeURIComponent(slug)}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        images: [articleToDelete?.image, articleToDelete?.heroImage].filter(Boolean),
      }),
    }).catch((err) => {
      console.error('[API] Failed to call DELETE /api/articles/[slug]:', err);
    });

    saveStoredArticles(filtered);
    return filtered;
  } catch (error) {
    console.error('Failed to delete article:', error);
    return getStoredArticles();
  }
}

/**
 * Reset articles back to default seeds
 */
export function resetStoredArticles(): ArticleData[] {
  if (typeof window === 'undefined') return Object.values(ALL_ARTICLES_DATA);

  try {
    const seeds = Object.values(ALL_ARTICLES_DATA);
    localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(seeds));
    localStorage.removeItem(DELETED_BLOG_KEY);
    window.dispatchEvent(new Event('sillage_articles_updated'));
    return seeds;
  } catch (error) {
    console.error('Failed to reset articles:', error);
    return Object.values(ALL_ARTICLES_DATA);
  }
}

/* ════════ BLOG CATEGORY MANAGEMENT ════════ */

export interface BlogCategoryItem {
  id: string;
  name: string;
  slug: string;
}

export const DEFAULT_BLOG_CATEGORIES: BlogCategoryItem[] = [
  { id: 'the-signature-collection', name: 'The Signature Collection', slug: 'the-signature-collection' },
  { id: 'the-power-of-scent', name: 'The Power of Scent', slug: 'the-power-of-scent' },
  { id: 'precious-gemstones', name: 'Precious Gemstones', slug: 'precious-gemstones' },
  { id: 'french-haute-parfumerie', name: 'French Haute Parfumerie', slug: 'french-haute-parfumerie' },
  { id: 'brand-heritage-story', name: 'Brand Heritage & Story', slug: 'brand-heritage-story' },
  { id: 'behind-the-craft', name: 'Behind The Craft', slug: 'behind-the-craft' },
  { id: 'ingredients-extraction', name: 'Ingredients & Extraction', slug: 'ingredients-extraction' },
  { id: 'hair-mists-rituals', name: 'Hair Mists & Rituals', slug: 'hair-mists-rituals' },
  { id: 'fragrance-guide', name: 'Fragrance Guide', slug: 'fragrance-guide' },
  { id: 'layering-guide', name: 'Layering Guide', slug: 'layering-guide' },
  { id: 'oud-heritage', name: 'Oud Heritage', slug: 'oud-heritage' },
  { id: 'fragrance-tips', name: 'Fragrance Tips', slug: 'fragrance-tips' },
  { id: 'signature-gold-edition', name: 'Signature Gold Edition', slug: 'signature-gold-edition' },
];

const BLOG_CATEGORIES_KEY = 'sillage_cms_blog_categories_v1';

export function getStoredBlogCategories(): BlogCategoryItem[] {
  if (typeof window === 'undefined') return DEFAULT_BLOG_CATEGORIES;
  try {
    const raw = localStorage.getItem(BLOG_CATEGORIES_KEY);
    if (!raw) {
      localStorage.setItem(BLOG_CATEGORIES_KEY, JSON.stringify(DEFAULT_BLOG_CATEGORIES));
      return DEFAULT_BLOG_CATEGORIES;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      // Map to ensure clean objects without leftover taglines
      const stored: BlogCategoryItem[] = parsed.map((item: any) => ({
        id: item.id || item.slug || item.name.toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
        name: item.name || '',
        slug: item.slug || item.name.toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
      }));

      // Reconcile: append any official default categories that aren't in stored yet
      let hasNew = false;
      const existingNames = new Set(stored.map((c) => c.name.toLowerCase()));
      for (const def of DEFAULT_BLOG_CATEGORIES) {
        if (!existingNames.has(def.name.toLowerCase())) {
          stored.push(def);
          hasNew = true;
        }
      }
      if (hasNew) {
        localStorage.setItem(BLOG_CATEGORIES_KEY, JSON.stringify(stored));
      }
      return stored;
    }
    return DEFAULT_BLOG_CATEGORIES;
  } catch {
    return DEFAULT_BLOG_CATEGORIES;
  }
}

export function saveStoredBlogCategories(cats: BlogCategoryItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(BLOG_CATEGORIES_KEY, JSON.stringify(cats));
    window.dispatchEvent(new Event('sillage_blog_categories_updated'));
  } catch (err) {
    console.error('Failed to save blog categories:', err);
  }
}

export function addStoredBlogCategory(name: string): BlogCategoryItem[] {
  const current = getStoredBlogCategories();
  const trimmed = name.trim();
  if (!trimmed) return current;
  if (current.some((c) => c.name.toLowerCase() === trimmed.toLowerCase())) {
    return current;
  }
  const slug = trimmed.toLowerCase().replace(/[^a-z0-9-]+/g, '-');
  const id = slug || `blog-cat-${Date.now()}`;
  const newCat: BlogCategoryItem = {
    id,
    name: trimmed,
    slug,
  };
  const updated = [...current, newCat];
  saveStoredBlogCategories(updated);
  return updated;
}

export function deleteStoredBlogCategory(id: string): BlogCategoryItem[] {
  const current = getStoredBlogCategories();
  const updated = current.filter((cat) => cat.id !== id);
  saveStoredBlogCategories(updated);
  return updated;
}

