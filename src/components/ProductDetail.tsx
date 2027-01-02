'use client';

import { Notes } from '@/components/Atelier';
import { wardrobe, whatsapp } from '@/data/styleGuide';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product, wishlistName, getProductCardItem } from '@/data/products';
import { useHouse } from './House';
import { elixirUrl, enquiry } from '@/data/elixir';
import { ProductCard } from '@/components/ProductCard';

export function ProductDetail({
  product,
  allProducts = [],
}: {
  product: Product;
  allProducts?: Product[];
}) {
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(0);

  const gesture = React.useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    setSelectedGalleryIndex(0);
  }, [product.slug]);

  // Accordions on right column
  const [openAccordion, setOpenAccordion] = useState<string | null>('story');

  // FAQ accordion
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const p = product;

  // Some flacons reach us before the olfactory pyramid does, so the notes
  // blocks only appear once there is something to put in them.
  const hasNotes = Boolean(p.notes?.top?.length || p.notes?.heart?.length || p.notes?.base?.length);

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
  const packFirst =
    (isDiffuser || p.slug === 'discovery-set') && p.image === '/assets/' + p.slug + '.webp';
  const bottleImage = p.image;
  const boxImage = packFirst ? p.image : p.hoverImage !== p.image ? p.hoverImage : null;
  const campaigns: Record<string, string> = {
    'jade-diffuser': 'jade-diffuser-scene.webp',
    'diamond-diffuser': 'diamond-diffuser-scene.webp',
    'chamonix-diffuser': 'chamonix-diffuser-scene.webp',
    'st-tropez-diffuser': 'st-tropez-diffuser-scene.webp',
    'cote-d-azur-diffuser': 'cote-d-azur-diffuser-scene.webp',
    jade: 'jade-sunset.png',
    muse: 'muse-duo.webp',
    paradiso: 'paradiso-duo.webp',
    charm: 'charm-shadow.webp',
    aura: 'aura-duo.webp',
  };
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => {
    try {
      const list: string[] = JSON.parse(localStorage.getItem('signature-recent') || '[]');
      const others = list.filter((slug) => slug !== p.slug).slice(0, 4);
      setRecent(others);
      localStorage.setItem('signature-recent', JSON.stringify([p.slug, ...others]));
    } catch {}
  }, [p.slug]);

  const galleryImages = [
    ...(boxImage ? [{ label: 'Packshot', src: boxImage }] : []),
    ...(packFirst
      ? []
      : [{ label: isSet ? 'Vials' : 'Bottle', src: bottleImage }]),
    ...(campaigns[p.slug] ? [{ label: 'Campaign', src: '/assets/' + campaigns[p.slug] }] : []),
    ...(p.slug === 'celi' ? [{ label: 'Campaign', src: '/assets/celi-pedestal.webp' }] : []),
    ...(bottleImage.endsWith('-duo-transparent.webp')
      ? [{ label: 'Presentation', src: '/images/products/' + p.slug + '-duo-main.webp' }]
      : []),
  ];
  const activeMainImage = galleryImages[selectedGalleryIndex]?.src || bottleImage;
  const activeLabel = galleryImages[selectedGalleryIndex]?.label || '';
  const portraitBox = boxImage?.endsWith('-coffret.webp');
  const isScene = activeLabel === 'Campaign' || (portraitBox && activeLabel === 'Packshot');
  const guide = wardrobe[p.slug];
  const profile = new Set(p.allNotes?.map((n) => n.toLowerCase()));
  const score = (other: Product) =>
    (other.categoryId === p.categoryId ? 1 : 0) +
    (other.allNotes || []).filter((n) => profile.has(n.toLowerCase())).length;
  const relatedProducts = allProducts
    .filter((other) => other.slug !== p.slug && score(other) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 4);
  const viewed = recent.flatMap((slug) =>
    allProducts.filter((item) => item.slug === slug && !relatedProducts.includes(item)),
  );

  const toggleAccordion = (key: string) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  const FAQ_ITEMS = [
    ...(isDiffuser || isSet
      ? []
      : [
          {
            q: 'How should I store my fragrance?',
            a: 'Keep the bottle upright in a cool, dry place, away from direct sunlight and heat.',
          },
        ]),
    ...(p.size ? [{ q: 'What is included?', a: p.size }] : []),
    {
      q: 'Where can I experience this collection?',
      a: 'Please contact an Elixir boutique before travelling to confirm availability and testers.',
    },
  ];
  const action = (
    <a
      className="house-action"
      href={url || whatsapp('Hello Elixir, is Signature ' + cleanProductName + ' available?')}
      target="_blank"
      rel="noopener noreferrer"
    >
      {url ? 'Buy on Elixir ↗' : 'Ask Elixir on WhatsApp ↗'}
    </a>
  );

  return (
    <article className="min-h-screen bg-[#ffffff] text-[#000000] pt-0 pb-0">
      {/* 1. HERO SECTION: 2-COLUMN LAYOUT MATCHING REFERENCE DESIGN */}
      <div className="w-full max-w-[1400px] min-[1600px]:max-w-[1580px] mx-auto px-6 sm:px-8 md:px-[40px] pt-6 md:pt-8 mb-0">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 lg:mb-8 flex flex-wrap items-center gap-2.5 text-xs font-display tracking-[0.2em] uppercase text-[#666666]"
        >
          <Link href="/" className="hover:text-black transition-colors cursor-pointer">
            HOME
          </Link>
          <span className="text-black/20">/</span>
          <Link href="/collection" className="hover:text-black transition-colors cursor-pointer">
            THE COLLECTION
          </Link>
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
                    aria-pressed={idx === selectedGalleryIndex}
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
                      className={
                        img.label === 'Campaign' || img.src.endsWith('-coffret.webp')
                          ? 'object-contain'
                          : 'object-contain p-1.5 mix-blend-multiply'
                      }
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        if (target.getAttribute('src') !== bottleImage) target.src = bottleImage;
                      }}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Big Main Stage Image — single unified box */}
            <div
              onTouchStart={({ touches }) => {
                gesture.current =
                  touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
              }}
              onTouchCancel={() => {
                gesture.current = null;
              }}
              onTouchEnd={({ changedTouches }) => {
                const start = gesture.current;
                gesture.current = null;
                if (!start || galleryImages.length < 2) return;
                const dx = start.x - changedTouches[0].clientX;
                if (Math.abs(dx) > Math.max(45, Math.abs(start.y - changedTouches[0].clientY))) {
                  setSelectedGalleryIndex(
                    (i) => (i + Math.sign(dx) + galleryImages.length) % galleryImages.length,
                  );
                }
              }}
              className={`relative mx-auto min-w-0 overflow-hidden rounded-[16px] bg-[#f8f8f8] flex items-center justify-center ${
                portraitBox ? 'aspect-[3/4] w-full max-w-[55svh] max-sm:max-w-[38svh]' : 'w-full max-sm:max-h-[45svh] aspect-square'
              }`}
            >
              {activeLabel === 'Campaign' && (
                <div aria-hidden className="absolute inset-0 scale-125 bg-cover bg-center blur-xl"
                  style={{ backgroundImage: 'url("' + activeMainImage + '")' }} />
              )}
              <div
                className={`relative flex items-center justify-center transition-all duration-300 ${
                  isScene ? 'w-full h-full' : 'w-[94%] h-[94%]'
                }`}
              >
                <Image
                  key={activeMainImage}
                  data-gallery-frame={activeLabel}
                  src={activeMainImage}
                  alt={`${p.name} — ${activeLabel}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className={
                    isScene
                      ? 'object-contain transition-all duration-300'
                      : 'object-contain mix-blend-multiply transition-all duration-300'
                  }
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (target.getAttribute('src') !== bottleImage) target.src = bottleImage;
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
              <button aria-pressed={saved.includes(name)} onClick={() => save(name)}>
                {saved.includes(name) ? '♥ Saved' : '♡ Save to wishlist'}
              </button>
            </div>
            <div className="house-service">
              <Link href={'/boutiques?product=' + p.slug}>Check boutique availability</Link>
              {url && (
                <a
                  href={whatsapp(
                    'Hello Elixir, could you advise me on Signature ' +
                      cleanProductName +
                      ' and confirm the available sizes and price?',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Elixir ↗
                </a>
              )}
              <a href={enquiry(p.name)}>Ask the concierge</a>
            </div>

            {guide && (
              <p className="wear-guide">
                <small>Our styling suggestion</small>
                {guide.join(' · ')}
              </p>
            )}
            {url && (
              <details className="studio-ask">
                <summary>Delivery &amp; returns</summary>
                <p>
                  Elixir offers free standard UAE delivery, usually in 1–2 business days or 2–4 in remote
                  areas. For a return within 14 days, keep the product sealed and unused with the
                  complete packaging and gifts. Contact Elixir for approval first. Change-of-mind return
                  postage is at your expense.
                </p>
                <a className="underline" href="https://www.elixirbeauty.com/pages/contact">
                  Full terms at Elixir ↗
                </a>
              </details>
            )}
            {hasNotes && <Notes key={p.slug} p={p} />}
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

              {p.gemstoneHistory && (
                <details className="py-4">
                  <summary className="text-xs uppercase tracking-widest cursor-pointer">
                    The inspiration
                  </summary>
                  <p className="body-text mt-4">{p.gemstoneHistory}</p>
                </details>
              )}
            </div>
          </div>
        </div>
      </div>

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
                <div
                  key={idx}
                  className="py-6 sm:py-7 px-4 sm:px-6 transition-colors hover:bg-[#fafafa]/80"
                >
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

      {/* 5. "Explore similar scents" GRID */}
      {!!relatedProducts.length && (
        <section className="pt-16 sm:pt-20 pb-8 sm:pb-10 w-full px-6 md:px-10 lg:px-[40px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="heading-section uppercase">RELATED PRODUCTS</h2>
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
        </section>
      )}
      {!!viewed.length && (
        <section className="px-6 py-12">
          <h2 className="heading-section mb-8">Recently viewed</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {viewed.map(getProductCardItem).map((item) => (
              <ProductCard key={item.slug} {...item} />
            ))}
          </div>
        </section>
      )}
      <div className="house-sticky">{action}</div>
    </article>
  );
}
