import React from 'react';

export interface BrandPillarsBarProps {
  bgColor?: string;
  className?: string;
}

export function BrandPillarsBar({
  bgColor = 'bg-[#ffffff]',
  className = '',
}: BrandPillarsBarProps = {}) {
  const isColorValue = bgColor.startsWith('#') || bgColor.startsWith('rgb') || bgColor.startsWith('hsl');

  return (
    <section 
      style={isColorValue ? { backgroundColor: bgColor } : undefined}
      className={`py-6 sm:py-10 md:py-14 lg:py-16 xl:py-20 px-6 sm:px-10 lg:px-6 xl:px-12 ${!isColorValue ? bgColor : ''} text-[#000000] overflow-hidden ${className}`}
    >
      <div className="max-w-[1440px] mx-auto">
        {/* On mobile: clean luxury vertical stack with horizontal dividers */}
        {/* On desktop: horizontal row with vertical dividers, sized to fit 1024px without overflow */}
        <div className="w-full max-w-xl lg:max-w-none mx-auto divide-y divide-[#e8e8e8] lg:divide-y-0 flex flex-col lg:flex-row items-stretch lg:items-center justify-between lg:gap-3 xl:gap-6 2xl:gap-10">
          
          {/* Pillar 1: Made in France (Eiffel Tower) */}
          <div className="py-9 sm:py-10 lg:py-0 w-full lg:w-auto flex-1">
            <div className="w-full max-w-[360px] xs:max-w-[390px] sm:max-w-[420px] mx-auto lg:mx-0 flex items-center gap-7 sm:gap-8 lg:gap-3 xl:gap-4">
              <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center text-[#000000]">
                <svg className="w-9 h-9 sm:w-10 sm:h-10 lg:w-8 lg:h-8 xl:w-9 xl:h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  {/* Eiffel Tower Top Spire */}
                  <path d="M12 2v3M11 5h2" />
                  {/* Upper Section */}
                  <path d="M10.5 5L10 10h4l-.5-5" />
                  <path d="M9 10h6" />
                  {/* Middle Section & Cross Lattice */}
                  <path d="M9.5 10L8 16h8l-1.5-6" />
                  <path d="M9.5 13h5M8 16h8" />
                  {/* Base Legs & Arch */}
                  <path d="M8 16l-3 6M16 16l3 6" />
                  <path d="M8.5 22a3.5 3.5 0 017 0" />
                  <path d="M4 22h16" />
                </svg>
              </div>
              <div className="flex flex-col text-left">
                <h3 className="font-display text-[15px] sm:text-[16px] lg:text-[12px] xl:text-[13.5px] tracking-[0.14em] xl:tracking-[0.2em] uppercase font-medium text-[#000000] whitespace-nowrap leading-snug">
                  MADE IN FRANCE
                </h3>
                <p className="font-body text-[13px] sm:text-[13.5px] lg:text-[11px] xl:text-[12px] text-[#555555] font-light mt-0.5 leading-tight">
                  By masters of perfumery
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Visual Divider 1 */}
          <div className="hidden lg:block w-[1px] h-8 xl:h-10 bg-black/15 flex-shrink-0" />

          {/* Pillar 2: Precious Ingredients (Brilliant Cut Diamond) */}
          <div className="py-9 sm:py-10 lg:py-0 w-full lg:w-auto flex-1">
            <div className="w-full max-w-[360px] xs:max-w-[390px] sm:max-w-[420px] mx-auto lg:mx-0 flex items-center gap-7 sm:gap-8 lg:gap-3 xl:gap-4">
              <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center text-[#000000]">
                <svg className="w-9 h-9 sm:w-10 sm:h-10 lg:w-8 lg:h-8 xl:w-9 xl:h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 3.5h12l4 6.5-10 11L2 10l4-6.5z" />
                  <path d="M2 10h20" />
                  <path d="M6 3.5l3.5 6.5L12 21l2.5-11L18 3.5" />
                  <path d="M9.5 10L6 3.5M14.5 10L18 3.5" />
                </svg>
              </div>
              <div className="flex flex-col text-left">
                <h3 className="font-display text-[15px] sm:text-[16px] lg:text-[12px] xl:text-[13.5px] tracking-[0.14em] xl:tracking-[0.2em] uppercase font-medium text-[#000000] whitespace-nowrap leading-snug">
                  PRECIOUS INGREDIENTS
                </h3>
                <p className="font-body text-[13px] sm:text-[13.5px] lg:text-[11px] xl:text-[12px] text-[#555555] font-light mt-0.5 leading-tight">
                  Sourced around the world
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Visual Divider 2 */}
          <div className="hidden lg:block w-[1px] h-8 xl:h-10 bg-black/15 flex-shrink-0" />

          {/* Pillar 3: Exceptional Presentation (Luxury Gift Box with Bow) */}
          <div className="py-9 sm:py-10 lg:py-0 w-full lg:w-auto flex-1">
            <div className="w-full max-w-[360px] xs:max-w-[390px] sm:max-w-[420px] mx-auto lg:mx-0 flex items-center gap-7 sm:gap-8 lg:gap-3 xl:gap-4">
              <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center text-[#000000]">
                <svg className="w-9 h-9 sm:w-10 sm:h-10 lg:w-8 lg:h-8 xl:w-9 xl:h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="8" width="18" height="3.5" rx="0.5" />
                  <path d="M4 11.5v8.5a1 1 0 001 1h14a1 1 0 001-1v-8.5" />
                  <path d="M12 8v13" />
                  <path d="M12 8c-1.5-3.2-4.5-3.2-4.5-1 0 1.8 3.5 2 4.5 1z" />
                  <path d="M12 8c1.5-3.2 4.5-3.2 4.5-1 0 1.8-3.5 2-4.5 1z" />
                </svg>
              </div>
              <div className="flex flex-col text-left">
                <h3 className="font-display text-[15px] sm:text-[16px] lg:text-[12px] xl:text-[13.5px] tracking-[0.14em] xl:tracking-[0.2em] uppercase font-medium text-[#000000] whitespace-nowrap leading-snug">
                  EXCEPTIONAL PRESENTATION
                </h3>
                <p className="font-body text-[13px] sm:text-[13.5px] lg:text-[11px] xl:text-[12px] text-[#555555] font-light mt-0.5 leading-tight">
                  A luxury experience
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Visual Divider 3 */}
          <div className="hidden lg:block w-[1px] h-8 xl:h-10 bg-black/15 flex-shrink-0" />

          {/* Pillar 4: The Power of Scent (Spray Perfume Flacon with Mist Waves) */}
          <div className="py-9 sm:py-10 lg:py-0 w-full lg:w-auto flex-1">
            <div className="w-full max-w-[360px] xs:max-w-[390px] sm:max-w-[420px] mx-auto lg:mx-0 flex items-center gap-7 sm:gap-8 lg:gap-3 xl:gap-4">
              <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center text-[#000000]">
                <svg className="w-9 h-9 sm:w-10 sm:h-10 lg:w-8 lg:h-8 xl:w-9 xl:h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  {/* Perfume Bottle Base with rounded corners */}
                  <rect x="4.5" y="9.5" width="9" height="11.5" rx="1.5" />
                  {/* Bottle Collar & Neck */}
                  <path d="M7 9.5V7h4v2.5" />
                  {/* Spray Head / Actuator Button */}
                  <path d="M6.5 7h5" />
                  <path d="M11.5 7.5h1.5" />
                  {/* Two Mist Scent Waves */}
                  <path d="M16 6.5c1 1.2 1 2.8 0 4" />
                  <path d="M19 4.5c1.8 2 1.8 6 0 8" />
                </svg>
              </div>
              <div className="flex flex-col text-left">
                <h3 className="font-display text-[15px] sm:text-[16px] lg:text-[12px] xl:text-[13.5px] tracking-[0.14em] xl:tracking-[0.2em] uppercase font-medium text-[#000000] whitespace-nowrap leading-snug">
                  THE POWER OF SCENT
                </h3>
                <p className="font-body text-[13px] sm:text-[13.5px] lg:text-[11px] xl:text-[12px] text-[#555555] font-light mt-0.5 leading-tight">
                  Emotions beyond words
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
