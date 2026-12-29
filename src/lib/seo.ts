import type { Metadata } from 'next';

const indexable = process.env.NODE_ENV === 'production' && process.env.SIGNATURE_PREVIEW !== '1';

export const SITE_CONFIG = {
  name: "SIGNATURE by Sillage d'Orient",
  title: "SIGNATURE by Sillage d'Orient | Luxury Niche Perfumes",
  description: "Explore the French-oriental luxury fragrance world of Signature by Sillage d'Orient. Precious gemstone fragrances and sacred scent creations.",
  url: "https://www.sillagedorient.com",
  ogImage: "https://www.sillagedorient.com/hero-home-3.webp",
};

export const DEFAULT_KEYWORDS = [
  "Signature by Sillage d'Orient",
  "Sillage d'Orient",
  "The Signature Collection",
  "The Power of Scent",
  "French Haute Parfumerie",
  "French Art of Perfume",
  "Precious Gemstone Fragrances",
  "Signature Jade",
  "Signature Amber",
  "Signature Diamond",
  "Signature Onyx",
  "Signature Opal",
  "Signature Sapphire",
  "Signature Gold",
  "Signature Oud",
  "Signature Rose",
  "Signature Musk",
  "Signature Santal",
  "Signature Hair Mists",
];

export function constructMetadata({
  title = SITE_CONFIG.title,
  description = SITE_CONFIG.description,
  image = SITE_CONFIG.ogImage,
  canonical = SITE_CONFIG.url,
  keywords,
  type = "website",
  publishedTime,
  authors,
  articleTags,
}: {
  title?: string;
  description?: string;
  image?: string;
  canonical?: string;
  keywords?: string[] | string;
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
  articleTags?: string[];
} = {}): Metadata {
  const resolvedKeywords: string[] = keywords
    ? Array.isArray(keywords)
      ? Array.from(new Set([...keywords, ...DEFAULT_KEYWORDS]))
      : Array.from(new Set([keywords, ...DEFAULT_KEYWORDS]))
    : DEFAULT_KEYWORDS;

  const openGraphData: Metadata['openGraph'] = {
    title,
    description,
    url: canonical,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: image,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
    locale: "en_US",
    type,
    ...(type === 'article'
      ? {
          publishedTime,
          authors,
          tags: articleTags || (Array.isArray(keywords) ? keywords : undefined),
        }
      : {}),
  };

  return {
    title,
    description,
    keywords: resolvedKeywords,
    metadataBase: new URL(SITE_CONFIG.url),
    alternates: {
      canonical,
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon.png', type: 'image/png' },
      ],
      apple: [
        { url: '/apple-icon.png', type: 'image/png' },
      ],
    },
    openGraph: openGraphData,
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index: indexable,
      follow: indexable,
      googleBot: {
        index: indexable,
        follow: indexable,
        'max-image-preview': 'large',
      },
    },
  };
}
