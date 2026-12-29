import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function LifestyleGallery() {
  return (
    <section className="bg-[#f2f2f2] py-[80px] px-4 sm:px-8 md:px-12 overflow-hidden">
      <div className="w-full max-w-[1000px] mx-auto flex flex-col items-center text-center">

        {/* 1000px Width x 500px Height Photographic Hero Card */}
        <div className="relative w-full max-w-[1000px] h-[340px] sm:h-[420px] md:h-[500px] max-h-[500px] overflow-hidden rounded-[2px] shadow-sm">
          <Image
            src="/lifecycles.webp"
            alt="Inspired by Precious Stones by Sillage d'Orient Fragrance Collection"
            fill
            sizes="(max-width: 1000px) 100vw, 1000px"
            className="object-cover object-center"
          />
        </div>

        {/* Centered Editorial Content */}
        <div className="mt-8 sm:mt-10 max-w-2xl flex flex-col items-center">
          <h2 className="font-display text-xl sm:text-2xl md:text-3xl tracking-[0.2em] uppercase text-[#111111] font-normal leading-tight">
            INSPIRED BY PRECIOUS STONES
          </h2>

          <p className="font-body text-xs sm:text-sm md:text-[15px] text-[#666666] font-light leading-relaxed mt-3.5 max-w-lg">
            For some, the power of a perfectly formed gem lies in its beguiling secret. In pure fragrance, we find a jewel in our nature.
          </p>

          {/* Centered Solid Black Action Button */}
          <Link
            href="/collection"
            className="mt-6 sm:mt-8 px-8 sm:px-10 py-3.5 sm:py-4 bg-[#1a1a1a] text-white font-display text-xs sm:text-[12.5px] tracking-[0.2em] uppercase hover:bg-[#000000] hover:tracking-[0.24em] transition-all duration-300 shadow-sm hover:shadow-md inline-block rounded-[2px]"
          >
            DISCOVER THE COLLECTION
          </Link>
        </div>

      </div>
    </section>
  );
}
