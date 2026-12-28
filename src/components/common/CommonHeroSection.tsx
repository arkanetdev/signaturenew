'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export interface CommonHeroProps {
  /** Main heading (string or JSX like <>LINE 1<br/>LINE 2</>) */
  title: React.ReactNode;
  /** Optional custom class for title heading */
  titleClassName?: string;
  /** Description paragraph text */
  description: React.ReactNode;
  /** Button label */
  buttonText?: string;
  /** If linking to a URL or hash */
  buttonHref?: string;
  /** If triggering a click handler (e.g. smooth scroll) */
  onButtonClick?: () => void;
  /** Background image path (defaults to '/herotest.webp' across all pages) */
  bgImage?: string;
  /** Multiple background images for rotating hero slideshow */
  bgImages?: string[];
  /** Alt text for background image */
  bgAlt?: string;
  /** Sub-footer text (e.g. 'PARIS | FRANCE'). If empty, retains exact invisible height */
  subFooterText?: React.ReactNode;
  /** Hide sub-footer text while preserving exact layout height */
  hideSubFooter?: boolean;
  /** Optional custom class for background image (e.g. mobile focal point alignment) */
  imageClassName?: string;
  /** Optional custom class per image in bgImages (e.g. for multi-slide slideshows) */
  imageClassNames?: string[];
  /** Optional custom class for description paragraph */
  descriptionClassName?: string;
}

export function CommonHeroSection({
  title,
  titleClassName,
  description,
  buttonText,
  buttonHref,
  onButtonClick,
  bgImage = '/hero-home-1.webp',
  bgImages,
  bgAlt = "Signature Sillage D'Orient luxury perfume hero background",
  subFooterText,
  hideSubFooter = false,
  imageClassName,
  imageClassNames,
  descriptionClassName,
}: CommonHeroProps) {
  const images = bgImages && bgImages.length > 0 ? bgImages : [bgImage];
  const [currentIdx, setCurrentIdx] = useState(0);

  // Rotate images automatically when multiple hero images are provided
  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative bg-[#ffffff] overflow-hidden px-6 md:px-12 min-h-[85vh] sm:min-h-[85vh] md:min-h-[95vh] flex items-end md:items-center justify-start md:justify-center pt-[78px] md:pt-[92px] pb-7 sm:pb-10 md:py-0 border-b border-black/10 md:border-b-0">
      
      {/* Full-Bleed Hero Background Photography: seamless on mobile (top-0) and cleanly below single-row navbar on desktop (lg:top-[70px]) */}
      <div className="absolute inset-x-0 bottom-0 top-0 lg:top-[70px] z-0">
        {images.map((img, idx) => (
          <div
            key={img}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentIdx ? 'opacity-100 z-1' : 'opacity-0 z-0'
            }`}
          >
            <Image
              src={img}
              alt={`${bgAlt} slide ${idx + 1}`}
              fill
              priority={idx === 0}
              {...(idx > 0 ? { loading: 'lazy' as const } : {})}
              sizes="100vw"
              className={`object-cover ${
                imageClassNames?.[idx] ||
                (img.includes('hero-home-2') ? 'hero-img-home-2' : '') ||
                imageClassName ||
                'object-[center_top] md:object-[center_top]'
              }`}
            />
          </div>
        ))}
      </div>

      {/* Slide Indicators for Multi-Image Hero */}
      {images.length > 1 && (
        <div className="absolute bottom-6 right-6 md:right-12 z-20 flex items-center gap-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIdx(idx)}
              aria-label={`Go to hero slide ${idx + 1}`}
              className={`h-1 transition-all duration-500 rounded-full cursor-pointer ${
                idx === currentIdx ? 'w-6 bg-black' : 'w-2 bg-black/25 hover:bg-black/50'
              }`}
            />
          ))}
        </div>
      )}

      {/* Clean linear gradient on mobile: ensures high-contrast text visibility over all hero image slides */}
      <div 
        className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/70 via-45% to-transparent md:hidden z-10 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20 px-0">
        
        {/* Left Column: Hero Copy & CTA */}
        <div className="lg:col-span-7 flex flex-col items-start text-left pt-0 md:pt-14 lg:pt-16">
          
          {/* Main Title (Level 1) */}
          <h1 className={`heading-hero uppercase mb-2.5 sm:mb-5 text-[#000000] leading-[1.12] sm:leading-[1.08] ${titleClassName || 'text-[24px] sm:text-[32px] md:!text-hero'}`}>
            {title}
          </h1>

          {/* Copy Paragraph */}
          <p className={`body-text !text-[#554f4f] text-[13.5px] sm:text-[15px] md:!text-[18px] leading-relaxed text-[#000000] mb-4 sm:mb-[30px] font-normal [text-wrap:balance] ${descriptionClassName || 'max-w-[19rem] sm:max-w-[480px]'}`}>
            {description}
          </p>

          {/* Solid Black Rectangular Button */}
          {buttonText && (
            buttonHref ? (
              <Link
                href={buttonHref}
                className="px-6 py-3 sm:px-8 sm:py-4 bg-[#000000] text-white text-[11px] sm:text-xs tracking-[0.2em] font-medium uppercase hover:bg-[#222222] transition-all duration-300 shadow-sm hover:shadow-md mb-5 sm:mb-8 rounded-[2px]"
              >
                {buttonText}
              </Link>
            ) : (
              <button
                onClick={onButtonClick}
                type="button"
                className="px-6 py-3 sm:px-8 sm:py-4 bg-[#000000] text-white text-[11px] sm:text-xs tracking-[0.2em] font-medium uppercase hover:bg-[#222222] transition-all duration-300 shadow-sm hover:shadow-md mb-5 sm:mb-8 rounded-[2px] cursor-pointer"
              >
                {buttonText}
              </button>
            )
          )}

          {/* Sub-footer Text */}
          <div
            className={`eyebrow-serif text-[10.5px] sm:text-xs tracking-[0.25em] text-[#000000] ${hideSubFooter ? 'invisible select-none' : ''}`}
            aria-hidden={hideSubFooter ? 'true' : undefined}
          >
            {subFooterText || (
              <>PARIS &nbsp;&nbsp;|&nbsp;&nbsp; FRANCE</>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
