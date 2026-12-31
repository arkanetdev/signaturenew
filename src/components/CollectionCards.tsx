import Link from 'next/link';
import { BottlePair } from './BottlePair';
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
              {c.image && <BottlePair image={c.image} hoverImage={c.hoverImage} />}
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
