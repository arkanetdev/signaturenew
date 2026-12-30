import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const INGREDIENT_CARDS = [
  {
    slug: 'charm',
    name: 'CHARM',
    subtitle: 'Enchanting Allure',
    image: '/charm.webp',
  },
  {
    slug: 'oud',
    name: 'OUD',
    subtitle: 'Mystic Allure',
    image: '/oud.webp',
  },
  {
    slug: 'rose',
    name: 'ROSE',
    subtitle: 'Eternal Romance',
    image: '/images/new/rose-lifestyle.jpg',
  },
];

export function PowerOfScentSection() {
  return (
    <section className="py-16 md:py-20 lg:py-24 px-[40px] bg-[#f2f2f2] w-full">
      <div className="w-full">
        
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="font-display text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#666666] mb-3 block font-light">
            THE EMOTIONAL SPECTRUM
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-[#000000] font-light tracking-[0.16em] uppercase">
            A FRAGRANCE FOR EVERY EMOTION
          </h2>
        </div>

        {/* 3 Large Editorial Mood Cards (Matching Jo Malone 3-Column Reference) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 xl:gap-12 mb-14 md:mb-16">
          {INGREDIENT_CARDS.map((card) => (
            <Link
              key={card.slug}
              href={`/collection/${card.slug}`}
              className="group flex flex-col items-center text-center cursor-pointer"
            >
              {/* Photographic Card with 1/1 Square Aspect Ratio */}
              <div className="relative w-full aspect-square rounded-[2px] overflow-hidden bg-[#f5f5f5] shadow-sm">
                <Image
                  src={card.image}
                  alt={`${card.name} ${card.subtitle} ingredient photography`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Clean Minimal Typography Below Image */}
              <div className="mt-5 sm:mt-6 flex flex-col items-center">
                <h3 className="font-display text-base sm:text-[17px] tracking-[0.2em] uppercase text-[#000000] font-medium transition-colors group-hover:text-neutral-600">
                  {card.name}
                </h3>
                <p className="font-body text-xs sm:text-[13px] text-[#666666] font-light tracking-[0.04em] mt-1 mb-2.5">
                  {card.subtitle}
                </p>
                <span className="font-body text-sm sm:text-[14.5px] text-[#444444] group-hover:text-[#000000] font-light transition-colors">
                  Discover
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Centered Link CTA */}
        <div className="text-center pt-2">
          <Link
            href="/collection"
            className="inline-flex items-center gap-3 font-display text-xs sm:text-[13px] tracking-[0.22em] uppercase text-[#000000] hover:text-neutral-600 transition-colors group font-medium"
          >
            <span>EXPLORE ALL FRAGRANCES</span>
            <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
