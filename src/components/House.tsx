'use client';

import { BottlePair } from './BottlePair';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import type { CategoryItem } from '@/data/categories';

import { CollectionCards } from './CollectionCards';
import { HouseFooter } from './HouseFooter';
import './signature-home.css';
import './house.css';
import './atelier.css';
import './editions.css';

type Entry = {
  slug: string;
  name: string;
  image: string;
  hoverImage?: string;
  pyramid?: { top?: string[]; heart?: string[]; base?: string[] };
  notes: string[];
  size: string;
  category?: string;
  tagline: string;
};
type Panel = 'Collections' | 'Discover' | 'The Maison' | 'Menu' | 'Search' | 'Wishlist' | 'Compare';
const families = [
  ['fresh-citrus', 'Fresh & Citrus'],
  ['floral-rose', 'Floral & Rose'],
  ['oriental-oud', 'Oriental & Oud'],
];
const store = createContext({
  saved: [] as string[],
  compare: [] as string[],
  save: (_name: string) => {},
  pick: (_slug: string) => {},
  showComparison: () => {},
});
export const useHouse = () => useContext(store);

export function House({
  children,
  categories,
  entries,
}: {
  children: ReactNode;
  categories: CategoryItem[];
  entries: Entry[];
}) {
  const path = usePathname();
  const [panel, setPanel] = useState<Panel | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const [byScent, setByScent] = useState(false);
  const [note, setNote] = useState('');
  const root = useRef<HTMLElement>(null);
  const last = useRef<HTMLButtonElement | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const dropdown = panel === 'Collections' || panel === 'Discover' || panel === 'The Maison';
  const modal = !!panel && !dropdown;
  function close() {
    clearTimeout(timer.current);
    setPanel(null);
    setByScent(false);
    setQuery('');
    setNote('');
  }
  function open(value: Panel) {
    clearTimeout(timer.current);
    setPanel(value);
    setByScent(false);
    setNote('');
  }
  useEffect(() => {
    function sync() {
      try {
        const chosen: unknown = JSON.parse(localStorage.getItem('signature-compare') || '[]');
        if (Array.isArray(chosen))
          setCompare(
            entries
              .map((p) => p.slug)
              .filter((slug) => chosen.includes(slug))
              .slice(0, 3),
          );
        const list: string[] = JSON.parse(localStorage.getItem('sig-wishlist') || '[]');
        setSaved(
          entries
            .filter((p) =>
              list.some((v) =>
                [
                  p.name.toUpperCase(),
                  p.slug.toUpperCase() + ' 100ML + 15ML',
                  'SIGNATURE ' + p.name.toUpperCase(),
                ].includes(v.toUpperCase()),
              ),
            )
            .map((p) => p.name),
        );
      } catch {
        setSaved([]);
      }
    }
    sync();
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [entries]);
  useEffect(() => {
    close();
  }, [path]);
  useEffect(() => {
    if (!modal) return;
    const previous = document.body.style.overflow;
    const opener = document.activeElement;
    document.body.style.overflow = 'hidden';
    const el = dialog.current;
    el?.showModal();
    el?.querySelector('input')?.focus();
    return () => {
      el?.close();
      document.body.style.overflow = previous;
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [modal]);
  useEffect(() => {
    if (!dropdown) return;
    function outside(event: Event) {
      if (!root.current?.contains(event.target as Node)) close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        close();
        last.current?.focus();
      }
    }
    window.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    const breakpoint = matchMedia('(max-width:1100px)');
    breakpoint.addEventListener('change', close);
    return () => {
      clearTimeout(timer.current);
      window.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      breakpoint.removeEventListener('change', close);
    };
  }, [dropdown]);
  if (path.startsWith('/admin')) return children;
  function save(name: string) {
    const next = saved.includes(name) ? saved.filter((x) => x !== name) : [...saved, name];
    setSaved(next);
    try {
      localStorage.setItem('sig-wishlist', JSON.stringify(next));
    } catch {}
  }
  function pick(slug: string) {
    const next = compare.includes(slug)
      ? compare.filter((x) => x !== slug)
      : compare.length < 3
        ? [...compare, slug]
        : compare;
    setCompare(next);
    try {
      localStorage.setItem('signature-compare', JSON.stringify(next));
    } catch {}
  }
  const notes = Array.from(new Set(entries.flatMap((p) => p.notes)))
    .filter(Boolean)
    .sort();
  const results = entries.filter((p) =>
    panel === 'Compare'
      ? compare.includes(p.slug)
      : panel === 'Wishlist'
        ? saved.includes(p.name)
        : note
          ? p.notes.includes(note)
          : query
              .trim()
              .toLowerCase()
              .split(/\s+/)
              .every((q) =>
                [p.name, p.category, p.tagline, ...p.notes].join(' ').toLowerCase().includes(q),
              ),
  );
  const finder = (
    <div className="house-finder">
      <div className="house-links">
        {families.map(([slug, label]) => (
          <Link onClick={close} key={slug} href={'/collection?tab=' + slug}>
            {label}
          </Link>
        ))}
      </div>
      <label>
        Choose a note{' '}
        <select value={note} onChange={(e) => setNote(e.target.value)}>
          <option value="">Select an ingredient</option>
          {notes.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      {note && (
        <div className="house-links">
          {results.map((p) => (
            <Link onClick={close} key={p.slug} href={'/collection/' + p.slug}>
              {p.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
  const collections = (
    <>
      <div className="house-tabs">
        <button aria-pressed={!byScent} onClick={() => setByScent(false)}>
          Collections
        </button>
        <button aria-pressed={byScent} onClick={() => setByScent(true)}>
          By scent
        </button>
      </div>
      {byScent ? finder : <CollectionCards categories={categories} close={close} />}
    </>
  );
  const maison = (
    <div className="house-links">
      <Link href="/about" onClick={close}>
        Our story
      </Link>
      <Link href="/about#inspiration" onClick={close}>
        Gemstones
      </Link>
      <Link href="/about#perfumer" onClick={close}>
        The perfumer
      </Link>
      <Link href="/blog" onClick={close}>
        Journal
      </Link>
      <Link href="/contact" onClick={close}>
        Contact us
      </Link>
    </div>
  );
  const discover = (
    <div className="house-links">
      {compare.length > 0 && (
        <button onClick={() => open('Compare')}>Compare ({compare.length}/3)</button>
      )}
      <Link href="/stone-to-scent" onClick={close}>
        From stone to scent
      </Link>
      <Link href="/#icons" onClick={close}>
        Signature Icons
      </Link>
      <Link href="/showcase" onClick={close}>
        Fragrance showcase
      </Link>
      {entries.some((p) => p.slug === 'discovery-set') && (
        <Link href="/collection/discovery-set" onClick={close}>
          Discovery Set
        </Link>
      )}
      <Link href="/boutiques" onClick={close}>
        Elixir boutiques
      </Link>
      <Link href="/discover" onClick={close}>
        Find your Signature
      </Link>
    </div>
  );
  return (
    <store.Provider value={{ saved, save, compare, pick, showComparison: () => open('Compare') }}>
      <header
        className="house-bar"
        ref={root}
        onMouseLeave={() => {
          if (dropdown && !root.current?.querySelector(':focus-visible'))
            timer.current = setTimeout(close, 170);
        }}
        onMouseEnter={() => clearTimeout(timer.current)}
      >
        <div className="house-inner">
          <button
            className="house-mobile"
            aria-label="Open menu"
            aria-expanded={panel === 'Menu'}
            onClick={() => open('Menu')}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2 8h20M2 16h20" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
          <nav className="house-primary" aria-label="Main">
            {(['Collections', 'Discover', 'The Maison'] as const).map((label) => (
              <div key={label} className="house-group" data-menu={label}>
                <button
                  aria-expanded={panel === label}
                  aria-controls={panel === label ? 'house-panel' : undefined}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') {
                      last.current = e.currentTarget;
                      open(label);
                    }
                  }}
                  onClick={(e) => {
                    last.current = e.currentTarget;
                    if (panel === label && (!e.detail || !matchMedia('(hover:hover)').matches)) close();
                    else open(label);
                  }}
                >
                  {label}
                  <svg width="9" height="6" aria-hidden="true">
                    <path d="M1 1l3.5 3.5L8 1" stroke="currentColor" fill="none" />
                  </svg>
                </button>
                {panel === label && (
                  <div className="house-drop sig-home" id="house-panel">
                    {label === 'Collections' ? (
                      collections
                    ) : label === 'Discover' ? (
                      <>
                        {discover}
                        <div className="house-scent-column">
                          <h3>By scent</h3>
                          {finder}
                        </div>
                      </>
                    ) : (
                      maison
                    )}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <Link
            href="/"
            className="house-logo"
            onClick={close}
            onMouseEnter={() => {
              if (dropdown) close();
            }}
            onFocus={() => {
              if (dropdown) close();
            }}
          >
            <Image
              src="/assets/signature-logo-black.webp"
              width={172}
              height={36}
              priority
              alt="Signature Sillage d’Orient"
            />
          </Link>
          <div
            className="house-tools"
            onFocus={() => {
              if (dropdown) close();
            }}
            onMouseEnter={() => {
              if (dropdown) close();
            }}
          >
            <Link href="/boutiques">Boutiques</Link>
            <button
              aria-label={'Wishlist (' + saved.length + (saved.length === 1 ? ' item)' : ' items)')}
              onClick={() => open('Wishlist')}
            >
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill={saved.length ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M12 21s-10-7-10-13a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-10 13-10 13Z" />
              </svg>
              <span>Wishlist{saved.length ? ' (' + saved.length + ')' : ''}</span>
            </button>
            <button aria-label="Search products" onClick={() => open('Search')}>
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <circle cx="10" cy="10" r="8" />
                <path d="M16 16l6 6" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <div key={path} className="studio-page">
        {children}
      </div>
      <HouseFooter />
      <dialog
        ref={dialog}
        className="house-dialog"
        aria-label={panel || 'Signature'}
        onCancel={close}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        {modal && (
          <div className="sig-home house-sheet">
            <div className="house-title">
              {panel === 'Menu' ? 'Signature' : panel}
              <button aria-label="Close" onClick={close}>
                ×
              </button>
            </div>
            {panel === 'Menu' ? (
              <>
                {collections}
                <nav className="house-menu-section" aria-label="Discover">
                  <h3>Discover</h3>
                  {discover}
                </nav>
                <nav className="house-menu-section" aria-label="The Maison">
                  <h3>The Maison</h3>
                  {maison}
                </nav>
              </>
            ) : (
              <>
                {panel === 'Search' && (
                  <input
                    type="search"
                    aria-label="Search by fragrance or note"
                    value={query}
                    placeholder="Search by fragrance or note"
                    onChange={(e) => setQuery(e.target.value)}
                  />
                )}
                {!results.length && (
                  <p role="status">
                    {panel === 'Search'
                      ? 'No matches. Try a different note.'
                      : panel === 'Compare'
                        ? 'Select up to three fragrances.'
                        : 'Save a fragrance with the heart on its product card.'}
                  </p>
                )}
                <div className={panel === 'Compare' ? 'house-compare' : 'house-results'}>
                  {results.map((p) => (
                    <div key={p.slug}>
                      <Link href={'/collection/' + p.slug} onClick={close}>
                        <BottlePair image={p.image} hoverImage={p.hoverImage} />
                        <div>
                          <strong>{p.name}</strong>
                          <p>{p.tagline}</p>
                          {panel === 'Compare' && (
                            <>
                              <p>{p.category}</p>
                              <p>{p.size}</p>
                              {p.notes.length ? (
                                (['top', 'heart', 'base'] as const).map((k) => (
                                  <p key={k}>
                                    <b>{k.toUpperCase()}</b>
                                    <br />
                                    {p.pyramid?.[k]?.join(' · ') || '—'}
                                  </p>
                                ))
                              ) : (
                                <p>Notes unavailable</p>
                              )}
                            </>
                          )}
                        </div>
                      </Link>
                      {panel !== 'Search' && (
                        <button
                          aria-label={'Remove ' + p.name}
                          onClick={() => (panel === 'Compare' ? pick(p.slug) : save(p.name))}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <Link className="nav-merit-all" onClick={close} href="/collection">
                  View all collections
                </Link>
              </>
            )}
          </div>
        )}
      </dialog>
    </store.Provider>
  );
}
