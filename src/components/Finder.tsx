'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { ProductCardItem } from '@/data/products';
import { PortraitQuiz } from './PortraitQuiz';
import { ProductCard } from './ProductCard';

export function Finder({ items }: { items: ProductCardItem[] }) {
  const [family, setFamily] = useState('');
  const [notes, setNotes] = useState<string[]>([]);
  const pool = items.filter((p) => !family || p.olfactoryFamilies.some((f) => f === family));
  const available = Array.from(new Set(pool.flatMap((p) => p.notes.split(', '))))
    .filter(Boolean)
    .sort();
  const ranked = pool
    .map((p) => ({ p, matches: notes.filter((n) => p.notes.split(', ').includes(n)) }))
    .filter((x) => !notes.length || x.matches.length)
    .sort((a, b) => b.matches.length - a.matches.length)
    .slice(0, 3);
  return (
    <main className="house-guide">
      <small>Fragrance finder</small>
      <h1>Find your Signature</h1>
      <PortraitQuiz items={items} />
      <h2>Explore by ingredient</h2>
      <p>Start with a scent family, then select up to three notes you love.</p>
      <select
        aria-label="Scent family"
        value={family}
        onChange={(e) => {
          setFamily(e.target.value);
          setNotes([]);
        }}
      >
        <option value="">All scent families</option>
        <option value="fresh-citrus">Fresh &amp; Citrus</option>
        <option value="floral-rose">Floral &amp; Rose</option>
        <option value="oriental-oud">Oriental &amp; Oud</option>
      </select>
      <div className="house-notes">
        {available.map((note) => (
          <button
            key={note}
            aria-pressed={notes.includes(note)}
            disabled={notes.length >= 3 && !notes.includes(note)}
            onClick={() =>
              setNotes(notes.includes(note) ? notes.filter((n) => n !== note) : [...notes, note])
            }
          >
            {note}
          </button>
        ))}
      </div>
      {(notes.length > 0 || family) && (
        <>
          <h2 aria-live="polite">
            {ranked.length} {ranked.length === 1 ? 'match' : 'matches'}
          </h2>
          <div className="house-matches">
            {ranked.map(({ p, matches }) => (
              <ProductCard key={p.slug} {...p} notes={matches.length ? matches.join(', ') : p.notes} />
            ))}
          </div>
          <button
            className="house-pick"
            onClick={() => {
              setNotes([]);
              setFamily('');
            }}
          >
            Start again
          </button>
        </>
      )}
      <Link href="/collection">Explore all collections →</Link>
    </main>
  );
}
