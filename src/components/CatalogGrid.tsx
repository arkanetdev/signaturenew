'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ProductCard } from '@/components/ProductCard';
import { getGemstoneProducts, getProductCardItem, GEMSTONE_SLUGS } from '@/data/products';
import { getStoredProducts } from '@/lib/productStorage';

export function CatalogGrid() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDraggingState, setIsDraggingState] = useState(false);
  const [gemstoneProducts, setGemstoneProducts] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = getStoredProducts();
      const active = stored.filter(
        (p) => (GEMSTONE_SLUGS as readonly string[]).includes(p.slug) && (p.status || 'Active') === 'Active'
      );
      if (active.length > 0) return active.map(getProductCardItem);
    }
    return getGemstoneProducts().map(getProductCardItem);
  });

  useEffect(() => {
    const sync = () => {
      const stored = getStoredProducts();
      const active = stored.filter(
        (p) => (GEMSTONE_SLUGS as readonly string[]).includes(p.slug) && (p.status || 'Active') === 'Active'
      );
      if (active.length > 0) {
        setGemstoneProducts(active.map(getProductCardItem));
      }
    };
    sync();
    window.addEventListener('sillage_products_updated', sync);
    return () => window.removeEventListener('sillage_products_updated', sync);
  }, []);

  const isDown = useRef(false);
  const startX = useRef(0);
  const initialScrollLeft = useRef(0);
  const hasDragged = useRef(false);

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollLeft(scrollLeft > 15);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 15);

    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll > 0) {
      setScrollProgress((scrollLeft / maxScroll) * 100);
    }
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    setCanScrollLeft(false);
    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const firstCard = container.firstElementChild as HTMLElement | null;
    const scrollAmount = firstCard ? firstCard.offsetWidth + 20 : container.clientWidth / 4;
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    isDown.current = true;
    hasDragged.current = false;
    setIsDraggingState(true);
    startX.current = e.pageX - scrollContainerRef.current.offsetLeft;
    initialScrollLeft.current = scrollContainerRef.current.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown.current || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    if (Math.abs(walk) > 4) {
      hasDragged.current = true;
    }
    scrollContainerRef.current.scrollLeft = initialScrollLeft.current - walk;
    checkScroll();
  };

  const handleMouseUp = () => {
    isDown.current = false;
    setIsDraggingState(false);
    setTimeout(() => {
      hasDragged.current = false;
    }, 60);
  };

  const handleMouseLeave = () => {
    isDown.current = false;
    setIsDraggingState(false);
    setTimeout(() => {
      hasDragged.current = false;
    }, 60);
  };

  return (
    <section id="collection" className="pt-6 pb-12 sm:pb-18 md:pb-22 bg-[#ffffff] relative overflow-hidden">
      
      {/* Section Header */}
      <div className="w-full px-6 sm:px-8 md:px-[40px] mb-8 sm:mb-13 text-center">
        <h2 className="heading-section uppercase tracking-widest">
          DISCOVER YOUR STONE
        </h2>
      </div>

      {/* Carousel Area with Consistent Page Margins Matching the Website */}
      <div className="w-full px-6 sm:px-8 md:px-[40px]">
        <div className="relative w-full group/carousel">
          
          {/* Left Scroll Arrow (Desktop only - hidden initially, appears when scrolled) */}
          {canScrollLeft && (
            <button
              onClick={() => handleScroll('left')}
              className="hidden md:flex absolute -left-4 lg:-left-5 top-[40%] -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white text-black border border-black/10 shadow-lg items-center justify-center hover:bg-black hover:text-white transition-all duration-300 cursor-pointer focus:outline-none"
              aria-label="Scroll previous items"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Right Scroll Arrow (Desktop only) */}
          {canScrollRight && (
            <button
              onClick={() => handleScroll('right')}
              className="hidden md:flex absolute -right-4 lg:-right-5 top-[40%] -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white text-black border border-black/10 shadow-lg items-center justify-center hover:bg-black hover:text-white transition-all duration-300 cursor-pointer focus:outline-none"
              aria-label="Scroll next items"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          {/* Horizontal Slider Track */}
          <div
            ref={scrollContainerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            className={`flex gap-4 sm:gap-5 md:gap-5 overflow-x-auto no-scrollbar pb-5 select-none snap-x snap-mandatory scroll-smooth ${
              isDraggingState ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {gemstoneProducts.map((item) => (
              <ProductCard
                key={item.slug}
                slug={item.slug}
                name={item.name}
                sub={item.sub}
                image={item.image}
                hoverImage={item.hoverImage}
                imageHeightClass="h-[340px] sm:h-[370px] md:h-[400px] lg:h-[430px]"
                className="shrink-0 snap-center w-full sm:w-[calc((100%-1*1.25rem)/2)] md:w-[calc((100%-2*1.25rem)/3)] lg:w-[calc((100%-3*1.25rem)/4)]"
                onClick={(e) => {
                  if (hasDragged.current) {
                    e.preventDefault();
                    e.stopPropagation();
                  }
                }}
              />
            ))}
          </div>

        </div>
      </div>

      {/* Interactive Bottom Progress Bar Line */}
      <div className="w-full flex flex-col items-center justify-center mt-10 px-6">
        <div className="w-40 sm:w-56 h-[2px] bg-black/10 rounded-full overflow-hidden relative">
          <div
            className="h-full bg-black rounded-full transition-all duration-200"
            style={{
              width: '57%',
              transform: `translateX(${scrollProgress * 0.75}%)`,
            }}
          />
        </div>

        {/* Centered Explore Collection Link */}
        <div className="mt-7 text-center">
          <Link
            href="/collection"
            className="inline-flex flex-col items-center group cursor-pointer"
          >
            <span className="button-text-lg text-[#000000] group-hover:text-neutral-600 transition-colors mb-1.5 font-medium tracking-[0.24em] uppercase text-xs sm:text-[13px]">
              EXPLORE COLLECTION
            </span>
            <div className="w-8 h-[1px] bg-black group-hover:w-16 transition-all duration-300" />
          </Link>
        </div>
      </div>

    </section>
  );
}
