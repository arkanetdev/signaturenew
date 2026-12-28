'use client';

import React from 'react';
import Image from 'next/image';

export function CareerWhyJoinSection() {
  const benefits = [
    {
      id: 'salary',
      text: 'Competitive salary and performance bonuses',
      icon: (
        <svg className="w-5 h-5 text-[#000000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.3} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      id: 'health',
      text: 'Health & wellness benefits',
      icon: (
        <svg className="w-5 h-5 text-[#000000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.3} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
    },
    {
      id: 'learning',
      text: 'Learning & development opportunities',
      icon: (
        <svg className="w-5 h-5 text-[#000000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.3} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
    {
      id: 'culture',
      text: 'Collaborative and inclusive culture',
      icon: (
        <svg className="w-5 h-5 text-[#000000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.3} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      id: 'discounts',
      text: 'Employee discounts on our fragrances',
      icon: (
        <svg className="w-5 h-5 text-[#000000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.3} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-16 sm:py-24 px-6 md:px-12 lg:px-16 bg-[#ffffff] border-b border-black/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Fragrance with Roses Image */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <div className="relative w-full max-w-[540px] aspect-[4/3] sm:aspect-[1.1] rounded-sm overflow-hidden flex items-center justify-center">
            <Image
              src="/roseimage.webp"
              alt="Signature by Sillage d'Orient Rose Haute Parfumerie with blooming roses"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain object-center filter drop-shadow-sm"
            />
          </div>
        </div>

        {/* Right Column: Why Join Us Content */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          
          {/* Main Section Heading */}
          <h2 className="heading-section uppercase mb-2 text-[#000000]">
            WHY JOIN US
          </h2>

          {/* Subtitle */}
          <p className="eyebrow-serif text-[#000000] block mb-6 font-light">
            MORE THAN A JOB, A JOURNEY
          </p>


          {/* Perks List with Luxury SVG Icons */}
          <div className="space-y-5 w-full">
            {benefits.map((benefit) => (
              <div key={benefit.id} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#ffffff] border border-black/15 flex items-center justify-center flex-shrink-0 shadow-2xs">
                  {benefit.icon}
                </div>
                <span className="body-text !text-base sm:!text-[17px] text-[#000000] font-normal tracking-wide">
                  {benefit.text}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
