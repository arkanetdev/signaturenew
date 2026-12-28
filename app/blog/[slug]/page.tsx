import React from 'react';
import type { Metadata } from 'next';
import { BlogArticleDetailContent } from '@/components/blog/BlogArticleDetailContent';
import { ALL_ARTICLES_DATA, getArticleBySlug } from '@/data/blogArticles';
import { constructMetadata, SITE_CONFIG } from '@/lib/seo';
import { BlogPostingJsonLd } from '@/components/JsonLd';

const STATIC_ARTICLE_SLUGS = [
  ...Object.keys(ALL_ARTICLES_DATA),
  'pristine-natural-botanical-extracts',
  'sacred-gemstones-perfumery',
  'french-haute-parfumerie',
  'julia-volet-fragrance-vision',
  'rare-olfactory-notes',
  '[slug]',
];

export function generateStaticParams() {
  const unique = Array.from(new Set(STATIC_ARTICLE_SLUGS));
  return unique.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolvedSlug = (slug === '[slug]' || !slug) ? 'beauty-of-natural-ingredients-in-perfumery' : slug;
  const article = getArticleBySlug(resolvedSlug) || ALL_ARTICLES_DATA['beauty-of-natural-ingredients-in-perfumery'] || Object.values(ALL_ARTICLES_DATA)[0];

  const canonicalUrl = `${SITE_CONFIG.url}/blog/${article.slug}`;
  const coverImage = article.heroImage || article.image || SITE_CONFIG.ogImage;
  const fullImageUrl = coverImage.startsWith('http')
    ? coverImage
    : `${SITE_CONFIG.url}${coverImage.startsWith('/') ? '' : '/'}${coverImage}`;

  const articleKeywords = article.tags && article.tags.length > 0
    ? article.tags
    : [article.category, "Luxury Fragrance", "Niche Perfume", "Haute Parfumerie"];

  return constructMetadata({
    title: `${article.title} | Signature by Sillage d'Orient`,
    description: article.excerpt,
    canonical: canonicalUrl,
    image: fullImageUrl,
    keywords: articleKeywords,
    type: 'article',
    publishedTime: article.date,
    authors: [article.author || "Sillage D'Orient"],
    articleTags: article.tags,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolvedSlug = (slug === '[slug]' || !slug) ? 'beauty-of-natural-ingredients-in-perfumery' : slug;
  const article = getArticleBySlug(resolvedSlug) || ALL_ARTICLES_DATA['beauty-of-natural-ingredients-in-perfumery'] || Object.values(ALL_ARTICLES_DATA)[0];

  return (
    <>
      <BlogPostingJsonLd article={article} />
      <BlogArticleDetailContent slug={resolvedSlug} />
    </>
  );
}



