'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch?: () => void;
}

type SubmenuKey = 'collection' | 'gemstones' | 'signatures' | 'discovery' | null;

export function MobileDrawer({ isOpen, onClose, onOpenSearch }: MobileDrawerProps) {
  const [activeSubmenu, setActiveSubmenu] = useState<SubmenuKey>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  // Smooth slide-in and slide-out from left
  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setVisible(true);
        });
      });
      return () => cancelAnimationFrame(raf);
    } else {
      setVisible(false);
      const timer = setTimeout(() => {
        setMounted(false);
        setActiveSubmenu(null);
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      const originalStyle = window.getComputedStyle(document.body).overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalStyle;
      };
    }
  }, [isOpen]);

  // Handle back navigation
  const handleBack = () => {
    if (activeSubmenu === 'gemstones' || activeSubmenu === 'signatures' || activeSubmenu === 'discovery') {
      setActiveSubmenu('collection');
    } else {
      setActiveSubmenu(null);
    }
  };

  // Get current header title
  const getHeaderTitle = () => {
    switch (activeSubmenu) {
      case 'collection':
        return 'Collection';
      case 'gemstones':
        return 'Gemstone Collection';
      case 'signatures':
        return 'Signature Perfumes';
      case 'discovery':
        return 'Femme & Homme';
      default:
        return '';
    }
  };

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeSubmenu === 'gemstones' || activeSubmenu === 'signatures' || activeSubmenu === 'discovery') {
          setActiveSubmenu('collection');
        } else if (activeSubmenu) {
          setActiveSubmenu(null);
        } else {
          onClose();
        }
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeSubmenu, onClose]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-start">
      {/* Dimmed & Blurred Luxury Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />

      {/* Slide-out Drawer Panel from Left */}
      <div
        className={`relative w-full sm:max-w-md bg-[#ffffff] h-full flex flex-col shadow-2xl z-10 overflow-hidden transform transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] ${
          visible ? 'translate-x-0' : '-translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        {/* ════════════════════════════════════════════════════════════════
            TOP SECTION
            - Root: Sillage d'Orient logo & brand lockup + sleek close
            - Submenu: Back arrow + Submenu Name + sleek close
            ════════════════════════════════════════════════════════════════ */}
        <div className="h-16 shrink-0 border-b border-black/[0.08] px-6 flex items-center justify-between bg-[#ffffff]">
          {activeSubmenu === null ? (
            /* Root State: Sillage Brand Emblem (Signature Gold Crest) */
            <div className="flex items-center">
              <Image
                src="/images/logo.webp"
                alt="Signature by Sillage d'Orient"
                width={36}
                height={36}
                className="w-8 h-8 object-contain"
                priority
              />
            </div>
          ) : (
            /* Submenu State: Clean Back Arrow with Submenu Name */
            <button
              type="button"
              onClick={handleBack}
              className="flex items-center gap-2 text-[#000000] hover:opacity-60 transition-opacity"
              aria-label="Back"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="font-display text-xs tracking-[0.22em] text-[#000000] uppercase font-medium">
                {getHeaderTitle()}
              </span>
            </button>
          )}

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="text-[#000000] hover:opacity-60 transition-opacity p-1"
            aria-label="Close Navigation"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            CENTER SECTION: Simple, Minimalist & Multi-level Drill-down
            ════════════════════════════════════════════════════════════════ */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          {/* Level 0: Main Menu */}
          {activeSubmenu === null && (
            <nav className="flex flex-col px-6 divide-y divide-black/[0.08] animate-fade-in">
              {/* HOME */}
              <Link
                href="/"
                onClick={onClose}
                className="py-4.5 font-display text-[13px] tracking-[0.22em] text-[#000000] uppercase font-light hover:opacity-50 transition-opacity"
              >
                Home
              </Link>

              {/* COLLECTION (Drill-down to 3 sections) */}
              <button
                type="button"
                onClick={() => setActiveSubmenu('collection')}
                className="py-4.5 w-full flex items-center justify-between text-left group"
              >
                <span className="font-display text-[13px] tracking-[0.22em] text-[#000000] uppercase font-light group-hover:opacity-50 transition-opacity">
                  Collection
                </span>
                <svg
                  className="w-4 h-4 text-black/40 group-hover:text-black group-hover:translate-x-0.5 transition-all"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              <Link href="/scent-finder" onClick={onClose} className="py-4 text-[13px] tracking-[.22em] uppercase">Find your signature stone</Link>
              <Link
                href="/about"
                onClick={onClose}
                className="py-4.5 font-display text-[13px] tracking-[0.22em] text-[#000000] uppercase font-light hover:opacity-50 transition-opacity"
              >
                About Us
              </Link>

              {/* CAREERS */}
              <Link
                href="/careers"
                onClick={onClose}
                className="py-4.5 font-display text-[13px] tracking-[0.22em] text-[#000000] uppercase font-light hover:opacity-50 transition-opacity"
              >
                Careers
              </Link>

              {/* BLOG */}
              <Link
                href="/blog"
                onClick={onClose}
                className="py-4.5 font-display text-[13px] tracking-[0.22em] text-[#000000] uppercase font-light hover:opacity-50 transition-opacity"
              >
                Blog
              </Link>

              {/* CONTACT US */}
              <Link
                href="/contact"
                onClick={onClose}
                className="py-4.5 font-display text-[13px] tracking-[0.22em] text-[#000000] uppercase font-light hover:opacity-50 transition-opacity"
              >
                Contact Us
              </Link>
            </nav>
          )}

          {/* Level 1: Submenu - COLLECTION (3 Categories with Arrow) */}
          {activeSubmenu === 'collection' && (
            <div className="flex flex-col px-6 divide-y divide-black/[0.08] animate-fade-in">
              {/* Top Overview Link */}
              <Link
                href="/collection"
                onClick={onClose}
                className="py-4 flex items-center justify-between text-[#000000] group"
              >
                <span className="font-display text-[11.5px] tracking-[0.22em] uppercase font-medium text-neutral-500 group-hover:text-black transition-colors">
                  Explore Collection
                </span>
                <svg
                  className="w-3.5 h-3.5 text-black/40 group-hover:text-black group-hover:translate-x-0.5 transition-all"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>

              {/* 1. Gemstone Collection */}
              <button
                type="button"
                onClick={() => setActiveSubmenu('gemstones')}
                className="py-4.5 w-full flex items-center justify-between text-left group"
              >
                <span className="font-display text-[13px] tracking-[0.22em] text-[#000000] uppercase font-light group-hover:opacity-50 transition-opacity">
                  Gemstone Collection
                </span>
                <svg
                  className="w-4 h-4 text-black/40 group-hover:text-black group-hover:translate-x-0.5 transition-all"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* 2. Signature Perfumes */}
              <button
                type="button"
                onClick={() => setActiveSubmenu('signatures')}
                className="py-4.5 w-full flex items-center justify-between text-left group"
              >
                <span className="font-display text-[13px] tracking-[0.22em] text-[#000000] uppercase font-light group-hover:opacity-50 transition-opacity">
                  Signature Perfumes
                </span>
                <svg
                  className="w-4 h-4 text-black/40 group-hover:text-black group-hover:translate-x-0.5 transition-all"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* 3. Femme & Homme */}
              <button
                type="button"
                onClick={() => setActiveSubmenu('discovery')}
                className="py-4.5 w-full flex items-center justify-between text-left group"
              >
                <span className="font-display text-[13px] tracking-[0.22em] text-[#000000] uppercase font-light group-hover:opacity-50 transition-opacity">
                  Femme &amp; Homme
                </span>
                <svg
                  className="w-4 h-4 text-black/40 group-hover:text-black group-hover:translate-x-0.5 transition-all"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}

          {/* Level 2: Submenu - GEMSTONE COLLECTION */}
          {activeSubmenu === 'gemstones' && (
            <div className="flex flex-col px-6 divide-y divide-black/[0.08] animate-fade-in">
              {[
                { name: 'Sapphire', slug: 'sapphire' },
                { name: 'Jade', slug: 'jade' },
                { name: 'Ambre', slug: 'ambre' },
                { name: 'Diamond', slug: 'diamond' },
                { name: 'Onyx', slug: 'onyx' },
                { name: 'Opal', slug: 'opal' },
              ].map((item) => (
                <Link
                  key={item.slug}
                  href={`/collection/${item.slug}`}
                  onClick={onClose}
                  className="py-3.5 font-display text-[12px] tracking-[0.2em] text-[#000000] uppercase font-light hover:opacity-50 transition-opacity"
                >
                  {item.name}
                </Link>
              ))}

              <Link
                href="/collection?tab=gemstones#catalog"
                onClick={onClose}
                className="py-4 font-display text-[11px] tracking-[0.22em] text-[#000000] uppercase font-medium hover:opacity-50 transition-opacity flex items-center gap-1.5"
              >
                <span>Explore Gemstones</span>
                <span>&rarr;</span>
              </Link>
            </div>
          )}

          {/* Level 2: Submenu - THE POWER OF SCENT */}
          {activeSubmenu === 'signatures' && (
            <div className="flex flex-col px-6 divide-y divide-black/[0.08] animate-fade-in">
              {[
                { name: 'Rose', slug: 'rose' },
                { name: 'Oud', slug: 'oud' },
                { name: 'Musk', slug: 'musk' },
                { name: 'Santal', slug: 'santal' },
                { name: 'Charm', slug: 'charm' },
                { name: 'Muse', slug: 'muse' },
              ].map((item) => (
                <Link
                  key={item.slug}
                  href={`/collection/${item.slug}`}
                  onClick={onClose}
                  className="py-3.5 font-display text-[12px] tracking-[0.2em] text-[#000000] uppercase font-light hover:opacity-50 transition-opacity"
                >
                  {item.name}
                </Link>
              ))}

              <Link
                href="/collection?tab=power-of-scent#catalog"
                onClick={onClose}
                className="py-4 font-display text-[11px] tracking-[0.22em] text-[#000000] uppercase font-medium hover:opacity-50 transition-opacity flex items-center gap-1.5"
              >
                <span>Explore Power of Scent</span>
                <span>&rarr;</span>
              </Link>
            </div>
          )}

          {/* Level 2: Submenu - FEMME & HOMME */}
          {activeSubmenu === 'discovery' && (
            <div className="flex flex-col px-6 divide-y divide-black/[0.08] animate-fade-in">
              {[
                { name: 'Femme Ivory', slug: 'femme-ivory' },
                { name: 'Femme Blush', slug: 'femme-blush' },
                { name: 'Homme Silver', slug: 'homme-silver' },
                { name: 'Homme Noir', slug: 'homme-noir' },
                { name: 'Homme Limited Edition', slug: 'homme-limited-edition' },
                { name: 'Rouge', slug: 'signature-rouge' },
              ].map((item) => (
                <Link
                  key={item.name}
                  href={`/collection/${item.slug}`}
                  onClick={onClose}
                  className="py-3.5 font-display text-[12px] tracking-[0.2em] text-[#000000] uppercase font-light hover:opacity-50 transition-opacity"
                >
                  {item.name}
                </Link>
              ))}

              <Link
                href="/collection?tab=femme-homme#catalog"
                onClick={onClose}
                className="py-4 font-display text-[11px] tracking-[0.22em] text-[#000000] uppercase font-medium hover:opacity-50 transition-opacity flex items-center gap-1.5"
              >
                <span>All Femme &amp; Homme</span>
                <span>&rarr;</span>
              </Link>
            </div>
          )}
        </div>

        {/* ════════════════════════════════════════════════════════════════
            BOTTOM SECTION: Two Clean Minimal Contents (SEARCH & DISCOVER)
            Matching the top desktop navbar
            ════════════════════════════════════════════════════════════════ */}
        <div className="shrink-0 border-t border-black/[0.08] px-6 py-4 flex items-center justify-between bg-[#ffffff]">
          {/* SEARCH Button */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSearch?.();
            }}
            className="flex items-center gap-2 text-[#000000] hover:opacity-50 transition-opacity cursor-pointer py-1"
            aria-label="Search"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="font-display text-[10.5px] tracking-[0.22em] uppercase font-light">
              Search
            </span>
          </button>

          {/* DISCOVER Link */}
          <Link
            href="/collection"
            onClick={onClose}
            className="font-display text-[10.5px] tracking-[0.22em] text-[#000000] uppercase font-medium hover:opacity-50 transition-opacity flex items-center gap-1.5 py-1 group"
          >
            <span>Discover</span>
            <span className="text-xs transition-transform duration-300 group-hover:translate-x-0.5">&rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
