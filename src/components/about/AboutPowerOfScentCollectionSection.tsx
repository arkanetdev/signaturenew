'use client';

import React, { useState, useEffect } from 'react';
import { ProductCard } from '@/components/ProductCard';
import { getPowerOfScentProducts, getProductCardItem, POWER_OF_SCENT_SLUGS } from '@/data/products';
import { getStoredProducts } from '@/lib/productStorage';

export function AboutPowerOfScentCollectionSection() {
  const [scentProducts, setScentProducts] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = getStoredProducts().filter(
        (p) => (POWER_OF_SCENT_SLUGS as readonly string[]).includes(p.slug) && p.slug !== 'gold' && (p.status || 'Active') === 'Active'
      );
      if (stored.length > 0) return stored.map(getProductCardItem);
    }
    return getPowerOfScentProducts().filter((p) => p.slug !== 'gold').map(getProductCardItem);
  });

  useEffect(() => {
    const sync = () => {
      const stored = getStoredProducts().filter(
        (p) => (POWER_OF_SCENT_SLUGS as readonly string[]).includes(p.slug) && p.slug !== 'gold' && (p.status || 'Active') === 'Active'
      );
      if (stored.length > 0) setScentProducts(stored.map(getProductCardItem));
    };
    sync();
    window.addEventListener('sillage_products_updated', sync);
    return () => window.removeEventListener('sillage_products_updated', sync);
  }, []);

  return (
    <section id="power-of-scent-collection" className="py-20 sm:py-24 bg-[#ffffff]">
      
      {/* Centered Editorial Intro */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-4 px-6">
        <span className="font-display text-[10.5px] sm:text-[11.5px] tracking-[0.28em] uppercase text-[#666666] block font-light">
          EXCEPTIONAL SCENTS &bull; HAUTE PARFUMERIE
        </span>
        <h2 className="heading-section uppercase">
          THE POWER OF SCENT COLLECTION
        </h2>
        <p className="body-text font-light max-w-2xl mx-auto text-[#666666]">
          Inspired by scents of the Old World, recreating the original fragrances of rose, oud, musk, and santal with a touch of French elegance and royal sophistication.
        </p>
      </div>

      {/* Full-width 4 Product Cards Grid matching Homepage & Collection Layout */}
      <div className="w-full px-6 md:px-10 lg:px-[40px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-5">
          {scentProducts.map((item) => (
            <ProductCard
              key={item.slug}
              slug={item.slug}
              name={item.name}
              sub={item.sub}
              tagline={item.tagline}
              image={item.image}
              hoverImage={item.hoverImage}
              imageHeightClass="h-[320px] sm:h-[350px] md:h-[380px] lg:h-[400px]"
            />
          ))}
        </div>
      </div>

    </section>
  );
}
