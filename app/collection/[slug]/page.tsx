import React from 'react';
import type { Metadata } from 'next';
import { SLUG_ALIASES } from '@/data/products';
import { publicCatalogue } from '@/lib/serverStorage';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { ProductDetail } from '@/components/ProductDetail';
import { ProductJsonLd } from '@/components/JsonLd';
import { constructMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';
const getCatalogue = cache(publicCatalogue);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { products } = await getCatalogue();
  const product = products.find(p => p.slug === (SLUG_ALIASES[slug] ?? slug));

  if (!product) {
    return constructMetadata({
      title: "Fragrance Details | Signature by Sillage d'Orient",
    });
  }

  const cleanName = product.name
    .replace(/^Signature\s+/i, '')
    .replace(/\s*\d+\s*(?:ml|edp|hm|fl\.?\s*oz).*$/i, '')
    .replace(/\s*-\s*Signature.*$/i, '')
    .trim();

  return constructMetadata({
    title: `Signature ${cleanName} | Sillage d'Orient`,
    description: product.subline,
    canonical: `https://www.sillagedorient.com/collection/${product.slug}`,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { products } = await getCatalogue();
  const product = products.find(p => p.slug === (SLUG_ALIASES[slug] ?? slug));

  if (!product) notFound();
  return (
    <>
      {product && <ProductJsonLd product={product} />}
      <ProductDetail key={product.slug} product={product} allProducts={products} />
    </>
  );
}
