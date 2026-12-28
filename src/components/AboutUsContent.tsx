import { AboutGemstonesSection } from './about/AboutGemstonesSection';
import React from 'react';
import { CommonHeroSection } from './common/CommonHeroSection';
import { AboutBrandStorySection } from './about/AboutBrandStorySection';
import { AboutHeritageSection } from './about/AboutHeritageSection';
import { AboutJuliaVoletSection } from './about/AboutJuliaVoletSection';
import { AboutPowerOfScentCollectionSection } from './about/AboutPowerOfScentCollectionSection';

export function AboutUsContent() {
  return (
    <div className="min-h-screen bg-[#ffffff] text-[#000000]">
      <CommonHeroSection
        title={<>THE SILLAGE<br />STORY</>}
        description={<>Born in Paris, bridging Oriental perfume traditions with<br className="hidden sm:inline" /> French haute parfumerie craftsmanship.</>}
        descriptionClassName="max-w-[20rem] sm:max-w-[480px]"
        buttonText="DISCOVER OUR STORY"
        buttonHref="#story"
        bgImage="/hero-about.webp"
        bgAlt="Signature by Sillage d'Orient About Us hero background"
        hideSubFooter={true}
      />
      <AboutBrandStorySection />
      <AboutHeritageSection />
      <AboutGemstonesSection />
      <AboutJuliaVoletSection />
      <AboutPowerOfScentCollectionSection />
    </div>
  );
}
