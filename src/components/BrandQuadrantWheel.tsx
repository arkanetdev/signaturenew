'use client';

import React from 'react';
import Image from 'next/image';

type QuadrantDimension = {
  id: string;
  title: string;
  description: string;
  iconPath: string;
};

const QUADRANT_DIMENSIONS: QuadrantDimension[] = [
  {
    id: 'enduring-power',
    title: 'ENDURING POWER',
    description: 'Fragrances that leave a lasting impression, crafted to be remembered.',
    iconPath: '/images/brand/icon-enduring-power.webp',
  },
  {
    id: 'passion',
    title: 'PASSION',
    description: 'Made with passion and artistry, from our hearts to yours.',
    iconPath: '/images/brand/icon-passion.webp',
  },
  {
    id: 'regal',
    title: 'REGAL',
    description: 'Inspired by royalty, created for those who carry themselves with grace.',
    iconPath: '/images/brand/icon-regal.webp',
  },
  {
    id: 'inspiring',
    title: 'INSPIRING',
    description: 'Fragrances that inspire confidence, dreams, and new beginnings.',
    iconPath: '/images/brand/icon-inspiring.webp',
  },
  {
    id: 'seductive',
    title: 'SEDUCTIVE',
    description: 'Captivating blends that charm the senses and create irresistible allure.',
    iconPath: '/images/brand/icon-seductive.webp',
  },
  {
    id: 'perfect-purity',
    title: 'PERFECT PURITY',
    description: 'Pure ingredients and craftsmanship for the truest expression of luxury.',
    iconPath: '/images/brand/icon-perfect-purity.webp',
  },
];

export function BrandQuadrantWheel() {
  return (
    <section
      id="quadrant"
      className="py-6 sm:py-10 md:py-14 lg:py-16 xl:py-20 px-6 sm:px-10 lg:px-6 xl:px-12 bg-[#ffffff] text-[#000000] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* On mobile: clean luxury vertical stack with horizontal dividers (matching BrandPillarsBar) */}
        {/* On desktop: horizontal row with vertical dividers, sized to fit 1024px without overflow */}
        <div className="w-full max-w-xl lg:max-w-none mx-auto divide-y divide-[#e8e8e8] lg:divide-y-0 flex flex-col lg:flex-row items-stretch lg:items-center justify-between lg:gap-3 xl:gap-6 2xl:gap-10">
          
          {/* Item 1: Enduring Power */}
          <div className="py-9 sm:py-10 lg:py-0 w-full lg:w-auto flex-1">
            <div className="w-full max-w-[360px] xs:max-w-[390px] sm:max-w-[420px] mx-auto lg:mx-0 flex items-center gap-7 sm:gap-8 lg:gap-3 xl:gap-4">
              <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
                <Image
                  src="/images/brand/icon-enduring-power.webp"
                  alt="Enduring Power emblem"
                  fill
                  sizes="48px"
                  className="object-contain filter brightness-0 opacity-90"
                />
              </div>
              <div className="flex flex-col text-left">
                <h3 className="font-display text-[15px] sm:text-[16px] lg:text-[12px] xl:text-[13.5px] tracking-[0.14em] xl:tracking-[0.2em] uppercase font-medium text-[#000000] whitespace-nowrap leading-snug">
                  ENDURING POWER
                </h3>
                <p className="font-body text-[13px] sm:text-[13.5px] lg:text-[11px] xl:text-[12px] text-[#555555] font-light mt-0.5 leading-tight">
                  Crafted for a lasting impression
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Visual Divider 1 */}
          <div className="hidden lg:block w-[1px] h-8 xl:h-10 bg-black/15 flex-shrink-0" />

          {/* Item 2: Passion & Seduction */}
          <div className="py-9 sm:py-10 lg:py-0 w-full lg:w-auto flex-1">
            <div className="w-full max-w-[360px] xs:max-w-[390px] sm:max-w-[420px] mx-auto lg:mx-0 flex items-center gap-7 sm:gap-8 lg:gap-3 xl:gap-4">
              <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
                <Image
                  src="/images/brand/icon-passion.webp"
                  alt="Passion & Seduction emblem"
                  fill
                  sizes="48px"
                  className="object-contain filter brightness-0 opacity-90"
                />
              </div>
              <div className="flex flex-col text-left">
                <h3 className="font-display text-[15px] sm:text-[16px] lg:text-[12px] xl:text-[13.5px] tracking-[0.14em] xl:tracking-[0.2em] uppercase font-medium text-[#000000] whitespace-nowrap leading-snug">
                  PASSION &amp; SEDUCTION
                </h3>
                <p className="font-body text-[13px] sm:text-[13.5px] lg:text-[11px] xl:text-[12px] text-[#555555] font-light mt-0.5 leading-tight">
                  Sensual blends of pure artistry
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Visual Divider 2 */}
          <div className="hidden lg:block w-[1px] h-8 xl:h-10 bg-black/15 flex-shrink-0" />

          {/* Item 3: Regal Heritage */}
          <div className="py-9 sm:py-10 lg:py-0 w-full lg:w-auto flex-1">
            <div className="w-full max-w-[360px] xs:max-w-[390px] sm:max-w-[420px] mx-auto lg:mx-0 flex items-center gap-7 sm:gap-8 lg:gap-3 xl:gap-4">
              <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
                <Image
                  src="/images/brand/icon-regal.webp"
                  alt="Regal Heritage emblem"
                  fill
                  sizes="48px"
                  className="object-contain filter brightness-0 opacity-90"
                />
              </div>
              <div className="flex flex-col text-left">
                <h3 className="font-display text-[15px] sm:text-[16px] lg:text-[12px] xl:text-[13.5px] tracking-[0.14em] xl:tracking-[0.2em] uppercase font-medium text-[#000000] whitespace-nowrap leading-snug">
                  REGAL HERITAGE
                </h3>
                <p className="font-body text-[13px] sm:text-[13.5px] lg:text-[11px] xl:text-[12px] text-[#555555] font-light mt-0.5 leading-tight">
                  Inspired by royal distinction
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Visual Divider 3 */}
          <div className="hidden lg:block w-[1px] h-8 xl:h-10 bg-black/15 flex-shrink-0" />

          {/* Item 4: Perfect Purity */}
          <div className="py-9 sm:py-10 lg:py-0 w-full lg:w-auto flex-1">
            <div className="w-full max-w-[360px] xs:max-w-[390px] sm:max-w-[420px] mx-auto lg:mx-0 flex items-center gap-7 sm:gap-8 lg:gap-3 xl:gap-4">
              <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
                <Image
                  src="/images/brand/icon-perfect-purity.webp"
                  alt="Perfect Purity emblem"
                  fill
                  sizes="48px"
                  className="object-contain filter brightness-0 opacity-90"
                />
              </div>
              <div className="flex flex-col text-left">
                <h3 className="font-display text-[15px] sm:text-[16px] lg:text-[12px] xl:text-[13.5px] tracking-[0.14em] xl:tracking-[0.2em] uppercase font-medium text-[#000000] whitespace-nowrap leading-snug">
                  PERFECT PURITY
                </h3>
                <p className="font-body text-[13px] sm:text-[13.5px] lg:text-[11px] xl:text-[12px] text-[#555555] font-light mt-0.5 leading-tight">
                  The truest expression of luxury
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}