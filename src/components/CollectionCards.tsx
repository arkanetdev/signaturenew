import Link from 'next/link';
import Image from 'next/image';
import { categoryHref, type CategoryItem } from '@/data/categories';

export function CollectionCards({
  categories,
  close,
}: {
  categories: CategoryItem[];
  close?: () => void;
}) {
  return (
    <>
      <div className="nav-merit-row">
        {categories.map((c) => (
          <Link key={c.id} className="nav-merit-item" href={categoryHref(c.slug)} onClick={close}>
            <span className="nav-merit-thumb">
              {c.image && (
                <Image
                  src={c.image}
                  alt=""
                  width={190}
                  height={120}
                  sizes="(max-width: 700px) 36vw, 15vw"
                  unoptimized={c.image.startsWith('https://')}
                />
              )}
            </span>
            <strong className="nav-merit-title">{c.name}</strong>
            <span className="nav-merit-sub">{c.tagline}</span>
          </Link>
        ))}
      </div>
      <div className="nav-merit-footer">
        <Link href="/collection" className="nav-merit-all" onClick={close}>
          View All Collections
        </Link>
      </div>
    </>
  );
}
