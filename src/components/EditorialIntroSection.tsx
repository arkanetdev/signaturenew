import React from 'react';

export function EditorialIntroSection() {
  return (
    <section className="pt-12 sm:pt-16 md:pt-20 pb-[50px] px-6 bg-[#ffffff] text-center relative z-10">
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        
        {/* Editorial Subheading / Eyebrow */}
        <span className="eyebrow-serif text-[#000000] text-[11px] sm:text-xs tracking-[0.28em] uppercase mb-3 font-light">
          HAUTE PARFUMERIE FRANÇAISE
        </span>

        {/* Section Heading (Matching Reference Diptyque Luxury Editorial Style) */}
        <h2 className="heading-section text-2xl sm:text-3xl md:text-4xl text-[#000000] font-light tracking-wide mb-5 uppercase">
          The Signature Collection
        </h2>

        {/* Brand Narrative from Sillage d'Orient Signature PDF */}
        <p className="body-text text-[17px] leading-relaxed text-[#666666] max-w-2xl mb-4 font-light">
          Sillage d&apos;Orient signature fragrances hold the names of precious stones and materials sought by kings and queens since the dawn of time. A celebration of unspoken connection and rare essences, crafted in France by masters of the perfuming craft.
        </p>

        {/* Iconic Brand Tagline Quote from PDF */}
        <p className="font-display italic text-sm sm:text-base text-[#000000] font-light tracking-wide">
          &ldquo;To wear it, is to wield its power.&rdquo;
        </p>

      </div>
    </section>
  );
}
