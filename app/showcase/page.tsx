import { FragranceShowcase } from '@/components/FragranceShowcase';
import { constructMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const metadata = constructMetadata({
  title: "Fragrance Showcase | SIGNATURE by Sillage d'Orient",
  description: 'Discover Ambre, Muse, Paradiso, Aura and Sapphire in the Signature fragrance showcase.',
  canonical: 'https://www.sillagedorient.com/showcase',
});

export default function ShowcasePage() {
  return <FragranceShowcase />;
}
