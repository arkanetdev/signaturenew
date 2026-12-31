'use client';
import { useState } from 'react';
import Link from 'next/link';
import type { ProductCardItem } from '@/data/products';
import { ProductCard } from './ProductCard';
import { useHouse } from './House';
import { stones, wardrobe } from '@/data/styleGuide';

const steps = [
  { question: 'How would you like to feel?', options: ['Bright', 'Soft', 'Warm', 'Bold'] },
  { question: 'When will you wear it?', options: ['Everyday', 'Weekends', 'Celebrations', 'Evening'] },
  { question: 'Which season inspires you?', options: ['Spring', 'Summer', 'Autumn', 'Winter'] },
  {
    question: 'Which note draws you closer?',
    options: ['Bergamot', 'Rose', 'Vanilla', 'Oud', 'Sandalwood', 'Amber'],
  },
];
const artwork = [1, 3, 0, 2];
export function PortraitQuiz({ items, gem = false }: { items: ProductCardItem[]; gem?: boolean }) {
  const [answers, choose] = useState<string[]>([]);
  const step = steps[answers.length];
  const { compare, pick, showComparison } = useHouse();
  const picks = items
    .filter((item) => wardrobe[item.slug] && (!gem || stones.includes(item.slug)))
    .map((item) => {
      const [mood, season, occasion] = wardrobe[item.slug];
      const matches = [
        answers[0] === mood,
        answers[1] === occasion,
        answers[2] === season,
        item.notes.toLowerCase().includes(answers[3]?.toLowerCase()),
      ];
      return {
        item,
        reasons: answers.filter((_, i) => matches[i]),
        weight: matches.reduce((s, m, i) => s + (m ? [4, 3, 2, 6][i] : 0), 0),
      };
    })
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 3);
  return (
    <section className="portrait-quiz">
      {step ? (
        <div className="quiz-stage">
          <div aria-hidden className="edition-photo" style={position(artwork[answers.length])} />
          <div key={step.question} className="quiz-content">
            <small>
              {gem ? 'Your gemstone' : 'Your scent portrait'} · 0{answers.length + 1} / 04
            </small>
            <h2 aria-live="polite">{step.question}</h2>
            <div className="quiz-options">
              {step.options.map((v) => (
                <button key={v} onClick={() => choose([...answers, v])}>
                  {v}
                </button>
              ))}
            </div>
            <button disabled={!answers.length} onClick={() => choose(answers.slice(0, -1))}>
              ← Back
            </button>
          </div>
        </div>
      ) : (
        <div className="quiz-end">
          <small>Your selection · {answers.join(' · ')}</small>
          <h2 role="status">
            {gem ? 'Your gemstone' : 'Your closest match'} · {picks[0]?.item.name}
          </h2>
          <div className="house-matches">
            {picks.map(({ item, reasons }) => (
              <div key={item.slug}>
                <ProductCard {...item} />
                <p>{reasons.length ? 'Matches ' + reasons.join(' · ') : 'A contrasting choice'}</p>
                <button
                  className="house-pick"
                  aria-pressed={compare.includes(item.slug)}
                  disabled={compare.length >= 3 && !compare.includes(item.slug)}
                  onClick={() => pick(item.slug)}
                >
                  {compare.includes(item.slug) ? '✓ Selected' : '+ Compare'}
                </button>
              </div>
            ))}
          </div>
          {compare.length > 0 && (
            <button className="house-action" onClick={showComparison}>
              Compare ({compare.length}/3)
            </button>
          )}
          <div className="edition-tools">
            <button onClick={() => choose(answers.slice(0, -1))}>← Back</button>
            <button onClick={() => choose([])}>Start again</button>
            {!gem && <Link href="/stone-to-scent">Find your stone →</Link>}
          </div>
        </div>
      )}
    </section>
  );
}

const position = (index: number) => ({
  backgroundPosition: (index % 3) * 50 + '% ' + Math.floor(index / 3) * 100 + '%',
});
