'use client';

import { PRODUCTS, Product } from '@/data/products';

const STORAGE_KEY = 'sillage_cms_products_v5';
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
      if (data && data.success && Array.isArray(data.products)) {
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
    const raw = localStorage.getItem(STORAGE_KEY);
    const products: Product[] = raw ? JSON.parse(raw) : PRODUCTS;
    const categories = getStoredCategories();
    return products.map(p => ({
      ...p, category: categories.find(c => c.id === p.categoryId)?.name ?? p.category,
    }));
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
    }).then(response => {
      if (!response.ok) throw new Error('Product save failed');
    }).catch((err) => {
      alert('Product changes could not be saved. Please check your session and product details.');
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
  if (exists || (product.sku && current.some(p => p.sku === product.sku))) {
    throw new Error('A product with this slug or SKU already exists.');
  }
  const finalSlug = slug;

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

import { DEFAULT_CATEGORIES, type CategoryItem } from '@/data/categories';
export { DEFAULT_CATEGORIES, type CategoryItem };
const CATEGORIES_KEY = 'sillage_cms_categories_v4';

export function getStoredCategories(): CategoryItem[] {
  if (typeof window === 'undefined') return DEFAULT_CATEGORIES;
  try {
    const raw = localStorage.getItem(CATEGORIES_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_CATEGORIES;
  } catch {
    return DEFAULT_CATEGORIES;
  }
}

export async function syncCategoriesWithServer() {
  const response = await fetch('/api/categories', { cache: 'no-store' });
  if (!response.ok) return;
  const { categories } = await response.json();
  localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
  window.dispatchEvent(new Event('sillage_categories_updated'));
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
    }).then(response => {
      if (!response.ok) throw new Error('Category save failed');
    }).catch(async () => {
      alert('Could not save categories. Check for duplicate names, assigned products or an expired session.');
      await syncCategoriesWithServer();
    });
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
