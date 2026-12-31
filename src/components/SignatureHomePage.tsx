'use client';

import { BottlePair } from './BottlePair';
import { Viewer, Stones } from '@/components/Atelier';
import React, { useEffect, useRef, useState } from 'react';
import { getImageProps } from 'next/image';
import { CollectionCards } from './CollectionCards';

import { type CategoryItem } from '@/data/categories';
import { wishlistName, type Product } from '@/data/products';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import './signature-home.css';

const editions = [
  {
    word: 'HOMME',
    title: 'Homme Limited Edition',
    copy: 'A collector’s eau de parfum crafted with warmth, depth, and refined presence.',
    href: '/collection/homme-limited-edition',
  },
  {
    word: 'IVORY',
    title: 'Signature Femme Ivory',
    copy: 'Soft luminous elegance bottled in an alabaster silhouette.',
    href: '/collection/femme-ivory',
  },
  {
    word: 'BLUSH',
    title: 'Signature Femme Blush',
    copy: 'Delicate floral radiance encased in a rose-tinted flacon.',
    href: '/collection/femme-blush',
  },
  {
    word: 'SILVER',
    title: 'Signature Homme Silver',
    copy: 'Crisp modern clarity with a cool metallic edge.',
    href: '/collection/homme-silver',
  },
  {
    word: 'NOIR',
    title: 'Signature Homme Noir',
    copy: 'Deep nocturnal intensity with understated French poise.',
    href: '/collection/homme-noir',
  },
  {
    word: 'ROUGE',
    title: 'Signature Rouge',
    copy: 'A graduated crimson flacon presented in a red velvet coffret.',
    href: '/collection/signature-rouge',
  },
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
    copy: 'White flowers · Heliotrope · Vanilla',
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
    copy: 'Bergamot · Rose · Cedarwood',
    color: '#f2f1ee',
    pos: '50%',
    family: 'The Lights Collection',
    day: true,
  },
];

