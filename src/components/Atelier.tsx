'use client';
import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/data/products';

export function Viewer({ src, label, onPlay }: { src?: string; label: string; onPlay?: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [zoom, setZoom] = useState(false);
  return (
    <>
      <button
        className={src ? 'studio-expand' : 'studio-film'}
        onClick={() => {
          ref.current?.showModal();
          onPlay?.();
          video.current?.play().catch(() => {});
        }}
      >
        {src ? '＋ Enlarge' : '▷ Watch film · 0:12'}
      </button>
      <dialog
        className="studio-view"
        aria-label={label}
        ref={ref}
        onClose={() => {
          video.current?.pause();
          setZoom(false);
        }}
      >
        <button className="studio-close" onClick={() => ref.current?.close()}>
          Close ×
        </button>
        {src ? (
          <button
            className="studio-photo"
            aria-label={zoom ? 'Zoom out' : 'Zoom in'}
            aria-pressed={zoom}
            onClick={() => setZoom(!zoom)}
          >
            <img loading="lazy" src={src} alt={label} />
          </button>
        ) : (
          <video ref={video} controls playsInline muted preload="none" aria-label={label}>
            <source media="(orientation: portrait)" src="/assets/maison-720.mp4" />
            <source src="/assets/maison-1440.mp4" />
          </video>
        )}
      </dialog>
    </>
  );
}

export function Stones({ products }: { products: Product[] }) {
  const [slug, choose] = useState('jade');
  const p = products.find((item) => item.slug === slug) || products[0];
  if (!p) return null;
  return (
    <section className="band house-stone">
      <article>
        <small>Gemstone collection</small>
        <h2>From stone to scent</h2>
        <div className="stone-options">
          {products.map((item) => (
            <button
              key={item.slug}
              aria-pressed={item.slug === p.slug}
              onClick={() => choose(item.slug)}
            >
              {item.slug}
            </button>
          ))}
        </div>
        <div aria-live="polite" key={p.slug} className="stone-copy">
          <strong>{p.tagline}</strong>
          <p>{p.gemstoneHistory?.split(/(?<=\.) /)[0] || p.story}</p>
          <small>
            {[p.notes?.top?.[0], p.notes?.heart?.[0], p.notes?.base?.[0]].filter(Boolean).join(' · ')}
          </small>
        </div>
        <Link className="cta" href={'/collection/' + p.slug}>
          Discover {p.slug}
        </Link>
      </article>
      <Image key={p.slug} width={800} height={720} src={p.image} alt={p.name} className="stone-bottle" />
    </section>
  );
}

export function Notes({ p }: { p: Product }) {
  const stages = (['top', 'heart', 'base'] as const).filter((k) => p.notes?.[k]?.length);
  const [stage, pick] = useState(stages[0]);
  const active = stages.includes(stage) ? stage : stages[0];
  const notes = p.notes?.[active] || [];
  const panel = notes
    .map((n) => ['bergamot', 'jasmine', 'amber'].indexOf(n.toLowerCase()))
    .find((i) => i >= 0);
  return (
    <section className="studio-notes">
      <div className="stone-options">
        {stages.map((k) => (
          <button key={k} aria-pressed={k === active} onClick={() => pick(k)}>
            {k} notes
          </button>
        ))}
      </div>
      <div className="studio-layer" key={active} aria-live="polite">
        {panel !== undefined && (
          <div>
            <Image
              width={1536}
              height={1024}
              sizes="360px"
              src="/assets/palette.png"
              alt={['Bergamot', 'Jasmine', 'Amber'][panel]}
              style={{ transform: 'translateX(-' + (panel * 100) / 3 + '%)' }}
            />
          </div>
        )}
        <p>
          <small>
            {
              { top: 'The first impression', heart: 'The character', base: 'The lingering trail' }[
                active
              ]
            }
          </small>
          {notes.join(' · ')}
        </p>
      </div>
    </section>
  );
}

export function Retail({ slug }: { slug: string }) {
  const [offer, set] = useState<{ price?: string; available?: boolean }>({});
  useEffect(() => {
    const ctrl = new AbortController();
    fetch('/api/elixir?slug=' + encodeURIComponent(slug), { signal: ctrl.signal })
      .then((r) => r.json())
      .then(set)
      .catch(() => {});
    return () => ctrl.abort();
  }, [slug]);
  return (
    <p aria-live="polite" className="mb-4 text-sm">
      {offer.price
        ? offer.price +
          (offer.available ? ' · Available online at Elixir' : ' · Confirm stock at Elixir')
        : 'Check price and availability on Elixir'}
    </p>
  );
}

export function Consultation({ name = 'Fragrance selection' }: { name?: string }) {
  const [status, set] = useState('');
  return (
    <details className="studio-ask" id="consultation">
      <summary>Request a personal consultation</summary>
      {status === 'sent' ? (
        <p role="status">Thank you. Your request has reached the Signature inbox.</p>
      ) : (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const form = new FormData(e.currentTarget);
            set('sending');
            try {
              const r = await fetch('/api/inbox', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...Object.fromEntries(form), subject: 'Consultation · ' + name }),
              });
              set(r.ok ? 'sent' : 'error');
            } catch {
              set('error');
            }
          }}
        >
          <p>{name}</p>
          <label>
            Email
            <input required type="email" name="email" autoComplete="email" maxLength={254} />
          </label>
          <label>
            Favourite scents, location or stock enquiry
            <textarea name="message" required maxLength={1600} />
          </label>
          <button className="house-action" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send request'}
          </button>
          {status === 'error' && <p role="alert">Unable to send. Please try again.</p>}
        </form>
      )}
    </details>
  );
}
