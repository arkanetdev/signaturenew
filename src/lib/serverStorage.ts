import fs from 'fs';
import path from 'path';
import { PRODUCTS, Product } from '@/data/products';
import { ALL_ARTICLES_DATA, ArticleData } from '@/data/blogArticles';
import { JOB_OPENINGS, JobPosition } from '@/data/jobOpenings';

import { DEFAULT_CATEGORIES, type CategoryItem } from '@/data/categories';
export { DEFAULT_CATEGORIES, type CategoryItem };

export type JobStatus = 'Open' | 'Interviewing' | 'Filled' | 'Closed';

export interface StoredJobPosition extends JobPosition {
  status?: JobStatus;
  createdAt?: string;
  updatedAt?: string;
}

const STORE_DIR = path.join(process.cwd(), 'data', 'store');
const PRODUCTS_FILE = path.join(STORE_DIR, 'products.json');
const CATEGORIES_FILE = path.join(STORE_DIR, 'categories.json');
const ARTICLES_FILE = path.join(STORE_DIR, 'articles.json');
const CAREERS_FILE = path.join(STORE_DIR, 'careers.json');

function ensureStoreDir(): void {
  if (!fs.existsSync(STORE_DIR)) {
    fs.mkdirSync(STORE_DIR, { recursive: true });
  }
}

/**
 * Atomically write data to disk by saving to a .tmp file first, then renaming it.
 * This guarantees that files can never get corrupted during unexpected process exits.
 */
async function atomicWriteJson(filePath: string, data: any): Promise<void> {
  ensureStoreDir();
  const tmpPath = `${filePath}.${Date.now()}-${Math.random().toString(36).slice(2, 6)}.tmp`;
  const jsonString = JSON.stringify(data, null, 2);
  
  await fs.promises.writeFile(tmpPath, jsonString, 'utf-8');
  await fs.promises.rename(tmpPath, filePath);
}

/**
 * Read the live catalog of products from the server storage engine.
 * Automatically seeds itself with the official 17 canonical products on first run.
 */
export async function readServerProducts(knownCategories?: CategoryItem[]): Promise<Product[]> {
  try {
    ensureStoreDir();
    if (!fs.existsSync(PRODUCTS_FILE)) {
      await writeServerProducts(PRODUCTS);
      return PRODUCTS;
    }

    const raw = await fs.promises.readFile(PRODUCTS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const categories = knownCategories ?? await readServerCategories();
      return parsed.map((p: Product) => ({
        ...p, category: categories.find(c => c.id === p.categoryId)?.name ?? p.category,
      }));
    }

    // Fallback if empty array
    await writeServerProducts(PRODUCTS);
    return PRODUCTS;
  } catch (error) {
    console.error('[ServerStorage] Error reading products.json:', error);
    return PRODUCTS;
  }
}

/**
 * Persist the entire products catalog atomically to server disk.
 */
export async function writeServerProducts(products: Product[]): Promise<void> {
  try {
    const categories = await readServerCategories();
    const seen = new Set<string>();
    const skus = new Set<string>();
    for (const product of products) {
      const category = categories.find(c => c.id === product.categoryId)
        ?? categories.find(c => c.name === product.category);
      if (!category || !product.slug || seen.has(product.slug)) throw new Error('Invalid category or duplicate product');
      if (product.sku && skus.has(product.sku)) throw new Error('Duplicate SKU');
      if (product.sku) skus.add(product.sku);
      seen.add(product.slug);
      product.categoryId = category.id;
      product.category = category.name;
      product.status ??= 'Inactive';
    }
    await atomicWriteJson(PRODUCTS_FILE, products);
  } catch (error) {
    console.error('[ServerStorage] Error writing products.json:', error);
    throw error;
  }
}

/**
 * Read server-persisted categories from the server storage engine.
 */
export async function readServerCategories(): Promise<CategoryItem[]> {
  try {
    ensureStoreDir();
    if (!fs.existsSync(CATEGORIES_FILE)) {
      await writeServerCategories(DEFAULT_CATEGORIES);
      return DEFAULT_CATEGORIES;
    }

    const raw = await fs.promises.readFile(CATEGORIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }

    await writeServerCategories(DEFAULT_CATEGORIES);
    return DEFAULT_CATEGORIES;
  } catch (error) {
    console.error('[ServerStorage] Error reading categories.json:', error);
    return DEFAULT_CATEGORIES;
  }
}

/**
 * Persist categories catalog atomically to server disk.
 */
export async function writeServerCategories(categories: CategoryItem[]): Promise<void> {
  try {
    await atomicWriteJson(CATEGORIES_FILE, categories);
  } catch (error) {
    console.error('[ServerStorage] Error writing categories.json:', error);
    throw error;
  }
}

/**
 * Read server-persisted articles/blogs from server storage.
 * Automatically seeds itself with canonical articles from blogArticles.ts on first run.
 */
export async function readServerArticles(): Promise<ArticleData[]> {
  try {
    ensureStoreDir();
    const defaults = Object.values(ALL_ARTICLES_DATA);
    if (!fs.existsSync(ARTICLES_FILE)) {
      await writeServerArticles(defaults);
      return defaults;
    }

    const raw = await fs.promises.readFile(ARTICLES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }

    await writeServerArticles(defaults);
    return defaults;
  } catch (error) {
    console.error('[ServerStorage] Error reading articles.json:', error);
    return Object.values(ALL_ARTICLES_DATA);
  }
}

