'use client';

import React from 'react';
import Link from 'next/link';
import './signature-home.css';

const splitSectionStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 0,
  alignItems: 'stretch',
  padding: 0,
  margin: 0,
  height: 'calc(100svh - 72px)',
  maxHeight: 'calc(100svh - 72px)',
  overflow: 'hidden',
};

const copyColStyle: React.CSSProperties = {
  textAlign: 'left',
  padding: 'clamp(40px, 6vw, 88px) clamp(32px, 5.5vw, 88px)',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  minWidth: 0,
  overflow: 'hidden',
};

const imgColStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  minHeight: 0,
  overflow: 'hidden',
  background: '#f4f0e8',
  position: 'relative',
};

const fullImgStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  display: 'block',
};

export function AboutUsContent() {
  return (
    <div className="sig-home">
      <div id="start" className="house-story">
        {/* 1. Editorial Hero — Text Left / Photo Right */}
        <section style={{ ...splitSectionStyle, background: '#f6f2ec' }}>
          <div style={copyColStyle}>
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
          <div style={imgColStyle}>
            <img
              src="/assets/aura-duo.webp"
              alt="Signature Aura bottle and miniature in sunlight"
              style={{ ...fullImgStyle, objectPosition: 'center 29%' }}
            />
          </div>
        </section>

        {/* 2. Brand Heritage — Photo Left / Text Right */}
        <section style={{ ...splitSectionStyle, background: '#ffffff' }}>
          <div style={imgColStyle}>
            <img
              src="/assets/jade-sunset.png"
              alt="Signature Jade reflected at sunset"
              style={{ ...fullImgStyle, objectPosition: 'center 51%' }}
            />
          </div>
          <div style={copyColStyle}>
            <small>Our Heritage</small>
            <h2 id="inspiration" style={{ margin: '12px 0 18px' }}>
              From Stone to Scent
            </h2>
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
                margin: '0 0 28px',
                maxWidth: '480px',
              }}
            >
              &ldquo;To wear it, is to wield its power. It fills your senses as vividly as it
              fills your imagination.&rdquo;
            </p>
            <Link href="/collection?tab=gemstones" className="cta">
              Explore the Gemstone Collection →
            </Link>
          </div>
        </section>

        {/* 3. Craft & Distinction — Text Left / Photo Right */}
        <section style={{ ...splitSectionStyle, background: '#f6f2ec' }}>
          <div style={copyColStyle}>
            <small>Our Philosophy</small>
            <h2 id="craft-heading" style={{ margin: '12px 0 24px' }}>
              Craft &amp; Distinction
            </h2>
            <ol
              style={{
                listStyle: 'none',
                margin: 0,
                padding: 0,
                display: 'grid',
                gap: '20px',
                maxWidth: '460px',
              }}
            >
              {[
                {
                  num: '01',
                  title: 'Haute Parfumerie',
                  text: 'In France, our perfumer balances rare natural essences to give each scent its own trail.',
                },
                {
                  num: '02',
                  title: 'Sacred Gemstones',
                  text: 'Six stones inspire six fragrances, from the brightness of Jade to the depth of Onyx.',
                },
                {
                  num: '03',
                  title: 'Dual Presentation',
                  text: 'A 100 ml flacon for home and a 15 ml travel spray carry the same scent in two sizes.',
                },
              ].map((item) => (
                <li
                  key={item.num}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '34px 1fr',
                    gap: '12px',
                    paddingTop: '14px',
                    borderTop: '1px solid rgba(58, 53, 48, 0.14)',
                  }}
                >
                  <span style={{ fontSize: '11px', letterSpacing: '0.18em', color: '#8f7942', paddingTop: '3px' }}>
                    {item.num}
                  </span>
                  <div>
                    <h3 style={{ fontSize: '14px', fontWeight: 400, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#191613', margin: '0 0 6px' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '14.5px', lineHeight: 1.65, color: '#554f45', margin: 0 }}>
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div style={imgColStyle}>
            <img
              loading="lazy"
              src="/images/maison/blending.webp"
              alt="A drop of fragrance falling into a glass beaker beside jasmine flowers"
              style={{ ...fullImgStyle, objectPosition: 'center center' }}
            />
          </div>
        </section>

        {/* 4. Master Perfumer — Photo Left / Text Right */}
        <section style={{ ...splitSectionStyle, background: '#ffffff' }}>
          <div style={imgColStyle}>
            <img
              src="/images/maison/atelier.webp"
              loading="lazy"
              alt="A perfumer’s pipette above a blending glass beside jade and bergamot"
              style={{ ...fullImgStyle, objectPosition: 'center 60%' }}
            />
          </div>
          <div style={copyColStyle}>
            <small>Master Perfumer</small>
            <h2 id="perfumer" style={{ margin: '12px 0 18px' }}>
              Julia Volet
            </h2>
            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.75,
                color: '#554f45',
                margin: '0 0 18px',
                maxWidth: '460px',
              }}
            >
              In France, Julia Volet composes the fragrances of Signature. She balances
              Mediterranean citrus and airy florals with amber, oud, Bourbon vanilla, and
              white musk.
            </p>
            <details className="studio-ask" style={{ maxWidth: '460px', marginBottom: '24px' }}>
              <summary>How Jade and Ambre differ</summary>
              <p className="my-4">
                Compare two interpretations of amber. In{' '}
                <Link className="underline" href="/collection/jade">
                  Jade
                </Link>
                , bergamot, lemon and orange give way to amber and Bourbon vanilla. In{' '}
                <Link className="underline" href="/collection/ambre">
                  Ambre
                </Link>
                , saffron and labdanum draw out a warmer, woody side of the same accord.
              </p>
            </details>
            <Link href="/collection?tab=gemstones" className="cta">
              Discover Gemstone Creations →
            </Link>
          </div>
        </section>

        {/* 5. The Blotter Test — Text Left / Photo Right */}
        <section style={{ ...splitSectionStyle, background: '#f6f2ec' }}>
          <div style={copyColStyle}>
            <small>Inside the Atelier</small>
            <h2 style={{ margin: '12px 0 18px' }}>The Blotter Test</h2>
            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.75,
                color: '#554f45',
                maxWidth: '460px',
                margin: '0 0 28px',
              }}
            >
              Try Jade and Opal on separate paper strips. Give each one a little air. Look for
              the brightness of bergamot on the first strip and the rose and jasmine of Opal on
              the second. Set them aside and return later to compare the traces of vanilla.
            </p>
            <Link href="/collection?category=gemstone-collection" className="cta">
              Explore the Gemstone Collection →
            </Link>
          </div>
          <div style={imgColStyle}>
            <img
              loading="lazy"
              src="/assets/blotters.png"
              alt="Two scent strips held in the light"
              style={{ ...fullImgStyle, objectPosition: 'center center' }}
            />
          </div>
        </section>

        {/* 6. The Complete Wardrobe — Full-Width 6-Category Showcase */}
        <section
          className="complete-wardrobe-section"
          style={{
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#f3ede4',
            backgroundImage: "url('/assets/complete-wardrobe-campaign-2k.webp?v=3')",
            backgroundSize: 'cover',
            backgroundPosition: 'center bottom',
            backgroundRepeat: 'no-repeat',
            textAlign: 'center',
            height: 'clamp(320px, 28vw, 440px)',
            maxHeight: '440px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '64px 4vw',
          }}
        >
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '640px', margin: '0 auto' }}>
            <h2 style={{ margin: '0 0 26px', whiteSpace: 'nowrap', fontSize: 'clamp(28px, 3vw, 44px)', fontWeight: 300, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#191613' }}>
              Find Your Signature
            </h2>
            <Link href="/collection" className="cta solid">
              View All Collections
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
