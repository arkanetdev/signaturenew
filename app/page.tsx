import './campaign.css';
import Link from 'next/link';
import { constructMetadata } from '@/lib/seo';
import { SignatureHero } from '@/components/SignatureHero';

export const metadata = constructMetadata({
  title: "Signature by Sillage d’Orient | French Haute Parfumerie",
  description: "Discover the fragrances of Sillage d’Orient, the French perfume house inspired by precious stones and the scents of the East.",
  canonical: "https://www.sillagedorient.com",
});

export default function HomePage() {
  return (
    <>
      <SignatureHero />
      <section className="house-intro">
        <img src="/herotest.webp" loading="lazy" alt="A Signature fragrance in the afternoon light" />
        <div>
          <span>Our story</span>
          <h2>Sillage d’Orient</h2>
          <p>In French, <i>sillage</i> is the trail a fragrance leaves behind. Our story begins in Paris, where the colours of precious stones inspired a collection of perfumes.</p>
          <Link href="/about">Discover the house</Link>
        </div>
      </section>
    </>
  );
}
