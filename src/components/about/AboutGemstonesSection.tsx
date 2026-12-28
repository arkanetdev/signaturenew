'use client';

import React, { useState, useEffect } from 'react';
import { ProductCard } from '@/components/ProductCard';
import { getGemstoneProducts, getProductCardItem, GEMSTONE_SLUGS } from '@/data/products';
import { getStoredProducts } from '@/lib/productStorage';

export function AboutGemstonesSection() {
  const [gemstones, setGemstones] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = getStoredProducts().filter(
        (p) => (GEMSTONE_SLUGS as readonly string[]).includes(p.slug) && (p.status || 'Active') === 'Active'
      );
      if (stored.length > 0) return stored.map(getProductCardItem);
    }
    return getGemstoneProducts().map(getProductCardItem);
  });

  useEffect(() => {
    const sync = () => {
      const stored = getStoredProducts().filter(
        (p) => (GEMSTONE_SLUGS as readonly string[]).includes(p.slug) && (p.status || 'Active') === 'Active'
      );
      if (stored.length > 0) setGemstones(stored.map(getProductCardItem));
    };
    sync();
    window.addEventListener('sillage_products_updated', sync);
    return () => window.removeEventListener('sillage_products_updated', sync);
  }, []);
  return (
    <section id="stones" className="py-20 sm:py-24">
      
      {/* Centered Editorial Intro Lockup */}
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 space-y-4 px-6">
        <h2 className="heading-section uppercase">
          INSPIRED BY PRECIOUS STONES
        </h2>
        <p className="body-text font-light">
          For some, the power of a perfectly formed gem lies in its beguiling luster. Others are drawn in by a brilliant hue. However a stone speaks to you, it does so without words. Like a soulmate, intuition binds you to the gem, and the gem to you.
        </p>
      </div>

      {/* Full-bleed Product Cards Grid with Home & Collection Page Padding, No Max Width */}
      <div className="w-full px-6 md:px-10 lg:px-[40px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 md:gap-5">
          {gemstones.map((item) => (
            <ProductCard
              key={item.slug}
              slug={item.slug}
              name={item.name}
              sub={item.sub}
              tagline={item.tagline}
              image={item.image}
              hoverImage={item.hoverImage}
              imageHeightClass="h-[300px] sm:h-[340px] md:h-[360px] lg:h-[390px] xl:h-[420px]"
            />
          ))}
        </div>
      </div>

    </section>
  );
}
