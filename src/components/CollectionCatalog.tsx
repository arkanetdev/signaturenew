'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { ProductCard } from '@/components/ProductCard';
import { CommonHeroSection } from './common/CommonHeroSection';
import { PRODUCTS, getProductCardItem, type ProductCardItem } from '@/data/products';




import { getStoredProducts } from '@/lib/productStorage';

export function CollectionCatalog() {
  const searchParams = useSearchParams();
  const [navVisible, setNavVisible] = useState(true);

  // Filter Tray State
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  // Sort State
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'name-asc' | 'name-desc'>('featured');
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  // Wishlist State (synced with Home Page via localStorage)
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('sig-wishlist');
      if (saved) setWishlist(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleWishlist = (name: string) => {
    setWishlist((prev) => {
      const next = prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name];
      try {
        window.localStorage.setItem('sig-wishlist', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  // Live reactive products synchronized with Admin Panel (admin storage is single source of truth)
  const [liveProducts, setLiveProducts] = useState<ProductCardItem[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = getStoredProducts();
      const activeOnly = stored.filter((p) => (p.status || 'Active') === 'Active');
      if (activeOnly.length > 0) return activeOnly.map(getProductCardItem);
    }
    return PRODUCTS.filter(p => p.status !== "Inactive").map(getProductCardItem);
  });

  useEffect(() => {
    const syncCatalog = async () => {
      try {
        const res = await fetch('/api/products', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          const list = Array.isArray(data) ? data : (data.products ?? []);
          if (list.length > 0) {
            const activeOnly = list.filter((p: any) => (p.status || 'Active') === 'Active');
            setLiveProducts(activeOnly.map(getProductCardItem));
            return;
          }
        }
      } catch {
        // fallback to local store
      }
      const stored = getStoredProducts();
      const activeOnly = stored.filter((p) => (p.status || 'Active') === 'Active');
      setLiveProducts(activeOnly.map(getProductCardItem));
    };
    syncCatalog();
    window.addEventListener('sillage_products_updated', syncCatalog);
    return () => window.removeEventListener('sillage_products_updated', syncCatalog);
  }, []);

  // Close sort dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setIsSortDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Navbar visibility on scroll
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 80) {
        setNavVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY - lastScrollY > 5) {
        setNavVisible(false);
      } else if (currentScrollY < lastScrollY && lastScrollY - currentScrollY > 5) {
        setNavVisible(true);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Read URL query tab parameter if provided
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (!tabParam) {
      setSelectedCategories([]);
      setIsFilterOpen(false);
    } else {
      if (['gemstones', 'lights', 'power-of-scent', 'femme-homme', 'diffusers', 'discovery-set', 'oriental-oud', 'floral-rose', 'fresh-citrus'].includes(tabParam)) {
        setSelectedCategories([tabParam]);
        setIsFilterOpen(true);
      }
    }
  }, [searchParams]);

  const searchQuery = searchParams.get('search')?.trim() || '';
  const cleanSearch = searchQuery.toLowerCase().replace(/[&/\\#,+()$~%.'":*?<>{}]/g, ' ').replace(/\s+/g, ' ').trim();
  const searchWords = cleanSearch.split(' ').filter((w) => w.length > 0 && !['and', '&', 'the', 'in', 'of', 'de', 'pour', 'a', 'an'].includes(w));

  // Minimal Clean Sub-Category Options (Matching Luxury Brand Taxonomy)
  const SUB_CATEGORIES = [
    { id: 'gemstones', label: 'Gemstone Parfums' },
    { id: 'lights', label: 'Lights Collection' },
    { id: 'power-of-scent', label: 'The Power of Scent' },
    { id: 'femme-homme', label: 'Femme & Homme' },
    { id: 'diffusers', label: 'Reed Diffusers' },
    { id: 'discovery-set', label: 'Discovery & Gift Sets' },
    { id: 'oriental-oud', label: 'Oriental & Oud' },
    { id: 'floral-rose', label: 'Floral & Rose' },
    { id: 'fresh-citrus', label: 'Fresh & Citrus' },
  ];

  const allCatalogProducts = liveProducts;

  // Filtering calculation
  const filteredProducts = allCatalogProducts.filter((item) => {
    // 0. Wishlist filter
    if (showWishlistOnly && !wishlist.includes(item.name)) return false;

    // 1. Text Search Filter
    if (cleanSearch) {
      const corpus = `${item.name} ${item.tagline} ${item.sub} ${item.notes}`.toLowerCase();
      const directMatch = corpus.includes(cleanSearch);
      const tokenMatch = searchWords.length > 0 && searchWords.every((w) => corpus.includes(w));
      if (!directMatch && !tokenMatch) return false;
    }

    // 2. Sub-Category Filter (Precise Luxury Taxonomy Matching)
    if (selectedCategories.length > 0) {
      const collectionFilters = selectedCategories.filter((c) =>
        ['gemstones', 'lights', 'power-of-scent', 'femme-homme', 'diffusers', 'discovery-set'].includes(c)
      );
      const olfactoryFilters = selectedCategories.filter((c) =>
        ['oriental-oud', 'floral-rose', 'fresh-citrus'].includes(c)
      );

      const matchesSingleCollection = (c: string) => {
        if (c === 'lights') return ['celi', 'muse', 'aura', 'charm', 'paradiso'].includes(item.slug);
        if (c === 'diffusers') return item.slug.includes('diffuser');
        if (c === 'discovery-set') return item.slug === 'discovery-set' || item.slug.includes('-set');
        return item.category === c;
      };

      // If user selected both a collection type AND an olfactory family, match both dimensions
      if (collectionFilters.length > 0 && olfactoryFilters.length > 0) {
        const matchesCollection = collectionFilters.some(matchesSingleCollection);
        const matchesOlfactory = olfactoryFilters.some((catId) =>
          item.olfactoryFamilies?.includes(catId as any)
        );
        if (!matchesCollection || !matchesOlfactory) return false;
      } else if (collectionFilters.length > 0) {
        if (!collectionFilters.some(matchesSingleCollection)) return false;
      } else if (olfactoryFilters.length > 0) {
        const matchesOlfactory = olfactoryFilters.some((catId) =>
          item.olfactoryFamilies?.includes(catId as any)
        );
        if (!matchesOlfactory) return false;
      }
    }

    return true;
  });

  // Sorting calculation
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'name-asc') {
      return a.name.localeCompare(b.name);
    }
    if (sortBy === 'name-desc') {
      return b.name.localeCompare(a.name);
    }
    if (sortBy === 'newest') {
      return b.slug.localeCompare(a.slug);
    }
    // Default: 'featured' order
    return 0;
  });

  const toggleCategory = (id: string) => {
    if (selectedCategories.includes(id)) {
      setSelectedCategories(selectedCategories.filter((item) => item !== id));
    } else {
      setSelectedCategories([...selectedCategories, id]);
    }
  };

  const handleClearAll = () => {
    setSelectedCategories([]);
  };

  const getSortLabel = (key: typeof sortBy) => {
    switch (key) {
      case 'featured': return 'Featured';
      case 'newest': return 'Newest';
      case 'name-asc': return 'Name: A to Z';
      case 'name-desc': return 'Name: Z to A';
      default: return 'Featured';
    }
  };

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#111111]">

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#ebe8e1]">
        <div className="w-full px-6 md:px-10 h-[72px] flex items-center justify-between">
          <nav className="flex items-center gap-6 text-[11px] font-semibold tracking-[1.4px] uppercase text-[#292721]">
            <Link href="/" className="hover:text-[#7b6037] transition-colors">
              Home
            </Link>
            <Link href="/about" className="hover:text-[#7b6037] transition-colors hidden sm:inline">
              About Us
            </Link>
          </nav>

          <Link href="/" className="absolute left-1/2 -translate-x-1/2 leading-none">
            <img
              src="/assets/signature-logo-black.webp"
              alt="Signature Sillage d’Orient"
              className="w-[148px] sm:w-[164px] h-auto"
            />
          </Link>

          <div className="flex items-center gap-5 text-[11px] font-medium tracking-[1.6px] uppercase text-[#292721]">
            <button
              type="button"
              onClick={() => setShowWishlistOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                showWishlistOnly ? 'text-[#7b6037] underline underline-offset-4' : 'hover:text-[#7b6037]'
              }`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill={wishlist.length > 0 ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.4-9.5 9-9.5 9z" />
              </svg>
              <span>Wishlist{wishlist.length > 0 ? ` (${wishlist.length})` : ''}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Breadcrumb Path */}
      <div className="w-full px-6 md:px-10 pt-5 text-[11px] tracking-[1.6px] uppercase text-[#776d60] flex items-center gap-2">
        <Link href="/" className="hover:text-[#111111] transition-colors">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#111111]">Collection</span>
        {selectedCategories.length > 0 && (
          <>
            <span aria-hidden="true">/</span>
            <span className="text-[#7b6037]">
              {selectedCategories.join(', ').replace(/-/g, ' ')}
            </span>
          </>
        )}
      </div>

      {/* CATALOG HUB SECTION */}
      <section id="catalog" className="section-padding pt-8 scroll-mt-28">

        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 max-w-7xl mx-auto px-4 sm:px-8 md:px-12">
          <h2 className="heading-section uppercase mb-3">
            DISCOVER YOUR SACRED FRAGRANCE
          </h2>

          <p className="body-text max-w-2xl mx-auto leading-relaxed">
            Explore French Haute Parfumerie born in Paris, spanning our Sacred Gemstones and the obsidian Power of Scent collection.
          </p>
        </div>

        {/* 3. ULTRA-CLEAN MINIMAL FILTER & SORT BAR (Zero Border Lines, No Badge Count) */}
        <div className="w-full px-6 md:px-10 lg:px-[40px] py-3 mb-2">
          <div className="flex items-center justify-between">

            {/* Left: Filter By Category Accordion Trigger */}
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 text-[13px] font-body text-[#111111] hover:text-neutral-500 transition-colors cursor-pointer select-none"
            >
              <span>Filter By Sub Category</span>
              {selectedCategories.length > 0 && (
                <span className="w-1.5 h-1.5 rounded-full bg-black ml-0.5" />
              )}
              <svg
                className={`w-3.5 h-3.5 text-neutral-600 transition-transform duration-300 ${
                  isFilterOpen ? 'rotate-180' : ''
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Right: Sort Dropdown Menu */}
            <div className="relative" ref={sortRef}>
              <button
                onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
                className="flex items-center gap-1.5 text-[13px] font-body text-[#111111] hover:text-neutral-500 transition-colors cursor-pointer select-none"
              >
                <span>{getSortLabel(sortBy)}</span>
                <svg
                  className={`w-3.5 h-3.5 text-neutral-600 transition-transform duration-200 ${
                    isSortDropdownOpen ? 'rotate-180' : ''
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Floating Sort Dropdown Popover */}
              {isSortDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-44 bg-[#ffffff] border border-black/10 shadow-lg rounded-[2px] py-1 z-40 animate-fade-in">
                  {(['featured', 'newest', 'name-asc', 'name-desc'] as const).map((opt) => (
                    <button
                      key={opt}
                      onClick={() => {
                        setSortBy(opt);
                        setIsSortDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-[12px] font-body transition-colors cursor-pointer flex items-center justify-between ${
                        sortBy === opt ? 'bg-[#f5f5f5] text-black font-medium' : 'text-[#666666] hover:bg-[#fafafa] hover:text-black'
                      }`}
                    >
                      <span>{getSortLabel(opt)}</span>
                      {sortBy === opt && <span className="text-[10px]">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>

        {/* 4. CLEAN & COMPACT INLINE FILTER TRAY (Matching Reference Screenshot) */}
        {isFilterOpen && (
          <div className="w-full px-6 md:px-10 lg:px-[40px] pt-1 pb-6 mb-6 animate-fade-in">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-3.5 gap-x-6 sm:gap-x-12 max-w-4xl">
              {SUB_CATEGORIES.map((cat) => {
                const isChecked = selectedCategories.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleCategory(cat.id)}
                    className="flex items-center gap-2.5 group cursor-pointer text-left py-0.5 select-none"
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-[1px] border transition-colors flex items-center justify-center shrink-0 ${
                        isChecked
                          ? 'bg-black border-black text-white'
                          : 'border-black/25 bg-transparent group-hover:border-black'
                      }`}
                    >
                      {isChecked && (
                        <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </span>
                    <span
                      className={`text-[12.5px] font-body transition-colors ${
                        isChecked ? 'text-black font-medium' : 'text-neutral-600 group-hover:text-black'
                      }`}
                    >
                      {cat.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedCategories.length > 0 && (
              <div className="pt-3 mt-2 flex items-center gap-4">
                <button
                  onClick={() => setSelectedCategories([])}
                  className="text-[11.5px] font-body uppercase tracking-wider text-neutral-500 hover:text-black underline cursor-pointer"
                >
                  Clear all ({selectedCategories.length})
                </button>
              </div>
            )}
          </div>
        )}

        {/* 5. SEARCH RESULTS HEADER (If search active) */}
        {searchQuery && (
          <div className="w-full px-6 md:px-10 lg:px-[40px] mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#f9f9f9] border border-black/10 p-4 sm:p-5 rounded-[2px]">
              <div className="flex items-center gap-2">
                <span className="font-display text-xs sm:text-sm uppercase tracking-wider text-[#111111]">
                  Showing results for: <span className="font-semibold text-[#111111]">&ldquo;{searchQuery}&rdquo;</span> ({sortedProducts.length})
                </span>
              </div>
              <Link
                href="/collection"
                className="font-display text-xs uppercase tracking-widest text-neutral-500 hover:text-black underline font-medium"
              >
                Clear Search &times;
              </Link>
            </div>
          </div>
        )}

        {/* 6. RICH PRODUCT CARDS GRID (Full Bleed Matching Homepage) */}
        <div className="w-full px-6 md:px-10 lg:px-[40px]">
          {sortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-5">
              {sortedProducts.map((item) => {
                const isSaved = wishlist.includes(item.name);
                return (
                  <div key={item.slug} className="relative group/wish">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleWishlist(item.name);
                      }}
                      aria-label={isSaved ? `Remove ${item.name} from wishlist` : `Add ${item.name} to wishlist`}
                      className={`absolute top-3 right-3 z-20 w-9 h-9 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                        isSaved
                          ? 'bg-[#292721] border-[#292721] text-white'
                          : 'bg-white/90 border-black/10 text-[#292721] hover:bg-[#292721] hover:text-white'
                      }`}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.4-9.5 9-9.5 9z" />
                      </svg>
                    </button>
                    <ProductCard
                      slug={item.slug}
                      name={item.name}
                      sub={item.sub}
                      tagline={item.tagline}
                      image={item.image}
                      hoverImage={item.hoverImage}
                    />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-20 text-center flex flex-col items-center justify-center">
              <p className="font-body text-base text-neutral-600 mb-2 font-normal">
                No fragrances found matching your current filter selections.
              </p>
              <p className="font-body text-xs text-neutral-400 mb-6">
                Try clearing active filters to view the full French Haute Parfumerie collection.
              </p>
              <button
                onClick={handleClearAll}
                className="px-8 py-3.5 bg-[#111111] text-white font-display text-xs tracking-widest uppercase hover:bg-[#2b2b2b] transition-colors rounded-[2px] cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
