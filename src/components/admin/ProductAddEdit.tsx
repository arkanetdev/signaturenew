'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Product, PRODUCTS } from '@/data/products';
import { ACCENTS } from '@/data/accents';
import { ProductPreviewModal } from './ProductPreviewModal';

// Popular existing luxury fragrance notes for fast 1-click addition
const POPULAR_TOP_SUGGESTIONS = [
  'Bergamot', 'Italian Mandarin', 'Pink Pepper', 'Cardamom', 'Lemon',
  'Grapefruit', 'Peach', 'Saffron', 'Blackcurrant', 'Lavender',
  'Neroli', 'Mint', 'Ginger', 'Crisp Apple', 'Nutmeg', 'Bitter Orange',
];

const POPULAR_HEART_SUGGESTIONS = [
  'Damask Rose', 'Grasse Jasmine', 'Orange Blossom', 'Iris', 'Lily of the Valley',
  'Patchouli', 'Cashmere Wood', 'Violet', 'Nutmeg', 'Geranium',
  'Ylang Ylang', 'Orchid', 'Magnolia', 'Heliotrope', 'Clove', 'Cardamom',
];

const POPULAR_BASE_SUGGESTIONS = [
  'Royal White Musk', 'Ambergris', 'Bourbon Vanilla', 'Sandalwood',
  'Cedarwood', 'Wild Oud', 'Tonka Bean', 'Arabian Amber', 'Vetiver',
  'Leather', 'Benzoin', 'Labdanum', 'Oakmoss', 'Frankincense', 'Myrrh',
];
import {
  getStoredCategories,
  getStoredProducts,
  addStoredCategory,
  updateStoredCategory,
  deleteStoredCategory,
  CategoryItem,
} from '@/lib/productStorage';
import { CustomSelect } from './CustomSelect';

interface ProductAddEditProps {
  initialProduct?: Product | null;
  onSave: (product: Product) => void;
  onCancel: () => void;
  onAddNew?: () => void;
}

const PRESET_BOTTLES = [
  { label: 'Diamond Flacon', url: '/images/products/diamond-og-bottle.webp' },
  { label: 'Opal Flacon', url: '/images/products/opal-og-bottle.webp' },
  { label: 'Amber Flacon', url: '/images/products/amber-og-bottle.webp' },
  { label: 'Jade Flacon', url: '/images/products/jade-og-bottle.webp' },
  { label: 'Onyx Flacon', url: '/images/products/onyx-og-bottle.webp' },
  { label: 'Sapphire Flacon', url: '/images/products/sapphire-og-bottle.webp' },
  { label: 'Gold 10Yr Flacon', url: '/images/products/gold-bottle.webp' },
  { label: 'Rose Flacon', url: '/images/products/rose-bottle.webp' },
  { label: 'Oud Flacon', url: '/images/products/oud-bottle.webp' },
  { label: 'Musk Flacon', url: '/images/products/musk-bottle.webp' },
  { label: 'Santal Flacon', url: '/images/products/pos-santal-og-bottle.webp' },
  { label: 'Jade Gift Set', url: '/images/products/gift-set-jade.webp' },
  { label: 'Amber Gift Set', url: '/images/products/gift-set-ambre.webp' },
  { label: 'Onyx Duo (Elixir)', url: '/images/products/onyx-duo-transparent.webp' },
  { label: 'Muse Duo (Elixir)', url: '/images/products/muse-duo-transparent.webp' },
  { label: 'Musk Duo (Elixir)', url: '/images/products/musk-duo-transparent.webp' },
  { label: 'Diamond Duo (Elixir)', url: '/images/products/diamond-duo-transparent.webp' },
  { label: 'Jade Duo (Elixir)', url: '/images/products/jade-duo-transparent.webp' },
  { label: 'Ambre Duo (Elixir)', url: '/images/products/ambre-duo-transparent.webp' },
  { label: 'Sapphire Duo (Elixir)', url: '/images/products/sapphire-duo-transparent.webp' },
];

const PRESET_BOXES = [
  { label: 'Diamond Box', url: '/images/products/diamond-box.webp' },
  { label: 'Opal Box', url: '/images/products/opal-box.webp' },
  { label: 'Amber Box', url: '/images/products/amber-box.webp' },
  { label: 'Jade Box', url: '/images/products/jade-box.webp' },
  { label: 'Onyx Box', url: '/images/products/onyx-box.webp' },
  { label: 'Sapphire Box', url: '/images/products/sapphire-box.webp' },
  { label: 'Onyx Duo Box', url: '/images/products/onyx-duo-main.webp' },
  { label: 'Muse Duo Box', url: '/images/products/muse-duo-main.webp' },
  { label: 'Musk Duo Box', url: '/images/products/musk-duo-main.webp' },
  { label: 'Diamond Duo Box', url: '/images/products/diamond-duo-main.webp' },
  { label: 'Jade Duo Box', url: '/images/products/jade-duo-main.webp' },
  { label: 'Ambre Duo Box', url: '/images/products/ambre-duo-main.webp' },
  { label: 'Sapphire Duo Box', url: '/images/products/sapphire-duo-main.webp' },
];


