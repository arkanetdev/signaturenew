'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const DISPLAY_TABS = [
  {
    id: 'gondola',
    label: 'BOUTIQUE WALL GONDOLA',
    image: '/images/pdf-extracted-named/gondola-retail-boutique-unit.webp',
    specs: [
      { label: 'Materials', val: 'Brushed brass hairline metal, black matte lacquered wood & warm 2700K LED.' },
      { label: 'Dimensions', val: '120cm Width × 220cm Height × 45cm Depth modular wall bay.' },
      { label: 'Tester Pedestals', val: 'Heavy magnetic stone blocks matching each gemstone swatch.' },
      { label: 'Merchandising', val: 'Tier 1 displays the 6 Signature Gemstones; Tier 2 displays Power of Scent.' },
    ],
  },
  {
    id: 'counter',
    label: 'ILLUMINATED COUNTER UNIT',
    image: '/images/pdf-extracted-named/counter-display-illuminated.webp',
    specs: [
      { label: 'Materials', val: 'Gold-anodized aluminum with translucent alabaster light diffusers.' },
      { label: 'Footprint', val: '65cm Width × 40cm Depth counter top footprint.' },
      { label: 'Display Capacity', val: '6 tester bottles + 12 boxed back-stock slots.' },
      { label: 'Illumination', val: 'Integrated touch-dimmable perimeter LED halo.' },
    ],
  },
  {
    id: 'flagship',
    label: 'FLAGSHIP STORE WALL BAY',
    image: '/images/pdf-extracted-named/flagship-store-wall-bay.webp',
    specs: [
      { label: 'Architecture', val: 'Custom floor-to-ceiling recessed niche with brushed gold frame.' },
      { label: 'Backdrop', val: 'Textured cream travertine marble paneling.' },
      { label: 'Security', val: 'Concealed magnetic locking storage drawers at base.' },
      { label: 'Signage', val: 'Backlit Sillage d\'Orient gold monogram crest.' },
    ],
  },
];

export function PlanogramSection() {
  const [activeTab, setActiveTab] = useState(0);

  const current = DISPLAY_TABS[activeTab];

  return (
    <section id="trade" className="py-24 px-6 md:px-12 bg-[#ffffff] text-[#000000] border-t border-black/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl sm:text-5xl tracking-[0.12em] text-[#000000] uppercase mb-4 font-normal">
            BOUTIQUE GONDOLA & PLANOGRAM
          </h2>
          <p className="font-body italic text-base sm:text-lg text-[#666666] max-w-2xl mx-auto font-light">
            Architectural display guidelines for department stores, niche perfumery counters, and flagship retail environments.
          </p>

          {/* Interactive Specification Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {DISPLAY_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(idx)}
                className={`px-5 py-2.5 font-display text-[10px] tracking-[0.2em] uppercase transition-all duration-300 rounded-[2px] border ${
                  activeTab === idx
                    ? 'bg-[#000000] text-white border-black shadow-md font-semibold'
                    : 'bg-[#fafafa] text-[#000000] border-black/10 hover:border-black'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Minimalist Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Interactive Retail Photography Display */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full aspect-[4/3] rounded-[2px] overflow-hidden shadow-2xl border border-black/10 bg-[#ffffff]">
              <Image
                key={current.id}
                src={current.image}
                alt={current.label}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-contain p-3 transition-all duration-700"
              />
            </div>
          </div>

          {/* Right Column: Clean Minimalist Lockup */}
          <div className="lg:col-span-6 flex flex-col items-start text-left px-2 sm:px-4">

            <h3 className="font-display text-3xl sm:text-4xl text-[#000000] uppercase tracking-[0.08em] font-normal leading-[1.15] mb-5">
              {current.label}
            </h3>

            {/* Spec Bullet List */}
            <ul className="space-y-4 font-body text-sm text-[#666666] font-light mb-8 max-w-lg">
              {current.specs.map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <span className="text-black font-bold mt-0.5">&bull;</span>
                  <span>
                    <strong className="text-[#000000] font-semibold">{item.label}:</strong> {item.val}
                  </span>
                </li>
              ))}
            </ul>

            {/* Hairline Black Button */}
            <a
              href="mailto:trade@sillagedorient.com"
              className="inline-flex items-center gap-3 px-8 py-3.5 border border-black text-[#000000] font-display text-xs tracking-[0.25em] uppercase font-semibold hover:bg-black hover:text-white transition-all duration-300 shadow-sm rounded-[2px]"
            >
              <span>REQUEST RETAILER SPEC SHEET</span>
              <span>&rarr;</span>
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}
