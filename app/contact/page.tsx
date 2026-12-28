import React from 'react';
import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { ContactUsContent } from '@/components/ContactUsContent';

export const metadata: Metadata = constructMetadata({
  title: "Contact Us | Signature by Sillage d'Orient | French Haute Parfumerie",
  description: "Get in touch with Signature by Sillage d'Orient. Contact our client care team, send us a message, or visit our flagship boutique in Paris, France.",
  canonical: "https://www.sillagedorient.com/contact",
});

export default function ContactPage() {
  return <ContactUsContent />;
}
