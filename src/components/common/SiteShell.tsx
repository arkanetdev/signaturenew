'use client';

import {StorePanels} from '../panels/StorePanels';
import {syncProductsWithServer} from "@/lib/productStorage";
import {syncArticlesWithServer} from "@/lib/blogStorage";
import {syncCareersWithServer} from "@/lib/careerStorage";
import React from 'react';
import { usePathname } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { NewsletterFooter } from '@/components/NewsletterFooter';

interface SiteShellProps {
  children: React.ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  React.useEffect(() => {
    void syncProductsWithServer();
    if (isAdmin || pathname.startsWith("/blog")) void syncArticlesWithServer();
    if (isAdmin || pathname.startsWith("/career")) void syncCareersWithServer();
  }, [pathname, isAdmin]);

  if (isAdmin) {
    // In admin CMS studio: do not render storefront Navbar or NewsletterFooter
    return <div className="h-screen w-full overflow-hidden flex flex-col">{children}</div>;
  }

  return (
    <>
      <Navbar />
      <main className="flex-grow">{children}</main>
      <NewsletterFooter />
      <StorePanels />
    </>
  );
}
