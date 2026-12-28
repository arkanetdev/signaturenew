'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Product } from '@/data/products';
import { ProductDetail } from '@/components/ProductDetail';
import { getStoredProductBySlug } from '@/lib/productStorage';

interface ProductDetailViewProps {
  slug: string;
  initialProduct?: Product;
}

export function ProductDetailView({ slug, initialProduct }: ProductDetailViewProps) {
  const isLive = (p?: Product) => Boolean(p && (p.status || 'Active') === 'Active');
  const [product, setProduct] = useState<Product | undefined>(
    isLive(initialProduct) ? initialProduct : undefined
  );
  const [hasCheckedClient, setHasCheckedClient] = useState(false);

  useEffect(() => {
    // If not found in static build, check live stored catalog on client
    const live = getStoredProductBySlug(slug);
    if (isLive(live)) {
      setProduct(live);
    }
    setHasCheckedClient(true);
  }, [slug]);

  if (product) {
    return <ProductDetail product={product} />;
  }

  if (!hasCheckedClient) {
    // Initial loading placeholder while checking client storage
    return (
      <div className="min-h-screen bg-white flex items-center justify-center pt-24">
        <div className="w-8 h-8 rounded-full border-2 border-black/10 border-t-black animate-spin" />
      </div>
    );
  }

  // Not found in static baseline or live storage
  return (
    <div className="min-h-[70vh] bg-white text-black flex flex-col items-center justify-center px-6 pt-32 pb-20 text-center font-body">
      <span className="text-[11px] font-display tracking-[0.25em] uppercase text-neutral-400 mb-3 block">
        Catalogue Notice
      </span>
      <h1 className="text-2xl sm:text-3xl font-display font-normal uppercase tracking-wider mb-4">
        Fragrance Not Found
      </h1>
      <p className="text-xs sm:text-sm text-neutral-500 max-w-md font-light leading-relaxed mb-8">
        The requested fragrance creation is currently unavailable or has been archived from the collection.
      </p>
      <Link
        href="/collection"
        className="px-8 py-3.5 bg-black text-white font-display text-xs tracking-[0.2em] uppercase hover:bg-neutral-800 transition-all rounded-[2px]"
      >
        Discover Full Collection
      </Link>
    </div>
  );
}
