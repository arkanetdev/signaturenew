'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Product } from '@/data/products';
import { ACCENTS } from '@/data/accents';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Product) => void;
  initialProduct?: Product | null;
}

const PRESET_ACCENTS: { label: string; key: keyof typeof ACCENTS; color: string }[] = [
  { label: 'Opal', key: 'opal', color: ACCENTS.opal },
  { label: 'Amber', key: 'amber', color: ACCENTS.amber },
  { label: 'Jade', key: 'jade', color: ACCENTS.jade },
  { label: 'Diamond', key: 'diamond', color: ACCENTS.diamond },
  { label: 'Onyx', key: 'onyx', color: ACCENTS.onyx },
  { label: 'Sapphire', key: 'sapphire', color: ACCENTS.sapphire },
  { label: 'Gold (10Yr)', key: 'gold', color: ACCENTS.gold },
  { label: 'Rose', key: 'rose', color: ACCENTS.rose },
  { label: 'Oud', key: 'oud', color: ACCENTS.oud },
  { label: 'Musk', key: 'musk', color: ACCENTS.musk },
  { label: 'Santal', key: 'santal', color: ACCENTS.santal },
  { label: 'Aura', key: 'aura', color: ACCENTS.aura },
  { label: 'Charm', key: 'charm', color: ACCENTS.charm },
  { label: 'Muse', key: 'muse', color: ACCENTS.muse },
  { label: 'Paradiso', key: 'paradiso', color: ACCENTS.paradiso },
];

const PRESET_IMAGES = [
  { label: 'Opal Bottle', url: '/images/products/opal-og-bottle.webp' },
  { label: 'Amber Bottle', url: '/images/products/amber-og-bottle.webp' },
  { label: 'Jade Bottle', url: '/images/products/jade-og-bottle.webp' },
  { label: 'Diamond Bottle', url: '/images/products/diamond-og-bottle.webp' },
  { label: 'Onyx Bottle', url: '/images/products/onyx-og-bottle.webp' },
  { label: 'Sapphire Bottle', url: '/images/products/sapphire-og-bottle.webp' },
  { label: 'Gold Bottle', url: '/images/products/gold-bottle.webp' },
  { label: 'Rose Bottle', url: '/images/products/rose-bottle.webp' },
  { label: 'Oud Bottle', url: '/images/products/oud-bottle.webp' },
  { label: 'Musk Bottle', url: '/images/products/musk-bottle.webp' },
  { label: 'Santal Bottle', url: '/images/products/pos-santal-og-bottle.webp' },
  { label: 'Opal Box', url: '/images/products/opal-box.webp' },
  { label: 'Amber Box', url: '/images/products/amber-box.webp' },
  { label: 'Jade Box', url: '/images/products/jade-box.webp' },
  { label: 'Diamond Box', url: '/images/products/diamond-box.webp' },
  { label: 'Onyx Box', url: '/images/products/onyx-box.webp' },
  { label: 'Sapphire Box', url: '/images/products/sapphire-box.webp' },
];

