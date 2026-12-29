'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function NewsletterFooter() {
  const pathname = usePathname();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      const res = await fetch('/api/inbox',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({subject:'Newsletter signup',email})});
      if(res.ok) setSubscribed(true);
      else alert('Please check your email address and try again.');
    }
  };

  if(pathname==='/') return <footer className="home-footer" id="contact">
    <nav aria-label="House links">
      <Link href="/collection">Collections</Link>
      <Link href="/scent-finder">Scent finder</Link>
      <Link href="/blog">Journal</Link>
      <Link href="/careers">Careers</Link>
      <Link href="/contact">Contact</Link>
    </nav>
    {subscribed ? <p role="status">Thank you for subscribing.</p> :
      <form onSubmit={handleSubmit}>
        <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email for fragrance news" aria-label="Email for fragrance news"/>
        <button type="submit">Subscribe</button>
      </form>}
    <div><span>© {new Date().getFullYear()} Sillage d’Orient</span><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
  </footer>;

  return (
    <footer id="contact" className="bg-[#ffffff] text-[#111111]">
      
      {/* Section 7: Newsletter Banner */}
      <div className="section-padding px-6 md:px-12 bg-[#f9f9f9] relative overflow-hidden border-b border-black/10">
        
        {/* Background Newsletter Photography */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/Signature/newletter.webp"
            alt="Signature Charm luxury perfume banner background"
            fill
            sizes="100vw"
            className="object-cover object-[25%_center] md:object-center opacity-15 filter grayscale contrast-125"
          />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          
          {/* Title (Level 2) */}
          <h2 className="heading-section uppercase mb-3">
            A WORLD OF RARE FRAGRANCES
          </h2>

          {/* Subtitle */}
          <p className="body-text max-w-xl mx-auto mb-6">
            Discover new collections, stories and exclusive launches.
          </p>

          {/* Email Subscription Form */}
          {subscribed ? (
            <div className="bg-[#ffffff] border border-black p-5 max-w-md mx-auto shadow-md rounded-[2px] animate-fade-in">
              <p className="button-text text-[#111111] mb-1">
                MERCI BEAUCOUP
              </p>
              <p className="small-text text-[#666666] italic">
                Thank you for joining the Signature Private Circle.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-center justify-center max-w-md mx-auto shadow-sm rounded-[2px] overflow-hidden border border-black/20"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address..."
                required
                className="w-full sm:w-2/3 px-5 py-3 bg-[#ffffff] text-[#111111] placeholder-[#666666]/60 small-text focus:outline-none border-b sm:border-b-0 sm:border-r border-black/10"
              />
              <button
                type="submit"
                className="w-full sm:w-1/3 px-6 py-3 bg-[#111111] hover:bg-[#2b2b2b] text-white button-text transition-colors flex items-center justify-center gap-2 rounded-[2px]"
              >
                <span>SUBSCRIBE</span>
                <span>&rarr;</span>
              </button>
            </form>
          )}

        </div>
      </div>

      {/* Section 8: Main Brand Footer */}
      <div className="pt-10 pb-6 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 items-start">
          
          {/* Column 1: Logo Emblem, Quote, PARIS | FRANCE & Social Links */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link href="/" className="mb-4 flex items-center group">
              <Image
                src="/images/signature-logo-horizontal.webp"
                alt="Signature by Sillage d'Orient"
                width={170}
                height={52}
                className="h-9 w-auto object-contain transition-opacity duration-300 group-hover:opacity-80"
              />
            </Link>

            {/* Brand Luxury Quote */}
            <p className="small-text text-[#666666] leading-relaxed max-w-xs italic mt-1 mb-4">
              &ldquo;The power of scent lies in its unknowability. It slips into your purview, unannounced, unexpected. It fills your senses as vividly as it fills your imagination.&rdquo;
            </p>

            {/* PARIS | FRANCE */}
            <div className="pt-3 border-t border-black/10 w-full max-w-xs">
              <div className="eyebrow-serif text-[#111111]">
                PARIS &nbsp;|&nbsp; FRANCE
              </div>
            </div>
          </div>

          {/* Column 2: Explore / Collections */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow-label text-[#111111] mb-3">
              EXPLORE
            </h3>
            <ul className="space-y-2.5 small-text text-[#666666]">
              <li><Link href="/collection?tab=gemstones#catalog" className="hover:text-black transition-colors">Gemstone Collection</Link></li>
              <li><Link href="/collection?tab=power-of-scent#catalog" className="hover:text-black transition-colors">The Power of Scent</Link></li>
              <li><Link href="/collection#catalog" className="hover:text-black transition-colors">All Fragrances</Link></li>
              <li><Link href="/blog" className="hover:text-black transition-colors">Blog Articles</Link></li>
            </ul>
          </div>

          {/* Column 3: House of Signature */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow-label text-[#111111] mb-3">
              ABOUT
            </h3>
            <ul className="space-y-2.5 small-text text-[#666666]">
              <li><Link href="/about#heritage" className="hover:text-black transition-colors">Brand Heritage</Link></li>
              <li><Link href="/about#story" className="hover:text-black transition-colors">Our Philosophy</Link></li>
              <li><Link href="/about#stones" className="hover:text-black transition-colors">Precious Stones</Link></li>
              <li><Link href="/about#julia-volet" className="hover:text-black transition-colors">Julia Volet Creation</Link></li>
              <li><Link href="/careers" className="hover:text-black transition-colors">Careers</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Links & Social Icons */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow-label text-[#111111] mb-3">
              CONTACT
            </h3>
            <ul className="space-y-2.5 small-text text-[#666666] mb-4">
              <li><Link href="/contact" className="hover:text-black transition-colors">Contact Us</Link></li>
              <li><Link href="/contact#form" className="hover:text-black transition-colors">Concierge Services</Link></li>
              <li><Link href="/contact#form" className="hover:text-black transition-colors">Points of Sale</Link></li>
            </ul>

            {/* Social Icons */}
            <div className="pt-3 border-t border-black/10 flex items-center gap-2.5 text-[#111111]">
              <a href="https://www.instagram.com/sillagedorient" aria-label="Instagram" className="p-1.5 border border-black/20 rounded-full hover:border-black hover:bg-black hover:text-white transition-all">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://www.facebook.com/sillagedorient" aria-label="Facebook" className="p-1.5 border border-black/20 rounded-full hover:border-black hover:bg-black hover:text-white transition-all">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/></svg>
              </a>
              <a href="mailto:concierge@sillagedorient.com" aria-label="Email" className="p-1.5 border border-black/20 rounded-full hover:border-black hover:bg-black hover:text-white transition-all">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 pt-5 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between small-text text-[#666666] gap-3">
          <p>&copy; {new Date().getFullYear()} Sillage d&apos;Orient. All rights reserved.</p>

          <p className="text-center">
            Designed by{' '}
            <a
              href="https://arkanet.ae/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#666666] hover:text-black transition-colors underline decoration-black/20 underline-offset-4"
            >
              Arkanet Technologies LLC
            </a>
          </p>

          <div className="flex items-center gap-6">
            <a href="/privacy" className="hover:text-black transition-colors">Privacy Policy</a>
            <span>&bull;</span>
            <a href="/terms" className="hover:text-black transition-colors">Terms &amp; Conditions</a>
          </div>
        </div>

      </div>

    </footer>
  );
}
