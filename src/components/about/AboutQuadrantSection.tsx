import React from 'react';
import Image from 'next/image';

const QUADRANTS = [
  {
    title: 'A. PASSION & SEDUCTION',
    keywords: ['Desire', 'Intense', 'Mysterious', 'Surprise', 'Delight', 'Wild'],
    description: 'Sensual, intoxicating scents designed to evoke immediate longing, warmth, and mystery.',
    bgHex: 'bg-[#ffffff]',
    borderHex: 'border-black/10',
  },
  {
    title: 'B. POWER & REGAL',
    keywords: ['Precious', 'Aristocratic', 'Sophisticated', 'Empowered', 'Treasured', 'Royal'],
    description: 'Imposing, majestic accords crafted for command, presence, and aristocratic distinction.',
    bgHex: 'bg-[#ffffff]',
    borderHex: 'border-black/10',
  },
  {
    title: 'C. PURITY & PERFECTION',
    keywords: ['Flawless', 'Balanced', 'Goodness', 'Divine', 'Complete', 'Immaculate'],
    description: 'Immortal, harmonious compositions radiating crystalline clarity and spiritual serenity.',
    bgHex: 'bg-[#ffffff]',
    borderHex: 'border-black/10',
  },
  {
    title: 'D. INSPIRING & ENDURING',
    keywords: ['Hope', 'Ancient', 'Immortal', 'Imagination', 'Reactive', 'Magic'],
    description: 'Timeless, transformative elixirs created to ignite creative vision and enduring legacy.',
    bgHex: 'bg-[#ffffff]',
    borderHex: 'border-black/10',
  },
];

export function AboutQuadrantSection() {
  return (
    <section id="quadrant" className="py-20 px-6 md:px-12 bg-[#fafafa] border-b border-black/10">
      <div className="max-w-7xl mx-auto space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="font-display text-3xl sm:text-5xl tracking-[0.1em] uppercase text-[#000000] font-normal">
            A FRAGRANCE FOR EVERY EMOTION
          </h2>
          <p className="font-body text-base text-[#666666] font-light leading-relaxed">
            Every Sillage d&apos;Orient creation maps onto a brand quadrant matrix defining four emotional pillars of human desire: Passion, Power, Purity, and Inspiration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Interactive Vector Quadrant Emblem Diagram */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md aspect-square rounded-[2px] overflow-hidden shadow-xl border border-black/10 bg-[#ffffff] p-6 sm:p-8 flex flex-col justify-between">
              
              {/* Hairline Quadrant Grid */}
              <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 pointer-events-none p-4">
                <div className="border-r border-b border-black/10" />
                <div className="border-b border-black/10" />
                <div className="border-r border-black/10" />
                <div />
              </div>

              {/* Center Monogram Emblem Lockup */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-[#ffffff] border border-black/20 rounded-full shadow-lg flex flex-col items-center justify-center text-center p-2 z-10">
                <Image
                  src="/images/logo.webp"
                  alt="Sillage d'Orient Emblem"
                  width={28}
                  height={28}
                  className="object-contain mb-0.5"
                />
                <span className="font-display text-[8px] tracking-[0.2em] text-[#000000] uppercase font-semibold">
                  SILLAGE
                </span>
                <span className="font-body text-[7px] tracking-widest text-[#666666] uppercase font-light">
                  PARIS
                </span>
              </div>

              {/* Quadrant Labels */}
              <div className="relative z-0 h-full grid grid-cols-2 grid-rows-2 gap-4">
                {/* Top Left: PASSION */}
                <div className="flex flex-col items-start justify-start p-2">
                  <span className="font-display text-[11px] tracking-[0.2em] text-[#000000] uppercase font-semibold mb-1">
                    PASSION
                  </span>
                  <span className="font-body text-[9px] text-[#666666] tracking-wider uppercase font-light">
                    &amp; Seduction
                  </span>
                </div>

                {/* Top Right: POWER */}
                <div className="flex flex-col items-end justify-start text-right p-2">
                  <span className="font-display text-[11px] tracking-[0.2em] text-[#000000] uppercase font-semibold mb-1">
                    POWER
                  </span>
                  <span className="font-body text-[9px] text-[#666666] tracking-wider uppercase font-light">
                    &amp; Regal
                  </span>
                </div>

                {/* Bottom Left: PURITY */}
                <div className="flex flex-col items-start justify-end p-2">
                  <span className="font-display text-[11px] tracking-[0.2em] text-[#3a7d5c] uppercase font-semibold mb-1">
                    PURITY
                  </span>
                  <span className="font-body text-[9px] text-[#666666] tracking-wider uppercase font-light">
                    &amp; Perfection
                  </span>
                </div>

                {/* Bottom Right: INSPIRING */}
                <div className="flex flex-col items-end justify-end text-right p-2">
                  <span className="font-display text-[11px] tracking-[0.2em] text-[#2b4c7e] uppercase font-semibold mb-1">
                    INSPIRING
                  </span>
                  <span className="font-body text-[9px] text-[#666666] tracking-wider uppercase font-light">
                    &amp; Enduring
                  </span>
                </div>
              </div>

            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {QUADRANTS.map((quad) => (
              <div
                key={quad.title}
                className={`${quad.bgHex} border ${quad.borderHex} p-6 rounded-[2px] shadow-sm hover:shadow-md transition-shadow`}
              >
                <h3 className="font-display text-sm tracking-[0.2em] text-[#000000] uppercase font-semibold mb-2">
                  {quad.title}
                </h3>
                <p className="font-body text-xs text-[#666666] font-light mb-4 leading-relaxed">
                  {quad.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {quad.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="bg-[#ffffff] border border-black/10 px-2 py-0.5 text-[10px] font-display tracking-wider uppercase text-[#000000] rounded-[2px]"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
