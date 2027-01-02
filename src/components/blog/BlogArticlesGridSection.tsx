'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getStoredArticles, syncArticlesWithServer } from '@/lib/blogStorage';
import { ALL_ARTICLES_DATA, ArticleData } from '@/data/blogArticles';

export function BlogArticlesGridSection() {
  const [articles, setArticles] = useState<ArticleData[]>(() => Object.values(ALL_ARTICLES_DATA));

  useEffect(() => {
    const load = () => {
      const stored = getStoredArticles();
      if (stored && stored.length > 0) {
        setArticles(stored);
      }
    };
    load();
    syncArticlesWithServer();
    window.addEventListener('sillage_articles_updated', load);
    return () => window.removeEventListener('sillage_articles_updated', load);
  }, []);

  return (
    <section id="articles" className="py-16 sm:py-20 md:py-24 bg-[#ffffff] scroll-mt-24">
      {/* Container: max-w-[1400px] on screens up to 1600px, max-w-[1580px] on 1600px+ screens */}
      <div className="w-full max-w-[1400px] min-[1600px]:max-w-[1580px] mx-auto px-6 sm:px-8 md:px-[40px]">
        
        {/* Centered Editorial Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <h2 className="heading-section uppercase text-[#000000] text-2xl sm:text-3xl md:text-4xl font-light tracking-widest mb-3 sm:mb-4">
            The Journal
          </h2>
          <p className="body-text text-sm sm:text-[15px] text-[#666666] leading-relaxed max-w-xl mx-auto font-light">
            Stories, inspirations, and insights from the world of fine French perfumery and sacred oriental gemstones.
          </p>
        </div>

        {/* 3-Column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8 lg:gap-9">
          {articles.map((article, index) => (
            <article
              key={article.slug}
              className={index === 0 ? 'group flex flex-col text-left md:col-span-2 lg:row-span-2' : 'group flex flex-col text-left'}
            >
              {/* Card Image with soft rounded corners */}
              <Link
                href={`/blog/${article.slug}`}
                className="relative w-full grow aspect-[16/11] bg-[#f5f5f5]  overflow-hidden mb-3.5 sm:mb-4 block"
              >
                <Image
                  src={(article.image || article.heroImage || '/roseimage.webp') === '/Signature/aura-travel-refill-studio.webp' ? '/images/products/aura-duo-transparent.webp' : (article.image || article.heroImage || '/roseimage.webp')}
                  alt={article.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={(article.image || article.heroImage || '/roseimage.webp') === '/Signature/aura-travel-refill-studio.webp' ? "blog-flacon" : "object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"}
                />
              </Link>

              {/* Title Lockup (Using project's authentic typography) */}
              <h3 className="font-display text-[16px] sm:text-[17px] lg:text-[18px] text-[#000000] group-hover:text-neutral-600 transition-colors font-normal leading-[1.4] mb-3 line-clamp-2">
                <Link href={`/blog/${article.slug}`}>
                  {article.title}
                </Link>
              </h3>

              {/* Bottom Metadata: Author (left) & Date (right) */}
              <div className="flex items-center justify-between text-[11.5px] sm:text-[12px] lg:text-[12.5px] text-[#655c50] font-light tracking-wide pt-1">
                <span>{article.author}</span>
                <span>{article.date}</span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

