'use client';

import { PRODUCTS, Product } from '@/data/products';

const STORAGE_KEY = 'sillage_cms_products_v4';
const DELETED_KEY = 'sillage_cms_deleted_slugs_v2';
const AUTH_KEY = 'sillage_cms_auth_v1';

/**
 * Automatically determine the canonical luxury category for a product
 */
export function resolveProductCategory(p: Product): string {
  if (p.category && p.category.trim().length > 0 && p.category.trim() !== 'Signature Duos') {
    return p.category.trim();
  }
  if (p.slug.endsWith('-set') || p.name.toLowerCase().includes('gift set') || p.name.toLowerCase().includes('set')) {
    return 'Luxury Gift Sets';
  }
  if (['rose', 'oud', 'musk', 'santal', 'charm', 'muse', 'paradiso', 'aura', 'gold'].includes(p.slug)) {
    return 'Power of Scent';
  }
  return 'Gemstone Collection';
}

/**
 * Check if the user is authenticated in the current session
 */
export function isUserAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return sessionStorage.getItem(AUTH_KEY) === 'true' || localStorage.getItem(AUTH_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * Store user authentication session
 */
export function setUserAuthenticated(authenticated: boolean, remember: boolean = true): void {
  if (typeof window === 'undefined') return;
  try {
    if (authenticated) {
      sessionStorage.setItem(AUTH_KEY, 'true');
      if (remember) {
        localStorage.setItem(AUTH_KEY, 'true');
      }
    } else {
      sessionStorage.removeItem(AUTH_KEY);
      localStorage.removeItem(AUTH_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

/**
 * Get list of explicitly deleted product slugs
 */
function getDeletedSlugs(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(DELETED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Save list of explicitly deleted product slugs
 */
function saveDeletedSlugs(slugs: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(DELETED_KEY, JSON.stringify(slugs));
  } catch {
    // Ignore error
  }
}

let isSyncingWithServer = false;

/**
 * Background sync with the server API to ensure all browsers have the same latest products
 */
export async function syncProductsWithServer(): Promise<Product[]> {
  if (typeof window === 'undefined' || isSyncingWithServer) return getStoredProducts();
  try {
    isSyncingWithServer = true;
    const res = await fetch('/api/products', {
      method: 'GET',
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-cache' },
    });

    if (res.ok) {
      const data = await res.json();
      if (data && data.success && Array.isArray(data.products) && data.products.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data.products));
        window.dispatchEvent(new Event('sillage_products_updated'));
        return data.products;
      }
    }
  } catch (err) {
    console.warn('[Sync] Could not reach /api/products, using local cache:', err);
  } finally {
    isSyncingWithServer = false;
  }
  return getStoredProducts();
}

/**
 * Retrieve all products, guaranteed to preserve 100% of authentic data from products.ts
 * while applying any server/admin modifications, custom products, or deletions.
 */
export function getStoredProducts(): Product[] {
  if (typeof window === 'undefined') return PRODUCTS;
  try {
    const deletedSlugs = new Set(getDeletedSlugs());
    let raw = localStorage.getItem(STORAGE_KEY);

    const storedMap = new Map<string, Product>();
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          parsed.forEach((item: Product) => {
            if (item && item.slug) {
              storedMap.set(item.slug, item);
            }
          });
        }
      } catch {
        // ignore parse error
      }
    }

    const reconciled: Product[] = [];

    // 1. Reconcile all official products from products.ts (preserving admin edits while providing default base values)
    PRODUCTS.forEach((base) => {
      if (deletedSlugs.has(base.slug)) return;
      // Archiving happens at the source, so a browser copy from before the
      // change must not resurrect a product that has been pulled.
      if ((base.status || 'Active') === 'Inactive') {
        storedMap.delete(base.slug);
        return;
      }
      const stored = storedMap.get(base.slug);
      const defaultCategory = resolveProductCategory(base);
      const defaultSku = `SIL-${base.slug.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4)}-100`;

      if (stored) {
        // Merge stored admin edits over authentic base data
        reconciled.push({
          ...base,
          ...stored,
          category: stored.category || defaultCategory,
          status: stored.status || 'Active',
          sku: stored.sku || defaultSku,
          name: stored.name || base.name,
          tagline: stored.tagline || base.tagline,
          subline: stored.subline || base.subline,
          story: stored.story || base.story,
          closingLine: stored.closingLine || base.closingLine,
          image: stored.image || base.image,
          hoverImage: stored.hoverImage || base.hoverImage,
          size: stored.size || base.size,
          personality: stored.personality || base.personality,
          gemstoneHistory: stored.gemstoneHistory || base.gemstoneHistory,
          notes: {
            top: stored.notes?.top?.length ? stored.notes.top : base.notes.top,
            heart: stored.notes?.heart?.length ? stored.notes.heart : base.notes.heart,
            base: stored.notes?.base?.length ? stored.notes.base : base.notes.base,
          },
          allNotes: stored.allNotes?.length ? stored.allNotes : base.allNotes,
          accent: stored.accent || base.accent,
        });
        storedMap.delete(base.slug);
      } else {
        reconciled.push({
          ...base,
          category: defaultCategory,
          status: 'Active',
          sku: defaultSku,
        });
      }
    });

    // 2. Include any newly created custom products added via Admin Panel
    storedMap.forEach((customProduct, slug) => {
      if (!deletedSlugs.has(slug) && (customProduct.status || 'Active') !== 'Inactive') {
        reconciled.push(customProduct);
      }
    });

    // Keep localStorage in sync with the fully reconciled dataset
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reconciled));


    return reconciled;
  } catch (err) {
    console.error('Failed to reconcile products:', err);
    return PRODUCTS;
  }
}

