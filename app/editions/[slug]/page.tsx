import Link from 'next/link';
import { notFound } from 'next/navigation';
import { publicCatalogue } from '@/lib/serverStorage';
import { getProductCardItem } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { categoryHref } from '@/data/categories';
const editions: Record<string, [number, string, string]> = {
  gemstone: [
    0,
    'The colour of a stone',
    'A green stone, a flash of lemon peel, a trail of amber. Jade begins our study of the way a colour can suggest a scent. In Opal that light turns soft, moving through rose and jasmine into sandalwood.',
  ],
  lights: [
    1,
    'Five moments of light',
    'From the red glass of Celi to the cool blue of Muse, each bottle holds a different hour of the day. Follow the fruit in Aura, the flowers in Charm or the warmth of Paradiso.',
  ],
  pos: [
    2,
    'An intimate study',
    'A single material takes the lead in each of these four compositions. Begin with Rose and Oud to hear how differently the same floral note can sit against wood or citrus.',
  ],
  'femme-homme': [
    3,
    'Silhouettes in pairs',
    'Light catches the shoulder of a flacon and leaves the rest in shadow. Explore the contrasts between Ivory and Noir, the warmth of Blush and the cool sheen of Silver.',
  ],
  'home-fragrances': [
    4,
    'A room in memory',
    'A name can call a place to mind before a door even opens. Chamonix, St Tropez and the Côte d’Azur join two familiar Signature compositions in a collection for the home.',
  ],
  'discovery-set': [
    5,
    'A different scent each morning',
    'Take your time with the collection. Wear one fragrance for a day, then make a note of the detail you remember at dusk. Return to your favourites a week later.',
  ],
};
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: slug.replaceAll('-', ' ') + ' | Signature' };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const { categories, products } = await publicCatalogue();
  const category = categories.find((c) => c.slug === slug);
  if (!category || !editions[category.id]) notFound();
  const [index, title, copy] = editions[category.id];
  const group = products.filter((p) => p.categoryId === category.id);
  return (
    <main className="edition-page">
      <section className="edition-cover">
        <div
          className="edition-photo"
          aria-hidden
          style={{ backgroundPosition: (index % 3) * 50 + '% ' + Math.floor(index / 3) * 100 + '%' }}
        />
        <article>
          <small>
            0{index + 1} · {category.name}
          </small>
          <h1>{title}</h1>
          <p>{copy}</p>
          <Link
            className="edition-link"
            href={category.id === 'gemstone' ? '/stone-to-scent' : categoryHref(slug)}
          >
            {category.id === 'gemstone' ? 'Find your stone' : 'Explore the collection'} →
          </Link>
        </article>
      </section>
      <div className="edition-grid">
        {group.map((p) => (
          <ProductCard key={p.slug} {...getProductCardItem(p)} />
        ))}
      </div>
      <nav aria-label="Other collection stories">
        {categories
          .filter((c) => c.id !== category.id && editions[c.id])
          .map((c) => (
            <Link key={c.slug} href={'/editions/' + c.slug}>
              {c.name}
            </Link>
          ))}
      </nav>
    </main>
  );
}
