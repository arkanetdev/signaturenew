'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/data/products';
import { getStoredCategories, CategoryItem } from '@/lib/productStorage';
import { CustomSelect } from './CustomSelect';

interface ProductListProps {
  products: Product[];
  onAddNew: () => void;
  onEdit: (product: Product) => void;
  onDuplicate: (product: Product) => void;
  onDelete: (product: Product) => void;
  onToggleStatus: (product: Product) => void;
  onExportJSON: () => void;
  onResetCatalog: () => void;
  searchQuery: string;
  initialCategory?: string;
}

export function ProductList({
  products,
  onAddNew,
  onEdit,
  onDuplicate,
  onDelete,
  onToggleStatus,
  onExportJSON,
  onResetCatalog,
  searchQuery,
  initialCategory = 'all',
}: ProductListProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [localSearch, setLocalSearch] = useState<string>('');
  const [activeActionMenu, setActiveActionMenu] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(10);
  const [categoriesList, setCategoriesList] = useState<CategoryItem[]>([]);

  useEffect(() => {
    const loadCats = () => setCategoriesList(getStoredCategories());
    loadCats();
    window.addEventListener('sillage_categories_updated', loadCats);
    return () => window.removeEventListener('sillage_categories_updated', loadCats);
  }, []);

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  // Helper to get category label & luxury badge styling (consistent colors, no dots)
  const getCategoryMeta = (p: Product) => {
    // 1. Resolve category name
    let catName = p.category?.trim();
    if (!catName || catName === 'Signature Duos') {
      if (p.slug.endsWith('-set') || p.name.toLowerCase().includes('gift set') || p.name.toLowerCase().includes('set')) {
        catName = 'Luxury Gift Sets';
      } else if (['rose', 'oud', 'musk', 'santal', 'charm', 'muse', 'paradiso', 'aura', 'gold'].includes(p.slug)) {
        catName = 'Power of Scent';
      } else {
        catName = 'Gemstone Collection';
      }
    }

    // Check if matching in stored categories list
    const match = categoriesList.find(
      (c) => c.name.toLowerCase() === catName?.toLowerCase() || c.id === catName?.toLowerCase()
    );
    const resolvedName = match ? match.name : catName;
    const lower = resolvedName.toLowerCase();

    // Consistently style each category identically across all products
    if (lower.includes('gift') || lower.includes('set')) {
      return {
        label: resolvedName,
        className: 'bg-[#faf5eb] text-[#854d0e] border border-amber-300/60',
      };
    }
    if (lower.includes('power') || lower.includes('scent')) {
      return {
        label: resolvedName,
        className: 'bg-[#fef3e7] text-[#b45309] border border-amber-200/60',
      };
    }
    if (lower.includes('gemstone')) {
      return {
        label: resolvedName,
        className: 'bg-[#f0edf9] text-[#5e4db2] border border-purple-200/60',
      };
    }

    // Custom categories created by admin
    return {
      label: resolvedName,
      className: 'bg-neutral-100 text-neutral-800 border border-neutral-200',
    };
  };

  // Helper for SKU
  const getSKU = (p: Product) => {
    if (p.sku) return p.sku;
    return `SIL-${p.slug.toUpperCase().slice(0, 3)}-100`;
  };

  // Helper to format clean 2-word display name without altering underlying data
  const getDisplayProductName = (name: string, slug: string): string => {
    // Strip packaging/formula specs like "100 Ml + 15 Ml + Funnel - Signature"
    let clean = name.replace(/\d+\s*(?:ml|ML|EDP).*$/i, '').trim();
    clean = clean.replace(/[-+].*$/, '').trim();
    if (!clean) clean = name;
    const words = clean.split(/\s+/).filter(Boolean);
    if (words.length >= 2) {
      return words.slice(0, 2).join(' ');
    }
    if (slug.includes('duo')) {
      return `${words[0]} Duo`;
    }
    return words[0] || name;
  };

  // Helper to format volume with length limit and ellipsis (...)
  const formatDisplayVolume = (size: string): string => {
    if (!size) return '100 ML / 3.4 FL.OZ.';
    const maxLimit = '100 ML + 15 ML + FUNNEL'.length; // 24 chars
    if (size.length > maxLimit) {
      return `${size.slice(0, maxLimit).trim()}...`;
    }
    return size;
  };


  // Effective search query
  const effectiveQuery = (searchQuery || localSearch).toLowerCase().trim();

  // Filter products by search & filters
  const filteredProducts = useMemo(() => {
    const query = (localSearch || effectiveQuery || '').toLowerCase().trim();

    return products.filter((p) => {
      // 1. Search Query
      let matchesSearch = true;
      if (query) {
        matchesSearch = Boolean(
          p.name.toLowerCase().includes(query) ||
          p.slug.toLowerCase().includes(query) ||
          (p.tagline && p.tagline.toLowerCase().includes(query)) ||
          (p.subline && p.subline.toLowerCase().includes(query)) ||
          (p.allNotes && p.allNotes.some((n) => n.toLowerCase().includes(query))) ||
          (p.sku && p.sku.toLowerCase().includes(query))
        );
      }

      // 2. Category Filter
      let matchesCategory = true;
      if (selectedCategory && selectedCategory !== 'all') {
        const catObj = categoriesList.find(
          (c) =>
            c.id === selectedCategory ||
            c.name.toLowerCase() === selectedCategory.toLowerCase() ||
            c.slug === selectedCategory
        );
        const catName = catObj ? catObj.name.toLowerCase() : selectedCategory.toLowerCase();

        if (
          p.category &&
          (p.category === selectedCategory ||
            p.category.toLowerCase() === catName ||
            p.category.toLowerCase() === catObj?.id)
        ) {
          matchesCategory = true;
        } else if (selectedCategory === 'gemstone' || selectedCategory === 'gemstone-collection') {
          matchesCategory = ['opal', 'ambre', 'amber', 'jade', 'diamond', 'onyx', 'sapphire'].includes(p.slug);
        } else if (selectedCategory === 'pos' || selectedCategory === 'power-of-scent') {
          matchesCategory = ['rose', 'oud', 'musk', 'santal', 'charm', 'muse', 'paradiso', 'aura', 'gold'].includes(p.slug);
        } else if (selectedCategory === 'gift-sets') {
          matchesCategory = p.slug.endsWith('-set');
        } else if (catName) {
          matchesCategory =
            p.name.toLowerCase().includes(catName) || p.slug.includes(selectedCategory);
        } else {
          matchesCategory = false;
        }
      }

      // 3. Collection / Brand filter
      let matchesBrand = true;
      if (selectedBrand === 'gemstone') {
        matchesBrand = ['opal', 'ambre', 'amber', 'jade', 'diamond', 'onyx', 'sapphire'].includes(p.slug);
      } else if (selectedBrand === 'pos') {
        matchesBrand = ['rose', 'oud', 'musk', 'santal', 'charm', 'muse', 'paradiso', 'aura', 'gold'].includes(p.slug);
      } else if (selectedBrand === 'gift-sets') {
        matchesBrand = p.slug.endsWith('-set');
      }

      // 4. Status filter
      let matchesStatus = true;
      const status = p.status || 'Active';
      if (selectedStatus === 'active') {
        matchesStatus = status === 'Active';
      } else if (selectedStatus === 'inactive') {
        matchesStatus = status === 'Inactive';
      }

      return matchesSearch && matchesCategory && matchesBrand && matchesStatus;
    });
  }, [products, effectiveQuery, selectedCategory, selectedBrand, selectedStatus]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setSelectedStatus('all');
    setLocalSearch('');
    setCurrentPage(1);
  };

  return (
    <div className="space-y-5 animate-fadeIn pb-12 font-body">
      {/* ════════ 1. HEADER (Page title) ════════ */}
      <div>
        <span className="text-[11px] font-display tracking-[0.22em] uppercase text-neutral-400 font-semibold block mb-0.5">
          PRODUCTS
        </span>
        <h1 className="font-display text-2xl sm:text-[28px] text-neutral-900 font-semibold tracking-tight">
          All Products
        </h1>
        <p className="text-xs sm:text-[13px] text-neutral-500 mt-0.5">
          Manage your fragrance collection, update details, and keep your store fresh.
        </p>
      </div>

      {/* ════════ 2. FILTER / SEARCH BAR (With Add Product & Manage Categories buttons) ════════ */}
      <div className="bg-white border border-black/[0.08] rounded-lg p-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2 sm:gap-2.5 flex-1 min-w-0">
          {/* Search Input */}
          <div className="relative w-full sm:flex-1 sm:max-w-sm">
            <input
              type="text"
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search products..."
              className="w-full pl-9 pr-3 py-2 border border-black/10 focus:border-neutral-300 focus:ring-0 rounded-md text-xs outline-none bg-[#ffffff] transition-colors placeholder:text-neutral-400"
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

          {/* Filters Row on mobile: 3 compact dropdowns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 sm:flex items-center gap-2">
            {/* Category Dropdown */}
            <CustomSelect
              size="sm"
              value={selectedCategory}
              onChange={(val) => {
                setSelectedCategory(val);
                setCurrentPage(1);
              }}
              className="w-full sm:w-44"
              options={[
                { value: 'all', label: 'All Categories' },
                ...categoriesList.map((c) => ({ value: c.id, label: c.name })),
              ]}
              placeholder="All Categories"
            />

            {/* Collection / Line Dropdown */}
            <CustomSelect
              size="sm"
              value={selectedBrand}
              onChange={(val) => {
                setSelectedBrand(val);
                setCurrentPage(1);
              }}
              className="w-full sm:w-36"
              options={[
                { value: 'all', label: 'All Lines' },
                { value: 'gemstone', label: 'Gemstone' },
                { value: 'pos', label: 'Power of Scent' },
                { value: 'duo', label: 'Duo Sets' },
              ]}
              placeholder="All Lines"
            />

            {/* Status Dropdown */}
            <CustomSelect
              size="sm"
              value={selectedStatus}
              onChange={(val) => {
                setSelectedStatus(val);
                setCurrentPage(1);
              }}
              className="w-full sm:w-32"
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'active', label: 'Active' },
                { value: 'inactive', label: 'Inactive' },
              ]}
              placeholder="All Status"
            />
          </div>
        </div>

        {/* Right Action: + Add Product */}
        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={onAddNew}
            className="w-full sm:w-auto px-4 py-2 bg-[#111111] hover:bg-black text-white text-xs font-display tracking-wider font-medium rounded-md transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
          >
            <span className="text-sm leading-none font-light">+</span>
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {/* ════════ 4. PRODUCTS TABLE (Spacious luxury rows, clear product thumbnails) ════════ */}
      <div className="bg-white border border-black/[0.08] rounded-lg shadow-xs overflow-hidden">
        {filteredProducts.length === 0 ? (
          <div className="p-16 text-center space-y-3">
            <p className="font-display text-sm tracking-wide uppercase text-neutral-400">
              No fragrances match your filters.
            </p>
            <button
              onClick={handleResetFilters}
              className="text-xs font-display tracking-widest uppercase text-black hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            {/* ════════ MOBILE & TABLET CARD VIEW (Minimal, Neat & Clean) ════════ */}
            <div className="lg:hidden divide-y divide-black/[0.06]">
              {/* Product Count & Page Bar on Mobile */}
              <div className="px-4 py-2.5 bg-[#fafafa] border-b border-black/10 flex items-center justify-between text-xs text-neutral-600">
                <span className="font-medium text-neutral-700 text-xs">
                  Products ({filteredProducts.length})
                </span>
                <span className="text-[11px] text-neutral-400 font-mono">
                  Page {currentPage} of {totalPages}
                </span>
              </div>

              {paginatedProducts.map((p) => {
                const catMeta = getCategoryMeta(p);
                const isActive = (p.status || 'Active') === 'Active';

                return (
                  <div
                    key={`mobile-${p.slug}`}
                    className="p-3.5 bg-white transition-colors"
                  >
                    {/* Top Row: Bottle Thumbnail, Category, Full Product Name, Volume */}
                    <div className="flex items-start gap-3">
                      {/* Flacon Container */}
                      <div className="w-14 h-16 bg-[#faf9f7] border border-black/10 rounded-lg relative flex items-center justify-center shrink-0 overflow-hidden shadow-2xs">
                        <Image
                          src={p.image || '/images/products/diamond-og-bottle.webp'}
                          alt={p.name}
                          fill
                          className="object-contain p-1"
                        />
                      </div>

                      {/* Info Column - Clean Editorial Hierarchy */}
                      <div className="flex-1 min-w-0">
                        {/* Line 1: Category Tagline + Volume */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-display uppercase tracking-[0.14em] text-neutral-400 font-semibold truncate">
                            {catMeta.label}
                          </span>
                          <span className="text-[10.5px] text-neutral-500 font-mono shrink-0">
                            {formatDisplayVolume(p.size)}
                          </span>
                        </div>

                        {/* Line 2: Product Name (NEVER truncated, full beauty) */}
                        <h3 className="font-display text-sm font-semibold text-neutral-900 leading-snug tracking-tight mt-0.5">
                          {getDisplayProductName(p.name, p.slug)}
                        </h3>

                        {/* Line 3: Poetic Tagline */}
                        <p className="text-xs text-neutral-400 truncate mt-0.5 font-normal">
                          {p.tagline || p.subline || 'Luxury fine fragrance'}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Row: Minimal Status & Clean Action Buttons */}
                    <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-black/[0.05]">
                      {/* Status Switch */}
                      <button
                        type="button"
                        onClick={() => onToggleStatus(p)}
                        className="flex items-center gap-2 cursor-pointer select-none"
                        title={`Click to mark as ${isActive ? 'Inactive' : 'Active'}`}
                      >
                        <span
                          className={`w-7 h-4 rounded-full p-0.5 flex items-center transition-colors duration-200 ${
                            isActive ? 'bg-[#10b981]' : 'bg-neutral-300'
                          }`}
                        >
                          <span
                            className={`w-3 h-3 rounded-full bg-white shadow-xs transform transition-transform duration-200 ${
                              isActive ? 'translate-x-3' : 'translate-x-0'
                            }`}
                          />
                        </span>
                        <span
                          className={`text-[11px] font-medium tracking-wide uppercase font-display ${
                            isActive ? 'text-neutral-800' : 'text-neutral-400'
                          }`}
                        >
                          {isActive ? 'Active' : 'Inactive'}
                        </span>
                      </button>

                      {/* Action Buttons: Edit, View, Duplicate, Delete */}
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onEdit(p)}
                          className="px-2.5 py-1 text-xs font-medium text-neutral-800 bg-neutral-100 hover:bg-neutral-200 rounded-md transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                          <span>Edit</span>
                        </button>

                        <Link
                          href={`/collection/${p.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-7 h-7 flex items-center justify-center text-neutral-500 hover:text-black hover:bg-neutral-100 rounded-md transition-colors"
                          title="View in Boutique"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </Link>

                        <button
                          type="button"
                          onClick={() => onDuplicate(p)}
                          className="w-7 h-7 flex items-center justify-center text-neutral-500 hover:text-black hover:bg-neutral-100 rounded-md transition-colors cursor-pointer"
                          title="Duplicate Fragrance"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        </button>

                        <button
                          type="button"
                          onClick={() => onDelete(p)}
                          className="w-7 h-7 flex items-center justify-center text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                          title="Delete Product"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ════════ DESKTOP DATA TABLE (Visible on ≥ 1024px) ════════ */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full text-left border-collapse table-auto min-w-[1000px]">
              <thead>
                <tr className="border-b border-black/10 bg-[#fafafa] text-[11px] font-display uppercase tracking-wider text-neutral-400">
                  <th className="py-3.5 pl-6 pr-4 font-semibold text-neutral-600 min-w-[280px]">PRODUCT</th>
                  <th className="py-3.5 px-4 font-semibold text-neutral-600 whitespace-nowrap min-w-[170px]">CATEGORY</th>
                  <th className="py-3.5 px-4 font-semibold text-neutral-600 whitespace-nowrap min-w-[140px]">VOLUME</th>
                  <th className="py-3.5 px-4 font-semibold text-neutral-600 min-w-[220px]">KEY ACCORDS</th>
                  <th className="py-3.5 px-4 font-semibold text-neutral-600 whitespace-nowrap min-w-[120px]">STATUS</th>
                  <th className="py-3.5 px-4 font-semibold text-neutral-600 text-right whitespace-nowrap w-28 pr-6">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06]">
                {paginatedProducts.map((p) => {
                  const catMeta = getCategoryMeta(p);
                  const isActive = (p.status || 'Active') === 'Active';

                  return (
                    <tr
                      key={p.slug}
                      className="hover:bg-[#faf9f7] transition-colors"
                    >
                      {/* Product Thumbnail & Details - Generous Card Container */}
                      <td className="py-4 pl-6 pr-4 align-middle">
                        <div className="flex items-center gap-3.5">
                          {/* Clearly visible luxury flacon container */}
                          <div className="w-14 h-16 sm:w-16 sm:h-18 bg-[#f8f7f5] border border-black/10 rounded-md relative flex items-center justify-center shrink-0 overflow-hidden shadow-2xs">
                            <Image
                              src={p.image || '/images/products/diamond-og-bottle.webp'}
                              alt={p.name}
                              fill
                              className="object-contain p-1.5 transition-transform hover:scale-105 duration-200"
                            />
                          </div>
                          <div>
                            <span
                              className="font-display text-[13.5px] font-semibold text-neutral-900 block leading-snug tracking-wide"
                              title={p.name}
                            >
                              {getDisplayProductName(p.name, p.slug)}
                            </span>
                            <span className="text-[11.5px] text-neutral-400 block line-clamp-1 mt-0.5 font-normal">
                              {p.tagline || p.subline || 'Luxury fine fragrance'}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Category Badge - Guaranteed Single Line, Clean Pill Without Left Dot */}
                      <td className="py-4 px-4 align-middle whitespace-nowrap">
                        <span
                          className={`inline-block whitespace-nowrap px-3 py-1 rounded-full text-xs font-medium tracking-wide ${catMeta.className}`}
                        >
                          {catMeta.label}
                        </span>
                      </td>

                      {/* Volume / Size - Clean Single Line with Ellipsis for long values */}
                      <td className="py-4 px-4 align-middle whitespace-nowrap">
                        <span
                          className="text-xs font-medium text-neutral-700 whitespace-nowrap block max-w-[200px] truncate"
                          title={p.size}
                        >
                          {formatDisplayVolume(p.size)}
                        </span>
                      </td>

                      {/* Key Accords Tags */}
                      <td className="py-4 px-4 align-middle">
                        <div className="flex flex-wrap gap-1.5 max-w-[220px]">
                          {p.notes?.top?.slice(0, 1).map((note, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-0.5 bg-neutral-100 text-neutral-700 text-[11px] rounded-md font-normal"
                            >
                              {note}
                            </span>
                          ))}
                          {p.notes?.heart?.slice(0, 1).map((note, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-0.5 bg-neutral-100 text-neutral-700 text-[11px] rounded-md font-normal"
                            >
                              {note}
                            </span>
                          ))}
                        </div>
                      </td>

                      {/* Status Toggle Switch */}
                      <td className="py-4 px-4 align-middle whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onToggleStatus(p)}
                          className="flex items-center gap-2 cursor-pointer group whitespace-nowrap"
                          title={`Click to mark as ${isActive ? 'Inactive' : 'Active'}`}
                        >
                          {/* Toggle Switch Pill */}
                          <span
                            className={`w-9 h-5 rounded-full p-0.5 flex items-center transition-colors duration-200 ${
                              isActive ? 'bg-[#10b981]' : 'bg-neutral-300'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-full bg-white shadow-xs transform transition-transform duration-200 ${
                                isActive ? 'translate-x-4' : 'translate-x-0'
                              }`}
                            />
                          </span>
                          <span
                            className={`text-xs font-medium whitespace-nowrap ${
                              isActive ? 'text-neutral-800' : 'text-neutral-400'
                            }`}
                          >
                            {isActive ? 'Active' : 'Inactive'}
                          </span>
                        </button>
                      </td>

                      {/* Actions: Edit, View Live, More Options */}
                      <td className="py-4 px-4 align-middle text-right pr-6 whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5 relative">
                          {/* Edit (Pencil) */}
                          <button
                            type="button"
                            onClick={() => onEdit(p)}
                            className="w-7 h-7 flex items-center justify-center text-neutral-500 hover:text-black hover:bg-neutral-100 rounded-md transition-colors cursor-pointer"
                            title="Edit Product"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>

                          {/* View in Storefront (Eye) */}
                          <Link
                            href={`/collection/${p.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-7 h-7 flex items-center justify-center text-neutral-500 hover:text-black hover:bg-neutral-100 rounded-md transition-colors cursor-pointer"
                            title="View in Boutique"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </Link>

                          {/* More Options (...) */}
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() =>
                                setActiveActionMenu(activeActionMenu === p.slug ? null : p.slug)
                              }
                              className="w-7 h-7 flex items-center justify-center text-neutral-500 hover:text-black hover:bg-neutral-100 rounded-md transition-colors cursor-pointer"
                              title="More Options"
                            >
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <circle cx="5" cy="12" r="2" />
                                <circle cx="12" cy="12" r="2" />
                                <circle cx="19" cy="12" r="2" />
                              </svg>
                            </button>

                            {/* Dropdown Menu */}
                            {activeActionMenu === p.slug && (
                              <div className="absolute right-0 mt-1 w-36 bg-white border border-black/10 rounded-md shadow-lg py-1 z-30 font-body text-left animate-fadeIn">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setActiveActionMenu(null);
                                    onDuplicate(p);
                                  }}
                                  className="w-full px-3 py-2 text-xs text-neutral-700 hover:bg-neutral-100 flex items-center gap-2 cursor-pointer"
                                >
                                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                  </svg>
                                  <span>Duplicate</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setActiveActionMenu(null);
                                    onDelete(p);
                                  }}
                                  className="w-full px-3 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2 cursor-pointer"
                                >
                                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                  </svg>
                                  <span>Delete</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

        {/* ════════ 5. PAGINATION FOOTER ════════ */}
        <div className="p-3.5 border-t border-black/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500 bg-[#fafafa]">
          <div>
            Showing{' '}
            <strong className="font-semibold text-neutral-800">
              {filteredProducts.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}
            </strong>{' '}
            to{' '}
            <strong className="font-semibold text-neutral-800">
              {Math.min(currentPage * itemsPerPage, filteredProducts.length)}
            </strong>{' '}
            of{' '}
            <strong className="font-semibold text-neutral-800">
              {filteredProducts.length}
            </strong>{' '}
            products
          </div>

          <div className="flex items-center gap-1.5">
            {/* Previous Page */}
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="w-7 h-7 flex items-center justify-center border border-black/15 rounded-[3px] hover:border-black disabled:opacity-30 disabled:hover:border-black/15 cursor-pointer disabled:cursor-not-allowed bg-white text-xs"
            >
              &lt;
            </button>

            {/* Page Numbers */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => setCurrentPage(pageNum)}
                className={`w-7 h-7 flex items-center justify-center rounded-[3px] text-xs font-medium cursor-pointer transition-colors ${
                  currentPage === pageNum
                    ? 'bg-[#8c6b4b] text-white'
                    : 'border border-black/15 hover:border-black bg-white text-neutral-700'
                }`}
              >
                {pageNum}
              </button>
            ))}

            {/* Next Page */}
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="w-7 h-7 flex items-center justify-center border border-black/15 rounded-[3px] hover:border-black disabled:opacity-30 disabled:hover:border-black/15 cursor-pointer disabled:cursor-not-allowed bg-white text-xs"
            >
              &gt;
            </button>

            {/* Items Per Page */}
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="ml-2 px-2.5 py-1 border border-black/10 focus:border-neutral-300 focus:ring-0 rounded-[3px] text-xs bg-white text-neutral-700 outline-none cursor-pointer"
            >
              <option value={10}>10 / page</option>
              <option value={20}>20 / page</option>
              <option value={50}>50 / page</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
