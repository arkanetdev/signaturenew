'use client';

import React from 'react';
import Link from 'next/link';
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
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 29%', display: 'block' }}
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
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 51%', display: 'block' }}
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

        <section className="maison-craft" aria-labelledby="craft-heading">
          <img loading="lazy" src="/images/maison/blending.webp"
            alt="A drop of fragrance falling into a glass beaker beside jasmine flowers" />
          <div className="craft-copy">
            <small>Our philosophy</small>
            <h2 id="craft-heading">Craft &amp; Distinction</h2>
            <ol>
              <li>
                <h3>Haute Parfumerie</h3>
                <p>In France, our perfumer balances rare natural essences to give each scent its own trail.</p>
              </li>
              <li>
                <h3>Sacred Gemstones</h3>
                <p>Six stones inspire six fragrances, from the brightness of Jade to the depth of Onyx.</p>
              </li>
              <li>
                <h3>Dual Presentation</h3>
                <p>A 100 ml flacon for home and a 15 ml travel spray carry the same scent in two sizes.</p>
              </li>
            </ol>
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
              In France, Julia Volet composes the fragrances of
              Signature. She balances Mediterranean citrus and airy florals with
              amber, oud, Bourbon vanilla, and white musk.
            </p>
            <details className="studio-ask"><summary>How Jade and Ambre differ</summary>
            <p className="my-4">Compare two interpretations of amber. In <Link className="underline" href="/collection/jade">Jade</Link>, bergamot, lemon and orange give way to amber and Bourbon vanilla. In <Link className="underline" href="/collection/ambre">Ambre</Link>, saffron and labdanum draw out a warmer, woody side of the same accord.</p></details>
            <Link href="/collection?tab=gemstones" className="cta">
              Discover Gemstone Creations →
            </Link>
          </div>
          <div style={{ width: '100%', aspectRatio: '4 / 3', overflow: 'hidden', background: '#f4f0e8' }}>
            <img
              src="/images/maison/atelier.webp"
              loading="lazy" alt="A perfumer’s pipette above a blending glass beside jade and bergamot"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 60%', display: 'block' }}
            />
          </div>
        </section>

        <section className="edition-cover">
          <div className="blotter-photo" role="img" aria-label="Two scent strips held in the light"/>
          <article><small>Inside the atelier</small><h2>The blotter test</h2><p>Try Jade and Opal on separate paper strips. Give each one a little air. Look for the brightness of bergamot on the first strip and the rose and jasmine of Opal on the second. Set them aside and return later to compare the traces of vanilla.</p>
          <Link href="/collection?category=gemstone-collection" className="edition-link">Explore the Gemstone Collection →</Link></article>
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
