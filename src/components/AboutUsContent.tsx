'use client';

import React from 'react';
import Link from 'next/link';
import {Viewer} from './Atelier';
import './signature-home.css';

export function AboutUsContent() {
  return (
    <div className="sig-home">
      <div id="start" className="house-story">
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
            <h2 id="inspiration" style={{ margin: '12px 0 18px' }}>From Stone to Scent</h2>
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

        <section className="edition-film"><small>In the design studio</small><h2>Inside the cap</h2><p>See the layers of our digital Jade model, from the stepped metal edges to the soft band at the centre.</p><Viewer craft label="The making of the 3D flacon"/></section>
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
            <h2 id="perfumer" style={{ margin: '12px 0 18px' }}>Julia Volet</h2>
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
            <details className="studio-ask"><summary>Inside the composition</summary>
            <p className="my-4">Compare two interpretations of amber. In <Link className="underline" href="/collection/jade">Jade</Link>, bergamot, lemon and orange give way to amber and Bourbon vanilla. In <Link className="underline" href="/collection/ambre">Ambre</Link>, saffron and labdanum draw out a warmer, woody side of the same accord.</p></details>
            <Link href="/collection?tab=gemstones" className="cta">
              Discover Gemstone Creations →
            </Link>
          </div>
          <div style={{ width: '100%', aspectRatio: '4 / 3', overflow: 'hidden', background: '#f4f0e8' }}>
            <img
              src="/assets/atelier.png"
              alt="A drop of perfume at the blending table"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 60%', display: 'block' }}
            />
          </div>
        </section>

        <section className="edition-cover">
          <div className="blotter-photo" role="img" aria-label="Two scent strips held in the light"/>
          <article><small>Inside the atelier</small><h2>The blotter test</h2><p>Try Jade and Opal on separate paper strips. Give each one a little air. Look for the brightness of bergamot on the first strip and the rose and jasmine of Opal on the second. Set them aside and return later to compare the traces of vanilla.</p>
          <Link href="/stone-to-scent" className="edition-link">From stone to scent →</Link></article>
        </section>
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
            Explore the Gemstone Collection, Lights Collection, Power of Scent, Femme
            &amp; Homme editions, Reed Diffusers, and Discovery Coffret.
          </p>
          <Link href="/collection" className="cta solid">
            View All Collections
          </Link>
        </section>
      </div>

      {/* Matching Deep Maroon Footer */}
    </div>
  );
}
