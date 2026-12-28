'use client';

import React from 'react';
import { CommonHeroSection } from './common/CommonHeroSection';
import { BlogArticlesGridSection } from './blog/BlogArticlesGridSection';
import { BrandPillarsBar } from './BrandPillarsBar';

export function BlogContent() {
  return (
    <div className="min-h-screen bg-[#ffffff] text-[#000000]">
      {/* 1. Common Hero Section */}
      <CommonHeroSection
        title={<>FRAGRANCE<br />JOURNAL</>}
        description={<>Stories, inspiration, and insights from the world<br className="hidden sm:inline" /> of fine fragrances and precious stones.</>}
        descriptionClassName="max-w-[20rem] sm:max-w-[480px]"
        buttonText="EXPLORE ARTICLES"
        buttonHref="#articles"
        bgImage="/hero-blog.webp"
        bgAlt="Signature Luxury Blog Hero Background"
        hideSubFooter={true}
        imageClassName="hero-img-blog"
      />

      {/* 2. Main 2-Column Articles Feed & Sidebar Section */}
      <BlogArticlesGridSection />

      {/* 3. Brand Trust Pillars Strip (Clean project gray #fafafa with no borders) */}
      <BrandPillarsBar bgColor="bg-[#f6f5f3]" />
    </div>
  );
}