/**
 * Retrieve a single product by slug from live stored products
 */
export function getStoredProductBySlug(slug: string): Product | undefined {
  const all = getStoredProducts();
  const live = all.find((p) => p.slug === slug);
  if (live) return live;
  const base = PRODUCTS.find((p) => p.slug === slug);
  return base && (base.status || 'Active') !== 'Inactive' ? base : undefined;
}

/**
 * Persist the entire products array to both local state and server file storage
 */
export function saveStoredProducts(products: Product[]): void {
  if (typeof window === 'undefined') return;
  try {
    // 1. Optimistic local update & UI event broadcast
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    window.dispatchEvent(new Event('sillage_products_updated'));

    // 2. Asynchronously persist to server file backend (/data/store/products.json)
    fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(products),
    }).catch((err) => {
      console.error('[API] Failed to persist products to server:', err);
    });
  } catch (err) {
    console.error('Failed to save products:', err);
  }
}

/**
 * Add a new product to the catalog
 */
export function addStoredProduct(product: Product): Product[] {
  const current = getStoredProducts();
  // Ensure unique slug
  let slug = product.slug.toLowerCase().trim().replace(/[^a-z0-9-]/g, '-');
  if (!slug) {
    slug = product.name.toLowerCase().trim().replace(/[^a-z0-9-]/g, '-');
  }
  const exists = current.some((p) => p.slug === slug);
  const finalSlug = exists ? `${slug}-${Date.now().toString().slice(-4)}` : slug;

  // Unmark if previously deleted
  const deleted = getDeletedSlugs().filter((s) => s !== finalSlug);
  saveDeletedSlugs(deleted);

  const newProduct: Product = {
    ...product,
    slug: finalSlug,
  };

  const updated = [newProduct, ...current];
  saveStoredProducts(updated);
  return updated;
}

/**
 * Update an existing product
 */
export function updateStoredProduct(slug: string, updatedData: Partial<Product>): Product[] {
  const current = getStoredProducts();
  const updated = current.map((item) => {
    if (item.slug === slug) {
      return { ...item, ...updatedData };
    }
    return item;
  });
  saveStoredProducts(updated);
  return updated;
}

/**
 * Delete a product by slug
 */