function getProductSlug(name: string): string {
  const n = name.toLowerCase().replace('côte d’azur', 'cote-d-azur').trim();
  const map: Record<string, string> = {
    jade: 'jade',
    diamond: 'diamond',
    ambre: 'ambre',
    opal: 'opal',
    sapphire: 'sapphire',
    onyx: 'onyx',
    rose: 'rose',
    oud: 'oud',
    musk: 'musk',
    santal: 'santal',
    charm: 'charm',
    muse: 'muse',
    paradiso: 'paradiso',
    aura: 'aura',
    celi: 'celi',
    'signature gold': 'gold',
    gold: 'gold',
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

export function SignatureHomePage({
  categories,
  products,
}: {
  categories: CategoryItem[];
  products: Product[];
}) {
  const visible = (slug: string) => products.some((p) => p.slug === slug);
  const pair = (slug: string) => {
    const item = products.find((p) => p.slug === slug);
    return item && <BottlePair image={item.image} hoverImage={item.hoverImage} alt={item.name} />;
  };
  const enabled = (id: string) => categories.some((c) => c.id === id);
  const [selectedDiffuser, selectDiffuser] = useState('Diamond');
  const diffusers = [
    { name: 'Diamond', desc: 'Lemon · Incense · Oud' },
    { name: 'Chamonix', desc: 'Crisp Alpine Air' },
    { name: 'Jade', desc: 'Citrus · Amber · Vanilla' },
    { name: 'St Tropez', desc: 'Sunlit Riviera' },
    { name: 'Côte d’Azur', desc: 'Coastal Breeze' },
  ].filter((d) => visible(getProductSlug(d.name + ' Diffuser')));
  const diffuser = diffusers.find(d => d.name === selectedDiffuser) ?? diffusers[0];
  const featured = diffuser && products.find(p => p.slug === getProductSlug(diffuser.name + ' Diffuser'));
  const CAMPAIGNS = campaigns.filter((c) => visible(getProductSlug(c.name)));
  const SPOTLIGHTS = editions.filter((c) => visible(c.href.split('/').pop()!));
  const router = useRouter();
  const [paused, setPaused] = useState(false);
  const [slide, setSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState<number | null>(null);
  const [spotIdx, setSpotIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    if (!CAMPAIGNS.length) return;
    const timer = window.setTimeout(() => {
      setPrevSlide(slide);
      setSlide((s) => (s + 1) % CAMPAIGNS.length);
    }, 7500);
    return () => window.clearTimeout(timer);
  }, [slide, paused, CAMPAIGNS.length]);

  useEffect(() => {
    if (window.location.hash === '#jade') router.replace('/collection/jade');
  }, [router]);

  const openDetail = (name: string) => {
    router.push(
      `/collection/${products.find((p) => wishlistName(p) === name)?.slug ?? getProductSlug(name)}`,
    );
  };

  const goToCollection = (index: number) => {
    const tabMap = ['', 'gemstones', 'lights', 'femme-homme', 'diffusers', 'discovery-set'];
    const tab = tabMap[index];
    router.push(tab ? `/collection?tab=${tab}` : '/collection');
  };

  useEffect(() => {
    if (paused || SPOTLIGHTS.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    const timer = setInterval(() => setSpotIdx((i) => (i + 1) % SPOTLIGHTS.length), 7000);
    return () => clearInterval(timer);
  }, [paused, SPOTLIGHTS.length]);

  const currentCampaign = CAMPAIGNS[slide];

  return (
    <div className="sig-home">
      <div id="start" className="signature-front">
        {currentCampaign && (
          <section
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
                  data-campaign={c.name}
                  className={idx === slide ? 'live' : idx === prevSlide ? 'past' : ''}
                  aria-hidden={idx !== slide}
                >
                  <picture>
                    <source
                      media="(max-width: 760px)"
                      srcSet={
                        getImageProps({ src: c.mobileSrc, alt: '', fill: true, sizes: '100vw' }).props
                          .srcSet
                      }
                    />
                    <img
                      {...getImageProps({
                        src: c.wideSrc,
                        alt: c.name + ' Eau de Parfum',
                        width: 1920,
                        height: 1080,
                        sizes: '100vw',
                        loading: idx === 0 ? 'eager' : 'lazy',
                        fetchPriority: idx === 0 ? 'high' : 'auto',
                      }).props}
                      style={{ objectPosition: '50% ' + c.pos }}
                    />
                  </picture>
                </div>
              ))}
            </div>
            <div key={currentCampaign.name} className="caption">
              <small>{currentCampaign.family}</small>
              <h1>{currentCampaign.name}</h1>
              <p>{currentCampaign.copy}</p>
              <button className="cta solid" onClick={() => openDetail(currentCampaign.name)}>
                Discover {currentCampaign.name}
              </button>
              {currentCampaign.name === 'Jade' && (
                <Viewer label="Jade in motion · 3D study" onPlay={() => setPaused(true)} />
              )}
            </div>
            <div className="switches" role="group" aria-label="Choose a fragrance">
              <button
                className="campaign-play"
                aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                onClick={() => setPaused(!paused)}
              >
                {paused ? '▷' : 'Ⅱ'}
              </button>
              {CAMPAIGNS.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  aria-label={`Show ${c.name}`}
                  aria-current={idx === slide ? 'true' : undefined}
                  onClick={() => {
                    setPrevSlide(slide);
                    setPaused(true);
                    setSlide(idx);
                  }}
                />
              ))}
            </div>
          </section>
        )}

        <div className="house-selection" id="collection">
          <small>Signature · Paris</small>
          <h2>Explore the collections</h2>
          <CollectionCards categories={categories} />
        </div>
        <main id="icons">
          <small>Selected fragrances</small>
          <h2>Signature Icons</h2>
          <div className="grid">
            {['Jade', 'Celi', 'Muse', 'Ambre']
              .filter((x) => visible(getProductSlug(x)))
              .map((item) => (
                <button key={item} onClick={() => openDetail(item)}>
                  {pair(getProductSlug(item))}
                  <h3>{item}</h3>
                  <span>{products.find((p) => p.slug === getProductSlug(item))?.tagline}</span>
                </button>
              ))}
          </div>
          <Link className="cta" href="/collection">
            Explore all fragrances
          </Link>
        </main>

        <section id="editions" className="sig-house-centered">
          <div className="sig-hc-inner">
            <small>Signature · Paris</small>
            <h2>The House of Signature</h2>
            <p>
              Born in Paris from French haute parfumerie and the poetry of the Orient, Signature by
              Sillage d’Orient crafts rare eaux de parfum inspired by sacred gemstones and composed in
              France by Julia Volet.
            </p>
            <Link href="/about" className="cta">
              Discover our story →
            </Link>
          </div>
        </section>

        {enabled('gemstone') && (
          <Stones products={products.filter((p) => p.categoryId === 'gemstone')} />
        )}
        {enabled('lights') && (
          <section className="band">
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
          </section>
        )}

        <div id="finder" className="house-visit">
          <small>By scent</small>
          <h2>Find your Signature</h2>
          <Link className="cta" href="/discover">
            Take the fragrance quiz
          </Link>
        </div>
        {SPOTLIGHTS.length > 0 && (
          <section
            id="editions-femme"
            className="sig-spotlight"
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
            <Link
              key={spotIdx}
              className="sig-spotlight-bottle sig-spot-bottle-anim"
              href={SPOTLIGHTS[spotIdx].href}
            >
              {pair(SPOTLIGHTS[spotIdx].href.split('/').pop()!)}
            </Link>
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
              <Link href={SPOTLIGHTS[spotIdx].href} className="sig-spotlight-cta">
                Discover {SPOTLIGHTS[spotIdx].word} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>
        )}

        {(visible('jade-set') || visible('amber-set')) && (
          <section className="chapter sig-colour" id="colour">
            <small>Luxury Gift Sets</small>
            <h2>The art of gifting</h2>
            <div className="sig-colour-grid">
              {visible('jade-set') && (
                <article className="sig-colour-card">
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
                </article>
              )}
              {visible('amber-set') && (
                <article className="sig-colour-card">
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
                </article>
              )}
            </div>
          </section>
        )}

        {featured && diffuser && (
          <section className="band house-stone" id="home" aria-label="Reed diffusers">
            <article>
              <small>Reed diffusers</small>
              <h2>Signature at home</h2>
              <div className="stone-options">
                {diffusers.map(({ name }) => (
                  <button key={name} aria-pressed={diffuser.name === name} onClick={() => selectDiffuser(name)}>
                    {name}
                  </button>
                ))}
              </div>
              <div className="stone-copy" aria-live="polite" key={featured.slug}>
                <strong>{featured.tagline || diffuser.name}</strong>
                <p>{featured.story}</p>
                <small>{diffuser.desc}</small>
              </div>
              <Link className="cta" href={'/collection/' + featured.slug}>Discover {diffuser.name}</Link>
              <Link className="edition-link" href="/collection?category=home-fragrances">All diffusers →</Link>
            </article>
            <Link className="stone-view" href={'/collection/' + featured.slug}>
              {pair(featured.slug)}
            </Link>
          </section>
        )}
        {visible('discovery-set') && (
          <div role="region" aria-labelledby="coffret-title" className="scent-coffret">
            <Link href="/collection/discovery-set" className="coffret-visual">
              {pair('discovery-set')}
            </Link>
            <div>
              <small>Signature · Paris</small>
              <h2 id="coffret-title">The Discovery Set</h2>
              <p>Wear a different fragrance each day and see which one stays with you.</p>
              <Link href="/collection/discovery-set" className="edition-link">Discover the set →</Link>
            </div>
          </div>
        )}
        <div className="house-visit">
          <small>Experience Signature</small>
          <h2>Visit an Elixir boutique</h2>
          <Link className="cta" href="/boutiques">
            Find a boutique →
          </Link>
        </div>
      </div>
    </div>
  );
}
