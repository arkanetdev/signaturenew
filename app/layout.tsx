import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { House } from '@/components/House';
import { publicCatalogue } from '@/lib/serverStorage';
import { wishlistName } from '@/data/products';
export const dynamic = 'force-dynamic';
import { OrganizationJsonLd } from '@/components/JsonLd';
import { constructMetadata } from '@/lib/seo';

const montserrat = localFont({
  src: '../public/fonts/Montserrat-latin.woff2',
  weight: '400 700',
  display: 'swap',
});

export const metadata: Metadata = constructMetadata();

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const {categories, products} = await publicCatalogue();
  const entries = products.map(p => ({
    name:wishlistName(p), slug:p.slug, size:p.size, category:p.category, tagline:p.tagline, image:p.image,hoverImage:p.hoverImage,pyramid:p.notes,
    notes:[...(p.notes?.top||[]), ...(p.notes?.heart||[]), ...(p.notes?.base||[])],
  }));
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <OrganizationJsonLd />
      </head>
      <body className={`${montserrat.className} bg-[#ffffff] text-[#000000] antialiased min-h-screen flex flex-col`}>
        <House entries={entries} categories={categories}>{children}</House>
      </body>
    </html>
  );
}
