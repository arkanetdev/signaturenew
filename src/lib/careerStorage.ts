import { JOB_OPENINGS, JobPosition } from '@/data/jobOpenings';

export type JobStatus = 'Open' | 'Interviewing' | 'Filled' | 'Closed';

export interface StoredJobPosition extends JobPosition {
  status?: JobStatus;
  createdAt?: string;
  updatedAt?: string;
}

const CAREERS_STORAGE_KEY = 'sillage_cms_careers_v1';
const DELETED_CAREERS_KEY = 'sillage_cms_deleted_careers_v1';
const DEPARTMENTS_STORAGE_KEY = 'sillage_cms_departments_v1';
const LOCATIONS_STORAGE_KEY = 'sillage_cms_locations_v1';

export const DEFAULT_DEPARTMENTS = [
  'Sales & Marketing',
  'Digital',
  'Boutique Operations',
  'Creative & Atelier',
  'Supply Chain & Operations',
];

export const DEFAULT_LOCATIONS = [
  'Dubai, UAE',
  'Paris, France',
  'Grasse, France',
  'London, UK',
  'Remote / Hybrid',
];

/**
 * Get stored departments (with persistent fallback)
 */
export function getStoredDepartments(): string[] {
  if (typeof window === 'undefined') return DEFAULT_DEPARTMENTS;
  try {
    const raw = localStorage.getItem(DEPARTMENTS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(DEPARTMENTS_STORAGE_KEY, JSON.stringify(DEFAULT_DEPARTMENTS));
      return DEFAULT_DEPARTMENTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_DEPARTMENTS;
  } catch {
    return DEFAULT_DEPARTMENTS;
  }
}

/**
 * Add a new department
 */
export function addStoredDepartment(deptName: string): string[] {
  const list = getStoredDepartments();
  const trimmed = deptName.trim();
  if (!trimmed || list.includes(trimmed)) return list;
  const updated = [...list, trimmed];
  if (typeof window !== 'undefined') {
    localStorage.setItem(DEPARTMENTS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('sillage_careers_updated'));
  }
  return updated;
}

/**
 * Delete a department
 */
export function deleteStoredDepartment(deptName: string): string[] {
  const list = getStoredDepartments();
  const updated = list.filter((d) => d !== deptName);
  if (typeof window !== 'undefined') {
    localStorage.setItem(DEPARTMENTS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('sillage_careers_updated'));
  }
  return updated;
}

/**
 * Get stored locations (with persistent fallback)
 */
export function getStoredLocations(): string[] {
  if (typeof window === 'undefined') return DEFAULT_LOCATIONS;
  try {
    const raw = localStorage.getItem(LOCATIONS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCATIONS_STORAGE_KEY, JSON.stringify(DEFAULT_LOCATIONS));
      return DEFAULT_LOCATIONS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_LOCATIONS;
  } catch {
    return DEFAULT_LOCATIONS;
  }
}

/**
 * Add a new location
 */
export function addStoredLocation(locName: string): string[] {
  const list = getStoredLocations();
  const trimmed = locName.trim();
  if (!trimmed || list.includes(trimmed)) return list;
  const updated = [...list, trimmed];
  if (typeof window !== 'undefined') {
    localStorage.setItem(LOCATIONS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('sillage_careers_updated'));
  }
  return updated;
}

/**
 * Delete a location
 */
export function deleteStoredLocation(locName: string): string[] {
  const list = getStoredLocations();
  const updated = list.filter((l) => l !== locName);
  if (typeof window !== 'undefined') {
    localStorage.setItem(LOCATIONS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('sillage_careers_updated'));
  }
  return updated;
}


export const DEFAULT_CONTRACT_TYPES = [
  'Full-time',
  'Part-time',
  'Contract',
  'Internship',
];

/**
 * Initialize default jobs seeded from jobOpenings.ts with status
 */
function getInitialJobs(): StoredJobPosition[] {
  return JOB_OPENINGS.map((job) => ({
    ...job,
    status: (job.id === 'ecommerce-specialist' ? 'Interviewing' : 'Open') as JobStatus,
    createdAt: '2026-01-15',
  }));
}

let isSyncingCareers = false;

/**
 * Background sync with the server API (/api/careers) to ensure all browsers have latest job positions
 */
export async function syncCareersWithServer(): Promise<StoredJobPosition[]> {
  if (typeof window === 'undefined' || isSyncingCareers) return getStoredJobs();
  try {
    isSyncingCareers = true;
    const res = await fetch('/api/careers', {
      method: 'GET',
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-cache' },
    });

    if (res.ok) {
      const data = await res.json();
      if (data && data.success && Array.isArray(data.careers) && data.careers.length > 0) {
        localStorage.setItem(CAREERS_STORAGE_KEY, JSON.stringify(data.careers));
        window.dispatchEvent(new Event('sillage_careers_updated'));
        return data.careers;
      }
    }
  } catch (err) {
    console.warn('[Sync] Could not reach /api/careers, using local cache:', err);
  } finally {
    isSyncingCareers = false;
  }
  return getStoredJobs();
}

/**
 * Get all stored jobs, reconciled with seed openings
 */
export function getStoredJobs(): StoredJobPosition[] {
  if (typeof window === 'undefined') {
    return getInitialJobs();
  }

  try {
    const rawDeleted = localStorage.getItem(DELETED_CAREERS_KEY);
    const deletedIds: string[] = rawDeleted ? JSON.parse(rawDeleted) : [];

    const raw = localStorage.getItem(CAREERS_STORAGE_KEY);
    if (!raw) {
      const seedJobs = getInitialJobs().filter((j) => !deletedIds.includes(j.id));
      localStorage.setItem(CAREERS_STORAGE_KEY, JSON.stringify(seedJobs));
      return seedJobs;
    }

    const stored: StoredJobPosition[] = JSON.parse(raw);
    if (!Array.isArray(stored)) {
      const seedJobs = getInitialJobs().filter((j) => !deletedIds.includes(j.id));
      localStorage.setItem(CAREERS_STORAGE_KEY, JSON.stringify(seedJobs));
      return seedJobs;
    }

    return stored;
  } catch (err) {
    console.error('Failed to load careers from storage:', err);
    return getInitialJobs();
  }
}

/**
 * Save jobs list and dispatch update event to local storage and server backend (/api/careers)
 */
export function saveStoredJobs(jobs: StoredJobPosition[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CAREERS_STORAGE_KEY, JSON.stringify(jobs));
    window.dispatchEvent(new Event('sillage_careers_updated'));

    // Asynchronously save to server backend (/data/store/careers.json)
    fetch('/api/careers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(jobs),
    }).catch((err) => {
      console.error('[API] Failed to persist careers to server:', err);
    });
  } catch (err) {
    console.error('Failed to save careers:', err);
  }
}

