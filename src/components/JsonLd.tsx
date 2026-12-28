import React from 'react';
import { Product } from '@/data/products';
import { ArticleData } from '@/data/blogArticles';
import { SITE_CONFIG } from '@/lib/seo';

export function OrganizationJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: "Sillage d'Orient",
    brand: "SIGNATURE",
    url: 'https://www.sillagedorient.com',
    logo: 'https://www.sillagedorient.com/images/signature-logo-horizontal.webp',
    sameAs: [
      'https://www.instagram.com/sillagedorient',
      'https://www.facebook.com/sillagedorient',
    ],
    description: 'French niche luxury perfumery inspired by sacred gems and oriental heritage.',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  );
}

export function ProductJsonLd({ product }: { product: Product }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.subline,
    brand: {
      '@type': 'Brand',
      name: "SIGNATURE by Sillage d'Orient",
    },
    category: 'Eau de Parfum',
    image: new URL(product.image, SITE_CONFIG.url).href,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  );
}

export function BlogPostingJsonLd({ article }: { article: ArticleData }) {
  const imageUrl = article.heroImage || article.image;
  const fullImageUrl = imageUrl?.startsWith('http')
    ? imageUrl
    : `${SITE_CONFIG.url}${imageUrl?.startsWith('/') ? '' : '/'}${imageUrl || 'roseimage.webp'}`;

  const articleKeywords =
    article.tags && article.tags.length > 0
      ? article.tags.join(', ')
      : `${article.category}, Luxury Fragrance, Niche Perfume, Signature by Sillage d'Orient`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_CONFIG.url}/blog/${article.slug}`,
    },
    headline: article.title,
    description: article.excerpt,
    image: [fullImageUrl],
    datePublished: article.date,
    dateModified: article.date,
    author: {
      '@type': 'Organization',
      name: article.author || "Sillage D'Orient",
      url: SITE_CONFIG.url,
    },
    publisher: {
      '@type': 'Organization',
      name: "SIGNATURE by Sillage d'Orient",
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}/images/signature-logo-horizontal.webp`,
      },
    },
    articleSection: article.category,
    keywords: articleKeywords,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  );
}
