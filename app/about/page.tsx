import React from 'react';
import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { AboutUsContent } from '@/components/AboutUsContent';

export const metadata: Metadata = constructMetadata({
  title: "About Us | Signature by Sillage d'Orient | French Haute Parfumerie",
  description: "Learn about Signature by Sillage d'Orient — French Haute Parfumerie born in Paris, inspired by sacred gemstone identity, oriental majesty, and master nose Julia Volet.",
  canonical: "https://www.sillagedorient.com/about",
});

export default function AboutUsPage() {
  return <AboutUsContent />;
}
