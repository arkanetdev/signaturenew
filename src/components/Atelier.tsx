'use client';
import { useRef, useState, useEffect } from 'react';
import { BottlePair } from './BottlePair';
import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/data/products';

export function Viewer({
  src,
  label,
  onPlay,
  gallery,
  craft = false,
  select,
}: {
  craft?: boolean;
  gallery?: { src: string; label: string }[];
  select?: (i: number) => void;
  src?: string;
  label: string;
  onPlay?: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [full, show] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const [zoom, setZoom] = useState(false);
  const step = (dir: number) => {
    if (gallery && select) {
      setZoom(false);
      select((gallery.findIndex((g) => g.src === src) + dir + gallery.length) % gallery.length);
    }
  };
  return (
    <>
      <button
        className={src ? 'studio-expand' : 'studio-film'}
        onClick={() => {
          show(true);
          ref.current?.showModal();
          onPlay?.();
          video.current?.play().catch(() => {});
        }}
      >
        {src ? '＋ Enlarge' : craft ? '▷ The making of the 3D flacon · 0:09' : '▷ Jade in motion · 0:09'}
      </button>
      <dialog
        className="studio-view"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
        aria-label={label}
        ref={ref}
        onClose={() => {
          video.current?.pause();
          show(false);
          setZoom(false);
        }}
      >
        <button className="studio-close" onClick={() => ref.current?.close()}>
          Close ×
        </button>
        {gallery && gallery.length > 1 && (
          <div className="editorial-nav">
            <button aria-label="Previous image" onClick={() => step(-1)}>
              ←
            </button>
            <span>{gallery.find((g) => g.src === src)?.label}</span>
            <button aria-label="Next image" onClick={() => step(1)}>
              →
            </button>
          </div>
        )}
        {src ? (
          <button
            className="studio-photo"
            aria-label={zoom ? 'Zoom out' : 'Zoom in'}
            aria-pressed={zoom}
            onClick={() => setZoom(!zoom)}
          >
            {full && <img src={src} alt={label} />}
          </button>
        ) : (
          <video ref={video} controls playsInline muted preload="none" aria-label={label}>
            <source
              media="(orientation: portrait)"
              src={craft ? '/assets/craft-720.mp4' : '/assets/jade-720.mp4'}
            />
            <source src={craft ? '/assets/craft-1280.mp4' : '/assets/jade-1280.mp4'} />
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
        <Link href="/stone-to-scent" className="edition-link">
          Find your stone →
        </Link>
      </article>
      <Link className="stone-view" href={'/collection/' + p.slug}>
        <BottlePair key={p.slug} image={p.image} hoverImage={p.hoverImage} alt={p.name} />
      </Link>
    </section>
  );
}

export function Notes({ p }: { p: Product }) {
  const stages = (['top', 'heart', 'base'] as const).filter((k) => p.notes?.[k]?.length);
  const [stage, pick] = useState(stages[0]);
  const active = stages.includes(stage) ? stage : stages[0];
  const notes = p.notes?.[active] || [];
  const accord = notes
    .map((n) =>
      [
        'fruity notes',
        'saffron',
        'labdanum',
        'juniper berries',
        'leather',
        'patchouli',
        'lily',
        'papyrus',
        'white flowers',
        'peach',
        'raspberry',
        'cedarwood',
      ].indexOf(n.toLowerCase()),
    )
    .find((i) => i >= 0);
  const material = notes
    .map((n) =>
      ['lemon', 'rose', 'vanilla', 'oud', 'sandalwood', 'iris'].findIndex((k) =>
        n.toLowerCase().split(' ').includes(k),
      ),
    )
    .find((i) => i >= 0);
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
        {panel === undefined && material === undefined && accord !== undefined && (
          <div
            aria-hidden
            className="material-photo"
            style={{
              backgroundImage: 'url(/assets/accords.png)',
              backgroundSize: '400% 300%',
              backgroundPosition: ((accord % 4) * 100) / 3 + '% ' + Math.floor(accord / 4) * 50 + '%',
            }}
          />
        )}
        {panel === undefined && material !== undefined && (
          <div
            className="material-photo"
            style={{
              backgroundPosition: (material % 3) * 50 + '% ' + Math.floor(material / 3) * 100 + '%',
            }}
          />
        )}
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
    const refresh = () =>
      fetch('/api/elixir?slug=' + encodeURIComponent(slug), { signal: ctrl.signal })
        .then((r) => r.json())
        .then(set)
        .catch(() => {
          if (!ctrl.signal.aborted) set({});
        });
    refresh();
    const timer = window.setInterval(refresh, 300000);
    return () => {
      ctrl.abort();
      clearInterval(timer);
    };
  }, [slug]);
  return (
    <p aria-live="polite" className="mb-4 text-sm">
      {offer.available === false
        ? 'Sold out online · Check a boutique'
        : offer.price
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
