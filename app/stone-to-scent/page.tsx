import Link from 'next/link';
import { publicCatalogue } from '@/lib/serverStorage';
import { getProductCardItem } from '@/data/products';
import { PortraitQuiz } from '@/components/PortraitQuiz';
import { BottlePair } from '@/components/BottlePair';
export const metadata = { title: 'From stone to scent | Signature' };
export default async function Page() {
  const { products } = await publicCatalogue();
  const gems = products.filter((p) => p.categoryId === 'gemstone');
  return (
    <main className="house-guide">
      <small>The gemstone collection</small>
      <h1>From stone to scent</h1>
      <p>Choose a mood, a moment and a favourite note to find your stone.</p>
      <PortraitQuiz gem items={gems.map(getProductCardItem)} />
      <h2>Six stones in perfume</h2>
      <div className="edition-grid">
        {gems.map((p) => (
          <article key={p.slug}>
            <Link href={'/collection/' + p.slug}>
              <BottlePair image={p.image} hoverImage={p.hoverImage} />
              <h3>{p.slug}</h3>
            </Link>
            <small>{p.personality}</small>
            <p>{p.gemstoneHistory}</p>
            <Link className="edition-link" href={'/collection/' + p.slug}>
              {[p.notes?.top?.[0], p.notes?.heart?.[0], p.notes?.base?.[0]].filter(Boolean).join(' · ')}{' '}
              →
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
