import fs from 'fs';
import path from 'path';
import { PRODUCTS, Product } from '@/data/products';
import { ALL_ARTICLES_DATA, ArticleData } from '@/data/blogArticles';
import { JOB_OPENINGS, JobPosition } from '@/data/jobOpenings';

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  accent?: string;
  status: 'Active' | 'Inactive';
}

export type JobStatus = 'Open' | 'Interviewing' | 'Filled' | 'Closed';

export interface StoredJobPosition extends JobPosition {
  status?: JobStatus;
  createdAt?: string;
  updatedAt?: string;
}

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
    description: 'Celebration of ancient extraction craft: Rose, Oud, Musk, Santal, Charm, Muse, Paradiso, Aura, and the 10-Year Celebration Gold.',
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
export async function readServerProducts(): Promise<Product[]> {
  try {
    ensureStoreDir();
    if (!fs.existsSync(PRODUCTS_FILE)) {
      await writeServerProducts(PRODUCTS);
      return PRODUCTS;
    }

    const raw = await fs.promises.readFile(PRODUCTS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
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
    if (Array.isArray(parsed) && parsed.length > 0) {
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

