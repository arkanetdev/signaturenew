'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { categoryHref, type CategoryItem } from '@/data/categories';
import { wishlistName, type Product } from '@/data/products';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import './signature-home.css';

const IMAGES: Record<string, string> = {
  'ambre-mini-box': '/assets/ambre-mini-box.webp',
  'aura-mini-box': '/assets/aura-mini-box.webp',
  'celi-mini-box': '/assets/celi-mini-box.webp',
  'chamonix-diffuser': '/assets/chamonix-diffuser.webp',
  'charm-mini-box': '/assets/charm-mini-box.webp',
  'cote-d-azur-diffuser': '/assets/cote-d-azur-diffuser.webp',
  'diamond-diffuser': '/assets/diamond-diffuser.webp',
  'diamond-mini-box': '/assets/diamond-mini-box.webp',
  'discovery-set': '/assets/discovery-set.webp',
  'jade-diffuser': '/assets/jade-diffuser.webp',
  'jade-mini-box': '/assets/jade-mini-box.webp',
  'muse-mini-box': '/assets/muse-mini-box.webp',
  'musk-mini-box': '/assets/musk-mini-box.webp',
  'onyx-mini-box': '/assets/onyx-mini-box.webp',
  'opal-mini-box': '/assets/opal-mini-box.webp',
  'oud-mini-box': '/assets/oud-mini-box.webp',
  'paradiso-mini-box': '/assets/paradiso-mini-box.webp',
  'rose-mini-box': '/assets/rose-mini-box.webp',
  'santal-mini-box': '/assets/santal-mini-box.webp',
  'sapphire-mini-box': '/assets/sapphire-mini-box.webp',
  'st-tropez-diffuser': '/assets/st-tropez-diffuser.webp',
  'homme-limited-edition': '/images/products/homme-limited-edition-bottle.webp',
  'femme-ivory': '/images/products/femme-ivory-bottle.webp',
  'femme-blush': '/images/products/femme-blush-bottle.webp',
  'homme-silver': '/images/products/homme-silver-bottle.webp',
  'homme-noir': '/images/products/homme-noir-bottle.webp',
  'signature-rouge': '/images/products/signature-rouge-bottle.webp',
  'signature-gold': '/images/products/gold-bottle.webp',
};

const GEM = ['Jade', 'Diamond', 'Ambre', 'Onyx', 'Opal', 'Sapphire'];
const LIGHTS = ['Celi', 'Muse', 'Aura', 'Charm', 'Paradiso'];
const FEMME_HOMME = ['Homme Limited Edition', 'Femme Ivory', 'Femme Blush', 'Homme Silver', 'Homme Noir', 'Signature Rouge'];
const DIFF = ['Jade', 'Diamond', 'Chamonix', 'St Tropez', 'Côte d’Azur'].map(
  (x) => `${x} Diffuser`
);
const ALL_PERFUMES = [...GEM, ...LIGHTS, 'Oud', 'Musk', 'Rose', 'Santal'];
const SETS = [ALL_PERFUMES, GEM, LIGHTS, FEMME_HOMME, DIFF, ['Discovery Set']];


const NOTES: Record<string, [string, string, string]> = {
  Jade: ['Bergamot, lemon, orange', 'Fruity notes', 'Amber, Bourbon vanilla, white musk'],
  Diamond: ['Lemon, incense', 'Oud, patchouli', 'Amber, musk, benzoin'],
  Ambre: ['Saffron, spices', 'Labdanum, cypriol', 'Amber, sandalwood, musk'],
  Opal: ['Rose, jasmine', 'Sandalwood, powdery notes', 'Heliotrope, musk, vanilla'],
  Musk: ['White musk, lily', 'Iris, powdery notes', 'White musk, sandalwood'],
  Paradiso: ['Mango, bergamot', 'Floral notes, amber', 'Musk, sandalwood, vanilla'],
};

const CUES: Record<string, string> = {
  Jade: 'Citrus · Vanilla',
  Diamond: 'Incense · Oud',
  Ambre: 'Saffron · Amber',
  Opal: 'Rose · Jasmine',
  Musk: 'Iris · White musk',
  Paradiso: 'Mango · Bergamot',
};

const PATHS: { label: string; items: string[] }[] = [
  { label: 'Bright citrus', items: ['Jade', 'Paradiso'] },
  { label: 'Soft florals', items: ['Opal', 'Musk'] },
  { label: 'Warm amber', items: ['Ambre', 'Diamond'] },
  { label: 'Vanilla', items: ['Jade', 'Opal', 'Paradiso'] },
  { label: 'Sandalwood', items: ['Musk', 'Ambre', 'Opal'] },
];