/**
 * Add a new job position
 */
export function addStoredJob(job: Omit<StoredJobPosition, 'id'> & { id?: string }): StoredJobPosition[] {
  const current = getStoredJobs();
  const id =
    job.id && job.id.trim()
      ? job.id.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-')
      : job.title.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-') || `job-${Date.now()}`;

  const newJob: StoredJobPosition = {
    ...job,
    id,
    status: job.status || 'Open',
    createdAt: new Date().toISOString().split('T')[0],
  };

  const updated = [newJob, ...current];
  saveStoredJobs(updated);
  return updated;
}

/**
 * Update an existing job position
 */
export function updateStoredJob(id: string, updatedData: Partial<StoredJobPosition>): StoredJobPosition[] {
  const current = getStoredJobs();
  const updated = current.map((item) => {
    if (item.id === id) {
      return {
        ...item,
        ...updatedData,
        updatedAt: new Date().toISOString().split('T')[0],
      };
    }
    return item;
  });
  saveStoredJobs(updated);
  return updated;
}

/**
 * Delete a job position by id
 */
export function deleteStoredJob(id: string): StoredJobPosition[] {
  const current = getStoredJobs();
  const updated = current.filter((item) => item.id !== id);

  try {
    const rawDeleted = localStorage.getItem(DELETED_CAREERS_KEY);
    const deletedIds: string[] = rawDeleted ? JSON.parse(rawDeleted) : [];
    if (!deletedIds.includes(id)) {
      deletedIds.push(id);
      localStorage.setItem(DELETED_CAREERS_KEY, JSON.stringify(deletedIds));
    }
  } catch (err) {
    console.error('Failed to track deleted job id:', err);
  }

  saveStoredJobs(updated);
  return updated;
}

/**
 * Toggle job status between Open and Closed
 */
export function toggleJobStatus(id: string): StoredJobPosition[] {
  const current = getStoredJobs();
  const updated = current.map((item) => {
    if (item.id === id) {
      const nextStatus: JobStatus = item.status === 'Open' ? 'Closed' : 'Open';
      return { ...item, status: nextStatus };
    }
    return item;
  });
  saveStoredJobs(updated);
  return updated;
}

/**
 * Reset all jobs back to default seeds
 */
export function resetStoredJobs(): StoredJobPosition[] {
  if (typeof window === 'undefined') return getInitialJobs();
  try {
    const seeds = getInitialJobs();
    localStorage.setItem(CAREERS_STORAGE_KEY, JSON.stringify(seeds));
    localStorage.removeItem(DELETED_CAREERS_KEY);
    window.dispatchEvent(new Event('sillage_careers_updated'));
    return seeds;
  } catch (err) {
    console.error('Failed to reset careers:', err);
    return getInitialJobs();
  }
}
