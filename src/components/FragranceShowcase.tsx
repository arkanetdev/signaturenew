import Image from 'next/image';
import Link from 'next/link';
import { publicCatalogue } from '@/lib/serverStorage';
import './showcase.css';

const selection = ['ambre', 'muse', 'paradiso', 'aura', 'sapphire'];

export async function FragranceShowcase() {
  const { products } = await publicCatalogue();
  return (
    <section className="fragrance-showcase" aria-labelledby="showcase-heading">
      <div className="showcase-backdrop">
        <span className="showcase-lettering" aria-hidden="true">
          Signature
        </span>
        <div className="showcase-bottles">
          {selection.map((slug) => {
            const product = products.find(p => p.slug === slug);
            if (!product || product.status === 'Inactive') return null;
            const name = slug.charAt(0).toUpperCase() + slug.slice(1);
            return (
              <Link
                key={slug}
                href={`/collection/${slug}`}
                className="showcase-bottle"
                aria-label={`Discover ${name}`}
              >
                <Image
                  src={product.image}
                  alt={name}
                  width={1200}
                  height={1600}
                  priority
                />
                {product.hoverImage&&<Image className="showcase-pack" src={product.hoverImage} alt="" width={420} height={420}/>}
                <span aria-hidden="true">{name}</span>
              </Link>
            );
          })}
        </div>
      </div>
      <div className="showcase-caption">
        <h1 id="showcase-heading">
          A stone. A scent.
          <br />A signature.
        </h1>
        <Link href="/collection#catalog">Shop now</Link>
      </div>
    </section>
  );
}