export function deleteStoredProduct(slug: string): Product[] {
  const current = getStoredProducts();
  const productToDelete = current.find((item) => item.slug === slug);
  const updated = current.filter((item) => item.slug !== slug);
  
  // Track in deleted list so reconciliation respects deletion
  const deleted = Array.from(new Set([...getDeletedSlugs(), slug]));
  saveDeletedSlugs(deleted);

  // Explicitly call server DELETE endpoint and pass image paths for server cleanup
  fetch(`/api/products/${encodeURIComponent(slug)}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      images: [productToDelete?.image, productToDelete?.hoverImage].filter(Boolean),
    }),
  }).catch((err) => {
    console.error('[API] Failed to call DELETE /api/products/[slug]:', err);
  });

  saveStoredProducts(updated);

  return updated;
}

/**
 * Reset stored catalog back to default seed data
 */
export function resetStoredProducts(): Product[] {
  if (typeof window !== 'undefined') {
    saveDeletedSlugs([]);
    saveStoredProducts(PRODUCTS);
  }
  return PRODUCTS;
}

/**
 * Export catalog as a downloadable JSON file
 */
export function exportProductsAsJSON(): void {
  const products = getStoredProducts();
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(products, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', `sillage-products-${new Date().toISOString().split('T')[0]}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

/* ════════ CATEGORY MANAGEMENT ════════ */

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  accent?: string;
  status: 'Active' | 'Inactive';
}

const CATEGORIES_KEY = 'sillage_cms_categories_v3';

export const DEFAULT_CATEGORIES: CategoryItem[] = [
  {
    id: 'gemstone',
    name: 'Gemstone Collection',
    slug: 'gemstone-collection',
    tagline: 'The Sacred Stones of High Perfumery',
    description: 'Handcrafted flacons inspired by precious stones: Opal, Ambre, Jade, Diamond, Onyx, and Sapphire.',
    accent: '#5e4db2',
    status: 'Active',
  },
  {
    id: 'pos',
    name: 'Power of Scent',
    slug: 'power-of-scent',
    tagline: 'Sacred Resins & Imperial Flora',
    description: 'Celebration of ancient extraction craft: Rose, Oud, Musk, Santal, Charm, Muse, and the 10-Year Celebration Gold.',
    accent: '#b45309',
    status: 'Active',
  },
  {
    id: 'femme-homme',
    name: 'Femme & Homme',
    slug: 'femme-homme',
    tagline: 'Satin Lined Presentation Coffrets',
    description: 'The Femme and Homme flacons, each seated in its own satin lined coffret.',
    accent: '#9e2871',
    status: 'Active',
  },
  {
    id: 'gift-sets',
    name: 'Luxury Gift Sets',
    slug: 'gift-sets',
    tagline: 'EDP 100 ML + Hair Mist 30 ML + EDP 10 ML',
    description: 'Complete fragrance ritual sets featuring full-size flacons, nourishing hair mists, and travel sprays.',
    accent: '#c5a059',
    status: 'Inactive',
  },
];

export function getStoredCategories(): CategoryItem[] {
  if (typeof window === 'undefined') return DEFAULT_CATEGORIES;
  try {
    let raw = localStorage.getItem(CATEGORIES_KEY);

    const seenIds = new Set<string>();
    const seenNames = new Set<string>();
    const cleanList: CategoryItem[] = [];

    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          parsed.forEach((item: CategoryItem) => {
            if (!item || !item.id) return;
            const normId = item.id.toLowerCase().trim();
            const normName = (item.name || '').toLowerCase().trim();

            // Purge legacy 'duo' category
            if (normId === 'duo' || normName.includes('duo')) {
              return;
            }

            if (!seenIds.has(normId) && !seenNames.has(normName)) {
              seenIds.add(normId);
              seenNames.add(normName);
              cleanList.push(item);
            }
          });
        }
      } catch {
        // ignore JSON error
      }
    }

    // Ensure all default categories exist
    DEFAULT_CATEGORIES.forEach((def) => {
      const normId = def.id.toLowerCase().trim();
      const normName = def.name.toLowerCase().trim();
      if (!seenIds.has(normId) && !seenNames.has(normName)) {
        seenIds.add(normId);
        seenNames.add(normName);
        cleanList.push(def);
      }
    });

    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(cleanList));

    // Non-blocking deferred sync categories with server
    if (typeof window !== 'undefined') {
      const syncCats = () => {
        fetch('/api/categories')
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => {
            if (data && data.success && Array.isArray(data.categories)) {
              localStorage.setItem(CATEGORIES_KEY, JSON.stringify(data.categories));
            }
          })
          .catch(() => {});
      };
      if ('requestIdleCallback' in window) {
        (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => void }).requestIdleCallback?.(
          syncCats,
          { timeout: 8000 }
        );
      } else {
        setTimeout(syncCats, 3500);
      }
    }

    return cleanList;
  } catch {
    return DEFAULT_CATEGORIES;
  }
}

export function saveStoredCategories(cats: CategoryItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(cats));
    window.dispatchEvent(new Event('sillage_categories_updated'));

    fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cats),
    }).catch(() => {});
  } catch (err) {
    console.error('Failed to save categories:', err);
  }
}

export function addStoredCategory(cat: Omit<CategoryItem, 'id'>): CategoryItem[] {
  const current = getStoredCategories();
  const id = cat.slug.toLowerCase().trim().replace(/[^a-z0-9-]/g, '-') || `cat-${Date.now()}`;
  const newCat: CategoryItem = {
    ...cat,
    id,
  };
  const updated = [...current, newCat];
  saveStoredCategories(updated);
  return updated;
}

export function updateStoredCategory(id: string, updatedData: Partial<CategoryItem>): CategoryItem[] {
  const current = getStoredCategories();
  const updated = current.map((cat) => {
    if (cat.id === id) {
      return { ...cat, ...updatedData };
    }
    return cat;
  });
  saveStoredCategories(updated);
  return updated;
}

export function deleteStoredCategory(id: string): CategoryItem[] {
  const current = getStoredCategories();
  const updated = current.filter((cat) => cat.id !== id);
  saveStoredCategories(updated);
  return updated;
}