export function ProductAddEdit({ initialProduct, onSave, onCancel, onAddNew }: ProductAddEditProps) {
  const isEditing = Boolean(initialProduct);

  const [formData, setFormData] = useState<Product>(
    initialProduct || {
      slug: '',
      name: '',
      tagline: '',
      subline: '',
      story: '',
      closingLine: '',
      image: '',
      hoverImage: '',
      notes: {
        top: [],
        heart: [],
        base: [],
      },
      allNotes: [],
      accent: ACCENTS.diamond,
      size: '100 ML / 3.4 FL.OZ.',
      personality: '',
      gemstoneHistory: '',
      status: 'Active',
      sku: '',
    }
  );

  const [sku, setSku] = useState(
    initialProduct?.sku ||
      (initialProduct ? `SIL-${initialProduct.slug.toUpperCase().slice(0, 3)}-100` : '')
  );
  const [catalogStatus, setCatalogStatus] = useState<'Active' | 'Inactive'>(
    initialProduct ? initialProduct.status ?? 'Active' : 'Inactive'
  );
  const [category, setCategory] = useState(
    initialProduct?.category ?? getStoredCategories()[0]?.name ?? ''
  );

  // Active image asset tab for gallery upload
  const [activeAssetTab, setActiveAssetTab] = useState<'flacon' | 'box'>('flacon');

  // Note inputs & Quick Add expand state
  const [topNoteInput, setTopNoteInput] = useState('');
  const [heartNoteInput, setHeartNoteInput] = useState('');
  const [baseNoteInput, setBaseNoteInput] = useState('');
  const [showMoreTop, setShowMoreTop] = useState(false);
  const [showMoreHeart, setShowMoreHeart] = useState(false);
  const [showMoreBase, setShowMoreBase] = useState(false);

  // SEO
  const [metaTitle, setMetaTitle] = useState(
    initialProduct
      ? `${initialProduct.name} | Signature by Sillage d'Orient`
      : ''
  );
  const [metaDescription, setMetaDescription] = useState(
    initialProduct?.story
      ? initialProduct.story.slice(0, 155)
      : ''
  );

  // Preview Modal
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  // Auto-generate slug when name changes
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (!isEditing) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/signature\s*/i, '')
        .trim()
        .replace(/[^a-z0-9]+/g, '-');
      setFormData((prev) => ({
        ...prev,
        name: val,
        slug: generatedSlug,
      }));
      setSku(`SIL-${generatedSlug.toUpperCase().slice(0, 3)}-100`);
    } else {
      setFormData((prev) => ({ ...prev, name: val }));
    }
  };

  const [isUploading, setIsUploading] = useState(false);

  // Upload image directly to server backend (/api/upload -> public/uploads/)
  const uploadImageToServer = async (file: File, field: 'image' | 'hoverImage') => {
    try {
      setIsUploading(true);
      const data = new FormData();
      data.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: data,
      });

      if (!res.ok) {
        throw new Error('Server upload failed');
      }

      const result = await res.json();
      if (result.success && result.url) {
        setFormData((prev) => ({
          ...prev,
          [field]: result.url,
        }));
      } else {
        throw new Error(result.error || 'Server upload failed');
      }
    } catch (err: any) {
      console.error('Image upload error:', err);
      alert('Image upload failed: ' + (err.message || 'Please try again.'));
    } finally {
      setIsUploading(false);
    }
  };

  // Image upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'image' | 'hoverImage') => {
    const file = e.target.files?.[0];
    if (file) {
      uploadImageToServer(file, field);
    }
  };

  const handleDrop = (e: React.DragEvent, field: 'image' | 'hoverImage') => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      uploadImageToServer(file, field);
    }
  };

  // Olfactory notes
  const addNote = (type: 'top' | 'heart' | 'base', val: string) => {
    if (!val.trim()) return;
    const trimmed = val.trim();
    setFormData((prev) => {
      const updatedNotes = {
        ...prev.notes,
        [type]: [...prev.notes[type], trimmed],
      };
      const all = Array.from(
        new Set([...updatedNotes.top, ...updatedNotes.heart, ...updatedNotes.base].map((n) => n.toLowerCase()))
      );
      return { ...prev, notes: updatedNotes, allNotes: all };
    });
  };

  const removeNote = (type: 'top' | 'heart' | 'base', idx: number) => {
    setFormData((prev) => {
      const updated = prev.notes[type].filter((_, i) => i !== idx);
      const updatedNotes = { ...prev.notes, [type]: updated };
      const all = Array.from(
        new Set([...updatedNotes.top, ...updatedNotes.heart, ...updatedNotes.base].map((n) => n.toLowerCase()))
      );
      return { ...prev, notes: updatedNotes, allNotes: all };
    });
  };

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showNoChangesModal, setShowNoChangesModal] = useState(false);

  // Check if any field was actually modified compared to initialProduct
  const hasChanges = useMemo(() => {
    if (!initialProduct) return true; // Creating new fragrance always counts as changes

    const initialCat = initialProduct.category || (initialProduct.slug.includes('duo') ? 'Duo Sets' : 'Gemstone Collection');
    const initialSku = initialProduct.sku || `SIL-${initialProduct.slug.toUpperCase().slice(0, 3)}-100`;

    const basicChanged =
      formData.name.trim() !== (initialProduct.name || '').trim() ||
      formData.slug.trim() !== (initialProduct.slug || '').trim() ||
      formData.tagline.trim() !== (initialProduct.tagline || '').trim() ||
      formData.subline.trim() !== (initialProduct.subline || '').trim() ||
      formData.story.trim() !== (initialProduct.story || '').trim() ||
      formData.closingLine.trim() !== (initialProduct.closingLine || '').trim() ||
      formData.image !== (initialProduct.image || '') ||
      formData.hoverImage !== (initialProduct.hoverImage || '') ||
      formData.size !== (initialProduct.size || '') ||
      category !== initialCat ||
      catalogStatus !== (initialProduct.status || 'Active') ||
      sku !== initialSku;

    if (basicChanged) return true;

    const notesChanged =
      JSON.stringify(formData.notes?.top || []) !== JSON.stringify(initialProduct.notes?.top || []) ||
      JSON.stringify(formData.notes?.heart || []) !== JSON.stringify(initialProduct.notes?.heart || []) ||
      JSON.stringify(formData.notes?.base || []) !== JSON.stringify(initialProduct.notes?.base || []);

    return notesChanged;
  }, [formData, initialProduct, category, catalogStatus, sku]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.slug.trim()) {
      alert('Please provide both a Product Name and Slug.');
      return;
    }

    // If editing existing product and no changes were made, don't show the apply warning modal
    if (isEditing && !hasChanges) {
      setShowNoChangesModal(true);
      return;
    }

    setShowConfirmModal(true);
  };

  const confirmAndSave = () => {
    const finalProduct: Product = {
      ...formData,
      category,
      categoryId: availableCategories.find(c => c.name === category)?.id,
      status: catalogStatus,
      sku: sku || `SIL-${formData.slug.toUpperCase().slice(0, 3)}-100`,
    };
    setShowConfirmModal(false);
    if (!finalProduct.categoryId) {
      alert('Choose a valid product category.');
      return;
    }
    const duplicate = getStoredProducts().some(p => p.slug !== initialProduct?.slug &&
      (p.slug === finalProduct.slug || p.sku === finalProduct.sku));
    if (duplicate) {
      alert('Choose a unique product slug and SKU.');
      return;
    }
    onSave(finalProduct);
  };

  const [availableCategories, setAvailableCategories] = useState<CategoryItem[]>([]);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [newCatName, setNewCatName] = useState('');

  useEffect(() => {
    const loadCats = () => setAvailableCategories(getStoredCategories());
    loadCats();
    window.addEventListener('sillage_categories_updated', loadCats);
    return () => window.removeEventListener('sillage_categories_updated', loadCats);
  }, []);

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const trimmed = newCatName.trim();
    const updated = addStoredCategory({
      name: trimmed,
      slug: trimmed.toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
      tagline: '',
      description: '',
      status: 'Active',
    });
    setAvailableCategories(updated);
    setCategory(trimmed);
    setNewCatName('');
  };

  const handleDeleteCategory = (catId: string, catName: string) => {
    if (window.confirm(`Are you sure you want to remove the category "${catName}"?`)) {
      const updated = deleteStoredCategory(catId);
      setAvailableCategories(updated);
      if (category === catName) {
        setCategory(updated[0]?.name || 'Gemstone Collection');
      }
    }
  };

  const handleResetToNew = () => {
    if (onAddNew) {
      onAddNew();
    } else {
      setFormData({
        slug: '',
        name: '',
        tagline: '',
        subline: '',
        story: '',
        closingLine: '',
        image: '',
        hoverImage: '',
        notes: {
          top: [],
          heart: [],
          base: [],
        },
        allNotes: [],
        accent: ACCENTS.diamond,
        size: '100 ML / 3.4 FL.OZ.',
        personality: '',
        gemstoneHistory: '',
        status: 'Active',
        sku: '',
      });
      setSku('');
    }
  };
  return (
    <div className="space-y-6 animate-fadeIn pb-16 font-body">
      {/* 1. TOP ACTION HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div className="flex items-center gap-3">
          <svg
            className="w-8 h-8 sm:w-9 sm:h-9 text-neutral-900 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            {/* Spray Pump / Atomizer Cap */}
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M10.5 2.5h3m-1.5 0v2"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 4.5h6v2.5H9z"
            />
            {/* Rounded Flacon Bottle */}
            <rect
              x="5.5"
              y="7"
              width="13"
              height="14"
              rx="3.5"
              strokeWidth={1.5}
            />
            {/* Center Diamond Emblem */}
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.3}
              d="M12 11.5L14 14L12 16.5L10 14Z"
            />
            <circle cx="12" cy="14" r="0.8" fill="currentColor" stroke="none" />
          </svg>
          <div>
            <h1 className="text-xl sm:text-2xl text-neutral-900 font-medium tracking-tight">
              {isEditing ? `Edit: ${formData.name || 'Product'}` : 'Add New Product'}
            </h1>
            <p className="text-xs text-neutral-400 mt-0.5">
              {isEditing
                ? 'Update luxury fragrance details and boutique assets'
                : 'Create a new luxury fragrance for your collection'}
            </p>
          </div>
        </div>

        {/* Action Buttons: Preview, Save Draft & Add Product */}
        <div className="flex items-center gap-2.5">
          {isEditing && (
            <button
              type="button"
              onClick={handleResetToNew}
              className="px-4 py-2 rounded-full border border-neutral-200 hover:border-black text-neutral-700 text-xs font-medium transition-colors cursor-pointer bg-white"
            >
              + Reset to New
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowPreviewModal(true)}
            className="px-4 py-2 rounded-full border border-neutral-200 hover:border-black text-neutral-700 text-xs font-medium transition-colors cursor-pointer bg-white"
          >
            Preview
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="px-6 py-2 rounded-full bg-neutral-900 hover:bg-black text-white text-xs font-medium transition-all shadow-xs cursor-pointer flex items-center gap-1.5"
          >
            <svg className="w-3.5 h-3.5 text-[#c5a059]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M5 13l4 4L19 7" />
            </svg>
            <span>{isEditing ? 'Save Product' : 'Add Product'}</span>
          </button>
        </div>
      </div>

      {/* 2. MAIN 2-COLUMN MODEL UI LAYOUT */}
      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ════════ LEFT COLUMN (Basic Info, Pyramid Notes, Specifications, SEO) - order-2 on mobile, order-1 on desktop ════════ */}
        <div className="order-2 lg:order-1 lg:col-span-7 space-y-6">
          {/* CARD 1: BASIC INFORMATION */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-black/[0.06] shadow-xs space-y-5">
            <h2 className="text-base font-medium text-neutral-900 tracking-tight border-b border-black/[0.05] pb-3">
              Basic Information
            </h2>

            {/* Product Name */}
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-2">
                Product Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={handleNameChange}
                placeholder="e.g. Signature Diamond"
                className="w-full px-4 py-3 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition-all"
              />
            </div>

            {/* Collection / Category & URL Slug Row */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="w-full sm:w-64 shrink-0">
                <div className="flex items-center justify-between h-[20px] mb-2">
                  <label className="text-xs font-medium text-neutral-700">
                    Collection / Category <span className="text-red-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setNewCatName('');
                      setShowCategoryModal(true);
                    }}
                    className="text-[11px] text-neutral-500 hover:text-black font-medium underline cursor-pointer"
                  >
                    Manage
                  </button>
                </div>
                <CustomSelect
                  value={category}
                  onChange={(val) => setCategory(val)}
                  options={
                    availableCategories.length > 0
                      ? Array.from(new Set(availableCategories.map((c) => c.name))).map((name) => ({
                          value: name,
                          label: name,
                        }))
                      : [
                          { value: 'Gemstone Collection', label: 'Gemstone Collection' },
                          { value: 'Power of Scent', label: 'Power of Scent' },
                          { value: 'Luxury Gift Sets', label: 'Luxury Gift Sets' },
                        ]
                  }
                  placeholder="Select Category..."
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center h-[20px] mb-2">
                  <label className="text-xs font-medium text-neutral-700">
                    URL Slug <span className="text-red-500">*</span>
                  </label>
                </div>
                <div className="flex items-center h-[46px] px-4 bg-neutral-100/75 rounded-xl text-xs font-mono text-neutral-500 focus-within:bg-white focus-within:border-neutral-300 border border-transparent transition-all">
                  <span className="text-neutral-400 select-none shrink-0">/collection/</span>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
                      })
                    }
                    placeholder="diamond"
                    className="flex-1 ml-1 bg-transparent text-black font-semibold outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Poetic Tagline */}
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-2">
                Poetic Tagline <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.tagline}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    tagline: e.target.value,
                    subline: e.target.value,
                  })
                }
                placeholder="e.g. Unparalleled Purity"
                className="w-full px-4 py-3 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm outline-none"
              />
            </div>

            {/* STOREFRONT ACCORDION 1: PRODUCT DESCRIPTION & STORY */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs sm:text-sm font-semibold text-neutral-900 tracking-tight">
                Product Description &amp; Story
              </h3>

              <div className="space-y-4">
                {/* Full Description & Poetic Story */}
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-2">
                    Narrative Story &amp; Description
                  </label>
                  <textarea
                    rows={4}
                    value={formData.story}
                    onChange={(e) => setFormData({ ...formData, story: e.target.value })}
                    placeholder="Diamond Eau de Parfum is a refined blend of floral and woody notes, designed to leave a lasting impression. A fragrance that captures elegance, confidence and timeless beauty..."
                    className="w-full p-4 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm outline-none resize-none leading-relaxed font-body"
                  />
                </div>

                {/* Signature Closing Line */}
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-2">
                    Signature Closing Quote
                  </label>
                  <input
                    type="text"
                    value={formData.closingLine}
                    onChange={(e) => setFormData({ ...formData, closingLine: e.target.value })}
                    placeholder="In Signature Diamond, find eternity. Illuminate your path with brilliant confidence."
                    className="w-full px-4 py-3 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm outline-none"
                  />
                </div>
              </div>
            </div>

            {/* STOREFRONT ACCORDION 2: OLFACTORY EMOTION & QUADRANT */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs sm:text-sm font-semibold text-neutral-900 tracking-tight">
                Olfactory Emotion &amp; Quadrant
              </h3>

              <div className="space-y-4">
                {/* Personality */}
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-2">
                    Personality &amp; Olfactory Emotion
                  </label>
                  <input
                    type="text"
                    value={formData.personality}
                    onChange={(e) => setFormData({ ...formData, personality: e.target.value })}
                    placeholder="e.g. Enigmatic, Luminous &amp; Regal"
                    className="w-full px-4 py-3 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm outline-none"
                  />
                </div>

                {/* Gemstone Lore & Inspiration */}
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-2">
                    Gemstone Lore &amp; Inspiration
                  </label>
                  <textarea
                    rows={3}
                    value={formData.gemstoneHistory}
                    onChange={(e) => setFormData({ ...formData, gemstoneHistory: e.target.value })}
                    placeholder="Historical lore associated with the gem (e.g. Ancient Greeks thought diamonds were pieces of stars fallen from the heavens...)"
                    className="w-full p-4 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm outline-none resize-none leading-relaxed font-body"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2: OLFACTORY PYRAMID & ACCORDS */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-black/[0.06] shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-black/[0.05] pb-3">
              <div>
                <h2 className="text-base font-medium text-neutral-900 tracking-tight">
                  Olfactory Pyramid &amp; Accords
                </h2>
                <p className="text-[11px] text-neutral-400 mt-0.5">
                  Configure top, heart, and base notes. Type and press <strong>Add</strong> or <strong>Enter</strong>.
                </p>
              </div>
              <span className="text-[10px] px-2.5 py-1 bg-neutral-100 text-neutral-600 rounded-md font-mono">
                {formData.notes.top.length + formData.notes.heart.length + formData.notes.base.length} Notes Total
              </span>
            </div>

            {/* 1. TOP NOTES */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-neutral-800 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  Top Notes (Initial First Impression)
                </label>
                <span className="text-[10px] text-neutral-400">{formData.notes.top.length} tags</span>
              </div>
              <div className="flex flex-wrap gap-1.5 p-2.5 bg-neutral-100/60 rounded-xl min-h-[38px] mb-2.5">
                {formData.notes.top.map((note, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-white border border-neutral-200 text-xs text-black rounded-lg shadow-2xs"
                  >
                    <span>{note}</span>
                    <button
                      type="button"
                      onClick={() => removeNote('top', idx)}
                      className="text-neutral-400 hover:text-red-500 cursor-pointer ml-1"
                    >
                      &times;
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={topNoteInput}
                  onChange={(e) => setTopNoteInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addNote('top', topNoteInput);
                      setTopNoteInput('');
                    }
                  }}
                  placeholder="Add a top note (e.g. Italian Mandarin)..."
                  className="flex-1 px-4 py-2 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    addNote('top', topNoteInput);
                    setTopNoteInput('');
                  }}
                  className="px-4 py-2 bg-neutral-900 text-white text-xs font-medium rounded-xl hover:bg-black cursor-pointer"
                >
                  + Add
                </button>
              </div>

              {/* Quick Suggestion Pills */}
              <div className="flex flex-wrap items-center gap-1.5 pt-2">
                <span className="text-[10px] uppercase font-semibold text-neutral-400 tracking-wider mr-1">
                  Quick Add:
                </span>
                {(showMoreTop ? POPULAR_TOP_SUGGESTIONS : POPULAR_TOP_SUGGESTIONS.slice(0, 8)).map((note) => {
                  const isAdded = formData.notes.top.includes(note);
                  return (
                    <button
                      key={note}
                      type="button"
                      disabled={isAdded}
                      onClick={() => addNote('top', note)}
                      className={`px-2.5 py-1 rounded-lg text-xs transition-all cursor-pointer flex items-center gap-1 ${
                        isAdded
                          ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed opacity-50'
                          : 'bg-neutral-100/90 hover:bg-neutral-900 hover:text-white text-neutral-700 shadow-2xs'
                      }`}
                    >
                      <span className="text-[10px]">{isAdded ? '✓' : '+'}</span>
                      <span>{note}</span>
                    </button>
                  );
                })}
                {POPULAR_TOP_SUGGESTIONS.length > 8 && (
                  <button
                    type="button"
                    onClick={() => setShowMoreTop(!showMoreTop)}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium text-neutral-600 hover:text-black bg-neutral-200/80 hover:bg-neutral-300 transition-colors cursor-pointer flex items-center gap-1 shadow-2xs"
                  >
                    <span>{showMoreTop ? '− Less' : `+ More (${POPULAR_TOP_SUGGESTIONS.length - 8})`}</span>
                  </button>
                )}
              </div>
            </div>

            {/* 2. HEART NOTES */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-neutral-800 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-400" />
                  Heart Notes (Core Theme &amp; Floral Body)
                </label>
                <span className="text-[10px] text-neutral-400">{formData.notes.heart.length} tags</span>
              </div>
              <div className="flex flex-wrap gap-1.5 p-2.5 bg-neutral-100/60 rounded-xl min-h-[38px] mb-2.5">
                {formData.notes.heart.map((note, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-white border border-neutral-200 text-xs text-black rounded-lg shadow-2xs"
                  >
                    <span>{note}</span>
                    <button
                      type="button"
                      onClick={() => removeNote('heart', idx)}
                      className="text-neutral-400 hover:text-red-500 cursor-pointer ml-1"
                    >
                      &times;
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={heartNoteInput}
                  onChange={(e) => setHeartNoteInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addNote('heart', heartNoteInput);
                      setHeartNoteInput('');
                    }
                  }}
                  placeholder="Add a heart note (e.g. Grasse Jasmine)..."
                  className="flex-1 px-4 py-2 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    addNote('heart', heartNoteInput);
                    setHeartNoteInput('');
                  }}
                  className="px-4 py-2 bg-neutral-900 text-white text-xs font-medium rounded-xl hover:bg-black cursor-pointer"
                >
                  + Add
                </button>
              </div>

              {/* Quick Suggestion Pills */}
              <div className="flex flex-wrap items-center gap-1.5 pt-2">
                <span className="text-[10px] uppercase font-semibold text-neutral-400 tracking-wider mr-1">
                  Quick Add:
                </span>
                {(showMoreHeart ? POPULAR_HEART_SUGGESTIONS : POPULAR_HEART_SUGGESTIONS.slice(0, 8)).map((note) => {
                  const isAdded = formData.notes.heart.includes(note);
                  return (
                    <button
                      key={note}
                      type="button"
                      disabled={isAdded}
                      onClick={() => addNote('heart', note)}
                      className={`px-2.5 py-1 rounded-lg text-xs transition-all cursor-pointer flex items-center gap-1 ${
                        isAdded
                          ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed opacity-50'
                          : 'bg-neutral-100/90 hover:bg-neutral-900 hover:text-white text-neutral-700 shadow-2xs'
                      }`}
                    >
                      <span className="text-[10px]">{isAdded ? '✓' : '+'}</span>
                      <span>{note}</span>
                    </button>
                  );
                })}
                {POPULAR_HEART_SUGGESTIONS.length > 8 && (
                  <button
                    type="button"
                    onClick={() => setShowMoreHeart(!showMoreHeart)}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium text-neutral-600 hover:text-black bg-neutral-200/80 hover:bg-neutral-300 transition-colors cursor-pointer flex items-center gap-1 shadow-2xs"
                  >
                    <span>{showMoreHeart ? '− Less' : `+ More (${POPULAR_HEART_SUGGESTIONS.length - 8})`}</span>
                  </button>
                )}
              </div>
            </div>

            {/* 3. BASE NOTES */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-neutral-800 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-neutral-900" />
                  Base Notes (Enduring Dry-Down &amp; Sillage)
                </label>
                <span className="text-[10px] text-neutral-400">{formData.notes.base.length} tags</span>
              </div>
              <div className="flex flex-wrap gap-1.5 p-2.5 bg-neutral-100/60 rounded-xl min-h-[38px] mb-2.5">
                {formData.notes.base.map((note, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-white border border-neutral-200 text-xs text-black rounded-lg shadow-2xs"
                  >
                    <span>{note}</span>
                    <button
                      type="button"
                      onClick={() => removeNote('base', idx)}
                      className="text-neutral-400 hover:text-red-500 cursor-pointer ml-1"
                    >
                      &times;
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={baseNoteInput}
                  onChange={(e) => setBaseNoteInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addNote('base', baseNoteInput);
                      setBaseNoteInput('');
                    }
                  }}
                  placeholder="Add a base note (e.g. Royal White Musk)..."
                  className="flex-1 px-4 py-2 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    addNote('base', baseNoteInput);
                    setBaseNoteInput('');
                  }}
                  className="px-4 py-2 bg-neutral-900 text-white text-xs font-medium rounded-xl hover:bg-black cursor-pointer"
                >
                  + Add
                </button>
              </div>

              {/* Quick Suggestion Pills */}
              <div className="flex flex-wrap items-center gap-1.5 pt-2">
                <span className="text-[10px] uppercase font-semibold text-neutral-400 tracking-wider mr-1">
                  Quick Add:
                </span>
                {(showMoreBase ? POPULAR_BASE_SUGGESTIONS : POPULAR_BASE_SUGGESTIONS.slice(0, 8)).map((note) => {
                  const isAdded = formData.notes.base.includes(note);
                  return (
                    <button
                      key={note}
                      type="button"
                      disabled={isAdded}
                      onClick={() => addNote('base', note)}
                      className={`px-2.5 py-1 rounded-lg text-xs transition-all cursor-pointer flex items-center gap-1 ${
                        isAdded
                          ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed opacity-50'
                          : 'bg-neutral-100/90 hover:bg-neutral-900 hover:text-white text-neutral-700 shadow-2xs'
                      }`}
                    >
                      <span className="text-[10px]">{isAdded ? '✓' : '+'}</span>
                      <span>{note}</span>
                    </button>
                  );
                })}
                {POPULAR_BASE_SUGGESTIONS.length > 8 && (
                  <button
                    type="button"
                    onClick={() => setShowMoreBase(!showMoreBase)}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium text-neutral-600 hover:text-black bg-neutral-200/80 hover:bg-neutral-300 transition-colors cursor-pointer flex items-center gap-1 shadow-2xs"
                  >
                    <span>{showMoreBase ? '− Less' : `+ More (${POPULAR_BASE_SUGGESTIONS.length - 8})`}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* CARD 3: SPECIFICATIONS & STATUS */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-black/[0.06] shadow-xs space-y-5">
            <h2 className="text-base font-medium text-neutral-900 tracking-tight border-b border-black/[0.05] pb-3">
              Specifications &amp; Status
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-2">
                  Volume / Size
                </label>
                <input
                  type="text"
                  value={formData.size}
                  onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                  placeholder="100 ML / 3.4 FL.OZ."
                  className="w-full px-4 py-3 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-2">
                  SKU Code
                </label>
                <input
                  type="text"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="SIL-DIA-100"
                  className="w-full px-4 py-3 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm font-mono uppercase outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-2">
                  Catalog Status
                </label>
                <CustomSelect
                  value={catalogStatus}
                  onChange={(val) => setCatalogStatus(val as 'Active' | 'Inactive')}
                  options={[
                    { value: 'Active', label: '● Active in Boutique' },
                    { value: 'Inactive', label: '○ Inactive / Unlisted' },
                  ]}
                />
              </div>
            </div>
          </div>

          {/* CARD 4: SEO SETTINGS */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-black/[0.06] shadow-xs space-y-4">
            <h2 className="text-base font-medium text-neutral-900 tracking-tight border-b border-black/[0.05] pb-3">
              SEO Settings
            </h2>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-neutral-700">Meta Title</label>
                <span className="text-[10px] text-neutral-400 font-mono">{metaTitle.length}/60</span>
              </div>
              <input
                type="text"
                maxLength={60}
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder="Signature Diamond | Luxury Gemstone Perfume"
                className="w-full px-4 py-3 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-neutral-700">Meta Description</label>
                <span className="text-[10px] text-neutral-400 font-mono">{metaDescription.length}/160</span>
              </div>
              <textarea
                rows={3}
                maxLength={160}
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                placeholder="Experience the regal elegance of Signature by Sillage d'Orient fine fragrances."
                className="w-full p-4 bg-neutral-100/75 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm outline-none resize-none leading-relaxed"
              />
            </div>
          </div>
        </div>

        {/* ════════ RIGHT COLUMN (Upload Img - order-1 on mobile, order-2 sticky on desktop) ════════ */}
        <div className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-2 self-start space-y-6">
          {/* CARD 3: UPLOAD IMG (Matches template model) */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-black/[0.06] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-medium text-neutral-900 tracking-tight">
                Upload Img
              </h2>
              <span className="text-[11px] font-medium text-neutral-400">
                {activeAssetTab === 'flacon' ? 'Flacon Bottle' : 'Packaging Coffret'}
              </span>
            </div>

            {/* Main Large Hero Image Container */}
            <div className="relative rounded-2xl bg-[#f4f4f5] border border-neutral-200/50 h-72 flex items-center justify-center p-4 overflow-hidden group">
              {activeAssetTab === 'flacon' ? (
                formData.image ? (
                  <div className="w-full h-full relative flex items-center justify-center">
                    <img
                      src={formData.image}
                      alt="Flacon Bottle"
                      className="max-h-full max-w-full object-contain drop-shadow-sm transition-transform duration-200 group-hover:scale-105"
                    />
                    {/* Top-left Badge */}
                    <span className="absolute top-2 left-2 px-2.5 py-1 rounded-md bg-neutral-900/80 backdrop-blur-xs text-[10px] uppercase font-mono tracking-wider text-white font-medium">
                      Primary Flacon
                    </span>
                    {/* Top-right Actions */}
                    <div className="absolute top-2 right-2 flex items-center gap-1.5">
                      <label
                        className="p-1.5 bg-white/90 hover:bg-white text-neutral-700 hover:text-black rounded-lg shadow-2xs cursor-pointer transition-colors"
                        title="Change bottle image"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.8}
                            d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                          />
                        </svg>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, 'image')}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, image: '' })}
                        className="p-1.5 bg-white/90 hover:bg-white text-neutral-400 hover:text-red-500 rounded-lg shadow-2xs transition-colors cursor-pointer"
                        title="Remove image"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.8}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                    {/* Uploading Overlay */}
                    {isUploading && (
                      <div className="absolute inset-0 bg-white/85 backdrop-blur-xs flex flex-col items-center justify-center z-20 rounded-xl transition-opacity">
                        <div className="w-8 h-8 rounded-full border-2 border-neutral-300 border-t-neutral-900 animate-spin mb-2" />
                        <span className="text-xs font-semibold text-neutral-800">Uploading new flacon image...</span>
                        <span className="text-[11px] text-neutral-500 mt-0.5">Please wait</span>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Empty Upload Zone for Flacon */
                  <label
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => handleDrop(e, 'image')}
                    className="w-full h-full border-2 border-dashed border-neutral-300 hover:border-neutral-500 rounded-xl flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-colors"
                  >
                    {isUploading ? (
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-8 h-8 rounded-full border-2 border-neutral-300 border-t-neutral-900 animate-spin mb-2" />
                        <span className="text-xs font-medium text-neutral-700">Uploading to server...</span>
                      </div>
                    ) : (
                      <>
                        <div className="w-12 h-12 rounded-full bg-neutral-200/60 flex items-center justify-center text-neutral-600 mb-3">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <span className="text-xs font-semibold text-neutral-800 block">
                          Upload Flacon Bottle
                        </span>
                        <span className="text-[11px] text-neutral-400 mt-1 block">
                          Click to browse gallery/files or drag &amp; drop
                        </span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      disabled={isUploading}
                      onChange={(e) => handleFileUpload(e, 'image')}
                      className="hidden"
                    />
                  </label>
                )
              ) : formData.hoverImage ? (
                <div className="w-full h-full relative flex items-center justify-center">
                  <img
                    src={formData.hoverImage}
                    alt="Packaging Coffret"
                    className="max-h-full max-w-full object-contain drop-shadow-sm transition-transform duration-200 group-hover:scale-105"
                  />
                  {/* Top-left Badge */}
                  <span className="absolute top-2 left-2 px-2.5 py-1 rounded-md bg-neutral-900/80 backdrop-blur-xs text-[10px] uppercase font-mono tracking-wider text-white font-medium">
                    Packaging Coffret
                  </span>
                  {/* Top-right Actions */}
                  <div className="absolute top-2 right-2 flex items-center gap-1.5">
                    <label
                      className="p-1.5 bg-white/90 hover:bg-white text-neutral-700 hover:text-black rounded-lg shadow-2xs cursor-pointer transition-colors"
                      title="Change box image"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.8}
                          d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                        />
                      </svg>
                      <input
                        type="file"
                        accept="image/*"
                        disabled={isUploading}
                        onChange={(e) => handleFileUpload(e, 'hoverImage')}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, hoverImage: '' })}
                      className="p-1.5 bg-white/90 hover:bg-white text-neutral-400 hover:text-red-500 rounded-lg shadow-2xs transition-colors cursor-pointer"
                      title="Remove image"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.8}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                  {/* Uploading Overlay */}
                  {isUploading && (
                    <div className="absolute inset-0 bg-white/85 backdrop-blur-xs flex flex-col items-center justify-center z-20 rounded-xl transition-opacity">
                      <div className="w-8 h-8 rounded-full border-2 border-neutral-300 border-t-neutral-900 animate-spin mb-2" />
                      <span className="text-xs font-semibold text-neutral-800">Uploading new packaging image...</span>
                      <span className="text-[11px] text-neutral-500 mt-0.5">Please wait</span>
                    </div>
                  )}
                </div>
              ) : (
                /* Empty Upload Zone for Box */
                <label
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => handleDrop(e, 'hoverImage')}
                  className="w-full h-full border-2 border-dashed border-neutral-300 hover:border-neutral-500 rounded-xl flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-colors"
                >
                  {isUploading ? (
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-8 h-8 rounded-full border-2 border-neutral-300 border-t-neutral-900 animate-spin mb-2" />
                      <span className="text-xs font-medium text-neutral-700">Uploading to server...</span>
                    </div>
                  ) : (
                    <>
                      <div className="w-12 h-12 rounded-full bg-neutral-200/60 flex items-center justify-center text-neutral-600 mb-3">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                          />
                        </svg>
                      </div>
                      <span className="text-xs font-semibold text-neutral-800 block">
                        Upload Packaging Coffret / Box
                      </span>
                      <span className="text-[11px] text-neutral-400 mt-1 block">
                        Click to browse gallery/files or drag &amp; drop
                      </span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    disabled={isUploading}
                    onChange={(e) => handleFileUpload(e, 'hoverImage')}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Gallery Thumbnail Row (Exact match to reference model) */}
            <div className="flex items-center gap-3 pt-1">
              {/* Thumbnail 1: Primary Flacon */}
              <button
                type="button"
                onClick={() => setActiveAssetTab('flacon')}
                className={`w-16 h-16 rounded-xl bg-[#f4f4f5] flex items-center justify-center relative overflow-hidden transition-all cursor-pointer ${
                  activeAssetTab === 'flacon'
                    ? 'ring-2 ring-neutral-900 shadow-xs'
                    : 'border border-black/10 hover:border-black/30 opacity-70 hover:opacity-100'
                }`}
              >
                {formData.image ? (
                  <img src={formData.image} alt="Bottle" className="w-full h-full object-contain p-1.5" />
                ) : (
                  <span className="text-[10px] text-neutral-400 font-medium">Bottle</span>
                )}
              </button>

              {/* Thumbnail 2: Hover Box */}
              <button
                type="button"
                onClick={() => setActiveAssetTab('box')}
                className={`w-16 h-16 rounded-xl bg-[#f4f4f5] flex items-center justify-center relative overflow-hidden transition-all cursor-pointer ${
                  activeAssetTab === 'box'
                    ? 'ring-2 ring-neutral-900 shadow-xs'
                    : 'border border-black/10 hover:border-black/30 opacity-70 hover:opacity-100'
                }`}
              >
                {formData.hoverImage ? (
                  <img src={formData.hoverImage} alt="Box" className="w-full h-full object-contain p-1.5" />
                ) : (
                  <span className="text-[10px] text-neutral-400 font-medium">Box</span>
                )}
              </button>

              {/* Thumbnail 3: Add / Upload New Tile with "+" */}
              <label
                className="w-16 h-16 rounded-xl border-2 border-dashed border-neutral-300 hover:border-black flex items-center justify-center text-neutral-400 hover:text-black cursor-pointer bg-neutral-50 hover:bg-neutral-100 transition-all"
                title="Upload image for selected asset"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, activeAssetTab === 'flacon' ? 'image' : 'hoverImage')}
                  className="hidden"
                />
              </label>
            </div>

            {/* Quick Presets Dropdown */}
            <div className="pt-2 text-xs flex gap-2">
              <div className="flex-1 min-w-0">
                <CustomSelect
                  value={PRESET_BOTTLES.some((b) => b.url === formData.image) ? formData.image : ''}
                  onChange={(val) => val && setFormData({ ...formData, image: val })}
                  options={[
                    { value: '', label: 'Choose Bottle from Library...' },
                    ...PRESET_BOTTLES.map((b) => ({ value: b.url, label: b.label })),
                  ]}
                  placeholder="Choose Bottle from Library..."
                />
              </div>

              <div className="flex-1 min-w-0">
                <CustomSelect
                  value={(PRESET_BOXES.some((b) => b.url === formData.hoverImage) ? formData.hoverImage : '') || ''}
                  onChange={(val) => val && setFormData({ ...formData, hoverImage: val })}
                  options={[
                    { value: '', label: 'Choose Box from Library...' },
                    ...PRESET_BOXES.map((b) => ({ value: b.url, label: b.label })),
                  ]}
                  placeholder="Choose Box from Library..."
                />
              </div>
            </div>
          </div>
        </div>
      </form>
      {/* 3. LIVE STOREFRONT SIMULATION PREVIEW MODAL */}
      <ProductPreviewModal
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        formData={formData}
        sku={sku}
        catalogStatus={catalogStatus}
        category={category}
      />

      {/* Sleek Minimalist Category Modal inside ProductAddEdit */}
      {showCategoryModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl border border-black/10 font-body flex flex-col p-5 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-neutral-900 tracking-tight">
                  Categories
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 font-medium">
                  {availableCategories.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowCategoryModal(false);
                  setNewCatName('');
                }}
                className="w-7 h-7 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-black flex items-center justify-center transition-colors cursor-pointer text-base leading-none"
                title="Close"
              >
                &times;
              </button>
            </div>

            {/* Quick Add Form */}
            <form onSubmit={handleCreateCategory} className="flex items-center gap-2">
              <input
                type="text"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="New category name..."
                className="flex-1 px-3.5 py-2 bg-neutral-100 focus:bg-white border border-transparent focus:border-neutral-300 rounded-xl text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition-all"
              />
              <button
                type="submit"
                disabled={!newCatName.trim()}
                className="px-4 py-2 bg-black hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-medium rounded-xl transition-colors shrink-0 cursor-pointer"
              >
                + Add
              </button>
            </form>

            {/* List of categories */}
            <div className="max-h-64 overflow-y-auto divide-y divide-neutral-100 pr-1 luxury-scrollbar">
              {availableCategories.map((cat, idx) => (
                <div
                  key={`${cat.id}-${cat.name}-${idx}`}
                  className="flex items-center justify-between py-2.5 px-2 hover:bg-neutral-50 rounded-lg transition-colors group"
                >
                  <span className="text-xs sm:text-sm font-medium text-neutral-800 truncate pr-2">
                    {cat.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat.id, cat.name)}
                    className="text-neutral-300 group-hover:text-neutral-400 hover:!text-rose-600 p-1 transition-colors cursor-pointer"
                    title={`Delete ${cat.name}`}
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

      {/* 4. MINIMAL "NO CHANGES DETECTED" MODAL */}
      {showNoChangesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 sm:p-7 max-w-sm w-full shadow-2xl border border-black/10 text-center space-y-4 animate-scaleUp">
            {/* Minimal Info Icon */}
            <div className="w-12 h-12 rounded-full bg-neutral-100 text-neutral-500 mx-auto flex items-center justify-center shadow-2xs">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>

            <div>
              <h3 className="font-display text-base sm:text-lg font-semibold text-neutral-900 tracking-tight">
                No Changes Detected
              </h3>
              <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
                No changes were made to <strong>&ldquo;{formData.name}&rdquo;</strong>. The fragrance details are already up to date.
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowNoChangesModal(false)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-neutral-200 text-neutral-700 hover:bg-neutral-50 text-xs font-medium transition-colors cursor-pointer"
              >
                Keep Editing
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowNoChangesModal(false);
                  onCancel();
                }}
                className="flex-1 py-2.5 px-4 rounded-xl bg-neutral-900 hover:bg-black text-white text-xs font-medium transition-all shadow-xs cursor-pointer"
              >
                Back to Catalog
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. MINIMAL CONFIRMATION MODAL ("Want to apply this change?") - ONLY SHOWN WHEN CHANGES EXIST */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 sm:p-7 max-w-sm w-full shadow-2xl border border-black/10 text-center space-y-4 animate-scaleUp">
            {/* Minimal Brand Accent Icon */}
            <div className="w-12 h-12 rounded-full bg-[#fbf5ed] text-[#b8864a] mx-auto flex items-center justify-center shadow-2xs">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <div>
              <h3 className="font-display text-base sm:text-lg font-semibold text-neutral-900 tracking-tight">
                {isEditing ? 'Apply This Change?' : 'Add This Fragrance?'}
              </h3>
              <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
                {isEditing ? (
                  <>
                    Do you want to apply this change to <strong>&ldquo;{formData.name || 'this product'}&rdquo;</strong> in your collection?
                  </>
                ) : (
                  <>
                    Do you want to add <strong>&ldquo;{formData.name || 'this product'}&rdquo;</strong> to your catalog?
                  </>
                )}
              </p>
            </div>

            {/* Actions */}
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
                className="flex-1 py-2.5 px-4 rounded-xl bg-neutral-900 hover:bg-black text-white text-xs font-medium transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>{isEditing ? 'Apply Changes' : 'Confirm & Add'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
