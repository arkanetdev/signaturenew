import React from 'react';
import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { CommonHeroSection } from '@/components/common/CommonHeroSection';
import { EditorialIntroSection } from '@/components/EditorialIntroSection';
import { CatalogGrid } from '@/components/CatalogGrid';
import { BrandStorySection } from '@/components/BrandStorySection';
import { BrandPillarsBar } from '@/components/BrandPillarsBar';
import { LifestyleGallery } from '@/components/LifestyleGallery';
import { PowerOfScentSection } from '@/components/PowerOfScentSection';
import { BrandQuadrantWheel } from '@/components/BrandQuadrantWheel';

export const metadata: Metadata = constructMetadata({
  title: "SIGNATURE by Sillage d'Orient | French Haute Parfumerie & Precious Gemstones",
  description: "Experience Signature by Sillage d'Orient — French niche perfumery inspired by sacred gemstone identity, oriental heritage, and master nose Julia Volet.",
  canonical: "https://www.sillagedorient.com",
});

export default function HomePage() {
  return (
    <>
      <CommonHeroSection
        title={<>SILLAGE<br />D&apos;ORIENT</>}
        description={<>To bottle each Sillage d&apos;Orient fragrance is to<br className="hidden sm:inline" /> capture the mystery of scent within.</>}
        descriptionClassName="max-w-[20rem] sm:max-w-[480px]"
        buttonText="DISCOVER THE COLLECTION"
        buttonHref="/collection"
        bgImages={['/hero-home-1.webp', '/hero-home-2.webp', '/hero-home-3.webp']}
        imageClassNames={['hero-img-home-1', 'hero-img-home-2', 'hero-img-home-3']}
        bgAlt="Signature Sillage D'Orient luxury perfume hero background"
      />
      <EditorialIntroSection />
      <CatalogGrid />
      <LifestyleGallery />
      <BrandPillarsBar />
      <BrandStorySection />
      <BrandQuadrantWheel />
      <PowerOfScentSection />
    </>
  );
}
