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

export default function HomePage() {
  return <SignatureHomePage />;
}
