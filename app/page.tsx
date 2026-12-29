import './campaign.css';
import { StoneFinder } from '@/components/StoneFinder';
import React from 'react';
import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { SignatureHero } from '@/components/SignatureHero';
import { EditorialIntroSection } from '@/components/EditorialIntroSection';
import { CatalogGrid } from '@/components/CatalogGrid';
import { PowerOfScentSection } from '@/components/PowerOfScentSection';


export const metadata: Metadata = constructMetadata({
  title: "SIGNATURE by Sillage d'Orient | French Haute Parfumerie & Precious Gemstones",
  description: "Experience Signature by Sillage d'Orient — French niche perfumery inspired by sacred gemstone identity, oriental heritage, and master nose Julia Volet.",
  canonical: "https://www.sillagedorient.com",
});

export default function HomePage() {
  return (
    <>
      <SignatureHero />
      <section id="editions" aria-label="Fragrance collections">
        {[
          ['Gemstone Collection','gemstones','/hero-home-3.webp'],
          ['The Power of Scent','power-of-scent','/oud.webp'],
          ['Femme & Homme','femme-homme','/images/products/femme-blush-coffret.webp']
        ].map(([name,tab,photo])=>
          <a key={tab} href={'/collection?tab='+tab+'#catalog'}>
            <img src={photo} alt="" loading="lazy"/>
            <div><h2>{name}</h2><span>Explore collection</span></div>
          </a>)}
      </section>
      <EditorialIntroSection />
      <StoneFinder />
      <nav aria-label="Explore by scent note" className="notes-bar">
        <span>Explore by note</span>
        {['Amber','Rose','Sandalwood','Bergamot','Musk','Saffron'].map(note=>
          <a key={note} href={'/collection?search='+note+'#catalog'}>{note}</a>)}
        <a href="/collection">All fragrances →</a>
      </nav>
      <CatalogGrid />
      <a className="portrait-story" href="/about#story">
        <img src="/herotest.webp" alt="" loading="lazy"/>
        <div><span>Paris · France</span><h2>Our story</h2><span>Discover Sillage d’Orient →</span></div>
      </a>
      <PowerOfScentSection />
      <nav className="discovery-links" aria-label="More from Sillage">
        <a href="/about#julia-volet">Meet the perfumer <span>↗</span></a>
        <a href="/blog">Fragrance journal <span>↗</span></a>
        <a href="/contact#form">Ask where to buy <span>↗</span></a>
      </nav>
    </>
  );
}
