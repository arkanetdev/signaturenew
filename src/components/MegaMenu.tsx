'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  PRODUCTS,
  GEMSTONE_SLUGS,
  POWER_OF_SCENT_SLUGS,
  FEMME_HOMME_SLUGS,
  PRODUCT_OLFACTORY_MAP,
  type OlfactoryFamily,
} from '@/data/products';
import { getStoredProducts } from '@/lib/productStorage';
import { Save } from './Favorites';

const collections = [
  { id: 'gemstones', title: 'Gemstone Collection', slugs: GEMSTONE_SLUGS },
  {
    id: 'power-of-scent',
    title: 'Power of Scent',
    slugs: POWER_OF_SCENT_SLUGS,
  },
  { id: 'femme-homme', title: 'Femme & Homme', slugs: FEMME_HOMME_SLUGS },
];
const families: { id: OlfactoryFamily; title: string }[] = [
  { id: 'fresh-citrus', title: 'Fresh & Citrus' },
  { id: 'floral-rose', title: 'Floral & Rose' },
  { id: 'oriental-oud', title: 'Oriental & Oud' },
];
export const maisonLinks = [
  ['/about', 'The Maison'],
  ['/about#story', 'Our Story'],
  ['/about#heritage', 'French Heritage'],
  ['/about#julia-volet', 'The Perfumer'],
  ['/about#power-of-scent-collection', 'The Power of Scent'],
];
export const shopAll = '/collection#catalog';
type Group = { id: string; title: string; slugs: readonly string[] };
export function useMenuGroups() {
  const [products, setProducts] = useState(PRODUCTS);
  useEffect(() => {
    const update = () => setProducts(getStoredProducts());
    update();
    window.addEventListener('sillage_products_updated', update);
    return () => window.removeEventListener('sillage_products_updated', update);
  }, []);
  const active = new Set(
    products
      .filter((p) => !p.status || p.status === 'Active')
      .map((p) => p.slug),
  );
  const groups = collections
    .map((g) => ({ ...g, slugs: g.slugs.filter((s) => active.has(s)) }))
    .filter((g) => g.slugs.length);
  const scents = families
    .map((f) => ({
      ...f,
      slugs: groups
        .flatMap((g) => g.slugs)
        .filter((s) => PRODUCT_OLFACTORY_MAP[s]?.includes(f.id)),
    }))
    .filter((g) => g.slugs.length);
  return { groups, scents };
}
export function Fragrances({
  group,
  close,
}: {
  group: Group;
  close: () => void;
}) {
  return (
    <div className="nav-range">
      <Link
        className="nav-range-title"
        href={'/collection?tab=' + group.id + '#catalog'}
        onClick={close}
      >
        {group.title}
      </Link>
      <ul>
        {group.slugs.map((slug) => (
          <li key={slug}>
            <Link href={'/collection/' + slug} onClick={close}>
              {slug
                .replaceAll('-', ' ')
                .replace(/\b\w/g, (letter) => letter.toUpperCase())}
            </Link>
            <Save slug={slug} navigation />
          </li>
        ))}
      </ul>
    </div>
  );
}
export function Campaign({
  close,
  house = false,
}: {
  close: () => void;
  house?: boolean;
}) {
  return (
    <Link
      onClick={close}
      className="nav-feature"
      href={
        house ? '/about#heritage' : '/collection?tab=power-of-scent#catalog'
      }
    >
      <span>
        <Image
          src={
            house
              ? '/heritage.webp'
              : '/Signature/signature-trio-colored-rays.webp'
          }
          alt={house ? 'Parisian interior' : 'Power of Scent fragrances'}
          width={600}
          height={430}
          sizes="(max-width: 999px) 90vw, 26vw"
        />
      </span>
      <strong>
        {house ? 'French Heritage' : 'Discover Power of Scent'}{' '}
        <span aria-hidden="true">→</span>
      </strong>
    </Link>
  );
}
export type MenuName = 'collections' | 'maison';
export function MegaMenu({
  name,
  close,
}: {
  name: MenuName;
  close: () => void;
}) {
  const { groups, scents } = useMenuGroups();
  const [byScent, setByScent] = useState(false);
  return (
    <div
      id={'nav-' + name}
      className="nav-mega"
      role="region"
      aria-label={
        name === 'collections' ? 'Explore collections' : 'Explore the Maison'
      }
    >
      <div className="nav-sheet">
        {name === 'collections' ? (
          <>
            <div className="nav-choices">
              <button aria-pressed={!byScent} onClick={() => setByScent(false)}>
                By collection
              </button>
              <button aria-pressed={byScent} onClick={() => setByScent(true)}>
                By scent family
              </button>
            </div>
            <div className="nav-columns">
              {(byScent ? scents : groups).map((group) => (
                <Fragrances key={group.id} group={group} close={close} />
              ))}
            </div>
            <Link className="nav-all" href={shopAll} onClick={close}>
              Shop all fragrances <span aria-hidden="true">→</span>
            </Link>
          </>
        ) : (
          <div className="nav-house">
            <div>
              <p className="nav-range-title">Sillage d’Orient</p>
              {maisonLinks.map(([url, title]) => (
                <Link key={url} href={url} onClick={close}>
                  {title}
                </Link>
              ))}
            </div>
            <div>
              <p className="nav-range-title">Explore</p>
              <Link href="/showcase" onClick={close}>Fragrance showcase</Link>
              <Link href="/blog" onClick={close}>
                Journal
              </Link>
              <Link href="/careers" onClick={close}>
                Careers
              </Link>
              <Link href="/contact" onClick={close}>
                Contact us
              </Link>
            </div>
          </div>
        )}
        <Campaign house={name === 'maison'} close={close} />
        <button className="nav-dismiss" aria-label="Close menu" onClick={close}>
          ×
        </button>
      </div>
    </div>
  );
}
