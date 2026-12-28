import type { Metadata } from 'next';
import './globals.css';
import { SiteShell } from '@/components/common/SiteShell';
import { OrganizationJsonLd } from '@/components/JsonLd';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <OrganizationJsonLd />
      </head>
      <body className="bg-[#ffffff] text-[#000000] font-body antialiased min-h-screen flex flex-col">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
