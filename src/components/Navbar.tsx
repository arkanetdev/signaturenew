'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { SearchModal } from '@/components/SearchModal';
import { MegaMenu } from '@/components/MegaMenu';
import { MobileDrawer } from '@/components/MobileDrawer';

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const megaMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Close mega menu on route change
  useEffect(() => {
    if (megaMenuTimeoutRef.current) {
      clearTimeout(megaMenuTimeoutRef.current);
    }
    setMegaMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 15);

      if (currentScrollY <= 80) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY - lastScrollY > 5) {
        setVisible(false);
        if (megaMenuTimeoutRef.current) {
          clearTimeout(megaMenuTimeoutRef.current);
        }
        setMegaMenuOpen(false);
      } else if (currentScrollY < lastScrollY && lastScrollY - currentScrollY > 5) {
        setVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMegaMenuImmediately = () => {
    if (megaMenuTimeoutRef.current) {
      clearTimeout(megaMenuTimeoutRef.current);
    }
    setMegaMenuOpen(false);
  };

  const handleMouseEnterMegaMenu = () => {
    if (megaMenuTimeoutRef.current) {
      clearTimeout(megaMenuTimeoutRef.current);
    }
    setMegaMenuOpen(true);
  };

  const handleMouseLeaveMegaMenu = () => {
    if (megaMenuTimeoutRef.current) {
      clearTimeout(megaMenuTimeoutRef.current);
    }
    megaMenuTimeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 160);
  };

  return (
    <>
      <header
        onMouseLeave={handleMouseLeaveMegaMenu}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out transform bg-[#ffffff] border-b border-black/[0.08] shadow-[0_4px_20px_-2px_rgba(0,0,0,0.06)] ${
          visible || mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        } ${
          scrolled
            ? 'py-2.5 sm:py-3 shadow-[0_6px_25px_-2px_rgba(0,0,0,0.09)]'
            : 'py-3.5 sm:py-4 lg:py-4.5'
        }`}
      >
        {/* Unified Luxury Navigation Bar (Mathematically Centered Logo via 1fr-auto-1fr Grid with Generous Spacing) */}
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-8 md:px-10 lg:px-12 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] relative sm:h-[60px] lg:h-[60px]">

          {/* DESKTOP LEFT GROUP: Home, Collection, About Us */}
          <div className="hidden lg:flex items-center justify-end min-w-0 pr-8 xl:pr-12">
            <nav className="flex items-center gap-7 xl:gap-9">
              <Link
                href="/"
                onMouseEnter={closeMegaMenuImmediately}
                className="font-display text-[12px] xl:text-[12.5px] 2xl:text-[13px] tracking-[0.28em] text-[#000000] hover:opacity-50 uppercase font-light transition-all py-1 whitespace-nowrap"
              >
                Home
              </Link>
              
              {/* Collection Link with MegaMenu Trigger */}
              <div
                onMouseEnter={handleMouseEnterMegaMenu}
                onMouseLeave={handleMouseLeaveMegaMenu}
                className="relative py-1"
              >
                <Link
                  href="/collection"
                  className="font-display text-[12px] xl:text-[12.5px] 2xl:text-[13px] tracking-[0.28em] text-[#000000] hover:opacity-50 uppercase font-light transition-all flex items-center gap-1 whitespace-nowrap"
                >
                  <span>Collection</span>
                </Link>
              </div>

              <Link
                href="/about"
                onMouseEnter={closeMegaMenuImmediately}
                className="font-display text-[12px] xl:text-[12.5px] 2xl:text-[13px] tracking-[0.28em] text-[#000000] hover:opacity-50 uppercase font-light transition-all py-1 whitespace-nowrap"
              >
                About Us
              </Link>
            </nav>
          </div>

          {/* MOBILE LEFT: Hamburger Button */}
          <div className="flex lg:hidden items-center gap-4 justify-start">
            <button
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                setSearchOpen(false);
              }}
              className="text-[#000000] hover:text-neutral-600 transition-colors focus:outline-none p-1 cursor-pointer"
              aria-label="Open Navigation Menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16M4 16h16" />
              </svg>
            </button>
          </div>

          {/* CENTER: Official Brand Logo from Signature Logo.pdf */}
          <div
            onMouseEnter={closeMegaMenuImmediately}
            className="flex items-center justify-center shrink-0 px-3 sm:px-4 xl:px-6"
          >
            <Link href="/" className="flex items-center">
              <Image
                src="/images/signature-logo-horizontal.webp"
                alt="Signature by Sillage d'Orient"
                width={194}
                height={60}
                priority
                className="h-8 sm:h-9 lg:h-10.5 xl:h-11 w-auto object-contain shrink-0"
              />
            </Link>
          </div>

          {/* DESKTOP RIGHT GROUP: Careers, Blog, Contact Us */}
          <div className="hidden lg:flex items-center justify-start min-w-0 pl-8 xl:pl-12">
            <nav className="flex items-center gap-7 xl:gap-9">
              <Link
                href="/careers"
                onMouseEnter={closeMegaMenuImmediately}
                className="font-display text-[12px] xl:text-[12.5px] 2xl:text-[13px] tracking-[0.28em] text-[#000000] hover:opacity-50 uppercase font-light transition-all py-1 whitespace-nowrap"
              >
                Careers
              </Link>
              <Link
                href="/blog"
                onMouseEnter={closeMegaMenuImmediately}
                className="font-display text-[12px] xl:text-[12.5px] 2xl:text-[13px] tracking-[0.28em] text-[#000000] hover:opacity-50 uppercase font-light transition-all py-1 whitespace-nowrap"
              >
                Blog
              </Link>
              <Link
                href="/contact"
                onMouseEnter={closeMegaMenuImmediately}
                className="font-display text-[12px] xl:text-[12.5px] 2xl:text-[13px] tracking-[0.28em] text-[#000000] hover:opacity-50 uppercase font-light transition-all py-1 whitespace-nowrap"
              >
                Contact Us
              </Link>
            </nav>
          </div>

          {/* DESKTOP RIGHT SEARCH BUTTON (Pinned to Far Right) */}
          <div className="hidden lg:flex items-center absolute right-6 sm:right-8 md:right-10 lg:right-12 top-1/2 -translate-y-1/2">
            <Link href="/favorites" aria-label="Favorites" className="text-2xl mr-2">♡</Link>
            <button
              onClick={() => {
                setSearchOpen(true);
                setMobileMenuOpen(false);
              }}
              onMouseEnter={closeMegaMenuImmediately}
              aria-label="Search"
              className="text-[#000000] hover:opacity-60 transition-opacity p-1.5 cursor-pointer flex items-center justify-center shrink-0"
              title="Search"
            >
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* MOBILE RIGHT: Search Button */}
          <div className="flex lg:hidden items-center gap-4 justify-end">
            <Link href="/favorites" aria-label="Favorites" className="text-2xl">♡</Link>
            <button
              onClick={() => {
                setSearchOpen(true);
                setMobileMenuOpen(false);
              }}
              aria-label="Search"
              className="text-[#000000] hover:opacity-60 transition-opacity p-1 cursor-pointer flex items-center justify-center"
            >
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

        </div>

        {/* Diptyque-Style Luxury MegaMenu Dropdown */}
        <MegaMenu
          isOpen={megaMenuOpen}
          onClose={closeMegaMenuImmediately}
          onMouseEnter={handleMouseEnterMegaMenu}
          onMouseLeave={handleMouseLeaveMegaMenu}
        />

      </header>

      {/* Luxury Sillage d'Orient Mobile Navigation Drawer */}
      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenSearch={() => {
          setMobileMenuOpen(false);
          setSearchOpen(true);
        }}
      />

      {/* Luxury Amouage-Style Search Drawer Modal with Trending & OG Product UI */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
