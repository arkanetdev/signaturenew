import './campaign.css';
import React from 'react';
import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { SignatureHero } from '@/components/SignatureHero';
import { EditorialIntroSection } from '@/components/EditorialIntroSection';
import { CatalogGrid } from '@/components/CatalogGrid';
import { BrandStorySection } from '@/components/BrandStorySection';
import { BrandPillarsBar } from '@/components/BrandPillarsBar';
import { LifestyleGallery } from '@/components/LifestyleGallery';
import { PowerOfScentSection } from '@/components/PowerOfScentSection';
import { BrandQuadrantWheel } from '@/components/BrandQuadrantWheel';
import { PlanogramSection } from '@/components/PlanogramSection';

export const metadata: Metadata = constructMetadata({
  title: "SIGNATURE by Sillage d'Orient | French Haute Parfumerie & Precious Gemstones",
  description: "Experience Signature by Sillage d'Orient — French niche perfumery inspired by sacred gemstone identity, oriental heritage, and master nose Julia Volet.",
  canonical: "https://www.sillagedorient.com",
});

export default function HomePage() {
  return (
    <>
      <SignatureHero />
      <EditorialIntroSection />
      <nav aria-label="Explore by scent note" className="notes-bar">
        <span>Explore by note</span>
        {['Amber','Rose','Sandalwood','Bergamot','Musk','Saffron'].map(note=>
          <a key={note} href={'/collection?search='+note+'#catalog'}>{note}</a>)}
        <a href="/collection">All fragrances →</a>
      </nav>
      <CatalogGrid />
      <LifestyleGallery />
      <BrandPillarsBar />
      <BrandStorySection />
      <BrandQuadrantWheel />
      <PowerOfScentSection />
    </>
  );
}