/**
 * Persist articles list atomically to server disk.
 */
export async function writeServerArticles(articles: ArticleData[]): Promise<void> {
  try {
    await atomicWriteJson(ARTICLES_FILE, articles);
  } catch (error) {
    console.error('[ServerStorage] Error writing articles.json:', error);
    throw error;
  }
}

/**
 * Read server-persisted career positions from server storage.
 * Automatically seeds itself with canonical job openings on first run.
 */
export async function readServerCareers(): Promise<StoredJobPosition[]> {
  try {
    ensureStoreDir();
    const defaults: StoredJobPosition[] = JOB_OPENINGS.map((job) => ({
      ...job,
      status: (job.id === 'ecommerce-specialist' ? 'Interviewing' : 'Open') as JobStatus,
      createdAt: '2026-01-15',
    }));

    if (!fs.existsSync(CAREERS_FILE)) {
      await writeServerCareers(defaults);
      return defaults;
    }

    const raw = await fs.promises.readFile(CAREERS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }

    await writeServerCareers(defaults);
    return defaults;
  } catch (error) {
    console.error('[ServerStorage] Error reading careers.json:', error);
    return JOB_OPENINGS.map((job) => ({
      ...job,
      status: (job.id === 'ecommerce-specialist' ? 'Interviewing' : 'Open') as JobStatus,
      createdAt: '2026-01-15',
    }));
  }
}

/**
 * Persist careers list atomically to server disk.
 */
export async function writeServerCareers(careers: StoredJobPosition[]): Promise<void> {
  try {
    await atomicWriteJson(CAREERS_FILE, careers);
  } catch (error) {
    console.error('[ServerStorage] Error writing careers.json:', error);
    throw error;
  }
}

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');

/**
 * Safely delete unreferenced files from public/uploads/
 * Cross-checks across all current products and articles so shared assets are never accidentally deleted.
 */
export async function deleteUnusedUploadFiles(candidatePaths: (string | undefined | null)[]): Promise<string[]> {
  try {
    const products = await readServerProducts();
    const articles = await readServerArticles();

    // Build a set of all currently active image paths across the system
    const activePaths = new Set<string>();
    for (const p of products) {
      if (p.image) activePaths.add(p.image);
      if (p.hoverImage) activePaths.add(p.hoverImage);
    }
    for (const a of articles) {
      if (a.image) activePaths.add(a.image);
      if (a.heroImage) activePaths.add(a.heroImage);
    }

    const deleted: string[] = [];
    for (const imgPath of candidatePaths) {
      if (!imgPath || typeof imgPath !== 'string' || !imgPath.startsWith('/uploads/')) {
        continue;
      }
      // If no product or article is actively using this file URL anymore
      if (!activePaths.has(imgPath)) {
        const fileName = path.basename(imgPath);
        const fullPath = path.join(UPLOAD_DIR, fileName);
        if (fs.existsSync(fullPath)) {
          try {
            await fs.promises.unlink(fullPath);
            deleted.push(fileName);
            console.log(`[Storage] Deleted unused uploaded image: ${fullPath}`);
          } catch (err) {
            console.error(`[Storage] Failed to unlink file ${fullPath}:`, err);
          }
        }
      }
    }
    return deleted;
  } catch (err) {
    console.error('[Storage] Error in deleteUnusedUploadFiles:', err);
    return [];
  }
}


export async function publicCatalogue() {
  const all = await readServerCategories();
  const records = await readServerProducts(all);
  const categories = all.filter(c => c.status === 'Active')
    .sort((a,b) => (a.order ?? 999) - (b.order ?? 999));
  const products = records.filter(p => p.status === 'Active' && categories.some(c => c.id === p.categoryId));
  const display = products.map(p=>{
    if (p.image === '/assets/celi-mini-box.webp')
      return {...p,image:'/bottle/'+p.slug,hoverImage:p.image};
    // Keep the reeds and the full discovery coffret visible on catalogue cards.
    if ((p.categoryId === 'home-fragrances' || p.slug === 'discovery-set') && p.image === '/assets/'+p.slug+'.webp')
      return {...p,hoverImage:undefined};
    if(p.image.endsWith('-duo-transparent.webp')&&p.hoverImage?.endsWith('-duo-main.webp'))
      return {...p,hoverImage:'/assets/'+p.slug+'-mini-box.webp'};
    return p;
  });
  const covers=categories.map(c=>{
    const hero=display.find(p=>p.categoryId===c.id&&[p.hoverImage,p.image].includes(c.image||''))||display.find(p=>p.categoryId===c.id);
    return hero?{...c,image:hero.image,hoverImage:hero.hoverImage}:c;
  });
  // Elixir lists Celi as a duo. Keep the original CMS copy until packaging is confirmed.
  return { categories:covers, products: display.map(p => p.slug === 'celi' ? {
    ...p,
    size:p.size.replace(/\s*\+ FUNNEL/i,''),
    name:p.name.replace(/\s*\+ Funnel/i,''),
    subline:p.subline.replace(/\s*\+ Funnel/i,''),
    story:p.story.replace(' and funnel.', '.'),
  } : p) };
}
