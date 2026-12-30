'use client';

import React, { useState, useEffect } from 'react';
import { Product } from '@/data/products';
import {
  CategoryItem,
  getStoredCategories,
  addStoredCategory,
  updateStoredCategory,
  deleteStoredCategory,
} from '@/lib/productStorage';

interface CategoryListProps {
  products: Product[];
  onSelectCategory: (categorySlug: string) => void;
  onAddNewProduct: () => void;
}

export function CategoryList({ products, onSelectCategory, onAddNewProduct }: CategoryListProps) {
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CategoryItem | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [image, setImage] = useState('');
  const [order, setOrder] = useState(1);
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [accent, setAccent] = useState('#5e4db2');
  const [status, setStatus] = useState<'Active' | 'Inactive'>('Active');

  useEffect(() => {
    const refresh = () => setCategories(getStoredCategories());
    refresh();
    window.addEventListener('sillage_categories_updated', refresh);
    return () => window.removeEventListener('sillage_categories_updated', refresh);
  }, []);

  const getProductCountForCategory = (cat: CategoryItem) =>
    products.filter(p => p.categoryId === cat.id).length;

  const handleOpenAddModal = () => {
    setEditingCategory(null);
    setName('');
    setSlug('');
    setImage('');
    setOrder(categories.length + 1);
    setTagline('');
    setDescription('');
    setAccent('#5e4db2');
    setStatus('Active');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (cat: CategoryItem) => {
    setEditingCategory(cat);
    setName(cat.name);
    setSlug(cat.slug);
    setImage(cat.image ?? '');
    setOrder(cat.order ?? 1);
    setTagline(cat.tagline || '');
    setDescription(cat.description || '');
    setAccent(cat.accent || '#5e4db2');
    setStatus(cat.status || 'Active');
    setIsModalOpen(true);
  };

  const handleNameChange = (val: string) => {
    setName(val);
    if (!editingCategory) {
      setSlug(
        val
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, '-')
      );
    }
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const nextSlug = slug.trim() || name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
    if (categories.some(c => c.id !== editingCategory?.id &&
      (c.name.toLowerCase() === name.trim().toLowerCase() || c.slug === nextSlug || c.id === nextSlug))) {
      return alert('Choose a unique category name and slug.');
    }

    if (editingCategory) {
      // Edit existing
      const updated = updateStoredCategory(editingCategory.id, {
        name: name.trim(),
        slug: nextSlug,
        image: image.trim(), order,
        tagline: tagline.trim(),
        description: description.trim(),
        accent,
        status,
      });
      setCategories(updated);
    } else {
      // Add new
      const updated = addStoredCategory({
        name: name.trim(),
        slug: nextSlug,
        image: image.trim(), order,
        tagline: tagline.trim(),
        description: description.trim(),
        accent,
        status,
      });
      setCategories(updated);
    }

    setIsModalOpen(false);
  };

  const handleDeleteCategory = (cat: CategoryItem) => {
    if (getProductCountForCategory(cat)) return alert("Reassign products before deleting this category.");
    if (window.confirm(`Are you sure you want to delete "${cat.name}"?`)) {
      const updated = deleteStoredCategory(cat.id);
      setCategories(updated);
    }
  };

  const filteredCategories = categories.filter(
    (c) =>
      !searchQuery ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.tagline?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-5 animate-fadeIn pb-12 font-body">
      {/* ════════ 1. HEADER (Page title & Add Category Button) ════════ */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-display tracking-[0.22em] uppercase text-neutral-400 font-semibold block mb-0.5">
            PRODUCTS
          </span>
          <h1 className="font-display text-2xl sm:text-[28px] text-neutral-900 font-semibold tracking-tight">
            Categories &amp; Collections
          </h1>
          <p className="text-xs sm:text-[13px] text-neutral-500 mt-0.5">
            Create, edit, and organize fragrance lines, collections, and olfactory categories.
          </p>
        </div>

        {/* Top Action Button: + Add Category */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleOpenAddModal}
            className="px-4.5 py-2.5 bg-[#111111] hover:bg-black text-white text-xs font-display tracking-wider font-medium rounded-md transition-colors cursor-pointer flex items-center gap-2 shadow-xs"
          >
            <span className="text-base leading-none font-light">+</span>
            <span>Add Category</span>
          </button>
        </div>
      </div>

      {/* ════════ 2. SEARCH & FILTER TOOLBAR ════════ */}
      <div className="bg-white border border-black/[0.08] rounded-lg p-3 flex items-center justify-between gap-3 shadow-xs">
        <div className="relative flex-1 max-w-sm">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search categories..."
            className="w-full pl-9 pr-3 py-2 border border-black/10 focus:border-neutral-300 focus:ring-0 rounded-md text-xs outline-none bg-white transition-colors placeholder:text-neutral-400"
          />
          <svg
            className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <span className="text-xs text-neutral-500 font-medium font-body">
          {filteredCategories.length} Categories Total
        </span>
      </div>

      {/* ════════ 3. CATEGORIES GRID (Cards with Edit & Delete options) ════════ */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCategories.map((cat, idx) => {
          const isActive = cat.status === 'Active';
          const count = getProductCountForCategory(cat);

          return (
            <div
              key={`${cat.id}-${idx}`}
              className="bg-white border border-black/[0.08] rounded-lg p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow relative group"
            >
              <div>
                {/* Card Top: Accent Swatch, Status & Action Icons */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/15 shadow-2xs"
                      style={{ backgroundColor: cat.accent || '#5e4db2' }}
                    />
                    <span
                      className={`text-[10.5px] px-2 py-0.5 rounded-full font-medium ${
                        isActive ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-neutral-100 text-neutral-500'
                      }`}
                    >
                      {cat.status}
                    </span>
                  </div>

                  {/* Actions: Edit & Delete */}
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleOpenEditModal(cat)}
                      className="p-1.5 text-neutral-500 hover:text-black hover:bg-neutral-100 rounded transition-colors cursor-pointer"
                      title="Edit Category"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(cat)}
                      className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors cursor-pointer"
                      title="Delete Category"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Category Name & Tagline */}
                <h3 className="font-display text-base font-semibold tracking-wide text-neutral-900 mb-0.5">
                  {cat.name}
                </h3>
                {cat.tagline && (
                  <p className="text-xs text-[#8c6b4b] font-display tracking-wider font-medium mb-2.5">
                    {cat.tagline}
                  </p>
                )}
                {cat.description && (
                  <p className="text-xs text-neutral-600 leading-relaxed line-clamp-3">
                    {cat.description}
                  </p>
                )}
              </div>

              {/* Card Footer: Fragrances Count & View Perfumes */}
              <div className="pt-4 mt-4 border-t border-black/[0.06] flex items-center justify-between text-xs">
                <span className="font-mono text-neutral-500 font-medium">
                  {count} Fragrances
                </span>
                <button
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className="font-display uppercase tracking-wider text-black font-semibold hover:underline cursor-pointer flex items-center gap-1"
                >
                  <span>View Perfumes</span>
                  <span>&rarr;</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* ════════ 4. ADD / EDIT CATEGORY MODAL ════════ */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-lg shadow-2xl overflow-hidden animate-fadeIn font-body">
            {/* Modal Header */}
            <div className="p-4 px-6 border-b border-black/10 flex items-center justify-between bg-neutral-50/60">
              <h3 className="font-display text-base font-semibold text-neutral-900 tracking-wide">
                {editingCategory ? `Edit Category: ${editingCategory.name}` : 'Add New Category'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-neutral-400 hover:text-black transition-colors text-lg leading-none cursor-pointer"
              >
                &times;
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveCategory} className="p-6 space-y-4">
              {/* Category Name */}
              <div>
                <label className="block text-xs font-display tracking-wider uppercase text-neutral-700 font-medium mb-1">
                  Category Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g. Gemstone Collection"
                  className="w-full px-3 py-2 border border-black/15 focus:border-neutral-400 rounded-md text-xs outline-none"
                />
              </div>

              {/* URL Slug */}
              <div>
                <label className="block text-xs font-display tracking-wider uppercase text-neutral-700 font-medium mb-1">
                  URL Slug <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, '-'))}
                  placeholder="gemstone-collection"
                  className="w-full px-3 py-2 border border-black/15 focus:border-neutral-400 rounded-md text-xs font-mono outline-none"
                />
              </div>

              <label className="block text-xs">
                Category image path
                <input className="block w-full border p-2 mt-1" value={image}
                  placeholder="/assets/diamond-mini-box.webp" pattern="/[^/].*|https://.+"
                  onChange={e => setImage(e.target.value)} />
              </label>
              <label className="block text-xs">
                Display order
                <input type="number" min="0" required className="block w-full border p-2 mt-1"
                  value={order} onChange={e => setOrder(Number(e.target.value))} />
              </label>
              {/* Tagline */}
              <div>
                <label className="block text-xs font-display tracking-wider uppercase text-neutral-700 font-medium mb-1">
                  Tagline / Subheading
                </label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="The Sacred Stones of High Perfumery"
                  className="w-full px-3 py-2 border border-black/15 focus:border-neutral-400 rounded-md text-xs outline-none"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-display tracking-wider uppercase text-neutral-700 font-medium mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detailed description of the fragrance collection..."
                  className="w-full p-3 border border-black/15 focus:border-neutral-400 rounded-md text-xs outline-none resize-none leading-relaxed"
                />
              </div>

              {/* Accent Color & Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-display tracking-wider uppercase text-neutral-700 font-medium mb-1">
                    Badge Color Accent
                  </label>
                  <div className="flex items-center gap-2 mb-2">
                    <input
                      type="color"
                      value={accent}
                      onChange={(e) => setAccent(e.target.value)}
                      className="w-8 h-8 rounded border border-black/20 p-0.5 cursor-pointer bg-white"
                    />
                    <span className="font-mono text-xs text-neutral-600 uppercase">{accent}</span>
                  </div>
                  {/* Quick Preset Swatches */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {[
                      { color: '#5e4db2', label: 'Amethyst' },
                      { color: '#b45309', label: 'Amber' },
                      { color: '#991b1b', label: 'Ruby' },
                      { color: '#047857', label: 'Emerald' },
                      { color: '#1d4ed8', label: 'Sapphire' },
                      { color: '#18181b', label: 'Noir' },
                      { color: '#d97706', label: 'Gold' },
                    ].map((sw) => (
                      <button
                        key={sw.color}
                        type="button"
                        onClick={() => setAccent(sw.color)}
                        title={sw.label}
                        className={`w-5 h-5 rounded-full border transition-transform hover:scale-110 cursor-pointer ${
                          accent.toLowerCase() === sw.color.toLowerCase()
                            ? 'ring-2 ring-black ring-offset-1 border-transparent'
                            : 'border-black/20'
                        }`}
                        style={{ backgroundColor: sw.color }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-display tracking-wider uppercase text-neutral-700 font-medium mb-1">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as 'Active' | 'Inactive')}
                    className="w-full px-3 py-2 border border-black/15 focus:border-neutral-400 rounded-md text-xs bg-white outline-none cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-black/10 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-black/15 rounded-md text-xs font-display tracking-wider uppercase text-neutral-600 hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#111111] hover:bg-black text-white rounded-md text-xs font-display tracking-wider uppercase font-medium transition-colors cursor-pointer shadow-xs"
                >
                  {editingCategory ? 'Save Changes' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
