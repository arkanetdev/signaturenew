import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function BrandStorySection() {
  return (
    <section id="story" className="w-full bg-[#ffffff] overflow-hidden">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 items-stretch min-h-[440px] sm:min-h-[480px] lg:min-h-[500px]">
        
        {/* Left Column: Studio Photo Canvas (Penhaligon's Model) */}
        <div className="relative bg-[#f2f2f2] flex items-center justify-center p-4 sm:p-6 lg:p-8 min-h-[360px] sm:min-h-[420px] lg:min-h-full overflow-hidden">
          <div className="relative w-full h-[340px] sm:h-[400px] lg:h-[450px] flex items-center justify-center">
            <Image
              src="/roseimage.webp"
              alt="Signature Haute Parfumerie luxury rose display"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain object-center drop-shadow-md pointer-events-none"
            />
          </div>
        </div>

        {/* Right Column: Full-Bleed Centered Editorial Story Content (Penhaligon's Model) */}
        <div className="bg-[#fafafa] flex flex-col items-center justify-center text-center p-8 sm:p-14 lg:p-20">
          <div className="max-w-md flex flex-col items-center">
            
            {/* Section Title */}
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl tracking-[0.22em] text-[#000000] uppercase font-normal mb-6 leading-tight">
              A HERITAGE OF<br />SOPHISTICATION
            </h2>

            {/* Story Narrative */}
            <p className="font-body text-xs sm:text-[14px] leading-relaxed text-[#666666] mb-10 font-light max-w-sm">
              Sillage d&apos;Orient is born from the meeting of French savoir-faire and the richness of Oriental inspiration. Each fragrance is a jewel, crafted with the finest ingredients by masters of perfumery in France.
            </p>

            {/* Editorial CTA Link with Underline */}
            <Link
              href="/about#heritage"
              className="inline-flex flex-col items-center group cursor-pointer"
            >
              <span className="font-display text-xs sm:text-[13px] tracking-[0.24em] uppercase text-[#000000] group-hover:text-neutral-600 transition-colors font-medium underline underline-offset-[8px] decoration-1 decoration-black">
                READ THE STORY
              </span>
            </Link>

          </div>
        </div>

      </div>
    </section>
  );
}

