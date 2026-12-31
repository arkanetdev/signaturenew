'use client';

import { Viewer, Notes, Retail, Consultation } from '@/components/Atelier';
import { Turntable } from './Turntable';
import { wardrobe, whatsapp, stones } from '@/data/styleGuide';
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
  const { saved, save, compare, pick, showComparison } = useHouse();
  const name = wishlistName(p);
  const url = elixirUrl(p.slug);
  const isSet = p.slug.endsWith('-set');
  const isDiffuser = p.slug.endsWith('-diffuser');
  const packFirst = (isDiffuser || p.slug === 'discovery-set') && p.image === '/assets/' + p.slug + '.webp';
  const bottleImage = packFirst ? '/bottle/' + p.slug : p.image;
  const boxImage = packFirst ? p.image : p.hoverImage !== p.image ? p.hoverImage : null;
  const campaigns: Record<string, string> = {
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
    { label: isSet ? 'Vials' : 'Bottle', src: bottleImage },
    ...(campaigns[p.slug] ? [{ label: 'Campaign', src: '/assets/' + campaigns[p.slug] }] : []),
    ...(p.slug === 'celi' ? [{ label: 'Campaign', src: '/assets/celi-pedestal.webp' }] : []),
    ...(bottleImage.endsWith('-duo-transparent.webp')
      ? [{ label: 'Presentation', src: '/images/products/' + p.slug + '-duo-main.webp' }]
      : []),
  ];
  const spin = selectedGalleryIndex === galleryImages.length;
  const activeMainImage = galleryImages[selectedGalleryIndex]?.src || bottleImage;
  const guide = wardrobe[p.slug];
  const profile = new Set(p.allNotes?.map((n) => n.toLowerCase()));
  const score = (other: Product) =>
    (other.categoryId === p.categoryId ? 3 : 0) +
    (other.allNotes || []).filter((n) => profile.has(n.toLowerCase())).length;
  const relatedProducts = allProducts
    .filter((other) => other.slug !== p.slug && score(other) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 4);
  const viewed = recent.flatMap((slug) => allProducts.filter((item) => item.slug === slug));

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
      href={url || '#consultation'}
      onClick={
        url
          ? undefined
          : () => {
              const panel = document.querySelector<HTMLDetailsElement>('#consultation');
              if (panel) panel.open = true;
            }
      }
      target={url ? '_blank' : undefined}
      rel="noopener noreferrer"
    >
      {url ? 'Buy on Elixir ↗' : 'Enquire about availability ↗'}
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
                      className="object-contain p-1.5"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = bottleImage;
                      }}
                    />
                  </button>
                ))}
                {stones.includes(p.slug) && (
                  <button
                    type="button"
                    className="turn-control"
                    aria-pressed={spin}
                    onClick={() => setSelectedGalleryIndex(galleryImages.length)}
                  >
                    360°
                  </button>
                )}
              </div>
            )}

            {/* Big Main Stage Image (No padding so image fills the card) */}
            <div className="relative w-full max-sm:max-h-[40svh] aspect-square bg-[#f8f8f8] rounded-[16px] overflow-hidden flex items-center justify-center">
              {spin ? (
                <Turntable slug={p.slug} />
              ) : (
                <>
                  <Viewer
                    src={activeMainImage}
                    label={p.name}
                    gallery={galleryImages}
                    select={setSelectedGalleryIndex}
                  />

                  {/* Main Image */}
                  <div
                    className={`relative flex items-center justify-center transition-all duration-300 ${
                      galleryImages.length > 1 && selectedGalleryIndex === 0
                        ? 'w-[85%] h-[85%]'
                        : 'w-[90%] h-[90%]'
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
                </>
              )}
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

            {url && <Retail key={p.slug} slug={p.slug} />}
            <div className="house-buy">
              {action}
              <button aria-pressed={saved.includes(name)} onClick={() => save(name)}>
                {saved.includes(name) ? '♥ Saved' : '♡ Save to wishlist'}
              </button>
            </div>
            <div className="house-service">
              <Link href={'/boutiques?product=' + p.slug}>Check boutique availability</Link>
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
              <a href={enquiry(p.name)}>Ask the concierge</a>
            </div>

            <div className="edition-tools">
              <button
                disabled={compare.length >= 3 && !compare.includes(p.slug)}
                aria-pressed={compare.includes(p.slug)}
                onClick={() => pick(p.slug)}
              >
                {compare.includes(p.slug) ? 'Remove from comparison' : '+ Compare'}
              </button>
              {compare.length > 0 && (
                <button onClick={showComparison}>View comparison ({compare.length}/3)</button>
              )}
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
            <Consultation key={p.slug} name={p.name} />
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

      {/* Without the notes section below, the stage would meet the next band
          with no breathing room, so it keeps that section's own bottom gap. */}
      {boxImage && (
        <section className="studio-box">
          <Image
            className="edition-reveal"
            src={boxImage}
            width={560}
            height={520}
            alt={p.name + ' presentation'}
          />
          <div>
            <small>Signature · Presentation</small>
            <h2>{cleanProductName}</h2>
            <p>{p.size}</p>
            <Viewer label={p.name + ' presentation'} src={boxImage} />
          </div>
        </section>
      )}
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

      {/* 5. "RELATED PRODUCTS" GRID */}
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
