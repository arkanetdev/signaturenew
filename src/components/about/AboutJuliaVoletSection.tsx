import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function AboutJuliaVoletSection() {
  return (
    <section id="julia-volet" className="w-full bg-[#f6f5f3] py-20 sm:py-24 md:py-28 border-y border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[3/4] rounded-[2px] overflow-hidden border border-black/10 bg-[#ffffff] shadow-md">
              <Image
                src="/images/pdf-extracted-named/power-of-scent-julia-volet-signature.webp"
                alt="Julia Volet Scent Creator for Sillage d'Orient"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
            </div>
            <div className="absolute top-4 left-4 bg-[#000000] px-4 py-2.5 border border-white/20 rounded-[2px] shadow-md z-10">
              <span className="font-[family-name:var(--font-body)] font-semibold text-xs tracking-[0.22em] uppercase text-[#ffffff] block mb-0.5">
                JULIA VOLET
              </span>
              <span className="font-[family-name:var(--font-body)] font-normal text-[10px] tracking-[0.15em] uppercase text-neutral-400 block font-light">
                MASTER SCENT CREATOR
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="font-display text-[10.5px] sm:text-[11.5px] tracking-[0.28em] uppercase text-[#666666] block font-light">
              HAUTE PARFUMERIE COLLABORATION
            </span>

            <h2 className="heading-section uppercase">
              THE POWER OF SCENT BY JULIA VOLET
            </h2>

            <p className="body-text font-light text-[#444444] leading-relaxed">
              Julia Volet is an entrepreneur and founder of Julia Volet Botanics who ventured into the world of luxury fragrances by becoming the perfumer and scent creator of &ldquo;The Power of Scent Collection&rdquo; for Sillage d&apos;Orient.
            </p>

            <blockquote className="bg-[#ffffff] border-l-2 border-black p-6 sm:p-7 rounded-[2px] shadow-xs italic body-text text-[#000000] font-light">
              &ldquo;When creating The Power of Scent Collection for Sillage d&apos;Orient, I was inspired by scents of the Old World and I aimed to recreate the original fragrances of rose, oud, musk, and santal with a touch of elegance and sophistication while staying true to their essence.&rdquo;
            </blockquote>

            <div className="pt-2">
              <Link
                href="/collection?tab=power-of-scent"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#000000] hover:bg-[#222222] text-[#ffffff] button-text transition-all shadow-md rounded-[2px]"
              >
                <span>DISCOVER THE POWER OF SCENT COLLECTION</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
