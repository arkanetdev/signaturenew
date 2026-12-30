'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const SHELF_BOTTLES = [
  {
    name: 'Muse',
    src: '/images/products/muse-duo-transparent.webp',
    href: '/collection/muse',
  },
  {
    name: 'Ambre',
    src: '/images/products/ambre-duo-transparent.webp',
    href: '/collection/ambre',
  },
  {
    name: 'Diamond',
    src: '/images/products/diamond-duo-transparent.webp',
    href: '/collection/diamond',
  },
  {
    name: 'Aura',
    src: '/images/products/aura-duo-transparent.webp',
    href: '/collection/aura',
  },
  {
    name: 'Charm',
    src: '/images/products/charm-duo-transparent.webp',
    href: '/collection/charm',
  },
];

export function CatalogGrid() {
  return (
    <section
      aria-label="Discover Your Stone"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#ffffff] via-[#f7f5f2] to-[#f1eee9]"
    >
      <div className="relative flex flex-col items-center justify-end pt-8 sm:pt-10 md:pt-12 pb-0">
        <h2
          className="pointer-events-none select-none text-center font-bold uppercase tracking-[0.04em] text-black/[0.06] leading-[0.85] text-[15.5vw] sm:text-[14.5vw] md:text-[13.5vw] lg:text-[12.5vw] translate-y-[18%] z-0"
          aria-label="Signature Collection"
        >
          SIGNATURE
        </h2>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 flex items-end justify-center gap-2 sm:gap-5 md:gap-8">
          {SHELF_BOTTLES.map((bottle) => (
            <Link
              key={bottle.name}
              href={bottle.href}
              aria-label={`Explore ${bottle.name}`}
              className="group relative flex-1 max-w-[140px] aspect-[3/4] flex items-end justify-center transition-transform duration-500 ease-out hover:-translate-y-2"
            >
              <Image
                src={bottle.src}
                alt={`${bottle.name} Eau de Parfum`}
                fill
                sizes="(max-width: 640px) 18vw, (max-width: 1024px) 16vw, 190px"
                className="object-contain object-bottom drop-shadow-[0_18px_22px_rgba(0,0,0,0.22)]"
              />
            </Link>
          ))}
        </div>
      </div>

      <div className="relative z-20 w-full bg-gradient-to-b from-[#f5f2ed] to-[#ebe7e0] border-t border-black/10 py-6 sm:py-7 md:py-8 px-6 text-center">
        <p className="text-xs sm:text-sm md:text-base tracking-[0.22em] uppercase text-[#1e191b] font-medium max-w-xl mx-auto leading-relaxed">
          #CRAFTEDSCENT FOR
          <br />
          TRUE PRESENCE
        </p>

        <div className="mt-4">
          <Link
            href="/collection"
            className="inline-flex items-center justify-center rounded-full bg-[#1a1517] text-white px-8 py-3 text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase transition-all duration-300 hover:bg-black hover:scale-[1.02] shadow-sm"
          >
            SHOP NOW
          </Link>
        </div>
      </div>
    </section>
  );
}
