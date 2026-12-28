'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  StoredJobPosition,
  getStoredJobs,
  deleteStoredJob,
  getStoredDepartments,
} from '@/lib/careerStorage';
import { CustomSelect } from './CustomSelect';

interface CareerStudioProps {
  onAddNew?: () => void;
  onEdit?: (job: StoredJobPosition) => void;
  positions?: StoredJobPosition[];
}

export function CareerStudio({ onAddNew, onEdit, positions: controlledPositions }: CareerStudioProps) {
  const [positions, setPositions] = useState<StoredJobPosition[]>(() => controlledPositions || []);
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [jobToDelete, setJobToDelete] = useState<StoredJobPosition | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [storedDepts, setStoredDepts] = useState<string[]>(() => getStoredDepartments());

  // Sync positions & departments from storage on mount & on update events
  const loadPositions = () => {
    setPositions(getStoredJobs());
    setStoredDepts(getStoredDepartments());
  };

  useEffect(() => {
    if (controlledPositions && controlledPositions.length > 0) {
      setPositions(controlledPositions);
      return;
    }
    loadPositions();
    window.addEventListener('sillage_careers_updated', loadPositions);
    return () => window.removeEventListener('sillage_careers_updated', loadPositions);
  }, [controlledPositions]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Metrics derived from actual career fields
  const totalCount = positions.length;

  const distinctDepartments = useMemo(() => {
    const set = new Set<string>();
    storedDepts.forEach((d) => set.add(d));
    positions.forEach((p) => {
      if (p.department) set.add(p.department.trim());
    });
    return Array.from(set);
  }, [positions, storedDepts]);

  const distinctLocations = useMemo(() => {
    const set = new Set<string>();
    positions.forEach((p) => {
      if (p.location) set.add(p.location.trim());
    });
    return Array.from(set);
  }, [positions]);

  // Filtered positions based on search & department
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return positions.filter((pos) => {
      const matchesSearch =
        !q ||
        pos.title.toLowerCase().includes(q) ||
        pos.department.toLowerCase().includes(q) ||
        pos.location.toLowerCase().includes(q) ||
        pos.type?.toLowerCase().includes(q) ||
        pos.description?.toLowerCase().includes(q) ||
        pos.responsibilities?.some((r) => r.toLowerCase().includes(q)) ||
        pos.requirements?.some((req) => req.toLowerCase().includes(q));

      const matchesDept =
        selectedDept === 'all' || pos.department.toLowerCase() === selectedDept.toLowerCase();

      return matchesSearch && matchesDept;
    });
  }, [positions, search, selectedDept]);

  // Delete
  const confirmDelete = () => {
    if (jobToDelete) {
      const updated = deleteStoredJob(jobToDelete.id);
      setPositions(updated);
      showToast(`Removed "${jobToDelete.title}".`);
      setJobToDelete(null);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-16 font-body">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-black text-white px-5 py-3 rounded-xl shadow-2xl text-xs font-medium flex items-center gap-3 animate-fadeIn border border-white/20">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. TOP HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
        <div>
          <nav className="flex items-center gap-2 text-[11px] font-display tracking-widest uppercase text-neutral-400 mb-1">
            <span>Studio</span>
            <span>&gt;</span>
            <span className="text-black font-medium">Careers &amp; Openings</span>
          </nav>
          <h1 className="text-xl sm:text-2xl text-neutral-900 font-medium tracking-tight">
            Careers &amp; Openings
          </h1>
          <p className="text-xs text-neutral-500 mt-0.5">
            Active positions published on your public Careers page.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/careers"
            target="_blank"
            className="px-4 py-2 rounded-xl border border-neutral-200 hover:border-black text-neutral-700 text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 bg-white shadow-2xs"
          >
            <span>Live Careers</span>
            <svg className="w-3.5 h-3.5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>

          {onAddNew && (
            <button
              type="button"
              onClick={onAddNew}
              className="px-5 py-2 bg-black hover:bg-neutral-800 text-white text-xs font-medium rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-xs"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>+ Add Opening</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. CAREER METRICS (Derived directly from live career content) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {/* Card 1: Total Openings */}
        <div className="bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-neutral-100 text-neutral-800 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-bold text-neutral-900 block leading-tight">
              {totalCount}
            </span>
            <span className="text-xs text-neutral-500 font-medium">Total Openings</span>
          </div>
        </div>

        {/* Card 2: Departments */}
        <div className="bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-neutral-100 text-neutral-800 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-bold text-neutral-900 block leading-tight">
              {distinctDepartments.length}
            </span>
            <span className="text-xs text-neutral-500 font-medium">Departments</span>
          </div>
        </div>

        {/* Card 3: Global Boutique Locations */}
        <div className="bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-neutral-100 text-neutral-800 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-bold text-neutral-900 block leading-tight">
              {distinctLocations.length}
            </span>
            <span className="text-xs text-neutral-500 font-medium">Boutique Locations</span>
          </div>
        </div>
      </div>

      {/* 3. SEARCH & CONTROLS TOOLBAR */}
      <div className="p-3 sm:p-4 bg-white border border-neutral-200/80 rounded-2xl shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-0">
          {/* Search Box */}
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, department, city..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-neutral-50 focus:bg-white border border-neutral-200 focus:border-black rounded-xl outline-none transition-all text-neutral-900"
            />
            <svg
              className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Department Filter */}
          {distinctDepartments.length > 1 && (
            <CustomSelect
              size="sm"
              value={selectedDept}
              onChange={(val) => setSelectedDept(val)}
              className="w-44"
              options={[
                { value: 'all', label: 'All Departments' },
                ...distinctDepartments.map((dept) => ({ value: dept, label: dept })),
              ]}
              placeholder="All Departments"
            />
          )}
        </div>

        {/* Counter */}
        <div className="flex items-center justify-end shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-100">
          <span className="text-xs text-neutral-400 font-medium">
            {filtered.length} {filtered.length === 1 ? 'position' : 'positions'}
          </span>
        </div>
      </div>

      {/* 4. POSITIONS LISTING (Matching Public Open Positions List 1:1) */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-neutral-200/80 rounded-2xl p-12 text-center shadow-xs">
          <div className="w-12 h-12 rounded-full bg-neutral-100 text-neutral-400 mx-auto flex items-center justify-center mb-3">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-base font-medium text-neutral-900 mb-1">No Openings Found</h3>
          <p className="text-xs text-neutral-500 max-w-sm mx-auto mb-4">
            No positions match your current search query or filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setSelectedDept('all');
            }}
            className="px-4 py-2 bg-neutral-900 text-white rounded-xl text-xs font-medium hover:bg-black transition-colors cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-neutral-200/80 shadow-xs divide-y divide-neutral-100 overflow-hidden">
          {filtered.map((pos) => (
            <div
              key={pos.id}
              className="p-5 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-neutral-50/70 transition-colors"
            >
              {/* Column 1: Contract Type (Left Column, just like Screenshot 1) */}
              <div className="sm:w-28 shrink-0">
                <span className="text-xs sm:text-sm text-neutral-500 font-light">
                  {pos.type || 'Full-time'}
                </span>
              </div>

              {/* Column 2: Title & Location (Main Column) */}
              <div className="flex-1 min-w-0 pr-2">
                <h3 className="text-base font-medium text-neutral-900 tracking-tight leading-snug">
                  {pos.title}
                </h3>
                <p className="text-xs text-neutral-500 mt-1 flex items-center gap-1 font-light">
                  <svg className="w-3.5 h-3.5 text-neutral-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.4} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.4} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{pos.location}</span>
                </p>
              </div>

              {/* Column 3: Department (Clear dedicated column) */}
              <div className="sm:w-44 shrink-0">
                <span className="text-xs sm:text-sm text-neutral-700 font-normal">
                  {pos.department}
                </span>
              </div>

              {/* Column 4: Role Scope (Duties & Requirements from candidate detail) */}
              <div className="sm:w-48 shrink-0">
                <span className="text-xs text-neutral-400 font-light">
                  {pos.responsibilities?.length || 0} Responsibilities &bull; {pos.requirements?.length || 0} Profile
                </span>
              </div>

              {/* Column 5: Actions (Edit & Delete) */}
              <div className="flex items-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-100">
                {onEdit && (
                  <button
                    type="button"
                    onClick={() => onEdit(pos)}
                    className="px-4 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-medium rounded-lg transition-colors cursor-pointer"
                  >
                    Edit
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setJobToDelete(pos)}
                  className="p-1.5 text-neutral-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                  title="Delete opening"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 5. DELETE CONFIRMATION MODAL */}
      {jobToDelete && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 sm:p-7 max-w-sm w-full shadow-2xl border border-black/10 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 mx-auto flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>

            <div>
              <h3 className="text-base font-semibold text-neutral-900 tracking-tight">
                Remove Opening?
              </h3>
              <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                Remove <strong>&ldquo;{jobToDelete.title}&rdquo;</strong> from your active career listings?
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setJobToDelete(null)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-neutral-200 text-neutral-700 hover:bg-neutral-50 text-xs font-medium transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="flex-1 py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium transition-colors cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
