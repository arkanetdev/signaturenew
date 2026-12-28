import React from 'react';
import type { Metadata } from 'next';
import { PRODUCTS, getProductBySlug, SLUG_ALIASES } from '@/data/products';
import { ProductDetailView } from '@/components/ProductDetailView';
import { ProductJsonLd } from '@/components/JsonLd';
import { constructMetadata } from '@/lib/seo';

// Archived products keep their data but stop resolving to a page.
function getLiveProduct(slug: string) {
  const product = getProductBySlug(slug);
  return product && (product.status || 'Active') === 'Active' ? product : undefined;
}

export function generateStaticParams() {
  const live = PRODUCTS.filter((product) => (product.status || 'Active') === 'Active');
  const liveSlugs = new Set(live.map((product) => product.slug));
  const productSlugs = live.map((product) => ({ slug: product.slug }));
  const aliasSlugs = Object.entries(SLUG_ALIASES)
    .filter(([, target]) => liveSlugs.has(target))
    .map(([slug]) => ({ slug }));
  return [...productSlugs, ...aliasSlugs];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getLiveProduct(slug);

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
  const product = getLiveProduct(slug);

  return (
    <>
      {product && <ProductJsonLd product={product} />}
      <ProductDetailView slug={slug} initialProduct={product} />
    </>
  );
}
