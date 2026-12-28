'use client';

import React from 'react';

export function CareerTrustStrip() {
  return (
    <section className="py-10 md:py-12 px-6 md:px-12 bg-[#ffffff] border-t border-b border-black/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[8px]">
        
        {/* Pillar 1: Made in France */}
        <div className="flex items-center gap-4 justify-start sm:justify-start lg:justify-center py-3.5 px-2 sm:py-2 border-b sm:border-b-0 sm:border-r border-black/10 lg:border-r">
          <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center text-[#000000]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L5.6 15.12a2 2 0 00-1.18.15l-1.07.535A2 2 0 002.26 17.59l.524 2.62a2 2 0 001.96 1.61h14.512a2 2 0 001.96-1.61l.524-2.62a2 2 0 00-1.084-2.172zM12 3v9m0 0l-3-3m3 3l3-3" />
            </svg>
          </div>
          <div className="flex flex-col text-left">
            <h3 className="eyebrow-label text-[#000000]">
              MADE IN<br />FRANCE
            </h3>
            <p className="small-text text-[#666666] font-light">
              By masters of perfumery
            </p>
          </div>
        </div>

        {/* Pillar 2: Precious Ingredients */}
        <div className="flex items-center gap-4 justify-start sm:justify-start lg:justify-center py-3.5 px-2 sm:py-2 border-b sm:border-b-0 sm:border-r border-black/10 lg:border-r">
          <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center text-[#000000]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M12 3L2 12l10 9 10-9-10-9z" />
            </svg>
          </div>
          <div className="flex flex-col text-left">
            <h3 className="eyebrow-label text-[#000000]">
              PRECIOUS INGREDIENTS
            </h3>
            <p className="small-text text-[#666666] font-light">
              Sourced from around the world
            </p>
          </div>
        </div>

        {/* Pillar 3: Exceptional Presentation */}
        <div className="flex items-center gap-4 justify-start sm:justify-start lg:justify-center py-3.5 px-2 sm:py-2 border-b sm:border-b-0 sm:border-r border-black/10 lg:border-r">
          <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center text-[#000000]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <div className="flex flex-col text-left">
            <h3 className="eyebrow-label text-[#000000]">
              EXCEPTIONAL PRESENTATION
            </h3>
            <p className="small-text text-[#666666] font-light">
              A luxury experience
            </p>
          </div>
        </div>

        {/* Pillar 4: The Power of Scent */}
        <div className="flex items-center gap-4 justify-start sm:justify-start lg:justify-center py-3.5 px-2 sm:py-2">
          <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center text-[#000000]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M12 21a9 9 0 100-18 9 9 0 000 18zM12 9v4m0 4h.01" />
            </svg>
          </div>
          <div className="flex flex-col text-left">
            <h3 className="eyebrow-label text-[#000000]">
              THE POWER<br />OF SCENT
            </h3>
            <p className="small-text text-[#666666] font-light">
              Emotions beyond words
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
