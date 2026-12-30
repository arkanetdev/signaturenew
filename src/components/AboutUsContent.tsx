'use client';

import React from 'react';
import Link from 'next/link';
import './signature-home.css';

export function AboutUsContent() {
  return (
    <div className="sig-home">
      {/* Sticky Header matching Home */}
      <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(255,255,255,0.96)', backdropFilter: 'blur(10px)' }}>
        <nav style={{ display: 'flex' }}>
          <Link href="/">Home</Link>
          <Link href="/collection">Collection</Link>
          <Link href="/about" style={{ textDecoration: 'underline', textUnderlineOffset: '7px' }}>
            About Us
          </Link>
        </nav>

        <Link href="/" className="brand">
          <img src="/assets/signature-logo-black.webp" alt="Signature Sillage d’Orient" />
        </Link>

        <nav style={{ display: 'flex', marginLeft: 'auto' }} aria-hidden="true" />
      </header>

      <div id="start">
        {/* 1. Editorial Hero */}
        <section
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '48px',
            alignItems: 'center',
            background: '#f6f2ec',
            padding: '64px 4vw',
          }}
        >
          <div style={{ textAlign: 'left' }}>
            <small>Signature · Paris</small>
            <h1
              style={{
                fontSize: 'clamp(36px, 4.4vw, 64px)',
                fontWeight: 300,
                lineHeight: 1.08,
                letterSpacing: '0.06em',
                margin: '14px 0 20px',
                color: '#292721',
              }}
            >
              The House of Signature
            </h1>
            <p
              style={{
                fontSize: '16px',
                lineHeight: 1.75,
                color: '#554f45',
                maxWidth: '460px',
                margin: '0 0 28px',
              }}
            >
              Born in Paris from the union of French haute parfumerie and the timeless poetry
              of the Orient, Signature by Sillage d’Orient transforms precious stones and pure
              light into wearable identity.
            </p>
            <Link href="/collection" className="cta">
              Explore the Collection →
            </Link>
          </div>
          <div style={{ width: '100%', aspectRatio: '4 / 3', overflow: 'hidden', background: '#f4f0e8' }}>
            <img
              src="/assets/aura-duo.webp"
              alt="Signature Aura bottle and miniature in sunlight"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }}
            />
          </div>
        </section>

        {/* 2. Brand Heritage */}
        <section
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '56px',
            alignItems: 'center',
            background: '#ffffff',
            padding: '64px 4vw',
          }}
        >
          <div style={{ width: '100%', aspectRatio: '4 / 3', overflow: 'hidden', background: '#f4f0e8' }}>
            <img
              src="/assets/jade-sunset.png"
              alt="Signature Jade reflected at sunset"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 60%', display: 'block' }}
            />
          </div>
          <div style={{ textAlign: 'left' }}>
            <small>Our Heritage</small>
            <h2 style={{ margin: '12px 0 18px' }}>From Stone to Scent</h2>
            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.75,
                color: '#554f45',
                margin: '0 0 16px',
                maxWidth: '480px',
              }}
            >
              At Sillage d’Orient, every fragrance begins with an emblem—a gemstone, a ray of
              light, or a coastal horizon. Crafted with rare botanical absolutes and aged woods,
              each composition lingers quietly on the skin long after the first encounter.
            </p>
            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.75,
                color: '#655c50',
                margin: 0,
                maxWidth: '480px',
              }}
            >
              &ldquo;To wear it, is to wield its power. It fills your senses as vividly as it
              fills your imagination.&rdquo;
            </p>
          </div>
        </section>

        {/* 3. Three Pillars */}
        <section className="sig-pillars" style={{ padding: '60px 4vw' }}>
          <small>Our Philosophy</small>
          <h2 style={{ margin: '10px 0 8px' }}>Craft &amp; Distinction</h2>
          <div className="sig-pillars-grid">
            <div className="sig-pillar">
              <h3>Haute Parfumerie</h3>
              <p>Composed in France with rare natural essences and balanced modern sillage.</p>
            </div>
            <div className="sig-pillar">
              <h3>Sacred Gemstones</h3>
              <p>Six precious stones—Jade, Diamond, Ambre, Opal, Sapphire, and Onyx.</p>
            </div>
            <div className="sig-pillar">
              <h3>Dual Presentation</h3>
              <p>Every signature coffret pairs a 100 ml flacon with a 15 ml travel spray.</p>
            </div>
          </div>
        </section>

        {/* 4. The Perfumer */}
        <section
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '56px',
            alignItems: 'center',
            background: '#ffffff',
            padding: '64px 4vw',
          }}
        >
          <div style={{ textAlign: 'left' }}>
            <small>Master Perfumer</small>
            <h2 style={{ margin: '12px 0 18px' }}>Julia Volet</h2>
            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.75,
                color: '#554f45',
                margin: '0 0 16px',
                maxWidth: '460px',
              }}
            >
              Working in France, perfumer Julia Volet shapes the olfactory architecture of
              Signature—balancing luminous Mediterranean citrus and airy florals against deep
              oriental amber, oud, Bourbon vanilla, and white musk.
            </p>
            <Link href="/collection?tab=gemstones" className="cta">
              Discover Gemstone Creations →
            </Link>
          </div>
          <div style={{ width: '100%', aspectRatio: '4 / 3', overflow: 'hidden', background: '#f4f0e8' }}>
            <img
              src="/assets/paradiso-duo.webp"
              alt="Paradiso Eau de Parfum in warm sunlight"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 60%', display: 'block' }}
            />
          </div>
        </section>

        {/* 5. CTA Band */}
        <section
          style={{
            background: '#f3ede4',
            textAlign: 'center',
            padding: '64px 4vw',
          }}
        >
          <small>The Complete Wardrobe</small>
          <h2 style={{ margin: '12px 0 18px' }}>Find Your Signature</h2>
          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.65,
              color: '#554f45',
              maxWidth: '480px',
              margin: '0 auto 28px',
            }}
          >
            Explore all 30 creations across our Gemstone Collection, Lights Collection, Femme
            &amp; Homme editions, Reed Diffusers, and Discovery Coffret.
          </p>
          <Link href="/collection" className="cta solid">
            View All Collections
          </Link>
        </section>
      </div>

      {/* Matching Deep Maroon Footer */}
      <footer className="sig-unified-footer">
        <div className="sig-footer-main">
          <div className="sig-footer-brand">
            <img src="/assets/signature-logo-new-black.png" alt="Signature Sillage d’Orient" />
            <p className="sig-footer-lead">
              French haute parfumerie inspired by sacred gemstones, light, and enduring sillage.
            </p>
          </div>
          <div className="sig-footer-cols">
            <div>
              <small>Explore</small>
              <Link href="/collection">All perfumes</Link>
              <Link href="/collection?tab=gemstones">Gemstones</Link>
              <Link href="/collection?tab=lights">Lights Collection</Link>
              <Link href="/collection?tab=femme-homme">Femme &amp; Homme</Link>
            </div>
            <div>
              <small>Client services</small>
              <a href="mailto:concierge@sillagedorient.com">Email the concierge ↗</a>
              <a href="mailto:concierge@sillagedorient.com?subject=Where%20to%20buy">
                Find a retailer ↗
              </a>
              <Link href="/collection?tab=discovery-set">Discovery Set</Link>
            </div>
            <div>
              <small>Maison</small>
              <Link href="/">Home</Link>
              <Link href="/about">About Us</Link>
              <a href="https://sillagedorient.com/" target="_blank" rel="noopener noreferrer">
                Official website ↗
              </a>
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
    </div>
  );
}
