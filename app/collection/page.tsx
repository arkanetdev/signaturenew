import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { CollectionCatalog } from '@/components/CollectionCatalog';

export const metadata: Metadata = constructMetadata({
  title: "The Gemstone Collection | Signature by Sillage d'Orient",
  description: "Explore the full collection of French Haute Parfumerie fragrances inspired by sacred gemstones: Signature Jade, Amber, Diamond, Onyx, Opal, and Sapphire.",
  canonical: "https://www.sillagedorient.com/collection",
});

export default function CollectionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#ffffff]" />}>
      <CollectionCatalog />
    </Suspense>
  );
}
