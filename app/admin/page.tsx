import Inbox from './Inbox';
import React from 'react';
import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

export const metadata: Metadata = {
  ...constructMetadata({
    title: "CMS Studio | Signature by Sillage d'Orient | Fragrance Management",
    description: "Administrative catalog management studio for Signature by Sillage d'Orient.",
    canonical: "https://www.sillagedorient.com/admin",
  }),
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ inbox?: string }> }) {
  if ((await searchParams).inbox === "1") return <Inbox />;
  return <AdminDashboard />;
}
