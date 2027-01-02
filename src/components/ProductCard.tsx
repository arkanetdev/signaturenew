'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export interface ProductCardProps {
  slug: string;
  name: string;
  sub?: string;
  tagline?: string;
  image: string;
  hoverImage?: string;
  notes?: string;
  className?: string;
  imageHeightClass?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  catalog?: boolean;
  priority?: boolean;
}

export function ProductCard({
  slug,
  name,
  sub,
  tagline,
  notes,
  image,
  hoverImage,
  className = '',
  imageHeightClass = 'h-[54vw] sm:h-[310px] md:h-[330px] lg:h-[26vw] lg:max-h-[410px]',
  onClick,
  catalog = false,
  priority = false,
}: ProductCardProps) {
  const coffret = catalog && hoverImage === `/images/products/${slug}-coffret.webp`
    ? `/images/home-editions/${slug}-coffret.webp` : null;
  const subtitle = sub || tagline;

  return (
    <Link
      href={`/collection/${slug}`}
      onClick={onClick}
      draggable={false}
      className={`studio-card group flex flex-col block transition-all select-none cursor-pointer ${className}`}
    >
      {/* Product Image Container (Maison Francis Kurkdjian Soft Luxury Studio Surface) */}
      <div
        className={`relative w-full ${imageHeightClass} bg-[#fafafa] rounded-[2px] p-3 sm:p-6 md:p-8 overflow-hidden pointer-events-none select-none`}
      >
        {/* 1. Default Resting Bottle Display */}
        <div className="w-full h-full relative flex items-center justify-center">
          <Image
            src={image}
            alt={name}
            fill
            priority={priority}
            draggable={false}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={`object-contain object-center transition-all duration-500 ease-out ${
              hoverImage ? 'group-hover:opacity-0 group-focus-visible:opacity-0 group-hover:scale-95' : 'group-hover:scale-105'
            } pointer-events-none select-none`}
          />
        </div>

        {/* 2. Hover Packaging Box Cover */}
        {coffret ? (
          <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-500 z-10">
            <span className="edition-box" data-product={slug}>
              <Image src={coffret} alt="" fill unoptimized className="edition-backdrop" />
              <Image src={coffret} alt="" fill unoptimized className="edition-coffret object-contain" />
            </span>
          </div>
        ) : hoverImage && (
          <div className="absolute inset-0 bg-[#fafafa] p-3 sm:p-3.5 md:p-4 overflow-hidden flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-500 ease-out z-10">
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={hoverImage}
                alt={`${name} Packaging Box`}
                data-packshot
                fill
                draggable={false}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-contain object-center origin-center scale-95 group-hover:scale-100 group-focus-visible:scale-100 transition-transform duration-500 ease-out pointer-events-none select-none"
              />
            </div>
          </div>
        )}

      </div>
      {/* Clean Product Lockup */}
      <div className="mt-4.5 text-center sm:text-left px-1 flex flex-col items-center sm:items-start select-none">
        <h3 className="card-title text-[13px] sm:text-[16px] uppercase text-[#000000] group-hover:text-neutral-600 transition-colors mb-1 font-normal tracking-widest text-center sm:text-left">
          {name}
        </h3>
        {(notes || tagline) && <p className="house-profile">{notes ? notes.split(', ').slice(0,3).join(' · ') : tagline}</p>}
        {subtitle && (
          <p className="small-text text-[#737373] uppercase tracking-wider text-[11.5px] sm:text-[12px] font-light text-center sm:text-left">
            {subtitle}
          </p>
        )}
      </div>
    </Link>
  );
}
