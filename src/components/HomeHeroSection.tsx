'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function HomeHeroSection() {
  return (
    <section
      aria-label="Signature Home Hero"
      className="relative w-full min-h-[86vh] md:min-h-[90vh] flex items-center overflow-hidden pt-[84px] pb-12 px-6 md:px-14 bg-gradient-to-b from-[#fcfaf7] via-[#f6f1e9] to-[#ede5d8] text-[#141210]"
    >
      {/* Subtle gold hairline accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#c5a059]/60 to-transparent"
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-12 items-center gap-10 md:gap-8">
        {/* Left editorial copy */}
        <div className="md:col-span-6 text-center md:text-left">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#9e7b3b] font-semibold mb-4">
            French Haute Parfumerie
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-[0.06em] uppercase text-[#141210] leading-[1.08]">
            Sillage
            <br />
            d&apos;Orient
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#4a443c] max-w-md mx-auto md:mx-0 leading-relaxed">
            To bottle each Sillage d&apos;Orient fragrance is to capture the mystery of scent within.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-4">
            <Link
              href="/collection"
              className="inline-flex items-center justify-center rounded-full bg-[#141210] text-[#fcfaf7] px-8 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase transition-all duration-300 hover:bg-[#2a2520]"
            >
              Discover the Collection
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full border border-[#c5a059] text-[#141210] px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase transition-all duration-300 hover:bg-[#c5a059]/10"
            >
              Our Story
            </Link>
          </div>
        </div>

        {/* Right luxury bottle showcase */}
        <div className="md:col-span-6 flex items-center justify-center">
          <div className="relative w-[240px] sm:w-[300px] md:w-[360px] aspect-[3/4]">
            <Image
              src="/images/products/diamond-og-bottle.webp"
              alt="Signature by Sillage d'Orient Diamond Eau de Parfum"
              fill
              priority
              sizes="(max-width: 640px) 240px, (max-width: 768px) 300px, 360px"
              className="object-contain drop-shadow-[0_24px_38px_rgba(20,18,16,0.18)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