const editions = [
  {
    word: 'HOMME',
    title: 'Homme Limited Edition',
    copy: 'A collector’s eau de parfum crafted with warmth, depth, and refined presence.',
    img: '/images/products/homme-limited-edition-bottle.webp',
    href: '/collection/homme-limited-edition',
    bg: '#f3ede4',
  },
  {
    word: 'IVORY',
    title: 'Signature Femme Ivory',
    copy: 'Soft luminous elegance bottled in an alabaster silhouette.',
    img: '/images/products/femme-ivory-bottle.webp',
    href: '/collection/femme-ivory',
    bg: '#f6f2ed',
  },
  {
    word: 'BLUSH',
    title: 'Signature Femme Blush',
    copy: 'Delicate floral radiance encased in a rose-tinted flacon.',
    img: '/images/products/femme-blush-bottle.webp',
    href: '/collection/femme-blush',
    bg: '#f5eceb',
  },
  {
    word: 'SILVER',
    title: 'Signature Homme Silver',
    copy: 'Crisp modern clarity with a cool metallic edge.',
    img: '/images/products/homme-silver-bottle.webp',
    href: '/collection/homme-silver',
    bg: '#eef0f1',
  },
  {
    word: 'NOIR',
    title: 'Signature Homme Noir',
    copy: 'Deep nocturnal intensity with understated French poise.',
    img: '/images/products/homme-noir-bottle.webp',
    href: '/collection/homme-noir',
    bg: '#ecebe9',
  },
  {
    word: 'ROUGE',
    title: 'Signature Rouge',
    copy: 'A graduated crimson flacon presented in a red velvet coffret.',
    img: '/images/products/signature-rouge-bottle.webp',
    href: '/collection/signature-rouge',
    bg: '#f5ebee',
  },
];

const JADE_GALLERY = [
  { src: '/assets/jade-original.png', label: 'Sunlight', alt: 'Jade in warm sunlight' },
  { src: '/assets/jade-mini-box.png', label: 'Presentation set', alt: 'Jade presentation set' },
  { src: '/assets/jade-sunset.png', label: 'Sunset', alt: 'Jade at sunset' },
  { src: '/assets/jade-spotlight.png', label: 'Spotlight', alt: 'Jade in spotlight' },
];

const campaigns = [
  {
    name: 'Jade',
    mobileSrc: '/assets/jade-spotlight.png',
    wideSrc: '/assets/jade-spotlight.png',
    copy: 'Bergamot · Bourbon vanilla · White musk',
    color: '#090b09',
    pos: '49%',
    family: 'The Gemstone Collection',
    day: false,
  },
  {
    name: 'Muse',
    mobileSrc: '/assets/muse-duo.webp',
    wideSrc: '/assets/pano1.png',
    copy: 'Eau de Parfum · Bottle and miniature',
    color: '#edf2f3',
    pos: '50%',
    family: 'The Lights Collection',
    day: true,
  },
  {
    name: 'Paradiso',
    mobileSrc: '/assets/paradiso-duo.webp',
    wideSrc: '/assets/pano2.png',
    copy: 'Mango · Bergamot · Sandalwood',
    color: '#faf0e6',
    pos: '52%',
    family: 'The Lights Collection',
    day: true,
  },
  {
    name: 'Charm',
    mobileSrc: '/assets/charm-shadow.webp',
    wideSrc: '/assets/pano3.png',
    copy: 'Eau de Parfum · Bottle and miniature',
    color: '#f2f1ee',
    pos: '50%',
    family: 'The Lights Collection',
    day: true,
  },
];

function getPic(name: string): string {
  const key =
    name
      .toLowerCase()
      .replace('côte d’azur', 'cote-d-azur')
      .replaceAll(' ', '-') + (ALL_PERFUMES.includes(name) ? '-mini-box' : '');
  return IMAGES[key] ?? '/assets/discovery-set.webp';
}

type ModalMode =
  | { type: 'detail'; name: string }
  | { type: 'search' }
  | { type: 'wishlist' }
  | { type: 'menu' }
  | null;

function getProductSlug(name: string): string {
  const n = name.toLowerCase().replace('côte d’azur', 'cote-d-azur').trim();
  const map: Record<string, string> = {
    'jade': 'jade',
    'diamond': 'diamond',
    'ambre': 'ambre',
    'opal': 'opal',
    'sapphire': 'sapphire',
    'onyx': 'onyx',
    'rose': 'rose',
    'oud': 'oud',
    'musk': 'musk',
    'santal': 'santal',
    'charm': 'charm',
    'muse': 'muse',
    'paradiso': 'paradiso',
    'aura': 'aura',
    'celi': 'celi',
    'signature gold': 'gold',
    'gold': 'gold',
    'jade set': 'jade-set',
    'amber set': 'amber-set',
    'femme ivory': 'femme-ivory',
    'femme blush': 'femme-blush',
    'homme silver': 'homme-silver',
    'homme noir': 'homme-noir',
    'homme limited edition': 'homme-limited-edition',
    'signature rouge': 'signature-rouge',
    'jade diffuser': 'jade-diffuser',
    'diamond diffuser': 'diamond-diffuser',
    'chamonix diffuser': 'chamonix-diffuser',
    'st tropez diffuser': 'st-tropez-diffuser',
    'cote-d-azur diffuser': 'cote-d-azur-diffuser',
    'discovery set': 'discovery-set',
  };
  return map[n] ?? n.replaceAll(' ', '-');
}

