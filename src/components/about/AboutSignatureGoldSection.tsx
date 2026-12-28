'use client';

import React from 'react';
import Link from 'next/link';

export function AboutSignatureGoldSection() {
  return (
    <section id="signature-gold" className="w-full bg-[#f6f5f3] py-20 sm:py-24 md:py-28">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center space-y-6">
        
        {/* Eyebrow Milestone Badge */}
        <span className="font-display text-[10.5px] sm:text-[11.5px] tracking-[0.28em] uppercase text-[#666666] block font-light">
          CELEBRATION EDITION &bull; 10 YEARS ANNIVERSARY
        </span>

        {/* Heading */}
        <h2 className="heading-section uppercase max-w-3xl mx-auto leading-tight">
          SIGNATURE GOLD
        </h2>

        {/* Clean, Short & Elegant Description */}
        <p className="body-text text-[#444444] max-w-2xl mx-auto leading-relaxed font-light">
          Celebrating a decade of French Haute Parfumerie, Signature Gold wraps your senses in a warm royal bouquet of Osmanthus, magnolia, and vanilla, elevated by noble patchouli and blond tobacco.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
          <Link
            href="/collection"
            className="w-full sm:w-auto px-8 py-4 bg-[#000000] hover:bg-[#222222] text-[#ffffff] button-text transition-all shadow-md rounded-[2px]"
          >
            EXPLORE THE COLLECTION
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-4 bg-[#ffffff] border border-black text-black hover:bg-black hover:text-white button-text transition-all rounded-[2px] shadow-xs"
          >
            CONTACT CONCIERGE
          </Link>
        </div>

      </div>
    </section>
  );
}