export function ProductFormModal({ isOpen, onClose, onSave, initialProduct }: ProductFormModalProps) {
  const isEditing = Boolean(initialProduct);

  const [activeTab, setActiveTab] = useState<'essentials' | 'pyramid' | 'story' | 'preview'>('essentials');
  const [uploadingField, setUploadingField] = useState<'image' | 'hoverImage' | null>(null);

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
    }
  );

  // Separate tag input states for olfactory pyramid
  const [topNoteInput, setTopNoteInput] = useState('');
  const [heartNoteInput, setHeartNoteInput] = useState('');
  const [baseNoteInput, setBaseNoteInput] = useState('');

  if (!isOpen) return null;

  // Auto-slug generation on name change (if not editing)
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    const autoSlug = name
      .toLowerCase()
      .replace(/^signature\s+/i, '')
      .trim()
      .replace(/[^a-z0-9]+/g, '-');
    setFormData((prev) => ({
      ...prev,
      name,
      slug: isEditing ? prev.slug : autoSlug,
    }));
  };

  // Image upload handler via server /api/upload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: 'image' | 'hoverImage') => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadingField(field);
      try {
        const data = new FormData();
        data.append('file', file);
        const res = await fetch('/api/upload', {
          method: 'POST',
          body: data,
        });
        if (res.ok) {
          const result = await res.json();
          if (result.success && result.url) {
            setFormData((prev) => ({ ...prev, [field]: result.url }));
            setUploadingField(null);
            return;
          }
        }
      } catch (err) {
        console.warn('Server upload failed, falling back to local preview:', err);
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          [field]: reader.result as string,
        }));
        setUploadingField(null);
      };
      reader.onerror = () => {
        setUploadingField(null);
      };
      reader.readAsDataURL(file);
    }
  };

  // Notes operations
  const addNote = (type: 'top' | 'heart' | 'base', value: string) => {
    if (!value.trim()) return;
    const val = value.trim();
    setFormData((prev) => {
      const updatedNotes = {
        ...prev.notes,
        [type]: [...prev.notes[type], val],
      };
      const all = Array.from(
        new Set([...updatedNotes.top, ...updatedNotes.heart, ...updatedNotes.base].map((n) => n.toLowerCase()))
      );
      return { ...prev, notes: updatedNotes, allNotes: all };
    });
  };

  const removeNote = (type: 'top' | 'heart' | 'base', index: number) => {
    setFormData((prev) => {
      const updated = prev.notes[type].filter((_, i) => i !== index);
      const updatedNotes = { ...prev.notes, [type]: updated };
      const all = Array.from(
        new Set([...updatedNotes.top, ...updatedNotes.heart, ...updatedNotes.base].map((n) => n.toLowerCase()))
      );
      return { ...prev, notes: updatedNotes, allNotes: all };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.slug.trim()) {
      alert('Please provide both a Fragrance Name and Slug.');
      return;
    }
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="bg-[#ffffff] text-[#000000] w-full max-w-4xl max-h-[92vh] flex flex-col rounded-[4px] shadow-2xl border border-black/10 overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-black/10 flex items-center justify-between shrink-0 bg-[#fbfbfb]">
          <div>
            <span className="text-[10px] tracking-[0.26em] uppercase text-[#888888] font-display font-medium">
              CMS Studio &bull; Product Editor
            </span>
            <h2 className="font-display text-xl sm:text-2xl text-[#000000] uppercase font-normal tracking-wide mt-0.5">
              {isEditing ? `Edit: ${formData.name}` : 'Upload New Fragrance'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-black transition-colors rounded-full hover:bg-neutral-100 cursor-pointer"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal Tabs Navigation */}
        <div className="px-6 pt-3 border-b border-black/10 flex gap-6 overflow-x-auto text-xs font-display tracking-widest uppercase shrink-0 bg-white">
          {[
            { key: 'essentials', label: '1. Essentials & Visuals' },
            { key: 'pyramid', label: '2. Olfactory Pyramid' },
            { key: 'story', label: '3. Story & Lore' },
            { key: 'preview', label: '4. Live Storefront Preview' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`pb-3.5 pt-1 border-b-2 font-medium transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === tab.key
                  ? 'border-black text-black font-semibold'
                  : 'border-transparent text-[#888888] hover:text-black'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Body / Scrollable Content */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB 1: ESSENTIALS */}
          {activeTab === 'essentials' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Fragrance Name */}
                <div>
                  <label className="block text-xs font-display tracking-widest uppercase font-medium text-[#222222] mb-1.5">
                    Fragrance Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleNameChange}
                    placeholder="e.g. Signature Sapphire"
                    className="w-full px-3.5 py-2.5 border border-black/15 focus:border-black rounded-[2px] text-sm outline-none transition-colors"
                  />
                </div>

                {/* Slug */}
                <div>
                  <label className="block text-xs font-display tracking-widest uppercase font-medium text-[#222222] mb-1.5">
                    URL Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().trim() })}
                    placeholder="e.g. sapphire"
                    className="w-full px-3.5 py-2.5 border border-black/15 focus:border-black rounded-[2px] text-sm outline-none transition-colors bg-[#fbfbfb]"
                  />
                </div>

                {/* Tagline */}
                <div>
                  <label className="block text-xs font-display tracking-widest uppercase font-medium text-[#222222] mb-1.5">
                    Brand Tagline
                  </label>
                  <input
                    type="text"
                    value={formData.tagline}
                    onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                    placeholder="e.g. Celestial Majesty"
                    className="w-full px-3.5 py-2.5 border border-black/15 focus:border-black rounded-[2px] text-sm outline-none transition-colors"
                  />
                </div>

                {/* Subline */}
                <div>
                  <label className="block text-xs font-display tracking-widest uppercase font-medium text-[#222222] mb-1.5">
                    Descriptive Subline
                  </label>
                  <input
                    type="text"
                    value={formData.subline}
                    onChange={(e) => setFormData({ ...formData, subline: e.target.value })}
                    placeholder="e.g. Noble woods crowned by royal incense"
                    className="w-full px-3.5 py-2.5 border border-black/15 focus:border-black rounded-[2px] text-sm outline-none transition-colors"
                  />
                </div>

                {/* Size */}
                <div>
                  <label className="block text-xs font-display tracking-widest uppercase font-medium text-[#222222] mb-1.5">
                    Flacon Size / Volume
                  </label>
                  <input
                    type="text"
                    value={formData.size}
                    onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                    placeholder="100 ML / 3.4 FL.OZ."
                    className="w-full px-3.5 py-2.5 border border-black/15 focus:border-black rounded-[2px] text-sm outline-none transition-colors"
                  />
                </div>

                {/* Personality */}
                <div>
                  <label className="block text-xs font-display tracking-widest uppercase font-medium text-[#222222] mb-1.5">
                    Fragrance Personality
                  </label>
                  <input
                    type="text"
                    value={formData.personality}
                    onChange={(e) => setFormData({ ...formData, personality: e.target.value })}
                    placeholder="e.g. Bold, Mysterious & Regal"
                    className="w-full px-3.5 py-2.5 border border-black/15 focus:border-black rounded-[2px] text-sm outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Accent Color Selection */}
              <div>
                <label className="block text-xs font-display tracking-widest uppercase font-medium text-[#222222] mb-2">
                  Gemstone Accent Color ({formData.accent})
                </label>
                <div className="flex flex-wrap gap-2.5 items-center">
                  {PRESET_ACCENTS.map((preset) => (
                    <button
                      key={preset.key}
                      type="button"
                      onClick={() => setFormData({ ...formData, accent: preset.color })}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] border text-xs transition-all cursor-pointer ${
                        formData.accent.toLowerCase() === preset.color.toLowerCase()
                          ? 'border-black bg-black text-white font-medium'
                          : 'border-black/15 bg-white text-[#444444] hover:border-black'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                        style={{ backgroundColor: preset.color }}
                      />
                      <span>{preset.label}</span>
                    </button>
                  ))}

                  {/* Custom Color Input */}
                  <div className="flex items-center gap-2 ml-2">
                    <input
                      type="color"
                      value={formData.accent}
                      onChange={(e) => setFormData({ ...formData, accent: e.target.value })}
                      className="w-8 h-8 rounded border border-black/20 cursor-pointer"
                      title="Choose Custom Color"
                    />
                    <span className="text-xs text-neutral-500 font-mono">{formData.accent}</span>
                  </div>
                </div>
              </div>

              {/* Visual Images */}
              <div className="pt-4 border-t border-black/10">
                <h3 className="text-xs font-display tracking-widest uppercase font-semibold text-[#000000] mb-4">
                  Visual Assets & Product Photography
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Bottle Image */}
                  <div className="p-4 bg-[#fafafa] border border-black/10 rounded-[3px]">
                    <span className="text-xs font-display tracking-widest uppercase font-medium block mb-2">
                      Main Flacon Bottle Image
                    </span>
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-16 h-20 bg-white border border-black/10 rounded relative flex items-center justify-center overflow-hidden shrink-0">
                        {uploadingField === 'image' ? (
                          <div className="flex flex-col items-center justify-center">
                            <div className="w-5 h-5 rounded-full border border-neutral-300 border-t-neutral-900 animate-spin" />
                          </div>
                        ) : formData.image ? (
                          <Image src={formData.image} alt="Bottle preview" fill className="object-contain p-1" />
                        ) : (
                          <span className="text-[10px] text-neutral-400">No Image</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <input
                          type="text"
                          value={formData.image}
                          onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                          placeholder="/images/products/diamond-og-bottle.webp"
                          className="w-full px-3 py-1.5 text-xs border border-black/15 rounded bg-white font-mono mb-2"
                        />
                        <label className={`inline-flex items-center gap-1.5 text-[11px] font-display uppercase tracking-wider ${uploadingField === 'image' ? 'text-neutral-400 cursor-not-allowed' : 'text-black font-medium hover:underline cursor-pointer'}`}>
                          {uploadingField === 'image' ? (
                            <>
                              <span className="w-3 h-3 rounded-full border border-neutral-400 border-t-neutral-900 animate-spin" />
                              <span>Uploading to server...</span>
                            </>
                          ) : (
                            <>
                              <span>Upload Local Image</span>
                              <input
                                type="file"
                                accept="image/*"
                                disabled={Boolean(uploadingField)}
                                onChange={(e) => handleFileUpload(e, 'image')}
                                className="hidden"
                              />
                            </>
                          )}
                        </label>
                      </div>
                    </div>

                    {/* Quick Preset Selector */}
                    <div className="text-[10px] text-neutral-500">
                      <span>Quick Select: </span>
                      <select
                        onChange={(e) => e.target.value && setFormData({ ...formData, image: e.target.value })}
                        className="text-xs bg-white border border-black/15 rounded px-2 py-1 cursor-pointer"
                        defaultValue=""
                      >
                        <option value="" disabled>Choose from catalog...</option>
                        {PRESET_IMAGES.filter((p) => p.label.includes('Bottle')).map((img) => (
                          <option key={img.url} value={img.url}>
                            {img.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Hover Box Image */}
                  <div className="p-4 bg-[#fafafa] border border-black/10 rounded-[3px]">
                    <span className="text-xs font-display tracking-widest uppercase font-medium block mb-2">
                      Hover / Packaging Box Image
                    </span>
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-16 h-20 bg-white border border-black/10 rounded relative flex items-center justify-center overflow-hidden shrink-0">
                        {uploadingField === 'hoverImage' ? (
                          <div className="flex flex-col items-center justify-center">
                            <div className="w-5 h-5 rounded-full border border-neutral-300 border-t-neutral-900 animate-spin" />
                          </div>
                        ) : formData.hoverImage ? (
                          <Image src={formData.hoverImage} alt="Box preview" fill className="object-contain p-1" />
                        ) : (
                          <span className="text-[10px] text-neutral-400">No Image</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <input
                          type="text"
                          value={formData.hoverImage || ''}
                          onChange={(e) => setFormData({ ...formData, hoverImage: e.target.value })}
                          placeholder="/images/products/diamond-box.webp"
                          className="w-full px-3 py-1.5 text-xs border border-black/15 rounded bg-white font-mono mb-2"
                        />
                        <label className={`inline-flex items-center gap-1.5 text-[11px] font-display uppercase tracking-wider ${uploadingField === 'hoverImage' ? 'text-neutral-400 cursor-not-allowed' : 'text-black font-medium hover:underline cursor-pointer'}`}>
                          {uploadingField === 'hoverImage' ? (
                            <>
                              <span className="w-3 h-3 rounded-full border border-neutral-400 border-t-neutral-900 animate-spin" />
                              <span>Uploading to server...</span>
                            </>
                          ) : (
                            <>
                              <span>Upload Local Image</span>
                              <input
                                type="file"
                                accept="image/*"
                                disabled={Boolean(uploadingField)}
                                onChange={(e) => handleFileUpload(e, 'hoverImage')}
                                className="hidden"
                              />
                            </>
                          )}
                        </label>
                      </div>
                    </div>

                    {/* Quick Preset Selector */}
                    <div className="text-[10px] text-neutral-500">
                      <span>Quick Select: </span>
                      <select
                        onChange={(e) => e.target.value && setFormData({ ...formData, hoverImage: e.target.value })}
                        className="text-xs bg-white border border-black/15 rounded px-2 py-1 cursor-pointer"
                        defaultValue=""
                      >
                        <option value="" disabled>Choose from catalog...</option>
                        {PRESET_IMAGES.filter((p) => p.label.includes('Box')).map((img) => (
                          <option key={img.url} value={img.url}>
                            {img.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: OLFACTORY PYRAMID */}
          {activeTab === 'pyramid' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-4 bg-neutral-50 border border-black/10 rounded text-xs text-neutral-600 leading-relaxed font-body">
                The Olfactory Pyramid dictates how fragrance accords unfurl across top, heart, and base tiers on skin. Enter note names and press <strong>Add</strong> or hit <strong>Enter</strong>.
              </div>

              {/* 1. TOP NOTES */}
              <div className="p-4 border border-black/10 rounded-[3px] bg-white">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-display tracking-widest uppercase font-semibold text-black flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#c5a059]" />
                    Top Notes (Initial First Impression)
                  </label>
                  <span className="text-[11px] text-neutral-500 font-mono">{formData.notes.top.length} notes</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-3 min-h-[38px] p-2 bg-neutral-50 rounded border border-black/5">
                  {formData.notes.top.map((note, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-black/15 text-xs text-black rounded-[2px]"
                    >
                      <span>{note}</span>
                      <button
                        type="button"
                        onClick={() => removeNote('top', index)}
                        className="text-neutral-400 hover:text-red-500 transition-colors cursor-pointer"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                  {formData.notes.top.length === 0 && (
                    <span className="text-xs text-neutral-400 italic">No top notes added yet.</span>
                  )}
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
                    placeholder="e.g. Calabrian Bergamot"
                    className="flex-1 px-3 py-2 border border-black/15 text-xs rounded outline-none focus:border-black"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      addNote('top', topNoteInput);
                      setTopNoteInput('');
                    }}
                    className="px-4 py-2 bg-black text-white text-xs font-display uppercase tracking-widest rounded hover:bg-neutral-800 cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              </div>

              {/* 2. HEART NOTES */}
              <div className="p-4 border border-black/10 rounded-[3px] bg-white">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-display tracking-widest uppercase font-semibold text-black flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#9c2a4e]" />
                    Heart / Middle Notes (The Core Identity)
                  </label>
                  <span className="text-[11px] text-neutral-500 font-mono">{formData.notes.heart.length} notes</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-3 min-h-[38px] p-2 bg-neutral-50 rounded border border-black/5">
                  {formData.notes.heart.map((note, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-black/15 text-xs text-black rounded-[2px]"
                    >
                      <span>{note}</span>
                      <button
                        type="button"
                        onClick={() => removeNote('heart', index)}
                        className="text-neutral-400 hover:text-red-500 transition-colors cursor-pointer"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                  {formData.notes.heart.length === 0 && (
                    <span className="text-xs text-neutral-400 italic">No heart notes added yet.</span>
                  )}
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
                    placeholder="e.g. Grasse Jasmine"
                    className="flex-1 px-3 py-2 border border-black/15 text-xs rounded outline-none focus:border-black"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      addNote('heart', heartNoteInput);
                      setHeartNoteInput('');
                    }}
                    className="px-4 py-2 bg-black text-white text-xs font-display uppercase tracking-widest rounded hover:bg-neutral-800 cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              </div>

              {/* 3. BASE NOTES */}
              <div className="p-4 border border-black/10 rounded-[3px] bg-white">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-display tracking-widest uppercase font-semibold text-black flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#141210]" />
                    Base Notes (Enduring Dry-Down & Sillage)
                  </label>
                  <span className="text-[11px] text-neutral-500 font-mono">{formData.notes.base.length} notes</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-3 min-h-[38px] p-2 bg-neutral-50 rounded border border-black/5">
                  {formData.notes.base.map((note, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-black/15 text-xs text-black rounded-[2px]"
                    >
                      <span>{note}</span>
                      <button
                        type="button"
                        onClick={() => removeNote('base', index)}
                        className="text-neutral-400 hover:text-red-500 transition-colors cursor-pointer"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                  {formData.notes.base.length === 0 && (
                    <span className="text-xs text-neutral-400 italic">No base notes added yet.</span>
                  )}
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
                    placeholder="e.g. Royal Ambergris"
                    className="flex-1 px-3 py-2 border border-black/15 text-xs rounded outline-none focus:border-black"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      addNote('base', baseNoteInput);
                      setBaseNoteInput('');
                    }}
                    className="px-4 py-2 bg-black text-white text-xs font-display uppercase tracking-widest rounded hover:bg-neutral-800 cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: STORY & LORE */}
          {activeTab === 'story' && (
            <div className="space-y-5 animate-fadeIn">
              <div>
                <label className="block text-xs font-display tracking-widest uppercase font-medium text-[#222222] mb-1.5">
                  Fragrance Narrative Story
                </label>
                <textarea
                  rows={5}
                  value={formData.story}
                  onChange={(e) => setFormData({ ...formData, story: e.target.value })}
                  placeholder="The poetic, luxurious storytelling behind the fragrance and its creation..."
                  className="w-full px-3.5 py-2.5 border border-black/15 focus:border-black rounded-[2px] text-sm outline-none transition-colors leading-relaxed font-body"
                />
              </div>

              <div>
                <label className="block text-xs font-display tracking-widest uppercase font-medium text-[#222222] mb-1.5">
                  Signature Closing Line
                </label>
                <input
                  type="text"
                  value={formData.closingLine}
                  onChange={(e) => setFormData({ ...formData, closingLine: e.target.value })}
                  placeholder="e.g. In Signature Sapphire, discover celestial majesty."
                  className="w-full px-3.5 py-2.5 border border-black/15 focus:border-black rounded-[2px] text-sm outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-display tracking-widest uppercase font-medium text-[#222222] mb-1.5">
                  Gemstone History & Lore
                </label>
                <textarea
                  rows={3}
                  value={formData.gemstoneHistory}
                  onChange={(e) => setFormData({ ...formData, gemstoneHistory: e.target.value })}
                  placeholder="Historical significance of the gemstone inspiration..."
                  className="w-full px-3.5 py-2.5 border border-black/15 focus:border-black rounded-[2px] text-sm outline-none transition-colors leading-relaxed font-body"
                />
              </div>
            </div>
          )}

          {/* TAB 4: STOREFRONT PREVIEW */}
          {activeTab === 'preview' && (
            <div className="py-4 flex flex-col items-center justify-center animate-fadeIn">
              <span className="text-xs font-display tracking-widest uppercase text-neutral-400 mb-6">
                Customer Storefront Card Simulation
              </span>

              <div className="w-full max-w-sm bg-white border border-black/10 rounded-[3px] p-6 shadow-md text-center group">
                {/* Flacon Image Preview */}
                <div className="w-full aspect-[4/5] relative mb-5 flex items-center justify-center bg-[#fafafa] rounded-[2px] overflow-hidden">
                  <Image
                    src={formData.image || '/images/products/diamond-og-bottle.webp'}
                    alt={formData.name}
                    fill
                    className="object-contain p-4"
                  />
                </div>

                {/* Accent Color Line */}
                <div
                  className="h-0.5 w-12 mx-auto mb-3"
                  style={{ backgroundColor: formData.accent }}
                />

                <h3 className="font-display text-lg tracking-[0.18em] uppercase text-black font-medium mb-1">
                  {formData.name || 'Signature Perfume'}
                </h3>

                <p className="text-xs font-body text-neutral-500 italic mb-2">
                  &ldquo;{formData.tagline || 'A Masterpiece of High Perfumery'}&rdquo;
                </p>

                <p className="text-[11px] font-display uppercase tracking-widest text-neutral-400 mb-4">
                  {formData.size}
                </p>

                {/* Top Notes Preview */}
                <div className="pt-3 border-t border-black/5 text-[11px] text-neutral-600">
                  <span className="font-display tracking-wider text-neutral-400 uppercase mr-1">Key Accords:</span>
                  <span>{formData.notes.top.concat(formData.notes.heart).slice(0, 3).join(', ') || 'Rare florals, amber'}</span>
                </div>
              </div>
            </div>
          )}

          {/* Modal Footer Controls */}
          <div className="pt-5 border-t border-black/10 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 border border-black/20 text-neutral-700 hover:border-black hover:text-black font-display text-xs tracking-widest uppercase transition-colors rounded-[2px] cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-8 py-3 bg-[#000000] hover:bg-neutral-800 text-white font-display text-xs tracking-[0.24em] uppercase font-medium rounded-[2px] transition-all shadow-md cursor-pointer flex items-center gap-2"
            >
              <span>{isEditing ? 'Save Changes' : 'Publish Fragrance'}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