function CollectionCards({ categories, close }: { categories: CategoryItem[]; close: () => void }) {
  return <>
    <div className="nav-merit-row">
      {categories.map(c => (
        <Link key={c.id} className="nav-merit-item" href={categoryHref(c.slug)} onClick={close}>
          <span className="nav-merit-thumb">
            {c.image && <Image src={c.image} alt="" width={190} height={120} unoptimized={c.image.startsWith('https://')} />}
          </span>
          <strong className="nav-merit-title">{c.name}</strong>
          <span className="nav-merit-sub">{c.tagline}</span>
        </Link>
      ))}
    </div>
    <div className="nav-merit-footer">
      <Link href="/collection" className="nav-merit-all" onClick={close}>View All Collections</Link>
    </div>
  </>;
}

export function SignatureHomePage({ categories, products }: { categories: CategoryItem[]; products: Product[] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const visible = (slug: string) => products.some(p => p.slug === slug);
  const enabled = (id: string) => categories.some(c => c.id === id);
  const diffusers = [
    { name: 'Diamond', desc: 'Lemon · Incense · Oud' },
    { name: 'Chamonix', desc: 'Crisp Alpine Air' },
    { name: 'Jade', desc: 'Citrus · Amber · Vanilla' },
    { name: 'St Tropez', desc: 'Sunlit Riviera' },
    { name: 'Côte d’Azur', desc: 'Coastal Breeze' },
  ].filter(d => visible(getProductSlug(d.name + ' Diffuser')));
  const CAMPAIGNS = campaigns.filter(c => visible(getProductSlug(c.name)));
  const SPOTLIGHTS = editions.filter(c => visible(c.href.split('/').pop()!));
  useEffect(() => {
    if (!menuOpen) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [menuOpen]);
  const router = useRouter();
  const [activeGroup, setActiveGroup] = useState(0);
  const [isPreview, setIsPreview] = useState(true);
  const [finderIdx, setFinderIdx] = useState(0);
  const [modal, setModal] = useState<ModalMode>(null);
  const [query, setQuery] = useState('');
  const [slide, setSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState<number | null>(null);
  const [isJadeView, setIsJadeView] = useState(false);
  const [jadeIdx, setJadeIdx] = useState(0);
  const [spotIdx, setSpotIdx] = useState(0);
  const [diffIdx, setDiffIdx] = useState(0);
  const [savedItems, setWishlist] = useState<string[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('sig-wishlist');
      if (saved) setWishlist(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleWishlist = (name: string) => {
    setWishlist((prev) => {
      const next = prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name];
      try {
        window.localStorage.setItem('sig-wishlist', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const dialogRef = useRef<HTMLDialogElement>(null);
  const zoomRef = useRef<HTMLDialogElement>(null);
  const collectionRef = useRef<HTMLElement>(null);
  const editionsRef = useRef<HTMLElement>(null);
  const finderRef = useRef<HTMLElement>(null);
  const homeRef = useRef<HTMLElement>(null);
  const maisonRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width:760px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (isJadeView || modal !== null) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    if (!CAMPAIGNS.length) return;
    const timer = window.setTimeout(() => {
      setPrevSlide(slide);
      setSlide((s) => (s + 1) % CAMPAIGNS.length);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [slide, isJadeView, modal, CAMPAIGNS.length]);

  useEffect(() => {
    if (isJadeView || modal !== null) return;
    if (!SPOTLIGHTS.length) return;
    const t = window.setInterval(() => {
      setSpotIdx((s) => (s + 1) % SPOTLIGHTS.length);
    }, 4500);
    return () => window.clearInterval(t);
  }, [isJadeView, modal, SPOTLIGHTS.length]);

  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash.slice(1);
      setIsJadeView(hash === 'jade');
      if (hash === 'jade') {
        setJadeIdx(0);
        window.scrollTo(0, 0);
      }
    };
    onHash();
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const openModal = (mode: ModalMode) => {
    setModal(mode);
    if (mode?.type === 'search') setQuery('');
    dialogRef.current?.showModal();
    if (dialogRef.current) dialogRef.current.scrollTop = 0;
  };

  const closeModal = () => {
    dialogRef.current?.close();
    setModal(null);
  };

  const openDetail = (name: string) => {
    closeModal();
    router.push(`/collection/${products.find(p => wishlistName(p) === name)?.slug ?? getProductSlug(name)}`);
  };

  const goToCollection = (index: number) => {
    closeModal();
    const tabMap = ['', 'gemstones', 'lights', 'femme-homme', 'diffusers', 'discovery-set'];
    const tab = tabMap[index];
    router.push(tab ? `/collection?tab=${tab}` : '/collection');
  };

  const goToSection = (ref: React.RefObject<HTMLElement | null>, hash: string) => {
    closeModal();
    setIsJadeView(false);
    window.location.hash = hash;
    requestAnimationFrame(() => {
      ref.current?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const collectionTabSlugs = ['', 'gemstones', 'lights', 'femme-homme', 'diffusers', 'discovery-set'];
  const collectionHref = collectionTabSlugs[activeGroup]
    ? `/collection?tab=${collectionTabSlugs[activeGroup]}`
    : '/collection';

  const displayedItems =
    activeGroup === 0
      ? ['Jade', 'Celi', 'Muse', 'Ambre']
      : SETS[activeGroup].slice(0, 4);

  const names = products.map(p => wishlistName(p));
  const wishlist = savedItems.filter(name => names.includes(name));
  const filteredProducts = names.filter((p) =>
    `${p} ${NOTES[p]?.join(' ') ?? ''}`.toLowerCase().includes(query.toLowerCase().trim())
  );

  const currentCampaign = CAMPAIGNS[slide];

  return (
    <div className="sig-home">
      <header>
        <button
          id="menu"
          aria-label="Open menu"
          onClick={() => openModal({ type: 'menu' })}
        >
          ☰
        </button>
        <nav>
          <div className="nav-dropdown" data-open={menuOpen}
            onMouseEnter={() => { if (window.matchMedia("(hover: hover)").matches) setMenuOpen(true); }}
            onMouseLeave={e => { if (!e.currentTarget.querySelector(":focus-visible")) setMenuOpen(false); }}
            onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false); }}>
            <button type="button" className="nav-dropdown-trigger" ref={trigger} aria-expanded={menuOpen} aria-controls="collection-links"
              onClick={e => setMenuOpen(e.detail && window.matchMedia("(hover: hover)").matches ? true : !menuOpen)}>
              Collection
              <svg className="nav-caret" width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <path d="M1 1l4 4 4-4" />
              </svg>
            </button>
            <div id="collection-links" className="nav-merit-menu" inert={!menuOpen}>
              <CollectionCards categories={categories} close={() => setMenuOpen(false)} />
            </div>
          </div>
          <Link href="/about">About Us</Link>
        </nav>
        <a
          className="brand"
          href="#start"
          onClick={(e) => {
            e.preventDefault();
            setIsJadeView(false);
            window.location.hash = 'start';
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <img src="/assets/signature-logo-black.webp" alt="Signature Sillage d’Orient" />
        </a>
        <nav>
          <button
            type="button"
            className="sig-nav-wishlist"
            onClick={() => openModal({ type: 'wishlist' })}
            aria-label={`Wishlist (${wishlist.length} items)`}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.4-9.5 9-9.5 9z" />
            </svg>
            <span>Wishlist{wishlist.length > 0 ? ` (${wishlist.length})` : ''}</span>
          </button>
        </nav>
        <button aria-label="Search products" onClick={() => openModal({ type: 'search' })}>
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="10" cy="10" r="7.5" />
            <path d="M16 16l6 6" />
          </svg>
        </button>
      </header>

      {isJadeView ? (
        <div id="jade">
          <div className="pdp">
            <div className="trail">
              <a
                href="#start"
                onClick={(e) => {
                  e.preventDefault();
                  setIsJadeView(false);
                  window.location.hash = 'start';
                }}
              >
                Home
              </a>{' '}
              /{' '}
              <a
                href="#collection"
                onClick={(e) => {
                  e.preventDefault();
                  goToCollection(1);
                }}
              >
                Gemstones
              </a>{' '}
              / Jade
            </div>
            <div>
              <div className="scene">
                <button
                  aria-label="Enlarge photograph"
                  onClick={() => zoomRef.current?.showModal()}
                >
                  <img
                    id="shot"
                    src={JADE_GALLERY[jadeIdx].src}
                    alt={`Jade · ${JADE_GALLERY[jadeIdx].label}`}
                    style={{
                      objectFit: jadeIdx === 1 ? 'contain' : 'cover',
                      objectPosition: jadeIdx === 0 ? '50% 98%' : '50% 55%',
                    }}
                  />
                </button>
                <button
                  className="expand"
                  aria-label="Open full screen"
                  onClick={() => zoomRef.current?.showModal()}
                >
                  ⤢
                </button>
              </div>
              <div className="strip" aria-label="Jade gallery">
                {JADE_GALLERY.map((item, idx) => (
                  <button
                    key={item.label}
                    aria-pressed={idx === jadeIdx}
                    aria-label={item.label}
                    onClick={() => setJadeIdx(idx)}
                  >
                    <img src={item.src} alt="" />
                  </button>
                ))}
                <span aria-live="polite">0{jadeIdx + 1} / 04</span>
              </div>
            </div>
            <div className="buy">
              <small>The Gemstone Collection</small>
              <h1>Jade</h1>
              <div className="concentration">Eau de Parfum</div>
              <p>
                Bergamot, lemon and orange give Jade its bright opening. A soft fruit accord
                follows, settling into amber, Bourbon vanilla and white musk.
              </p>
              <div className="boxline">
                <span>100 ml + 15 ml travel spray</span>
                <button onClick={() => setJadeIdx(1)}>View set</button>
              </div>
              <a
                className="shop"
                href="https://www.elixirbeauty.com/search?q=Jade"
                target="_blank"
                rel="noopener noreferrer"
              >
                Find Jade at Elixir <span>↗</span>
              </a>
              <a
                className="assist"
                href="mailto:concierge@sillagedorient.com?subject=Jade%20100%20ml%20%2B%2015%20ml"
              >
                Ask the concierge
              </a>
              <details>
                <summary>Inside the box</summary>
                <p>
                  The presentation box contains a 100 ml bottle of Jade Eau de Parfum, a
                  refillable 15 ml travel spray and a funnel for refilling it.
                </p>
              </details>
              <details>
                <summary>Fragrance notes</summary>
                <p>
                  Top · Bergamot, lemon, orange
                  <br />
                  Heart · Fruity notes
                  <br />
                  Base · Amber, Bourbon vanilla, white musk
                </p>
              </details>
              <details>
                <summary>The perfumer</summary>
                <p>
                  Julia Volet composed Jade for Sillage d’Orient. Crafted in France, the
                  fragrance takes its name from the stone that inspired it.
                </p>
              </details>
            </div>
          </div>
          <section className="composition">
            <div>
              <small>The composition</small>
              <h2>From citrus to amber</h2>
              <dl>
                <dt>Top notes</dt>
                <dd>Bergamot, lemon and orange</dd>
                <dt>Heart notes</dt>
                <dd>Fruity notes</dd>
                <dt>Base notes</dt>
                <dd>Amber, Bourbon vanilla and white musk</dd>
              </dl>
            </div>
            <img
              loading="lazy"
              src="/assets/jade-sunset.png"
              alt="Jade reflected in water at sunset"
            />
          </section>
          <section className="related">
            <small>THE GEMSTONE COLLECTION</small>
            <h2>Explore other gemstones</h2>
            <div className="grid">
              {['Diamond', 'Ambre', 'Opal'].map((x) => (
                <button key={x} onClick={() => openDetail(x)}>
                  <img loading="lazy" alt="" src={getPic(x)} />
                  <h3>{x}</h3>
                  <span>{CUES[x]}</span>
                </button>
              ))}
            </div>
            <a
              href="#collection"
              className="cta"
              onClick={(e) => {
                e.preventDefault();
                goToCollection(1);
              }}
            >
              View all gemstones
            </a>
          </section>
          <dialog ref={zoomRef} id="zoom" aria-label="Full size Jade gallery">
            <img src={JADE_GALLERY[jadeIdx].src} alt={JADE_GALLERY[jadeIdx].alt} />
            <button
              className="exit"
              aria-label="Close"
              onClick={() => zoomRef.current?.close()}
            >
              ×
            </button>
            <button
              style={{ left: 12 }}
              aria-label="Previous image"
              onClick={() => setJadeIdx((i) => (i + 3) % 4)}
            >
              ‹
            </button>
            <button
              style={{ right: 12 }}
              aria-label="Next image"
              onClick={() => setJadeIdx((i) => (i + 1) % 4)}
            >
              ›
            </button>
          </dialog>
        </div>
      ) : (
        <div id="start">
          {currentCampaign && (<section
            id="campaign"
            className={currentCampaign.day ? 'day' : ''}
            style={{ backgroundColor: currentCampaign.color }}
            aria-label="Featured fragrances"
            aria-roledescription="carousel"
          >
            <div
              className="frames"
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchStartX.current;
                if (Math.abs(dx) > 55) {
                  setPrevSlide(slide);
                  setSlide((s) => (s - Math.sign(dx) + CAMPAIGNS.length) % CAMPAIGNS.length);
                }
                touchStartX.current = null;
              }}
            >
              {CAMPAIGNS.map((c, idx) => (
                <div
                  key={c.name}
                  className={idx === slide ? 'live' : idx === prevSlide ? 'past' : ''}
                  aria-hidden={idx !== slide}
                >
                  <img
                    src={isMobile ? c.mobileSrc : c.wideSrc}
                    alt={`${c.name} Eau de Parfum`}
                    style={{ objectPosition: `50% ${c.pos}` }}
                  />
                </div>
              ))}
            </div>
            <div className="caption">
              <small>{currentCampaign.family}</small>
              <h1>{currentCampaign.name}</h1>
              <p>{currentCampaign.copy}</p>
              <button className="cta solid" onClick={() => openDetail(currentCampaign.name)}>
                Discover {currentCampaign.name}
              </button>
            </div>
            <div className="switches" role="group" aria-label="Choose a fragrance">
              {CAMPAIGNS.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  aria-label={`Show ${c.name}`}
                  aria-current={idx === slide ? 'true' : undefined}
                  onClick={() => {
                    setPrevSlide(slide);
                    setSlide(idx);
                  }}
                />
              ))}
            </div>
          </section>)}

          <section id="editions" ref={editionsRef} className="sig-house-centered">
            <div className="sig-hc-inner">
              <small>Signature · Paris</small>
              <h2>The House of Signature</h2>
              <p>
                Born in Paris from French haute parfumerie and the poetry of the Orient,
                Signature by Sillage d’Orient crafts rare eaux de parfum inspired by sacred
                gemstones and composed in France by Julia Volet.
              </p>
              <Link href="/about" className="cta">
                Discover our story →
              </Link>
            </div>
          </section>

          {enabled('lights') && (<section className="band">
            <img
              loading="lazy"
              src="/assets/lights-white-square.webp"
              alt="Five coloured bottles from the Lights collection"
            />
            <article>
              <small>Five eaux de parfum</small>
              <h2>The Lights Collection</h2>
              <button className="cta" onClick={() => goToCollection(2)}>
                Explore all five
              </button>
            </article>
          </section>)}

          <main id="collection" ref={collectionRef}>
            <small>Explore by collection</small>
            <h2>The fragrance wardrobe</h2>
            <div className="grid">
              {displayedItems.filter(item => visible(getProductSlug(item))).map((item) => (
                <button key={item} onClick={() => openDetail(item)}>
                  <img loading="lazy" alt="" src={getPic(item)} />
                  <h3>{item}</h3>
                  <span>
                    {ALL_PERFUMES.includes(item) || FEMME_HOMME.includes(item)
                      ? CUES[item] || 'Eau de Parfum'
                      : activeGroup === 4
                        ? 'Home fragrance'
                        : 'Fragrance selection'}
                  </span>
                </button>
              ))}
            </div>
            <Link id="more" className="cta" href={collectionHref}>
              View more
            </Link>
          </main>

          {SPOTLIGHTS.length > 0 && (<section
            id="finder"
            ref={finderRef}
            className="sig-spotlight"
            style={{ backgroundColor: SPOTLIGHTS[spotIdx].bg }}
          >
            <div className="sig-spotlight-header">
              <small>Signature · Paris</small>
              <h2>Femme &amp; Homme</h2>
            </div>
            <button
              type="button"
              className="sig-spot-side sig-spot-prev"
              aria-label="Previous edition"
              onClick={() => setSpotIdx((s) => (s - 1 + SPOTLIGHTS.length) % SPOTLIGHTS.length)}
            >
              ‹
            </button>
            <button
              type="button"
              className="sig-spot-side sig-spot-next"
              aria-label="Next edition"
              onClick={() => setSpotIdx((s) => (s + 1) % SPOTLIGHTS.length)}
            >
              ›
            </button>
            <div key={`word-${spotIdx}`} className="sig-spotlight-word sig-spot-anim" aria-hidden="true">
              {SPOTLIGHTS[spotIdx].word}
            </div>
            <img
              key={`img-${spotIdx}`}
              src={SPOTLIGHTS[spotIdx].img}
              alt={SPOTLIGHTS[spotIdx].title}
              className="sig-spotlight-bottle sig-spot-bottle-anim"
            />
            <div className="sig-spotlight-meta">
              <p key={`copy-${spotIdx}`} className="sig-spotlight-copy sig-spot-anim">
                <strong>{SPOTLIGHTS[spotIdx].title}</strong>
                {SPOTLIGHTS[spotIdx].copy}
              </p>
              <div className="sig-spotlight-dots" role="group" aria-label="Choose edition">
                {SPOTLIGHTS.map((item, idx) => (
                  <button
                    key={item.word}
                    type="button"
                    aria-label={`Show ${item.title}`}
                    aria-current={idx === spotIdx ? 'true' : undefined}
                    onClick={() => setSpotIdx(idx)}
                  />
                ))}
              </div>
              <Link href="/collection" className="sig-spotlight-cta">
                View All Collections <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>)}

          {(visible("jade-set") || visible("amber-set")) && (
          <section className="chapter sig-colour" id="colour">
            <small>Luxury Gift Sets</small>
            <h2>The art of gifting</h2>
            <div className="sig-colour-grid">
              {visible("jade-set") && <article className="sig-colour-card">
                <img
                  loading="lazy"
                  src="/images/products/gift-set-jade.webp"
                  alt="Signature Jade Gift Set"
                  style={{ objectFit: 'contain', padding: '18px', background: '#faf8f4' }}
                />
                <div className="sig-colour-copy">
                  <small>Gift Coffret</small>
                  <h3>Jade Set</h3>
                  <p>100 ml Eau de Parfum, 30 ml Home Mist, and 10 ml travel spray.</p>
                  <Link href="/collection/jade-set" className="cta">
                    Discover Jade Set
                  </Link>
                </div>
              </article>}
              {visible("amber-set") && <article className="sig-colour-card">
                <img
                  loading="lazy"
                  src="/images/products/gift-set-ambre.webp"
                  alt="Signature Amber Gift Set"
                  style={{ objectFit: 'contain', padding: '18px', background: '#faf8f4' }}
                />
                <div className="sig-colour-copy">
                  <small>Gift Coffret</small>
                  <h3>Amber Set</h3>
                  <p>100 ml Eau de Parfum, 30 ml Home Mist, and 10 ml travel spray.</p>
                  <Link href="/collection/amber-set" className="cta">
                    Discover Amber Set
                  </Link>
                </div>
              </article>}
            </div>
          </section>
          )}

          {diffusers.length > 0 && (<section className="chapter sig-home-diff" id="home" ref={homeRef}>
            <div className="sig-diff-layout">
              <div className="sig-diff-copy">
                <small>Reed Diffusers</small>
                <h2>Signature at home</h2>
                <p>
                  Architectural glass vessels designed to scent living spaces with quiet,
                  enduring presence.
                </p>
                <div className="sig-diff-tabs" role="tablist" aria-label="Choose a diffuser">
                  {diffusers.map((d, idx) => (
                    <button
                      key={d.name}
                      type="button"
                      role="tab"
                      aria-selected={idx === diffIdx}
                      className={idx === diffIdx ? 'active' : ''}
                      onClick={() => setDiffIdx(idx)}
                    >
                      <span>{d.name}</span>
                      <small>{d.desc}</small>
                    </button>
                  ))}
                </div>
                <button className="cta" onClick={() => goToCollection(4)}>
                  {diffusers.length === 5 ? 'Explore all five diffusers' : 'Explore diffusers'}
                </button>
              </div>
              <button
                type="button"
                className="sig-diff-stage"
                onClick={() => openDetail(`${diffusers[diffIdx].name} Diffuser`)}
              >
                <img
                  key={diffIdx}
                  src={getPic(`${diffusers[diffIdx].name} Diffuser`)}
                  alt={`${diffusers[diffIdx].name} Reed Diffuser`}
                  className="sig-spot-anim"
                />
                <span className="sig-diff-caption">
                  {diffusers[diffIdx].name} · Home Fragrance
                </span>
              </button>
            </div>
          </section>)}

          {visible('discovery-set') && (<section className="band gift">
            <article>
              <small>Signature · Paris</small>
              <h2>The Discovery Set</h2>
              <p>Wear a different fragrance each day and see which one stays with you.</p>
              <button className="cta" onClick={() => openDetail('Discovery Set')}>
                Discover the set
              </button>
            </article>
            <img
              loading="lazy"
              src="/assets/discovery-set.webp"
              alt="Open black presentation box with perfume samples"
            />
          </section>)}
        </div>
      )}

      <footer className="sig-unified-footer">
        <div className="sig-footer-main">
          <div className="sig-footer-brand">
            <img src="/assets/signature-logo-new-black.png" alt="Signature Sillage d’Orient" />
            <p className="sig-footer-lead">
              French haute parfumerie inspired by sacred gemstones, light, and enduring sillage.
            </p>
            <span className="sig-footer-news-label">Join the House</span>
            <form
              className="sig-footer-news-form"
              onSubmit={async (e) => {
                e.preventDefault();
                const input = e.currentTarget.querySelector('input') as HTMLInputElement;
                if (!input.value.trim()) return;
                await fetch('/api/inbox', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ subject: 'Newsletter signup', email: input.value }),
                });
                input.value = '';
                alert('Thank you for subscribing.');
              }}
            >
              <input
                type="email"
                required
                placeholder="Your email address"
                aria-label="Email address"
              />
              <button type="submit">Subscribe →</button>
            </form>
          </div>

          <div className="sig-footer-cols">
            <div>
              <small>Explore</small>
              <Link href="/collection">All perfumes</Link>
              {enabled('gemstone') && <Link href="/collection?tab=gemstones">Gemstones</Link>}
              {enabled('lights') && <Link href="/collection?tab=lights">Lights Collection</Link>}
              {enabled('femme-homme') && <Link href="/collection?tab=femme-homme">Femme &amp; Homme</Link>}
              {diffusers.length > 0 && <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  goToSection(homeRef, 'home');
                }}
              >
                Home fragrances
              </a>}
            </div>
            <div>
              <small>Client services</small>
              <a href="mailto:concierge@sillagedorient.com">Email the concierge ↗</a>
              <a href="mailto:concierge@sillagedorient.com?subject=Where%20to%20buy">
                Find a retailer ↗
              </a>
              {visible('discovery-set') && <button type="button" onClick={() => openDetail('Discovery Set')}>
                Discovery Set
              </button>}
            </div>
            <div>
              <small>Maison</small>
              <Link href="/about">About Us</Link>
              <a
                href="#maison"
                onClick={(e) => {
                  e.preventDefault();
                  goToSection(maisonRef, 'maison');
                }}
              >
                Our inspiration
              </a>
              <Link href="/collection">Collection</Link>
            </div>
          </div>
        </div>

        <div className="sig-footer-bar">
          <span>© 2026 Sillage d’Orient. All rights reserved.</span>
          <span>
            Designed by{' '}
            <a href="https://arkanet.com" target="_blank" rel="noopener noreferrer">
              Arkanet Technologies LLC
            </a>
          </span>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Back to top ↑
          </a>
        </div>
      </footer>

      <dialog ref={dialogRef} onClose={() => setModal(null)}>
        <button className="close" aria-label="Close" onClick={closeModal}>
          ×
        </button>
        {modal?.type === 'detail' && (
          <div>
            <img src={getPic(modal.name)} alt={`${modal.name} presentation`} />
            <small>Signature · Paris</small>
            <h3>{modal.name}</h3>
            <p>
              {ALL_PERFUMES.includes(modal.name)
                ? 'Eau de parfum · Bottle and miniature'
                : DIFF.includes(modal.name)
                  ? 'Home fragrance · Reed diffuser'
                  : 'A selection of Signature perfumes'}
            </p>
            {NOTES[modal.name] && (
              <>
                <dl>
                  <dt>Top</dt>
                  <dd>{NOTES[modal.name][0]}</dd>
                  <dt>Heart</dt>
                  <dd>{NOTES[modal.name][1]}</dd>
                  <dt>Base</dt>
                  <dd>{NOTES[modal.name][2]}</dd>
                </dl>
                <Link
                  className="cta"
                  href={`/collection/${getProductSlug(modal.name)}`}
                  onClick={closeModal}
                >
                  View {modal.name} Details →
                </Link>
                <br />
                <br />
              </>
            )}
            <a
              className="cta"
              style={{ marginBottom: '12px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              href={`https://www.elixirbeauty.com/search?q=${encodeURIComponent(modal.name)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Buy on Elixir →</span>
            </a>
            <br />
            <button
              type="button"
              className="cta"
              style={{ marginBottom: '14px', background: 'transparent', color: '#292721', border: '1px solid #292721', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              onClick={() => toggleWishlist(modal.name)}
            >
              <span>{wishlist.includes(modal.name) ? '♥ Saved in Wishlist' : '♡ Save to Wishlist'}</span>
            </button>
            <br />
            <a
              href={`mailto:concierge@sillagedorient.com?subject=${encodeURIComponent(
                `${modal.name} availability`
              )}`}
            >
              Ask about availability ↗
            </a>
          </div>
        )}
        {modal?.type === 'wishlist' && (
          <div>
            <h3>Your Wishlist</h3>
            <div className="results" style={{ marginTop: '18px' }}>
              {wishlist.length > 0 ? (
                wishlist.map((item) => (
                  <div
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderBottom: '1px solid #ddd',
                      padding: '8px 0',
                    }}
                  >
                    <button
                      type="button"
                      style={{ border: 0, textAlign: 'left', padding: '6px 0', flex: 1 }}
                      onClick={() => openDetail(item)}
                    >
                      {item}
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${item} from wishlist`}
                      style={{ border: 0, width: 'auto', padding: '6px 10px' }}
                      onClick={() => toggleWishlist(item)}
                    >
                      ×
                    </button>
                  </div>
                ))
              ) : (
                <p style={{ color: '#6b6256', fontSize: '14px', padding: '20px 0' }}>
                  Your wishlist is empty. Open any fragrance to save it here.
                </p>
              )}
            </div>
          </div>
        )}
        {modal?.type === 'search' && (
          <div>
            <h3>Search Signature</h3>
            <input
              aria-label="Search"
              placeholder="Search by name or featured note"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
            <div className="results">
              {filteredProducts.length > 0
                ? filteredProducts.map((item) => (
                  <button key={item} onClick={() => openDetail(item)}>
                    {item}
                  </button>
                ))
                : 'No matching fragrances.'}
            </div>
          </div>
        )}
        {modal?.type === 'menu' && (
          <div className="results">
            <CollectionCards categories={categories} close={closeModal} />
            {SPOTLIGHTS.length > 0 && <button onClick={() => goToSection(finderRef, 'finder')}>Find a scent</button>}
          </div>
        )}
      </dialog>
    </div>
  );
}
