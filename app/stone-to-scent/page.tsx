import { GemstoneEdit } from '@/components/GemstoneEdit';
import { publicCatalogue } from '@/lib/serverStorage';
import { getProductCardItem } from '@/data/products';
import { PortraitQuiz } from '@/components/PortraitQuiz';
import '@/components/signature-home.css';
export const metadata = { title: 'From stone to scent | Signature' };
export default async function Page() {
  const { products } = await publicCatalogue();
  const gems = products.filter((p) => p.categoryId === 'gemstone');
  return (
    <main>
      <h1 className="sr-only">From stone to scent</h1>
      <div className="gem-page">
        <GemstoneEdit gems={gems} />
      </div>
      <details className="house-guide gem-quiz">
        <summary>Find your stone</summary>
        <PortraitQuiz gem items={gems.map(getProductCardItem)} />
      </details>
    </main>
  );
}
