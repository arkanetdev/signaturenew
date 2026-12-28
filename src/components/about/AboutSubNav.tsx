'use client';

import React, { useState, useEffect } from 'react';

export function AboutSubNav() {
  const [navVisible, setNavVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 80) {
        setNavVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY - lastScrollY > 5) {
        setNavVisible(false);
      } else if (currentScrollY < lastScrollY && lastScrollY - currentScrollY > 5) {
        setNavVisible(true);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`sticky ${navVisible ? 'top-[74px] sm:top-[80px]' : 'top-0'} z-40 bg-[#ffffff]/95 backdrop-blur-md border-b border-black/10 py-3 px-6 md:px-12 shadow-sm hidden md:block transition-[top] duration-300 ease-in-out`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto gap-8 text-xs font-display tracking-[0.2em] uppercase text-[#666666] font-light">
        <a href="#story" className="hover:text-[#000000] transition-colors whitespace-nowrap">
          ABOUT THE BRAND
        </a>
        <span className="text-black/20">&bull;</span>
        <a href="#heritage" className="hover:text-[#000000] transition-colors whitespace-nowrap">
          HERITAGE OF SOPHISTICATION
        </a>
        <span className="text-black/20">&bull;</span>
        <a href="#stones" className="hover:text-[#000000] transition-colors whitespace-nowrap">
          INSPIRED BY PRECIOUS STONES
        </a>
        <span className="text-black/20">&bull;</span>
        <a href="#quadrant" className="hover:text-[#000000] transition-colors whitespace-nowrap">
          BRAND QUADRANT
        </a>
        <span className="text-black/20">&bull;</span>
        <a href="#julia-volet" className="hover:text-[#000000] transition-colors whitespace-nowrap">
          THE POWER OF SCENT
        </a>
        <span className="text-black/20">&bull;</span>
        <a href="#gondola" className="hover:text-[#000000] transition-colors whitespace-nowrap">
          BOUTIQUE & PLANOGRAM
        </a>
      </div>
    </nav>
  );
}
