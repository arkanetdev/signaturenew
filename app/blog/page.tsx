import React from 'react';
import type { Metadata } from 'next';
import { BlogContent } from '@/components/BlogContent';
import { constructMetadata, SITE_CONFIG } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: "Blog & Fragrance Insights | Signature by Sillage d'Orient Paris",
  description: "Explore stories, inspiration, and olfactory insights from the world of Haute Parfumerie and sacred gemstone fragrances.",
  canonical: `${SITE_CONFIG.url}/blog`,
  keywords: [
    "Signature by Sillage d'Orient",
    "Sillage d'Orient",
    "The Signature Collection",
    "The Power of Scent",
    "French Haute Parfumerie",
    "Precious Gemstone Fragrances",
    "French Art of Perfume",
    "Signature Fragrance Blog",
  ],
});

export default function BlogPage() {
  return <BlogContent />;
}
