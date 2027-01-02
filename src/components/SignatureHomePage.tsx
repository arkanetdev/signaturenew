'use client';

import { GemstoneEdit } from './GemstoneEdit';
import { BottlePair } from './BottlePair';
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
    if (!item) return null;
    const image = item.image === '/bottle/celi' ? '/bottle/celi?silhouette' : item.image;
    return <BottlePair image={image} hoverImage={item.hoverImage} alt={item.name} />;
  };
  const enabled = (id: string) => categories.some((c) => c.id === id);
  const gems = products.filter(p => p.categoryId === 'gemstone');
  const [diffIdx, setDiffIdx] = useState(0);
  const diffusers = [
    { name: 'Diamond', desc: 'Lemon · Incense · Oud' },
    { name: 'Chamonix', desc: 'Crisp Alpine Air' },
    { name: 'Jade', desc: 'Citrus · Amber · Vanilla' },
    { name: 'St Tropez', desc: 'Sunlit Riviera' },
    { name: 'Côte d’Azur', desc: 'Coastal Breeze' },
  ].filter((d) => visible(getProductSlug(d.name + ' Diffuser')));
  const SPOTLIGHTS = editions.filter((c) => visible(c.href.split('/').pop()!));
  const router = useRouter();
  const editionsRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);
  const edges = useRef<HTMLCanvasElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = film.current;
    if (!video) return;
    const hero = video.closest<HTMLElement>('#campaign');
    const header = document.querySelector('.house-bar');
    const size = () => hero?.style.setProperty('--bar-height', (header?.getBoundingClientRect().height ?? 0) + 'px');
    const observer = new ResizeObserver(size);
    if (header) observer.observe(header);
    size();
    // Only the outer margins are stretched. The native video covers the join.
    const ctx = edges.current?.getContext('2d');
    let frame = 0;
    const drawEdges = () => {
      if (!ctx || !video.videoWidth || video.readyState < 2) return;
      const { videoWidth: w, videoHeight: h } = video;
      const margin = Math.round(w * 0.09);
      ctx.drawImage(video, 0, h - 3, w, 3, 0, 720, 192, 360);
      ctx.drawImage(video, 0, 0, margin, h, 0, 0, 96, 720);
      ctx.drawImage(video, w - margin, 0, margin, h, 96, 0, 96, 720);
    };
    const update = () => {
      drawEdges();
      if (!video.paused) frame = video.requestVideoFrameCallback(update);
    };
    const start = () => {
      if (frame) video.cancelVideoFrameCallback(frame);
      update();
    };
    const supportsFrames = typeof video.requestVideoFrameCallback === 'function';
    video.addEventListener('loadeddata', drawEdges);
    video.addEventListener('seeked', drawEdges);
    video.addEventListener(supportsFrames ? 'playing' : 'timeupdate', supportsFrames ? start : drawEdges);
    const network = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    const lite = network?.saveData || ['slow-2g', '2g', '3g'].includes(network?.effectiveType ?? '');
    video.src = lite ? '/assets/home-film-lite.mp4' : '/assets/home-film.mp4';
    if (!network?.saveData && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      void video.play().catch(() => setPlaying(false));
    }
    return () => {
      if (frame) video.cancelVideoFrameCallback(frame);
      video.removeEventListener('loadeddata', drawEdges);
      video.removeEventListener('seeked', drawEdges);
      video.removeEventListener(supportsFrames ? 'playing' : 'timeupdate', supportsFrames ? start : drawEdges);
      observer.disconnect();
    };
  }, []);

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
    const track = editionsRef.current;
    if (!track) return;
    const updateArrows = () => {
      setAtStart(track.scrollLeft <= 1);
      setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 1);
    };
    const observer = new ResizeObserver(updateArrows);
    observer.observe(track);
    track.addEventListener('scroll', updateArrows, { passive: true });
    updateArrows();
    return () => {
      observer.disconnect();
      track.removeEventListener('scroll', updateArrows);
    };
  }, [SPOTLIGHTS.length]);


  return (
    <div className="sig-home">
      <div id="start" className="signature-front">
        <section
          id="campaign"
          className="sig-hero-video"
          aria-label="Signature Charm campaign film"
        >
          <div className="sig-hv-stage">
            <div className="sig-hv-copy">
              <small>The Lights Collection</small>
              <h1>Charm</h1>
              <p>Bergamot · Rose · Cedarwood</p>
              <button type="button" className="cta solid" onClick={() => openDetail('Charm')}>
                Discover Charm
              </button>
            </div>
            <div className="sig-hv-media">
              <canvas ref={edges} width={192} height={1080} aria-hidden="true" />
              <video
                className="sig-hv-player"
                ref={film}
                onPlaying={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                muted
                loop
                playsInline
                preload="none"
                poster="/assets/home-film.jpg"
                aria-hidden="true"
              />
              <button
                type="button"
                className="film-toggle"
                aria-label={playing ? 'Pause film' : 'Play film'}
                onClick={() => {
                  const video = film.current;
                  if (video?.paused) void video.play().catch(() => setPlaying(false));
                  else video?.pause();
                }}
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d={playing ? 'M3 2h3v12H3zM10 2h3v12h-3z' : 'M3 1l11 7-11 7z'} />
                </svg>
              </button>
            </div>
          </div>
        </section>

        {enabled('lights') && (
          <section className="band" id="lights-edit">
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
        <main id="icons">
          <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
            <defs>
              <filter id="icon-set-shadow" colorInterpolationFilters="sRGB">
                {/* Treat the entire carton as solid so its printing cannot cast shadows. */}
                <feColorMatrix type="matrix" values="0 0 0 0 0
                  0 0 0 0 0
                  0 0 0 0 0
                  -4 -4 -4 11.72 0" result="bottles" />
                <feFlood x="43%" y="24%" width="50%" height="53%" floodColor="black" result="carton" />
                <feComposite in="carton" in2="bottles" operator="over" result="silhouette" />
                <feGaussianBlur stdDeviation="5" />
                <feOffset dx="4" dy="6" />
                <feComposite in2="silhouette" operator="out" result="shadow" />
                <feFlood floodColor="#482d19" floodOpacity=".22" />
                <feComposite in2="shadow" operator="in" />
                <feBlend in2="SourceGraphic" mode="multiply" />
              </filter>
            </defs>
          </svg>
          <div className="editions-heading">
            <h2>Signature Icons</h2>
            <Link href="/collection">View collection</Link>
          </div>
          <div className="grid">
            {['Jade', 'Celi', 'Muse', 'Ambre']
              .filter((x) => visible(getProductSlug(x)))
              .map((item) => (
                <button key={item} className="edition-tile" onClick={() => openDetail(item)}>
                  {pair(getProductSlug(item))}
                  <strong>{item}</strong>
                  <span>Eau de Parfum</span>
                </button>
              ))}
          </div>
        </main>

        <section id="editions" className="sig-house-campaign">
          <img
            loading="lazy"
            src="/assets/house-of-signature-santal-bw.jpg"
            alt="Signature Sillage d’Orient Santal monochrome campaign"
            className="sig-house-campaign-bg"
          />
          <div className="sig-house-campaign-inner">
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

        <div id="finder" className="house-visit sig-finder-banner">
          <img
            loading="lazy"
            src="/assets/signature-ingredients-banner.jpg"
            alt="Natural botanical ingredients from Musk, Santal, Charm, and Muse"
            className="sig-finder-bg"
          />
          <div className="sig-finder-inner">
            <h2>Find your signature scent</h2>
            <Link className="cta" href="/discover">
              Take the fragrance quiz
            </Link>
          </div>
        </div>

        <div className="house-selection" id="collection">
          <small>Signature · Paris</small>
          <h2>Explore the collections</h2>
          <CollectionCards categories={categories} />
        </div>

        <GemstoneEdit gems={gems} campaign />
        {SPOTLIGHTS.length > 0 && (
          <section id="editions-femme" aria-labelledby="editions-title">
            <div className="editions-heading">
              <h2 id="editions-title">Femme &amp; Homme</h2>
              <Link href="/collection?category=femme-homme">View collection</Link>
              {([-1, 1] as const).map((direction) => (
                <button
                  key={direction}
                  type="button"
                  aria-label={direction < 0 ? 'Previous fragrance' : 'Next fragrance'}
                  aria-controls="editions-track"
                  disabled={direction < 0 ? atStart : atEnd}
                  onClick={() => {
                    const track = editionsRef.current;
                    if (!track || track.children.length < 2) return;
                    const step = track.children[1].getBoundingClientRect().left -
                      track.children[0].getBoundingClientRect().left;
                    track.scrollBy({ left: direction * step });
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d={direction < 0 ? 'M10 3 5 8l5 5' : 'M6 3l5 5-5 5'} stroke="currentColor" />
                  </svg>
                </button>
              ))}
            </div>
            <div id="editions-track" ref={editionsRef}>
              {SPOTLIGHTS.map((item) => {
                const slug = item.href.split('/').pop()!;
                const product = products.find((p) => p.slug === slug);
                if (!product) return null;
                const coffret = product.hoverImage === `/images/products/${slug}-coffret.webp`
                  ? `/images/home-editions/${slug}-coffret.webp`
                  : product.hoverImage;
                return (
                  <Link key={slug} href={item.href} className="edition-tile">
                    <span className="edition-photo-box">
                      <img loading="lazy" src={product.image} alt="" />
                      {coffret && (
                        <span className="edition-box" data-product={slug}>
                          <img loading="lazy" src={coffret} alt="" className="edition-backdrop" />
                          <img loading="lazy" src={coffret} alt="" className="edition-coffret" />
                        </span>
                      )}
                      <span className="edition-plus" aria-hidden="true">+</span>
                    </span>
                    <strong>{item.title}</strong>
                    <span>{product.size || 'Eau de Parfum'}</span>
                  </Link>
                );
              })}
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

        {(diffusers.length > 0 || visible('discovery-set')) && (
          <section className="sig-combined-maison" id="home">
            <div className="sig-cm-grid">
              {visible('discovery-set') && (
                <article className="sig-cm-col sig-cm-editorial">
                  <button
                    type="button"
                    className="sig-cm-photo"
                    onClick={() => openDetail('Discovery Set')}
                    aria-label="Discover the Discovery Set"
                  >
                    <video
                      className="sig-cm-video"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      poster="/assets/discovery-set-poster.jpg"
                      aria-hidden="true"
                    >
                      <source src="/assets/discovery-set-film.mp4" type="video/mp4" />
                    </video>
                  </button>
                  <div className="sig-cm-bar">
                    <div className="sig-cm-bar-text">
                      <small>Signature · Paris</small>
                      <h3>The Discovery Set</h3>
                    </div>
                    <button
                      type="button"
                      className="cta"
                      onClick={() => openDetail('Discovery Set')}
                    >
                      Discover the set →
                    </button>
                  </div>
                </article>
              )}

              {diffusers.length > 0 && (
                <article className="sig-cm-col sig-cm-editorial">
                  <button
                    type="button"
                    className="sig-cm-photo"
                    onClick={() => openDetail(`${diffusers[diffIdx].name} Diffuser`)}
                    aria-label={`Discover ${diffusers[diffIdx].name} Reed Diffuser`}
                  >
                    <img
                      loading="lazy"
                      src="/assets/diamond-diffuser-editorial.jpg"
                      alt="Signature by Sillage d’Orient Reed Diffuser"
                      className="is-editorial"
                    />
                  </button>
                  <div className="sig-cm-bar">
                    <div className="sig-cm-bar-text">
                      <small>Reed Diffusers · {diffusers[diffIdx].name}</small>
                      <h3>Signature at Home</h3>
                    </div>
                    <div className="sig-cm-bar-right">
                      <div className="sig-cm-tabs" role="tablist" aria-label="Choose a diffuser">
                        {diffusers.map((d, idx) => (
                          <button
                            key={d.name}
                            type="button"
                            role="tab"
                            aria-selected={idx === diffIdx}
                            className={idx === diffIdx ? 'active' : ''}
                            onClick={() => setDiffIdx(idx)}
                          >
                            {d.name}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        className="cta"
                        onClick={() => goToCollection(4)}
                      >
                        Explore all five →
                      </button>
                    </div>
                  </div>
                </article>
              )}
            </div>
          </section>
        )}
        <div className="house-visit house-visit--video">
          <video
            className="house-visit-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/assets/elixir-boutique-poster.jpg"
            aria-hidden="true"
          >
            <source src="/assets/elixir-boutique-bg.mp4" type="video/mp4" />
          </video>
          <div className="house-visit-scrim" aria-hidden="true" />
          <div className="house-visit-content">
            <small>Experience Signature</small>
            <h2>Visit an Elixir boutique</h2>
            <Link className="cta" href="/boutiques">
              Find a boutique →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
