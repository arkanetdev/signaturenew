'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product, wishlistName, getProductCardItem } from '@/data/products';
import { useHouse } from './House';
import { elixirUrl, enquiry } from '@/data/elixir';
import { ProductCard } from '@/components/ProductCard';


export function ProductDetail({ product, allProducts = [] }: { product: Product; allProducts?: Product[] }) {
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(0);

  // Accordions on right column
  const [openAccordion, setOpenAccordion] = useState<string | null>('story');

  // FAQ accordion
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const p = product;

  // Some flacons reach us before the olfactory pyramid does, so the notes
  // blocks only appear once there is something to put in them.
  const hasNotes = Boolean(
    p.notes?.top?.length || p.notes?.heart?.length || p.notes?.base?.length
  );

  const cleanProductName = p.name
    .replace(/^Signature\s+/i, '')
    .replace(/\s*\d+\s*(?:ml|edp|hm|fl\.?\s*oz).*$/i, '')
    .replace(/\s*-\s*Signature.*$/i, '')
    .trim();
  const { saved, save } = useHouse();
  const name = wishlistName(p);
  const url = elixirUrl(p.slug);
  const isSet = p.slug.endsWith('-set');
  const isDiffuser = p.slug.endsWith('-diffuser');
  const bottleImage = p.image;
  const boxImage = p.hoverImage !== p.image ? p.hoverImage : null;
  const campaigns: Record<string,string> = {jade:'jade-sunset.png',muse:'muse-duo.webp',paradiso:'paradiso-duo.webp',charm:'charm-shadow.webp',aura:'aura-duo.webp'};
  const [recent,setRecent] = useState<string[]>([]);
  useEffect(()=>{
    try {
      const list:string[] = JSON.parse(localStorage.getItem('signature-recent') || '[]');
      const others = list.filter(slug=>slug!==p.slug).slice(0,4);
      setRecent(others);
      localStorage.setItem('signature-recent', JSON.stringify([p.slug,...others]));
    } catch {}
  },[p.slug]);

  const galleryImages = [
    { label: isSet ? 'Coffret' : 'Flacon', src: bottleImage },
    ...(campaigns[p.slug] ? [{label:'Campaign',src:'/assets/'+campaigns[p.slug]}] : []),
    ...(boxImage ? [{ label: 'Coffret', src: boxImage }] : []),
  ];

  // Active gallery image based on selection
  const activeMainImage = galleryImages[selectedGalleryIndex]?.src || bottleImage;

  const profile = new Set(p.allNotes?.map(n=>n.toLowerCase()));
  const score = (other:Product) => (other.categoryId===p.categoryId ? 3 : 0)
    + (other.allNotes || []).filter(n=>profile.has(n.toLowerCase())).length;
  const relatedProducts = allProducts.filter(other=>other.slug!==p.slug && score(other)>0)
    .sort((a,b)=>score(b)-score(a)).slice(0,4);
  const viewed = recent.flatMap(slug=>allProducts.filter(item=>item.slug===slug));

  const toggleAccordion = (key: string) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };


  const FAQ_ITEMS = [
    ...(isDiffuser || isSet ? [] : [{
      q:'How should I store my fragrance?',
      a:'Keep the bottle upright in a cool, dry place, away from direct sunlight and heat.',
    }]),
    ...(p.size ? [{q:'What is included?', a:p.size}] : []),
    {q:'Where can I experience this collection?', a:'Please contact an Elixir boutique before travelling to confirm availability and testers.'},
  ];
  const action = <a className="house-action" href={url || enquiry(p.name)} target={url?'_blank':undefined} rel="noopener noreferrer">
    {url?'Buy on Elixir ↗':'Enquire about availability ↗'}
  </a>;

  return (
    <article className="min-h-screen bg-[#ffffff] text-[#000000] pt-0 pb-0">




      {/* 1. HERO SECTION: 2-COLUMN LAYOUT MATCHING REFERENCE DESIGN */}
      <div className="w-full max-w-[1400px] min-[1600px]:max-w-[1580px] mx-auto px-6 sm:px-8 md:px-[40px] pt-6 md:pt-8 mb-0">

        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 lg:mb-8 flex flex-wrap items-center gap-2.5 text-xs font-display tracking-[0.2em] uppercase text-[#666666]"
        >
          <Link href="/" className="hover:text-black transition-colors cursor-pointer">HOME</Link>
          <span className="text-black/20">/</span>
          <Link href="/collection" className="hover:text-black transition-colors cursor-pointer">THE COLLECTION</Link>
          <span className="text-black/20">/</span>
          <span className="text-[#000000] font-medium">{cleanProductName}</span>
        </nav>

        {/* 2-Column Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">

          {/* LEFT COLUMN: Vertical Thumbnails Strip + Big Stage Image */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4 sm:gap-6 items-start">

            {/* Vertical Thumbnail Strip: only shown when multiple gallery images exist */}
            {galleryImages.length > 1 && (
              <div className="flex sm:flex-col gap-2.5 sm:gap-3 flex-shrink-0 w-full sm:w-20 lg:w-24 overflow-x-auto sm:overflow-x-visible pb-2 sm:pb-0">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedGalleryIndex(idx)}
                    aria-label={`View ${img.label}`}
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-[8px] bg-[#f8f8f8] overflow-hidden transition-all cursor-pointer flex-shrink-0 ${
                      selectedGalleryIndex === idx
                        ? 'border border-black'
                        : 'border border-black/10 hover:border-black/30 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.label}
                      fill
                      sizes="96px"
                      className="object-contain p-1.5"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = bottleImage;
                      }}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Big Main Stage Image (No padding so image fills the card) */}
            <div className="relative w-full max-sm:max-h-[40svh] aspect-square bg-[#f8f8f8] rounded-[16px] overflow-hidden flex items-center justify-center">

              {/* Main Image */}
              <div
                className={`relative flex items-center justify-center transition-all duration-300 ${
                  galleryImages.length > 1 && selectedGalleryIndex === 0 ? 'w-[85%] h-[85%]' : 'w-[90%] h-[90%]'
                }`}
              >
                <Image
                  key={activeMainImage}
                  src={activeMainImage}
                  alt={`${p.name} Luxury Presentation`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-contain transition-all duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = bottleImage;
                  }}
                />
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Haute Parfumerie Details, Accordions & Concierge CTA (Sticky on scroll) */}
          <div className="lg:col-span-5 flex flex-col justify-start text-left pt-2 lg:pt-0 lg:sticky lg:top-28 self-start">

            <p className="house-intro">{p.category}</p>
            {/* Title */}
            <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-display font-normal tracking-[0.05em] uppercase leading-tight mb-2 text-[#000000]">
              {cleanProductName}
            </h1>

            {/* Product Tagline (e.g. THE SPIRIT OF ROYALTY) */}
            <p className="text-xs sm:text-sm font-display tracking-[0.25em] uppercase text-[#666666] mb-3 sm:mb-4">
              {p.tagline}
            </p>

            {/* Volume / ML Specification (Distinct hierarchy, clean & minimal) */}
            {(() => {
              const rawSize = p.size || '';
              const parts = rawSize.split('/').map((s) => s.trim());
              return (
                <div className="mb-6 flex items-center gap-2">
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
                </div>
              );
            })()}

            <div className="house-buy">
              {action}
              <button aria-pressed={saved.includes(name)} onClick={()=>save(name)}>
                {saved.includes(name)?'♥ Saved':'♡ Save to wishlist'}
              </button>
            </div>
            <div className="house-service">
              <Link href="/boutiques">Elixir boutiques</Link>
              <a href={enquiry(p.name)}>Ask the concierge</a>
            </div>

            {/* Olfactory Pyramid Summary Card (Exact Match to Reference Model with Icons) */}
            {hasNotes && (
            <div className="bg-[#ffffff] border border-black/[0.1] rounded-[8px] p-4 sm:p-5 mb-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
              <div className="divide-y divide-black/[0.07]">

                {/* 1. TOP NOTES ROW */}
                <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 py-3 sm:py-3.5 first:pt-0">
                  <div className="w-7 h-7 flex-shrink-0 flex items-center justify-center text-[#845f3e] mt-0.5 sm:mt-0">
                    {/* Exact 8-Petal Blossom from Reference Image */}
                    <svg className="w-6 h-6 stroke-[1.3]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="1.8" />
                      <path d="M11 10.3C9.7 7.6 10.2 4.4 12 3.3C13.8 4.4 14.3 7.6 13 10.3" />
                      <path d="M11 10.3C9.7 7.6 10.2 4.4 12 3.3C13.8 4.4 14.3 7.6 13 10.3" transform="rotate(45 12 12)" />
                      <path d="M11 10.3C9.7 7.6 10.2 4.4 12 3.3C13.8 4.4 14.3 7.6 13 10.3" transform="rotate(90 12 12)" />
                      <path d="M11 10.3C9.7 7.6 10.2 4.4 12 3.3C13.8 4.4 14.3 7.6 13 10.3" transform="rotate(135 12 12)" />
                      <path d="M11 10.3C9.7 7.6 10.2 4.4 12 3.3C13.8 4.4 14.3 7.6 13 10.3" transform="rotate(180 12 12)" />
                      <path d="M11 10.3C9.7 7.6 10.2 4.4 12 3.3C13.8 4.4 14.3 7.6 13 10.3" transform="rotate(225 12 12)" />
                      <path d="M11 10.3C9.7 7.6 10.2 4.4 12 3.3C13.8 4.4 14.3 7.6 13 10.3" transform="rotate(270 12 12)" />
                      <path d="M11 10.3C9.7 7.6 10.2 4.4 12 3.3C13.8 4.4 14.3 7.6 13 10.3" transform="rotate(315 12 12)" />
                    </svg>
                  </div>
                  <span className="font-body font-semibold text-[11.5px] sm:text-xs text-[#000000] tracking-[0.16em] uppercase w-14 sm:w-16 flex-shrink-0">
                    TOP:
                  </span>
                  <span className="font-body text-xs sm:text-[13px] text-[#555555] font-light leading-relaxed flex-1">
                    {p.notes?.top?.join(', ') || ''}
                  </span>
                </div>

                {/* 2. HEART NOTES ROW */}
                <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 py-3 sm:py-3.5">
                  <div className="w-7 h-7 flex-shrink-0 flex items-center justify-center text-[#845f3e] mt-0.5 sm:mt-0">
                    {/* Exact Proportional Heart from Reference Image */}
                    <svg className="w-6 h-6 stroke-[1.3]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 7.6C10.5 4.8 6.5 4.5 4.2 7.2C1.8 10.2 3.2 14.8 12 20C20.8 14.8 22.2 10.2 19.8 7.2C17.5 4.5 13.5 4.8 12 7.6Z" />
                    </svg>
                  </div>
                  <span className="font-body font-semibold text-[11.5px] sm:text-xs text-[#000000] tracking-[0.16em] uppercase w-14 sm:w-16 flex-shrink-0">
                    HEART:
                  </span>
                  <span className="font-body text-xs sm:text-[13px] text-[#555555] font-light leading-relaxed flex-1">
                    {p.notes?.heart?.join(', ') || ''}
                  </span>
                </div>

                {/* 3. BASE NOTES ROW */}
                <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 py-3 sm:py-3.5 last:pb-0">
                  <div className="w-7 h-7 flex-shrink-0 flex items-center justify-center text-[#845f3e] mt-0.5 sm:mt-0">
                    {/* Exact Teardrop with Bottom-Left Reflection Curve from Reference Image */}
                    <svg className="w-6 h-6 stroke-[1.3]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3.5C12 3.5 6.5 11.2 6.5 15.2C6.5 18.2 8.9 20.5 12 20.5C15.1 20.5 17.5 18.2 17.5 15.2C17.5 11.2 12 3.5 12 3.5Z" />
                      <path d="M9.2 16.2C9.2 17.6 10.3 18.6 11.6 18.6" />
                    </svg>
                  </div>
                  <span className="font-body font-semibold text-[11.5px] sm:text-xs text-[#000000] tracking-[0.16em] uppercase w-14 sm:w-16 flex-shrink-0">
                    BASE:
                  </span>
                  <span className="font-body text-xs sm:text-[13px] text-[#555555] font-light leading-relaxed flex-1">
                    {p.notes?.base?.join(', ') || ''}
                  </span>
                </div>

              </div>
            </div>
            )}

            {/* Accordions List (Matching The Woods Collection UI) */}
            <div className="border-t border-black/10 divide-y divide-black/10">

              {/* Accordion 1: PRODUCT STORY & LEGEND */}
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
                  <div className="pt-4 pb-2 space-y-3 body-text text-sm font-light text-[#666666] leading-relaxed">
                    {(p.story || '').split('\n\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                    {p.closingLine && (
                      <p className="italic font-normal text-[#000000] pt-2">
                        &ldquo;{p.closingLine}&rdquo;
                      </p>
                    )}
                  </div>
                )}
              </div>

              {p.gemstoneHistory && <details className="py-4">
                <summary className="text-xs uppercase tracking-widest cursor-pointer">The inspiration</summary>
                <p className="body-text mt-4">{p.gemstoneHistory}</p>
              </details>}
            </div>

          </div>

        </div>

      </div>

      {/* Without the notes section below, the stage would meet the next band
          with no breathing room, so it keeps that section's own bottom gap. */}
      {!hasNotes && <div className="bg-[#ffffff] h-16 sm:h-20" />}

      {/* 2. "PERFUME NOTES" SECTION (Clean, Minimalist Botanical Engraving Style Matching Reference) */}
      {hasNotes && (
      <section className="pt-[32px] sm:pt-[40px] pb-16 sm:pb-20 bg-[#ffffff]">
        <div className="w-full max-w-[1400px] min-[1600px]:max-w-[1580px] mx-auto px-6 sm:px-8 md:px-[40px]">

          {/* Section Title */}
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
            <h2 className="heading-section uppercase text-[#000000] text-2xl sm:text-3xl tracking-[0.2em] font-normal">
              PERFUME NOTES
            </h2>
          </div>

          {/* 3-Column Botanical Notes Display (100% Transparent PNGs, No background box mismatch, Creative Base Notes) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-16 max-w-5xl mx-auto text-center items-start">

            {/* Top Notes */}
            <div className="flex flex-col items-center">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 mb-4 flex items-center justify-center">
                <Image
                  src="/images/notes/top-note.webp"
                  alt="Top Notes Minimal Botanical Sprig"
                  fill
                  sizes="100px"
                  className="object-contain"
                />
              </div>
              <h3 className="font-display text-sm sm:text-base tracking-[0.08em] uppercase text-[#111111] font-medium mb-2">
                Top Notes
              </h3>
              <p className="body-text text-xs sm:text-sm font-light text-[#666666] leading-relaxed max-w-[260px]">
                {p.notes?.top?.join(', ') || ''}
              </p>
            </div>

            {/* Heart Notes (Delicate floral bouquet - no rose, 100% transparent PNG) */}
            <div className="flex flex-col items-center">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 mb-4 flex items-center justify-center">
                <Image
                  src="/images/notes/heart-note.webp"
                  alt="Heart Notes Aromatic Blossom Bouquet"
                  fill
                  sizes="100px"
                  className="object-contain"
                />
              </div>
              <h3 className="font-display text-sm sm:text-base tracking-[0.08em] uppercase text-[#111111] font-medium mb-2">
                Heart Notes
              </h3>
              <p className="body-text text-xs sm:text-sm font-light text-[#666666] leading-relaxed max-w-[260px]">
                {p.notes?.heart?.join(', ') || ''}
              </p>
            </div>

            {/* Base Notes (Creative Amber Resin & Precious Spices, 100% transparent PNG) */}
            <div className="flex flex-col items-center">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 mb-4 flex items-center justify-center">
                <Image
                  src="/images/notes/base-note.webp"
                  alt="Base Notes Amber Resin & Precious Spices"
                  fill
                  sizes="100px"
                  className="object-contain"
                />
              </div>
              <h3 className="font-display text-sm sm:text-base tracking-[0.08em] uppercase text-[#111111] font-medium mb-2">
                Base Notes
              </h3>
              <p className="body-text text-xs sm:text-sm font-light text-[#666666] leading-relaxed max-w-[260px]">
                {p.notes?.base?.join(', ') || ''}
              </p>
            </div>

          </div>

        </div>
      </section>
      )}

      {/* 4. "FREQUENTLY ASKED QUESTIONS" ACCORDION SECTION */}
      <section className="py-20 sm:py-28 bg-[#ffffff] border-t border-b border-black/10">
        <div className="max-w-4xl lg:max-w-5xl mx-auto px-6 sm:px-8">

          <div className="text-center mb-12 sm:mb-16 space-y-2.5">
            <span className="font-display text-xs sm:text-[13px] tracking-[0.3em] uppercase text-[#777777] block font-light">
              ASSISTANCE &amp; DETAILS
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-normal uppercase tracking-[0.06em] text-[#000000]">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <div className="divide-y divide-black/10 border-y border-black/10 bg-[#ffffff]">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-6 sm:py-7 px-4 sm:px-6 transition-colors hover:bg-[#fafafa]/80">
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between text-left cursor-pointer group"
                  >
                    <span className="font-display text-[16px] sm:text-[18px] lg:text-[19px] text-[#000000] font-normal tracking-[0.01em] pr-6 group-hover:text-black transition-colors leading-snug">
                      {faq.q}
                    </span>
                    <span className="text-xl sm:text-2xl text-[#000000] font-light shrink-0 transition-transform duration-200">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pt-4 pb-2 body-text text-sm sm:text-[15.5px] font-light text-[#555555] leading-relaxed max-w-4xl">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. "RELATED PRODUCTS" GRID */}
      {!!relatedProducts.length && <section className="pt-16 sm:pt-20 pb-8 sm:pb-10 w-full px-6 md:px-10 lg:px-[40px]">

        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="heading-section uppercase">
              RELATED PRODUCTS
            </h2>
          </div>
          <Link
            href="/collection"
            className="font-display text-xs tracking-[0.2em] uppercase text-[#000000] hover:text-neutral-500 transition-colors inline-flex items-center gap-2 cursor-pointer font-medium"
          >
            <span>VIEW FULL COLLECTION</span>
            <span>&rarr;</span>
          </Link>
        </div>

        {/* 4-Column Product Grid with Homepage / Collection ProductCard */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-5">
          {relatedProducts.map(getProductCardItem).map((rel) => (
            <ProductCard
              key={rel.slug}
              slug={rel.slug}
              name={rel.name}
              sub={rel.sub}
              tagline={rel.tagline}
              image={rel.image}
              hoverImage={rel.hoverImage}
            />
          ))}
        </div>

      </section>}
      {!!viewed.length && <section className="px-6 py-12">
        <h2 className="heading-section mb-8">Recently viewed</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {viewed.map(getProductCardItem).map(item=><ProductCard key={item.slug} {...item}/>)}
        </div>
      </section>}
      <div className="house-sticky">{action}</div>
    </article>
  );
}
