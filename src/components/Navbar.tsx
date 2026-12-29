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
        className={`house-header fixed inset-x-0 top-0 z-50 transition-all duration-500 ${pathname==='/' && !scrolled && !megaMenuOpen ? 'over-photo' : 'bg-white'} ${visible || mobileMenuOpen ? '' : '-translate-y-full pointer-events-none'}`}
      >
        <div className="house-navigation">
          <nav aria-label="Collections and menu">
            <button aria-label="Open navigation menu" onClick={()=>{closeMegaMenuImmediately();setMobileMenuOpen(true)}}>
              <svg viewBox="0 0 24 24"><path d="M1 8h22M1 16h22"/></svg><span>Menu</span>
            </button>
            <Link href="/">Home</Link>
            <Link href="/collection" onMouseEnter={handleMouseEnterMegaMenu} onMouseLeave={handleMouseLeaveMegaMenu}>Collections</Link>
            <Link href="/about" onMouseEnter={closeMegaMenuImmediately}>About us</Link>
          </nav>
          <Link href="/" aria-label="Signature by Sillage d’Orient home" onMouseEnter={closeMegaMenuImmediately}>
            <Image src="/images/signature-logo-horizontal.webp" alt="Signature by Sillage d’Orient" width={194} height={60} priority/>
          </Link>
          <nav aria-label="Contact and discovery" onMouseEnter={closeMegaMenuImmediately}>
            <Link href="/careers">Careers</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact us</Link>
            <button aria-label="Search" onClick={()=>setSearchOpen(true)}>
              <svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="8"/><path d="m16 16 6 6"/></svg>
            </button>
            <a aria-label="Favorites" href="#favorites">
              <svg viewBox="0 0 24 24"><path d="M12 21 3.4 12.3C-3 5.5 6-1 12 5.6 18-1 27 5.5 20.6 12.3Z"/></svg>
            </a>
          </nav>
        </div>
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
