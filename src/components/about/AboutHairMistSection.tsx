import React from 'react';
import Link from 'next/link';

export function AboutHairMistSection() {
  return (
    <section className="w-full bg-[#f6f5f3] py-20 sm:py-24 md:py-28">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center space-y-6">
        <span className="font-display text-[10.5px] sm:text-[11.5px] tracking-[0.28em] uppercase text-[#666666] block font-light">
          PRECIOUS STONE INFUSIONS
        </span>
        <h2 className="heading-section uppercase max-w-3xl mx-auto leading-tight">
          HAIR MISTS
        </h2>
        <p className="body-text text-[#444444] max-w-2xl mx-auto leading-relaxed font-light">
          Since the time of kings and queens, emperors and empresses, perfume has brought prestige to its wearer. Perfuming hair is a delicate gesture in the art of perfume meant to keep you smelling divine through the day. Sillage d&apos;Orient proposes a new perfumed hair mist capturing the mystery of scent within precious stones.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
          <Link
            href="/collection"
            className="w-full sm:w-auto px-8 py-4 bg-[#000000] hover:bg-[#222222] text-[#ffffff] button-text transition-all shadow-md rounded-[2px]"
          >
            EXPLORE FULL COLLECTION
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
