'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';

const MARQUEE_ITEMS = [
  { name: 'SIGNATURE JADE', href: '/collection/jade' },
  { name: 'SIGNATURE AMBRE', href: '/collection/ambre' },
  { name: 'SIGNATURE DIAMOND', href: '/collection/diamond' },
  { name: 'SIGNATURE ONYX', href: '/collection/onyx' },
  { name: 'SIGNATURE OPAL', href: '/collection/opal' },
  { name: 'SIGNATURE SAPPHIRE', href: '/collection/sapphire' },
  { name: 'SIGNATURE ROSE', href: '/collection/rose' },
  { name: 'SIGNATURE OUD', href: '/collection/oud' },
  { name: 'SIGNATURE MUSK', href: '/collection/musk' },
  { name: 'SIGNATURE SANTAL', href: '/collection/santal' },
];

export function MarqueeBar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    setIsDown(true);
    setIsDragging(false);
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDown(false);
  };

  const handleMouseUp = () => {
    setIsDown(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    if (Math.abs(walk) > 5) {
      setIsDragging(true);
    }
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseLeave}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
      className="w-full bg-[#111111] border-y border-white/10 py-2.5 overflow-x-auto no-scrollbar select-none z-20 relative cursor-grab active:cursor-grabbing"
    >
      <div className="animate-marquee flex items-center gap-10 whitespace-nowrap hover:[animation-play-state:paused]">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-10 shrink-0"
          >
            {/* Clickable Luxury Link */}
            <Link
              href={item.href}
              onClick={(e) => {
                if (isDragging) {
                  e.preventDefault();
                }
              }}
              className="group relative py-0.5 cursor-pointer block"
            >
              <span className="eyebrow-serif text-[#e5e5e5] group-hover:text-[#ffffff] transition-colors duration-300 inline-block leading-tight">
                {item.name}
              </span>
              {/* Hairline Monochrome Underline on Hover */}
              <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300 ease-out" />
            </Link>

            {/* Clean Static Diamond Separator */}
            <span className="text-white/30 text-[10px] select-none" aria-hidden="true">
              ❖
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
