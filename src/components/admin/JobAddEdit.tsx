'use client';

import React, { useState, useEffect } from 'react';
import {
  StoredJobPosition,
  DEFAULT_CONTRACT_TYPES,
  getStoredDepartments,
  addStoredDepartment,
  deleteStoredDepartment,
  getStoredLocations,
  addStoredLocation,
  deleteStoredLocation,
} from '@/lib/careerStorage';
import { CustomSelect } from './CustomSelect';

interface JobAddEditProps {
  initialJob?: StoredJobPosition | null;
  onSave: (job: StoredJobPosition) => void;
  onCancel: () => void;
  onAddNew?: () => void;
}

export function JobAddEdit({ initialJob, onSave, onCancel, onAddNew }: JobAddEditProps) {
  const isEditing = Boolean(initialJob);

  // Departments & Locations state from persistent storage
  const [departmentsList, setDepartmentsList] = useState<string[]>(() => getStoredDepartments());
  const [locationsList, setLocationsList] = useState<string[]>(() => getStoredLocations());

  // Modals for managing departments and locations
  const [showDeptModal, setShowDeptModal] = useState(false);
  const [newDeptName, setNewDeptName] = useState('');

  const [showLocModal, setShowLocModal] = useState(false);
  const [newLocName, setNewLocName] = useState('');

  const [formData, setFormData] = useState<StoredJobPosition>(() => {
    const defaultDept = getStoredDepartments()[0] || 'Sales & Marketing';
    const defaultLoc = getStoredLocations()[0] || 'Dubai, UAE';

    if (initialJob) {
      return {
        ...initialJob,
        department: initialJob.department || defaultDept,
        location: initialJob.location || defaultLoc,
        type: initialJob.type || 'Full time',
        status: initialJob.status || 'Open',
        responsibilities: initialJob.responsibilities || [],
        requirements: initialJob.requirements || [],
        benefits: initialJob.benefits || [],
      };
    }

    // Check unsaved draft in sessionStorage
    if (typeof window !== 'undefined') {
      try {
        const saved = sessionStorage.getItem('sillage_admin_career_draft');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && typeof parsed === 'object') {
            return {
              id: parsed.id || '',
              title: parsed.title || '',
              department: parsed.department || defaultDept,
              location: parsed.location || defaultLoc,
              type: parsed.type || 'Full time',
              status: parsed.status || 'Open',
              description: parsed.description || '',
              responsibilities: parsed.responsibilities || [],
              requirements: parsed.requirements || [],
              benefits: [],
            };
          }
        }
      } catch {
        // ignore
      }
    }

    return {
      id: '',
      title: '',
      department: defaultDept,
      location: defaultLoc,
      type: 'Full time',
      status: 'Open',
      description: '',
      responsibilities: [],
      requirements: [],
      benefits: [],
    };
  });

  // Auto-persist new job draft
  useEffect(() => {
    if (!isEditing && typeof window !== 'undefined') {
      try {
        sessionStorage.setItem('sillage_admin_career_draft', JSON.stringify(formData));
      } catch {
        // ignore
      }
    }
  }, [formData, isEditing]);

  const [newResp, setNewResp] = useState('');
  const [newReq, setNewReq] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Auto-generate ID / Slug on title change when creating new
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (!isEditing) {
      const generated = val
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-');
      setFormData((prev) => ({ ...prev, title: val, id: generated }));
    } else {
      setFormData((prev) => ({ ...prev, title: val }));
    }
  };

  // Department Management
  const handleCreateDepartment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newDeptName.trim();
    if (!trimmed) return;
    const updated = addStoredDepartment(trimmed);
    setDepartmentsList(updated);
    setFormData((prev) => ({ ...prev, department: trimmed }));
    setNewDeptName('');
  };

  const handleDeleteDepartment = (dept: string) => {
    const updated = deleteStoredDepartment(dept);
    setDepartmentsList(updated);
    if (formData.department === dept && updated.length > 0) {
      setFormData((prev) => ({ ...prev, department: updated[0] }));
    }
  };

  // Location Management
  const handleCreateLocation = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newLocName.trim();
    if (!trimmed) return;
    const updated = addStoredLocation(trimmed);
    setLocationsList(updated);
    setFormData((prev) => ({ ...prev, location: trimmed }));
    setNewLocName('');
  };

  const handleDeleteLocation = (loc: string) => {
    const updated = deleteStoredLocation(loc);
    setLocationsList(updated);
    if (formData.location === loc && updated.length > 0) {
      setFormData((prev) => ({ ...prev, location: updated[0] }));
    }
  };

  // Responsibilities Handlers
  const handleAddResp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newResp.trim()) return;
    setFormData((prev) => ({
      ...prev,
      responsibilities: [...prev.responsibilities, newResp.trim()],
    }));
    setNewResp('');
  };

  const handleRemoveResp = (idx: number) => {
    setFormData((prev) => ({
      ...prev,
      responsibilities: prev.responsibilities.filter((_, i) => i !== idx),
    }));
  };

  // Requirements Handlers
  const handleAddReq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReq.trim()) return;
    setFormData((prev) => ({
      ...prev,
      requirements: [...prev.requirements, newReq.trim()],
    }));
    setNewReq('');
  };

  const handleRemoveReq = (idx: number) => {
    setFormData((prev) => ({
      ...prev,
      requirements: prev.requirements.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('Please enter a job title.');
      return;
    }
    setShowConfirmModal(true);
  };

  const confirmAndSave = () => {
    setShowConfirmModal(false);
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.removeItem('sillage_admin_career_draft');
      } catch {
        // ignore
      }
    }
    onSave({
      ...formData,
      id: formData.id.trim() || formData.title.toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
    });
  };

  const handleCancelAction = () => {
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.removeItem('sillage_admin_career_draft');
      } catch {
        // ignore
      }
    }
    onCancel();
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-16 font-body">
      {/* 1. TOP BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-black/[0.06]">
        <div>
          <nav className="flex items-center gap-2 text-[11px] font-display tracking-widest uppercase text-neutral-400 mb-1">
            <span>Careers</span>
            <span>&gt;</span>
            <span className="text-black font-medium">{isEditing ? 'Edit Position' : 'New Opening'}</span>
          </nav>
          <h1 className="text-xl sm:text-2xl text-neutral-900 font-medium tracking-tight">
            {isEditing ? `Edit: ${formData.title || 'Position'}` : 'Add Career Opening'}
          </h1>
          <p className="text-xs text-neutral-500 mt-0.5">
            Configure position details published to the live careers page.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCancelAction}
            className="px-4 py-2 rounded-xl border border-neutral-200 hover:border-neutral-300 text-neutral-600 text-xs font-medium transition-colors cursor-pointer bg-white"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            className="px-5 py-2 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-medium transition-colors cursor-pointer shadow-xs"
          >
            {isEditing ? 'Save Changes' : 'Publish Opening'}
          </button>
        </div>
      </div>

      {/* 2. FORM BODY */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* SECTION 1: POSITION DETAILS */}
        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-neutral-200/80 shadow-xs space-y-5">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-neutral-900 border-b border-black/[0.06] pb-3">
            Position Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Job Title */}
            <div>
              <div className="flex items-center h-[20px] mb-2">
                <label className="text-xs font-medium text-neutral-700">
                  Job Title <span className="text-red-500">*</span>
                </label>
              </div>
              <input
                type="text"
                required
                value={formData.title}
                onChange={handleTitleChange}
                placeholder="e.g. Sales Executive"
                className="w-full px-4 py-2.5 bg-neutral-50 focus:bg-white border border-neutral-200 focus:border-black rounded-xl text-sm outline-none transition-all font-medium text-neutral-900"
              />
            </div>

            {/* Department with Manage Modal */}
            <div>
              <div className="flex items-center justify-between h-[20px] mb-2">
                <label className="text-xs font-medium text-neutral-700">
                  Department
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setNewDeptName('');
                    setShowDeptModal(true);
                  }}
                  className="text-[11px] text-neutral-500 hover:text-black font-medium underline cursor-pointer"
                >
                  Manage
                </button>
              </div>
              <CustomSelect
                value={formData.department}
                onChange={(val) => setFormData({ ...formData, department: val })}
                options={departmentsList}
                placeholder="Select Department..."
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Location with Manage Modal */}
            <div>
              <div className="flex items-center justify-between h-[20px] mb-2">
                <label className="text-xs font-medium text-neutral-700">
                  Location
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setNewLocName('');
                    setShowLocModal(true);
                  }}
                  className="text-[11px] text-neutral-500 hover:text-black font-medium underline cursor-pointer"
                >
                  Manage
                </button>
              </div>
              <CustomSelect
                value={formData.location}
                onChange={(val) => setFormData({ ...formData, location: val })}
                options={locationsList}
                placeholder="Select Location..."
              />
            </div>

            {/* Contract Type */}
            <div>
              <div className="flex items-center h-[20px] mb-2">
                <label className="text-xs font-medium text-neutral-700">
                  Contract Type
                </label>
              </div>
              <CustomSelect
                value={formData.type}
                onChange={(val) => setFormData({ ...formData, type: val })}
                options={DEFAULT_CONTRACT_TYPES}
                placeholder="Select Type..."
              />
            </div>
          </div>
        </div>

        {/* SECTION 2: ABOUT THE ROLE */}
        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-neutral-200/80 shadow-xs space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-neutral-900 border-b border-black/[0.06] pb-3">
            About The Role
          </h2>

          <textarea
            rows={4}
            required
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="We are seeking an ambitious, results-driven Sales Executive to expand our presence across premium retail partners and high-end department stores..."
            className="w-full p-4 bg-neutral-50 focus:bg-white border border-neutral-200 focus:border-black rounded-xl text-sm outline-none resize-none leading-relaxed transition-all text-neutral-900 font-light"
          />
        </div>

        {/* SECTION 3: KEY RESPONSIBILITIES */}
        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-neutral-200/80 shadow-xs space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-neutral-900 border-b border-black/[0.06] pb-3">
            Key Responsibilities
          </h2>

          {/* List of Responsibilities */}
          {formData.responsibilities.length > 0 && (
            <div className="space-y-2">
              {formData.responsibilities.map((resp, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-3 p-3 bg-neutral-50 hover:bg-neutral-100/80 rounded-xl transition-colors group"
                >
                  <div className="flex items-start gap-3 flex-1 min-w-0 pt-0.5">
                    <span className="text-black font-bold text-sm leading-none mt-0.5">&bull;</span>
                    <span className="text-xs sm:text-sm text-neutral-800 leading-relaxed font-light">
                      {resp}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveResp(idx)}
                    className="text-neutral-300 group-hover:text-neutral-400 hover:!text-rose-600 p-1 transition-colors cursor-pointer shrink-0"
                    title="Remove responsibility"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Add Responsibility Input */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="text"
              value={newResp}
              onChange={(e) => setNewResp(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddResp(e);
                }
              }}
              placeholder="Type responsibility and press Enter..."
              className="flex-1 px-4 py-2.5 bg-neutral-50 focus:bg-white border border-neutral-200 focus:border-black rounded-xl text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition-all"
            />
            <button
              type="button"
              onClick={handleAddResp}
              disabled={!newResp.trim()}
              className="px-4 py-2.5 bg-black hover:bg-neutral-800 disabled:opacity-40 text-white text-xs font-medium rounded-xl transition-colors cursor-pointer shrink-0"
            >
              + Add
            </button>
          </div>
        </div>

        {/* SECTION 4: DESIRED PROFILE & EXPERIENCE */}
        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-neutral-200/80 shadow-xs space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-neutral-900 border-b border-black/[0.06] pb-3">
            Desired Profile &amp; Experience
          </h2>

          {/* List of Requirements */}
          {formData.requirements.length > 0 && (
            <div className="space-y-2">
              {formData.requirements.map((req, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-3 p-3 bg-neutral-50 hover:bg-neutral-100/80 rounded-xl transition-colors group"
                >
                  <div className="flex items-start gap-3 flex-1 min-w-0 pt-0.5">
                    <span className="text-black font-bold text-sm leading-none mt-0.5">&bull;</span>
                    <span className="text-xs sm:text-sm text-neutral-800 leading-relaxed font-light">
                      {req}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveReq(idx)}
                    className="text-neutral-300 group-hover:text-neutral-400 hover:!text-rose-600 p-1 transition-colors cursor-pointer shrink-0"
                    title="Remove requirement"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Add Requirement Input */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="text"
              value={newReq}
              onChange={(e) => setNewReq(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddReq(e);
                }
              }}
              placeholder="Type qualification or experience requirement and press Enter..."
              className="flex-1 px-4 py-2.5 bg-neutral-50 focus:bg-white border border-neutral-200 focus:border-black rounded-xl text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition-all"
            />
            <button
              type="button"
              onClick={handleAddReq}
              disabled={!newReq.trim()}
              className="px-4 py-2.5 bg-black hover:bg-neutral-800 disabled:opacity-40 text-white text-xs font-medium rounded-xl transition-colors cursor-pointer shrink-0"
            >
              + Add
            </button>
          </div>
        </div>

        {/* BOTTOM ACTION BAR */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={handleCancelAction}
            className="px-5 py-2.5 rounded-xl border border-neutral-200 hover:border-neutral-300 text-neutral-600 text-xs font-medium transition-colors cursor-pointer bg-white"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-medium transition-colors cursor-pointer shadow-xs"
          >
            {isEditing ? 'Save Changes' : 'Publish Opening'}
          </button>
        </div>
      </form>

      {/* 3. MANAGE DEPARTMENTS MODAL (Matching Category Modal in ProductAddEdit) */}
      {showDeptModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-black/10 space-y-4 animate-scaleUp">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-neutral-900 tracking-tight">
                  Departments
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 font-medium">
                  {departmentsList.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowDeptModal(false);
                  setNewDeptName('');
                }}
                className="w-7 h-7 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-black flex items-center justify-center transition-colors cursor-pointer text-base leading-none"
                title="Close"
              >
                &times;
              </button>
            </div>

            {/* Quick Add Form */}
            <form onSubmit={handleCreateDepartment} className="flex items-center gap-2">
              <input
                type="text"
                value={newDeptName}
                onChange={(e) => setNewDeptName(e.target.value)}
                placeholder="New department name..."
                className="flex-1 px-3.5 py-2 bg-neutral-100 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition-all"
              />
              <button
                type="submit"
                disabled={!newDeptName.trim()}
                className="px-4 py-2 bg-black hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-medium rounded-xl transition-colors shrink-0 cursor-pointer"
              >
                + Add
              </button>
            </form>

            {/* List of departments */}
            <div className="max-h-64 overflow-y-auto divide-y divide-neutral-100 pr-1">
              {departmentsList.map((dept) => (
                <div
                  key={dept}
                  className="flex items-center justify-between py-2.5 px-2 hover:bg-neutral-50 rounded-lg transition-colors group cursor-pointer"
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, department: dept }));
                    setShowDeptModal(false);
                  }}
                >
                  <div className="flex items-center gap-2 min-w-0 pr-2">
                    {formData.department === dept && (
                      <span className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />
                    )}
                    <span
                      className={`text-xs sm:text-sm truncate ${
                        formData.department === dept ? 'font-semibold text-neutral-900' : 'text-neutral-700'
                      }`}
                    >
                      {dept}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteDepartment(dept);
                    }}
                    className="text-neutral-300 group-hover:text-neutral-400 hover:!text-rose-600 p-1 transition-colors cursor-pointer"
                    title={`Delete ${dept}`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. MANAGE LOCATIONS MODAL (Matching Category Modal in ProductAddEdit) */}
      {showLocModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-black/10 space-y-4 animate-scaleUp">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-neutral-900 tracking-tight">
                  Boutique Locations
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 font-medium">
                  {locationsList.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowLocModal(false);
                  setNewLocName('');
                }}
                className="w-7 h-7 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-black flex items-center justify-center transition-colors cursor-pointer text-base leading-none"
                title="Close"
              >
                &times;
              </button>
            </div>

            {/* Quick Add Form */}
            <form onSubmit={handleCreateLocation} className="flex items-center gap-2">
              <input
                type="text"
                value={newLocName}
                onChange={(e) => setNewLocName(e.target.value)}
                placeholder="e.g. Milan, Italy..."
                className="flex-1 px-3.5 py-2 bg-neutral-100 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition-all"
              />
              <button
                type="submit"
                disabled={!newLocName.trim()}
                className="px-4 py-2 bg-black hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-medium rounded-xl transition-colors shrink-0 cursor-pointer"
              >
                + Add
              </button>
            </form>

            {/* List of locations */}
            <div className="max-h-64 overflow-y-auto divide-y divide-neutral-100 pr-1">
              {locationsList.map((loc) => (
                <div
                  key={loc}
                  className="flex items-center justify-between py-2.5 px-2 hover:bg-neutral-50 rounded-lg transition-colors group cursor-pointer"
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, location: loc }));
                    setShowLocModal(false);
                  }}
                >
                  <div className="flex items-center gap-2 min-w-0 pr-2">
                    {formData.location === loc && (
                      <span className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />
                    )}
                    <span
                      className={`text-xs sm:text-sm truncate ${
                        formData.location === loc ? 'font-semibold text-neutral-900' : 'text-neutral-700'
                      }`}
                    >
                      {loc}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteLocation(loc);
                    }}
                    className="text-neutral-300 group-hover:text-neutral-400 hover:!text-rose-600 p-1 transition-colors cursor-pointer"
                    title={`Delete ${loc}`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5. CONFIRMATION MODAL */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 sm:p-7 max-w-sm w-full shadow-2xl border border-black/10 text-center space-y-4">
            <div>
              <h3 className="text-base font-semibold text-neutral-900 tracking-tight">
                {isEditing ? 'Save Changes?' : 'Publish Opening?'}
              </h3>
              <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                {isEditing ? (
                  <>Update &ldquo;{formData.title}&rdquo; on your live careers page?</>
                ) : (
                  <>Publish &ldquo;{formData.title}&rdquo; to active openings?</>
                )}
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-neutral-200 text-neutral-700 hover:bg-neutral-50 text-xs font-medium transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmAndSave}
                className="flex-1 py-2.5 px-4 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-medium transition-colors cursor-pointer"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
