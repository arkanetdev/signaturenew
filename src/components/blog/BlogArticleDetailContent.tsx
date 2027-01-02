'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ALL_ARTICLES_DATA, ArticleData } from '@/data/blogArticles';
import { getStoredArticleBySlug, getStoredArticles, syncArticlesWithServer } from '@/lib/blogStorage';

interface BlogArticleDetailContentProps {
  slug: string;
}

export function BlogArticleDetailContent({ slug }: BlogArticleDetailContentProps) {
  const [copied, setCopied] = useState(false);
  const [article, setArticle] = useState<ArticleData>(
    () => ALL_ARTICLES_DATA[slug] || Object.values(ALL_ARTICLES_DATA)[0]
  );
  const [otherArticles, setOtherArticles] = useState<ArticleData[]>(
    () => Object.values(ALL_ARTICLES_DATA).filter((a) => a.slug !== slug)
  );

  useEffect(() => {
    const syncArticle = () => {
      const stored = getStoredArticleBySlug(slug);
      if (stored) {
        setArticle(stored);
      }
      const all = getStoredArticles();
      if (all && all.length > 0) {
        setOtherArticles(all.filter((a) => a.slug !== slug));
      }
    };
    syncArticle();
    syncArticlesWithServer();
    window.addEventListener('sillage_articles_updated', syncArticle);
    return () => window.removeEventListener('sillage_articles_updated', syncArticle);
  }, [slug]);


  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareOnTwitter = () => {
    if (typeof window !== 'undefined') {
      const url = encodeURIComponent(window.location.href);
      const text = encodeURIComponent(article.title);
      window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
    }
  };

  const shareOnFacebook = () => {
    if (typeof window !== 'undefined') {
      const url = encodeURIComponent(window.location.href);
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#000000] font-body">
      
      {/* ARTICLE WRAPPER (Increased responsive max-width: 1400px up to 1600px, 1580px above) */}
      <div className="w-full max-w-[1400px] min-[1600px]:max-w-[1580px] mx-auto px-6 sm:px-8 md:px-[40px]">
        
        {/* 1. HEADER SECTION (2-Column: Title Left, Date & Category Right) */}
        <header className="pt-28 sm:pt-32 md:pt-36 pb-8 sm:pb-12 text-left">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs uppercase font-body text-[#888888] tracking-widest font-light mb-6 sm:mb-8">
            <Link href="/" className="hover:text-black transition-colors">HOME</Link>
            <span className="text-black/20">/</span>
            <Link href="/blog" className="hover:text-black transition-colors">BLOG</Link>
            <span className="text-black/20">/</span>
            <span className="text-black font-medium truncate max-w-[240px] sm:max-w-md">{article.title}</span>
          </nav>

          {/* Header Lockup: Title Left, Category Far Right */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 md:gap-10">
            {/* Title (Left Side) */}
            <div className="max-w-3xl lg:max-w-4xl min-[1600px]:max-w-5xl">
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[48px] min-[1600px]:text-[52px] font-normal text-[#000000] leading-[1.14] tracking-tight">
                {article.title}
              </h1>
            </div>

            {/* Category (Far Right Edge as marked) */}
            <div className="shrink-0 text-left md:text-right pt-1 md:pt-2">
              <span className="font-display text-xs sm:text-[13px] uppercase tracking-[0.24em] text-[#888888] font-medium block mb-1.5">
                CATEGORY
              </span>
              <span className="font-display text-base sm:text-lg md:text-[19px] text-[#000000] font-normal block leading-tight">
                {article.category}
              </span>
            </div>
          </div>
        </header>

        {/* 2. FULL-WIDTH HERO IMAGE BANNER (Old height aspect ratio preserved) */}
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] md:aspect-[2/1] rounded-[16px] sm:rounded-[20px] overflow-hidden bg-[#f5f5f5] mb-12 sm:mb-16 shadow-[0_4px_25px_rgba(0,0,0,0.04)]">
          <Image
            src={(article.heroImage || article.image) === '/Signature/aura-travel-refill-studio.webp' ? '/images/products/aura-duo-transparent.webp' : (article.heroImage || article.image)}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 1600px) 100vw, 1580px"
            className={(article.heroImage || article.image) === '/Signature/aura-travel-refill-studio.webp' ? "blog-flacon" : "object-contain object-center"}
          />
        </div>

        {/* 3. MAIN ARTICLE LAYOUT (Sticky Social Sidebar Left + Article Content Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-16 border-b border-black/10">
          
          {/* LEFT: Sticky Share Sidebar */}
          <aside className="lg:col-span-1 hidden lg:flex flex-col items-center sticky top-32 space-y-3.5">
            <span className="text-[10px] uppercase tracking-widest text-[#888888] font-medium block text-center">
              SHARE
            </span>
            <div className="flex flex-col gap-2.5">
              {/* Twitter / X */}
              <button
                type="button"
                onClick={shareOnTwitter}
                className="w-8 h-8 rounded-full border border-black/15 hover:border-black flex items-center justify-center text-[#555555] hover:text-black transition-colors cursor-pointer"
                title="Share on X"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </button>

              {/* Facebook */}
              <button
                type="button"
                onClick={shareOnFacebook}
                className="w-8 h-8 rounded-full border border-black/15 hover:border-black flex items-center justify-center text-[#555555] hover:text-black transition-colors cursor-pointer"
                title="Share on Facebook"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.82 0-1.611.233-2.029.624-.419.39-.516 1.077-.516 2.062v1.294h4.425l-.579 3.667h-3.846v7.98c5.441-1.22 9.5-6.07 9.5-11.858C23.187 5.253 18.064.13 11.691.13 5.318.13.195 5.253.195 11.833c0 5.788 4.059 10.638 9.506 11.858z" />
                </svg>
              </button>

              {/* Copy Link */}
              <button
                type="button"
                onClick={handleCopyLink}
                className="w-8 h-8 rounded-full border border-black/15 hover:border-black flex items-center justify-center text-[#555555] hover:text-black transition-colors cursor-pointer"
                title="Copy Link"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </button>
            </div>
            {copied && (
              <span className="text-[9.5px] text-black font-medium tracking-wide text-center uppercase">
                Copied!
              </span>
            )}
          </aside>

          {/* RIGHT: Article Reading Body */}
          <article className="lg:col-span-11 max-w-3xl text-left">
            {article.contentHtml ? (
              <div
                className="article-rich-content text-left"
                dangerouslySetInnerHTML={{ __html: article.contentHtml }}
              />
            ) : (
              <div className="space-y-8">
                {/* Intro / Section 1 */}
                {article.sections && article.sections.length > 0 && (
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl text-[#000000] font-normal leading-tight mb-4">
                      {article.sections[0].heading}
                    </h2>
                    <p className="body-text text-base sm:text-[17px] text-[#444444] leading-[1.8] font-light">
                      {article.sections[0].body}
                    </p>
                  </div>
                )}

                {/* "What You'll Learn:" Section */}
                {article.whatYouWillLearn && article.whatYouWillLearn.length > 0 && (
                  <div className="py-6 my-6 border-y border-black/10">
                    <h3 className="font-display text-xl sm:text-2xl text-[#000000] font-normal leading-tight mb-4">
                      What You&apos;ll Learn:
                    </h3>
                    <ul className="space-y-3.5">
                      {article.whatYouWillLearn.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-[15px] sm:text-[16px] text-[#444444] font-light leading-relaxed">
                          <span className="text-black font-bold text-base leading-none mt-1 shrink-0">&bull;</span>
                          <div>
                            <strong className="font-medium text-[#000000]">{item.title} </strong>
                            <span>{item.description}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Remaining Sections */}
                {article.sections && article.sections.slice(1).map((sec) => (
                  <div key={sec.number} className="pt-4">
                    <h2 className="font-display text-xl sm:text-2xl md:text-[26px] text-[#000000] font-normal leading-tight mb-3">
                      {sec.heading}
                    </h2>
                    <p className="body-text text-base sm:text-[17px] text-[#444444] leading-[1.8] font-light">
                      {sec.body}
                    </p>
                  </div>
                ))}

                {/* Pull Quote Box */}
                {article.quote && (
                  <blockquote className="my-8 p-6 sm:p-8 bg-[#fafafa] border-l-2 border-black rounded-r-[4px]">
                    <p className="font-display text-lg sm:text-xl text-[#000000] italic leading-relaxed mb-2">
                      &ldquo;{article.quote}&rdquo;
                    </p>
                    <footer className="text-xs uppercase tracking-wider text-[#777777] font-medium">
                      By {article.author}
                    </footer>
                  </blockquote>
                )}
              </div>
            )}
            
            {/* Mobile Share Bar */}
            <div className="flex lg:hidden items-center justify-between py-4 border-y border-black/10 my-6">
              <span className="text-xs uppercase tracking-widest text-[#777777] font-medium">
                SHARE ARTICLE
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={shareOnTwitter}
                  className="w-7 h-7 rounded-full border border-black/15 flex items-center justify-center text-[#555555]"
                >
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="text-xs font-medium text-black underline underline-offset-4"
                >
                  {copied ? 'Copied!' : 'Copy Link'}
                </button>
              </div>
            </div>

            {/* Conclusion Box (Dynamic from article.conclusion) */}
            {article.conclusion !== '' && (
              <div className="bg-[#f8f9fa] rounded-[14px] p-6 sm:p-8 mt-12 border border-black/5">
                <h3 className="font-display text-xl sm:text-2xl text-[#000000] font-normal mb-3">
                  Conclusion
                </h3>
                <p className="body-text text-sm sm:text-[15px] text-[#555555] leading-relaxed font-light mb-6">
                  {article.conclusion ||
                    'By integrating these timeless principles into your daily ritual, you will cultivate a lasting impression that echoes sophistication and luxury. Whether you are expanding your personal collection or seeking to elevate your scent presence, our master perfumers craft every drop to empower your journey.'}
                </p>
                
                {/* Author Row inside Conclusion Box */}
                <div className="flex items-center gap-3 pt-4 border-t border-black/10">
                  <div className="w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center font-display text-sm font-normal flex-shrink-0">
                    {(article.author || 'SI').slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <span className="block text-xs sm:text-[13px] font-medium text-[#111111]">
                      {article.author || "Sillage D'Orient"}
                    </span>
                    <span className="block text-[11px] text-[#777777] font-light">
                      Haute Parfumerie Paris &bull; {article.readTime || '5 min read'}
                    </span>
                  </div>
                </div>
              </div>
            )}

          </article>
        </div>

        {/* 4. READ OUR NEXT ARTICLES (3-Column Grid) */}
        <section className="mt-16 sm:mt-20 pt-10 text-left">
          <div className="flex items-center justify-between pb-4 mb-8 border-b border-black/10">
            <h2 className="heading-section uppercase text-[#000000] text-xl sm:text-2xl font-normal tracking-wide">
              READ OUR NEXT ARTICLES
            </h2>
            <Link href="/blog" className="text-xs uppercase font-body tracking-widest text-[#000000] hover:text-neutral-600 transition-colors">
              VIEW ALL &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8">
            {otherArticles.slice(0, 3).map((nextArt) => (
              <article
                key={nextArt.slug}
                className="group flex flex-col justify-between text-left cursor-pointer"
              >
                <Link
                  href={`/blog/${nextArt.slug}`}
                  className="relative w-full aspect-[16/11] bg-[#f5f5f5] rounded-[8px] overflow-hidden mb-3.5 block"
                >
                  <Image
                    src={nextArt.image === '/Signature/aura-travel-refill-studio.webp' ? '/images/products/aura-duo-transparent.webp' : nextArt.image}
                    alt={nextArt.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain transition-transform duration-500 ease-out"
                  />
                </Link>

                <span className="text-[11.5px] text-[#888888] font-light mb-1.5 block">
                  {nextArt.date}
                </span>

                <h3 className="font-display text-[15px] sm:text-[16px] text-[#000000] group-hover:text-neutral-600 transition-colors font-normal leading-[1.4] mb-3 line-clamp-2">
                  <Link href={`/blog/${nextArt.slug}`}>
                    {nextArt.title}
                  </Link>
                </h3>

                <div className="mt-auto pt-1">
                  <Link
                    href={`/blog/${nextArt.slug}`}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#475569] group-hover:text-[#000000] transition-colors"
                  >
                    <span>Read Article</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

      </div>


    </div>
  );
}
