import React from 'react';
import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { CareerContent } from '@/components/CareerContent';

export const metadata: Metadata = constructMetadata({
  title: "Careers | Signature by Sillage d'Orient | Grow With Passion",
  description: "Join the maison of Signature by Sillage d'Orient. Explore luxury fragrance career opportunities in Dubai and Paris across sales, e-commerce, marketing, operations, and boutique advisory.",
  canonical: "https://www.sillagedorient.com/careers",
});

export default function CareersPage() {
  return <CareerContent />;
}
