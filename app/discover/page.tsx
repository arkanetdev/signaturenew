import { publicCatalogue } from '@/lib/serverStorage';
import { getProductCardItem } from '@/data/products';
import { Finder } from '@/components/Finder';

export default async function Discover() {
  const { products } = await publicCatalogue();
  return (
    <Finder
      items={products
        .filter((p) => !p.slug.endsWith('-diffuser') && p.notes?.top?.length)
        .map(getProductCardItem)}
    />
  );
}
