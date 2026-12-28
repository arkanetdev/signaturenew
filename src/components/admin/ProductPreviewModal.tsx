'use client';

import React, { useState } from 'react';
import { Product } from '@/data/products';

interface ProductPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  formData: Product;
  sku?: string;
  catalogStatus?: 'Active' | 'Inactive';
  category?: string;
}

export function ProductPreviewModal({
  isOpen,
  onClose,
  formData,
  sku,
  catalogStatus = 'Active',
}: ProductPreviewModalProps) {
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string | null>('story');

  if (!isOpen) return null;

  const cleanPreviewName = (formData.name || '')
    .replace(/^Signature\s+/i, '')
    .replace(/\s*\d+\s*(?:ml|edp|hm|fl\.?\s*oz).*$/i, '')
    .replace(/\s*-\s*Signature.*$/i, '')
    .trim();

  // Real images added by the user
  const galleryImgs: { label: string; src: string }[] = [];
  if (formData.image) {
    galleryImgs.push({ label: 'Flacon', src: formData.image });
  }
  if (formData.hoverImage) {
    galleryImgs.push({ label: 'Coffret', src: formData.hoverImage });
  }

  const activeImg = galleryImgs[selectedGalleryIndex]?.src || galleryImgs[0]?.src || '';

  const toggleAccordion = (key: string) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-6 animate-fadeIn font-body">
      <style>{`
        .luxury-scrollbar::-webkit-scrollbar-button {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }
      `}</style>
      <div className="relative bg-white w-full max-w-5xl xl:max-w-6xl rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col border border-black/10">
        
        {/* Subtle Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-6 z-30 w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 hover:text-black flex items-center justify-center transition-colors cursor-pointer text-lg leading-none"
          title="Close Preview"
        >
          &times;
        </button>

        {/* Scrollable Storefront Content */}
        <div className="overflow-y-auto flex-1 bg-white text-black p-6 sm:p-8 lg:p-12 luxury-scrollbar">
          
          {/* Breadcrumb Navigation */}
          <nav className="mb-6 sm:mb-8 flex items-center gap-2 text-xs font-display tracking-[0.2em] uppercase text-[#666666]">
            <span className="text-neutral-400">HOME</span>
            <span className="text-black/20">/</span>
            <span className="text-neutral-400">THE COLLECTION</span>
            <span className="text-black/20">/</span>
            <span className={cleanPreviewName || formData.name ? 'text-[#000000] font-medium' : 'text-neutral-400'}>
              {cleanPreviewName || formData.name || 'Product Name (Not added)'}
            </span>
          </nav>

          {/* 2-Column Split Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">
            
            {/* LEFT COLUMN: Gallery & Main Stage Image */}
            <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4 sm:gap-6 items-start">
              {galleryImgs.length > 1 && (
                <div className="flex sm:flex-col gap-2.5 sm:gap-3 shrink-0 w-full sm:w-20 lg:w-24 overflow-x-auto sm:overflow-x-visible pb-2 sm:pb-0">
                  {galleryImgs.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedGalleryIndex(idx)}
                      className={`relative w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-[8px] bg-[#f8f8f8] overflow-hidden transition-all cursor-pointer shrink-0 ${
                        selectedGalleryIndex === idx
                          ? 'border border-black'
                          : 'border border-black/10 hover:border-black/30 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt=""
                        className="w-full h-full object-contain p-1.5"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Main Stage Image */}
              <div className="relative w-full aspect-square bg-[#f8f8f8] rounded-[16px] overflow-hidden flex items-center justify-center border border-black/[0.04]">
                {activeImg ? (
                  <img
                    src={activeImg}
                    alt={formData.name || 'Product Image'}
                    className="w-[88%] h-[88%] object-contain transition-all duration-300"
                  />
                ) : (
                  <div className="text-center p-8 text-neutral-400">
                    <svg
                      className="w-16 h-16 mx-auto mb-3 opacity-25"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="text-xs font-display uppercase tracking-widest block text-neutral-400">
                      Bottle Image (Not added yet)
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: Haute Parfumerie Details & Accordions */}
            <div className="lg:col-span-5 flex flex-col justify-start text-left">
              
              {/* Product Heading */}
              <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-display font-normal tracking-[0.05em] uppercase leading-tight mb-2 text-[#000000]">
                {cleanPreviewName || formData.name || (
                  <span className="text-neutral-400 font-light">Product Name (Not added)</span>
                )}
              </h1>

              {/* Poetic Tagline */}
              <p className="text-xs sm:text-sm font-display tracking-[0.25em] uppercase text-[#666666] mb-3 sm:mb-4">
                {formData.tagline ? (
                  formData.tagline
                ) : (
                  <span className="text-neutral-400 font-light">Poetic tagline (Not added)</span>
                )}
              </p>

              {/* Volume / ML Specification */}
              {(() => {
                const rawSize = formData.size || '100 ML / 3.4 FL.OZ.';
                const parts = rawSize.split('/').map((s) => s.trim());
                return (
                  <div className="mb-5 flex items-center gap-2">
                    <span className="font-display text-xs sm:text-[13px] tracking-[0.2em] uppercase font-medium text-[#111111]">
                      {parts[0]}
                    </span>
                    {parts[1] && (
                      <>
                        <span className="text-black/25 text-xs font-light">&bull;</span>
                        <span className="font-display text-[11px] sm:text-xs tracking-[0.18em] uppercase font-light text-[#888888]">
                          {parts[1]}
                        </span>
                      </>
                    )}
                    {catalogStatus && (
                      <span className="ml-auto text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-600">
                        {catalogStatus}
                      </span>
                    )}
                  </div>
                );
              })()}

              {/* Primary Showcase Action Button */}
              <div className="mb-6">
                <div className="w-full sm:w-auto px-8 py-3.5 bg-[#000000] text-white font-display text-xs tracking-[0.2em] uppercase hover:bg-[#222222] transition-all shadow-sm rounded-[2px] cursor-pointer inline-flex items-center justify-center gap-3 select-none">
                  <span>BUY ON ELIXIR</span>
                  <span className="text-sm">&rarr;</span>
                </div>
              </div>

              {/* Accordions List (Matching Reference Storefront Design) */}
              <div className="border-t border-black/10 divide-y divide-black/10">
                
                {/* Accordion 1: PRODUCT DESCRIPTION & STORY */}
                <div className="py-4">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('story')}
                    className="w-full flex items-center justify-between text-left cursor-pointer group"
                  >
                    <span className="font-display text-xs tracking-[0.2em] uppercase text-[#000000] font-medium group-hover:text-neutral-600 transition-colors">
                      PRODUCT DESCRIPTION &amp; STORY
                    </span>
                    <span className="text-lg font-light text-[#000000]">
                      {openAccordion === 'story' ? '−' : '+'}
                    </span>
                  </button>

                  {openAccordion === 'story' && (
                    <div className="pt-4 pb-2 space-y-3 font-body text-sm font-light text-[#666666] leading-relaxed">
                      {formData.story ? (
                        formData.story.split('\n\n').map((para, i) => (
                          <p key={i}>{para}</p>
                        ))
                      ) : (
                        <p className="text-neutral-400">Description &amp; story (Not added yet)</p>
                      )}
                      {formData.closingLine ? (
                        <p className="font-normal text-[#000000] pt-2">
                          &ldquo;{formData.closingLine}&rdquo;
                        </p>
                      ) : (
                        <p className="text-neutral-400 text-xs pt-1">
                          Signature closing quote (Not added yet)
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Accordion 2: OLFACTORY EMOTION & QUADRANT */}
                <div className="py-4">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('quadrant')}
                    className="w-full flex items-center justify-between text-left cursor-pointer group"
                  >
                    <span className="font-display text-xs tracking-[0.2em] uppercase text-[#000000] font-medium group-hover:text-neutral-600 transition-colors">
                      OLFACTORY EMOTION &amp; QUADRANT
                    </span>
                    <span className="text-lg font-light text-[#000000]">
                      {openAccordion === 'quadrant' ? '−' : '+'}
                    </span>
                  </button>

                  {openAccordion === 'quadrant' && (
                    <div className="pt-4 pb-2 space-y-3 font-body text-sm font-light text-[#666666] leading-relaxed">
                      <p>
                        <strong className="text-[#000000] font-medium">Personality: </strong>
                        {formData.personality || (
                          <span className="text-neutral-400">Not added yet</span>
                        )}
                      </p>
                      <p>
                        {formData.gemstoneHistory || (
                          <span className="text-neutral-400">Gemstone lore &amp; inspiration (Not added yet)</span>
                        )}
                      </p>
                    </div>
                  )}
                </div>

                {/* Accordion 3: CRAFTED IN FRANCE */}
                <div className="py-4">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('france')}
                    className="w-full flex items-center justify-between text-left cursor-pointer group"
                  >
                    <span className="font-display text-xs tracking-[0.2em] uppercase text-[#000000] font-medium group-hover:text-neutral-600 transition-colors">
                      CRAFTED IN FRANCE
                    </span>
                    <span className="text-lg font-light text-[#000000]">
                      {openAccordion === 'france' ? '−' : '+'}
                    </span>
                  </button>

                  {openAccordion === 'france' && (
                    <div className="pt-4 pb-2 space-y-3 font-body text-sm font-light text-[#666666] leading-relaxed">
                      <p>
                        Born in the heart of Paris, Signature by Sillage d&apos;Orient honors French royalty traditions where bespoke essences adorned courtiers and monarchs.
                      </p>
                      <p>
                        Formulated by master French perfumers in Grasse and Paris, our flacons undergo multi-stage artisanal cold-maceration to preserve the nobility of raw essences.
                      </p>
                    </div>
                  )}
                </div>

                {/* Accordion 4: CONCIERGE & BOUTIQUE SERVICES */}
                <div className="py-4">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('concierge')}
                    className="w-full flex items-center justify-between text-left cursor-pointer group"
                  >
                    <span className="font-display text-xs tracking-[0.2em] uppercase text-[#000000] font-medium group-hover:text-neutral-600 transition-colors">
                      CONCIERGE &amp; BOUTIQUE SERVICES
                    </span>
                    <span className="text-lg font-light text-[#000000]">
                      {openAccordion === 'concierge' ? '−' : '+'}
                    </span>
                  </button>

                  {openAccordion === 'concierge' && (
                    <div className="pt-4 pb-2 space-y-3 font-body text-sm font-light text-[#666666] leading-relaxed">
                      <p>
                        Our Private Client Concierge offers personalized olfactory consultations, bespoke presentation coffrets, and global delivery assistance.
                      </p>
                      <p>
                        Available exclusively through authorized luxury department store bays, flagship perfumery gondolas, and private salon viewings.
                      </p>
                    </div>
                  )}
                </div>

              </div>

            </div>
          </div>

          {/* 2. "PERFUME NOTES" BOTANICAL SECTION */}
          <section className="pt-14 sm:pt-20 pb-16 sm:pb-20 bg-[#ffffff] border-t border-black/10 mt-12 sm:mt-16">
            <div className="w-full max-w-[1400px] mx-auto text-center">
              <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
                <h2 className="text-xl sm:text-2xl font-display uppercase tracking-[0.2em] text-[#000000] font-normal">
                  PERFUME NOTES
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-14 max-w-5xl mx-auto text-center items-start">
                {/* Top Notes */}
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 mb-4 flex items-center justify-center">
                    <img
                      src="/images/notes/top-note.webp"
                      alt="Top Notes"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="font-display text-sm sm:text-base tracking-[0.08em] uppercase text-[#111111] font-medium mb-2">
                    TOP NOTES
                  </h3>
                  <p className="font-body text-xs sm:text-sm font-light text-[#666666] leading-relaxed max-w-[260px]">
                    {formData.notes?.top?.length > 0 ? (
                      formData.notes.top.join(', ')
                    ) : (
                      <span className="text-neutral-400">Top notes (Not added yet)</span>
                    )}
                  </p>
                </div>

                {/* Heart Notes */}
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 mb-4 flex items-center justify-center">
                    <img
                      src="/images/notes/heart-note.webp"
                      alt="Heart Notes"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="font-display text-sm sm:text-base tracking-[0.08em] uppercase text-[#111111] font-medium mb-2">
                    HEART NOTES
                  </h3>
                  <p className="font-body text-xs sm:text-sm font-light text-[#666666] leading-relaxed max-w-[260px]">
                    {formData.notes?.heart?.length > 0 ? (
                      formData.notes.heart.join(', ')
                    ) : (
                      <span className="text-neutral-400">Heart notes (Not added yet)</span>
                    )}
                  </p>
                </div>

                {/* Base Notes */}
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 mb-4 flex items-center justify-center">
                    <img
                      src="/images/notes/base-note.webp"
                      alt="Base Notes"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="font-display text-sm sm:text-base tracking-[0.08em] uppercase text-[#111111] font-medium mb-2">
                    BASE NOTES
                  </h3>
                  <p className="font-body text-xs sm:text-sm font-light text-[#666666] leading-relaxed max-w-[260px]">
                    {formData.notes?.base?.length > 0 ? (
                      formData.notes.base.join(', ')
                    ) : (
                      <span className="text-neutral-400">Base notes (Not added yet)</span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </section>

        </div>

        {/* Bottom Action Footer */}
        <div className="sticky bottom-0 z-30 bg-neutral-50 px-6 sm:px-8 py-3.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 text-xs text-neutral-500 font-mono">
            <span>SKU: {sku || <span className="text-neutral-400 font-sans">Not generated</span>}</span>
            <span>•</span>
            <span>{formData.size || '100 ML / 3.4 FL.OZ.'}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 text-xs font-display uppercase tracking-wider bg-neutral-900 hover:bg-black text-white rounded-full transition-all cursor-pointer shadow-xs"
          >
            Back to Edit
          </button>
        </div>

      </div>
    </div>
  );
}
