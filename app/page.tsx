import { publicCatalogue } from '@/lib/serverStorage';
export const dynamic = 'force-dynamic';
import React from 'react';
import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { SignatureHomePage } from '@/components/SignatureHomePage';

export const metadata: Metadata = constructMetadata({
  title: "Signature — Sillage d’Orient",
  description:
    "Experience Signature by Sillage d'Orient — French niche perfumery inspired by sacred gemstone identity, oriental heritage, and master nose Julia Volet.",
  canonical: "https://www.sillagedorient.com",
});

export default async function HomePage() {
  const catalogue = await publicCatalogue();
  return <SignatureHomePage {...catalogue} />;
}
