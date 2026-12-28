'use client';

import React from 'react';

export function CareerValuesSection() {
  const values = [
    {
      id: 'excellence',
      title: 'EXCELLENCE',
      description: 'We pursue the highest standards in everything we do.',
      icon: (
        <svg className="w-6 h-6 text-[#000000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M12 3L2 12l10 9 10-9-10-9z" />
        </svg>
      ),
    },
    {
      id: 'creativity',
      title: 'CREATIVITY',
      description: 'We encourage bold ideas and celebrate innovation.',
      icon: (
        <svg className="w-6 h-6 text-[#000000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
    },
    {
      id: 'collaboration',
      title: 'COLLABORATION',
      description: 'We grow stronger together through trust and teamwork.',
      icon: (
        <svg className="w-6 h-6 text-[#000000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      id: 'passion',
      title: 'PASSION',
      description: 'We are passionate about fragrance and the experience.',
      icon: (
        <svg className="w-6 h-6 text-[#000000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-8 sm:py-10 md:py-12 px-6 md:px-12 bg-[#fafafa] border-t border-b border-black/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-0">
        {values.map((val, index) => (
          <div
            key={val.id}
            className={`flex items-center gap-4 justify-start sm:justify-start lg:justify-center py-3.5 px-3 sm:py-2 ${
              index < values.length - 1
                ? 'border-b sm:border-b-0 sm:border-r border-black/10 lg:border-r'
                : ''
            }`}
          >
            {/* Left Icon */}
            <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center text-[#000000]">
              {val.icon}
            </div>

            {/* Right Text */}
            <div className="flex flex-col text-left">
              <h3 className="eyebrow-label text-[#000000] text-xs font-semibold">
                {val.title}
              </h3>
              <p className="small-text text-[#666666] text-xs leading-relaxed max-w-[220px] font-light">
                {val.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
