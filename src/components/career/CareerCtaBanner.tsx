'use client';

import React from 'react';
import Image from 'next/image';

interface CareerCtaBannerProps {
  onSendResumeClick: () => void;
}

export function CareerCtaBanner({ onSendResumeClick }: CareerCtaBannerProps) {
  return (
    <section className="relative py-20 sm:py-28 px-6 md:px-12 lg:px-16 overflow-hidden border-b border-black/10 bg-[#fafafa]">
      
      {/* Background Ambience Photography */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30 sm:opacity-40">
        <Image
          src="/hero.webp"
          alt="Signature by Sillage d'Orient luxury perfume ambience with diamonds"
          fill
          sizes="100vw"
          className="object-cover object-right md:object-center filter brightness-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#fafafa] via-[#fafafa]/80 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        {/* Title */}
        <h2 className="heading-section uppercase mb-4 text-[#000000] max-w-2xl mx-auto leading-[1.2]">
          LET&apos;S CREATE BEAUTIFUL EXPERIENCES TOGETHER
        </h2>

        {/* Subtitle */}
        <p className="body-text max-w-xl mx-auto mb-8 text-[#666666] leading-relaxed font-light">
          Don&apos;t see the right role? Send us your resume and we&apos;ll keep you in mind for future opportunities.
        </p>

        {/* Action Button */}
        <div>
          <button
            onClick={onSendResumeClick}
            className="px-9 py-4 bg-[#000000] hover:bg-[#222222] text-white button-text transition-all duration-300 rounded-[2px] shadow-sm hover:shadow-md cursor-pointer inline-flex items-center gap-2 group"
          >
            <span>SEND YOUR RESUME</span>
            <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
          </button>
        </div>

      </div>
    </section>
  );
}
