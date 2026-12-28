'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { PRODUCTS, Product, SLUG_ALIASES } from '@/data/products';
import { getStoredProducts, syncProductsWithServer } from '@/lib/productStorage';

const TRENDING_KEYWORDS = [
  'Jade',
  'Diamond',
  'Ambre',
  'Onyx',
  'Sapphire',
  'Opal',
  'Rose',
  'Oud',
  'Santal',
  'Charm',
  'Femme',
  'Homme',
];

const STOP_WORDS = new Set(['and', '&', 'the', 'in', 'of', 'de', 'pour', 'a', 'an', 'with', 'for', 'collection']);

const sanitize = (str: string) =>
  str
    .toLowerCase()
    .replace(/[&/\\#,+()$~%.'":*?<>{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const getProductSearchCorpus = (p: Product) => {
  const category = (p.category || '').toLowerCase();
  const isSet = p.slug.endsWith('-set') || (p.name || '').toLowerCase().includes('set');
  const setKeywords = isSet ? 'gift set luxury set coffret ritual hair mist' : 'duo coffret travel spray funnel';
  const alias = SLUG_ALIASES[p.slug] || '';
  return sanitize(
    `${p.name || ''} ${p.slug || ''} ${alias} ${category} ${setKeywords} ${p.tagline || ''} ${p.subline || ''} ${p.story || ''} ${p.personality || ''} ${p.gemstoneHistory || ''} ${(p.allNotes || []).join(' ')} ${(p.notes?.top || []).join(' ')} ${(p.notes?.heart || []).join(' ')} ${(p.notes?.base || []).join(' ')} ${p.size || ''}`
  );
};

export interface SuggestionItem {
  id: string;
  type: 'product' | 'note' | 'trending';
  label: string;
  slug?: string;
  queryTerm: string;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [liveProducts, setLiveProducts] = useState<Product[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = getStoredProducts().filter((p) => (p.status || 'Active') === 'Active');
      if (stored.length > 0) return stored;
    }
    return PRODUCTS;
  });
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const sync = () => {
      const stored = getStoredProducts().filter((p) => (p.status || 'Active') === 'Active');
      setLiveProducts(stored);
    };
    sync();
    window.addEventListener('sillage_products_updated', sync);
    return () => window.removeEventListener('sillage_products_updated', sync);
  }, []);

  useEffect(() => {
    if (isOpen) {
      // Immediately refresh live products from storage & server when modal opens
      const stored = getStoredProducts().filter((p) => (p.status || 'Active') === 'Active');
      if (stored.length > 0) {
        setLiveProducts(stored);
      }
      syncProductsWithServer()
        .then((latest) => {
          if (latest && latest.length > 0) {
            setLiveProducts(latest.filter((p) => (p.status || 'Active') === 'Active'));
          }
        })
        .catch(() => {});

      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const cleanQuery = sanitize(query);
  const queryWords = cleanQuery.split(' ').filter((w) => w.length > 0 && !STOP_WORDS.has(w));

  const filteredProducts = cleanQuery
    ? liveProducts.filter((item) => {
        const corpus = getProductSearchCorpus(item);
        // 1. Direct substring match in corpus
        if (corpus.includes(cleanQuery)) return true;
        // 2. All query words must match in product corpus
        if (queryWords.length > 0 && queryWords.every((word) => corpus.includes(word))) return true;
        // 3. Match name or slug directly
        const nameLower = (item.name || '').toLowerCase();
        const slugLower = item.slug.toLowerCase();
        if (nameLower.includes(cleanQuery) || slugLower.includes(cleanQuery)) return true;
        return false;
      })
    : liveProducts.slice(0, 6);

  // Dynamic Suggestion list: dynamically generated 100% from authentic live products & notes
  const dynamicSuggestions = useMemo<SuggestionItem[]>(() => {
    if (!cleanQuery) {
      return TRENDING_KEYWORDS.map((k) => ({
        id: `trending-${k}`,
        type: 'trending',
        label: k,
        queryTerm: k,
      }));
    }

    const suggestions: SuggestionItem[] = [];
    const seen = new Set<string>();

    // 1. Live matching products (exact authentic items from catalog)
    liveProducts.forEach((p) => {
      const corpus = getProductSearchCorpus(p);
      const nameLower = (p.name || '').toLowerCase();
      const slugLower = p.slug.toLowerCase();

      const matches =
        nameLower.includes(cleanQuery) ||
        slugLower.includes(cleanQuery) ||
        corpus.includes(cleanQuery) ||
        (queryWords.length > 0 && queryWords.every((w) => corpus.includes(w)));

      if (matches) {
        if (!seen.has(p.slug)) {
          seen.add(p.slug);
          suggestions.push({
            id: `prod-${p.slug}`,
            type: 'product',
            label: p.name,
            slug: p.slug,
            queryTerm: p.name,
          });
        }
      }
    });

    // 2. Matching Olfactory Notes from live products (if fewer than 8 product results)
    if (suggestions.length < 8) {
      liveProducts.forEach((p) => {
        const allNotesList = [
          ...(p.notes?.top || []),
          ...(p.notes?.heart || []),
          ...(p.notes?.base || []),
          ...(p.allNotes || []),
        ];
        allNotesList.forEach((note) => {
          if (!note) return;
          const noteTrimmed = note.trim();
          const noteLower = noteTrimmed.toLowerCase();
          if (
            noteLower.includes(cleanQuery) &&
            noteLower !== cleanQuery &&
            !seen.has(`note-${noteLower}`)
          ) {
            seen.add(`note-${noteLower}`);
            suggestions.push({
              id: `note-${noteLower}`,
              type: 'note',
              label: noteTrimmed,
              queryTerm: noteTrimmed,
            });
          }
        });
      });
    }

    return suggestions.slice(0, 8);
  }, [cleanQuery, queryWords, liveProducts]);

  const displaySuggestions = dynamicSuggestions;

  if (!isOpen) return null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/collection?search=${encodeURIComponent(query.trim())}`);
      onClose();
    }
  };

  const handleSuggestionClick = (suggestion: SuggestionItem) => {
    if (suggestion.type === 'product' && suggestion.slug) {
      router.push(`/collection/${suggestion.slug}`);
      onClose();
    } else {
      setQuery(suggestion.queryTerm);
      inputRef.current?.focus();
    }
  };

  // Helper to highlight matching text in suggestions
  const renderHighlightedText = (text: string, highlight: string) => {
    if (!highlight.trim()) return text;
    const regex = new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <span key={i} className="font-semibold text-black underline underline-offset-2">
          {part}
        </span>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col justify-start">
      {/* Dimmed Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 animate-fade-in"
        aria-hidden="true"
      />

      {/* Main Search Panel (Amouage-Style Luxury Drawer) */}
      <div className="relative w-full bg-[#ffffff] text-[#000000] shadow-2xl border-b border-black/10 z-10 max-h-[90vh] overflow-y-auto no-scrollbar animate-slide-down">
        
        {/* Top Search Input Row */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14 pt-6 sm:pt-8 pb-5 border-b border-black/10">
          <form onSubmit={handleSearchSubmit} className="flex items-center justify-between gap-4">
            
            {/* Search Icon & Text Input */}
            <div className="flex items-center gap-3.5 sm:gap-4 flex-1">
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#000000] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search fragrances, gemstones, notes..."
                className="w-full bg-transparent text-base sm:text-xl md:text-2xl font-light tracking-wide text-[#000000] placeholder:text-neutral-400 focus:outline-none"
              />
            </div>

            {/* Clear Query / Close Modal Button */}
            <div className="flex items-center gap-3 shrink-0">
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs uppercase tracking-wider text-neutral-400 hover:text-black transition-colors px-2 py-1 cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="p-1.5 sm:p-2 text-[#000000] hover:text-neutral-500 transition-colors cursor-pointer"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

          </form>
        </div>

        {/* Content Body: Trending List + Top Products / Live Results */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14 py-8 sm:py-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            
            {/* Left Column: Trending Keywords or Live Dynamic Suggestions */}
            <div className="md:col-span-3 md:border-r md:border-black/10 md:pr-8">
              <h3 className="font-display text-xs sm:text-sm tracking-[0.22em] uppercase font-medium text-[#000000] mb-5 sm:mb-6">
                {query.trim() ? 'Suggestions' : 'Trending'}
              </h3>
              <ul className="flex flex-wrap md:flex-col gap-2 sm:gap-2.5">
                {displaySuggestions.length > 0 ? (
                  displaySuggestions.map((suggestion) => (
                    <li key={suggestion.id} className="w-full">
                      {suggestion.type === 'product' && suggestion.slug ? (
                        <Link
                          href={`/collection/${suggestion.slug}`}
                          onClick={onClose}
                          className="font-body text-xs sm:text-[13px] tracking-wide text-left transition-colors cursor-pointer flex items-start gap-2 group text-neutral-700 hover:text-[#000000] py-1"
                        >
                          <svg className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black transition-colors shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                          <span className="line-clamp-1">{renderHighlightedText(suggestion.label, query)}</span>
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSuggestionClick(suggestion)}
                          className={`font-body text-xs sm:text-[13px] tracking-wide text-left transition-colors cursor-pointer flex items-start gap-2 group py-1 ${
                            query.toLowerCase() === suggestion.queryTerm.toLowerCase()
                              ? 'text-[#000000] font-medium'
                              : 'text-neutral-700 hover:text-[#000000]'
                          }`}
                        >
                          <svg className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black transition-colors shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                          <span className="line-clamp-1">{renderHighlightedText(suggestion.label, query)}</span>
                        </button>
                      )}
                    </li>
                  ))
                ) : (
                  <li className="font-body text-xs text-neutral-400">
                    No suggestions
                  </li>
                )}
              </ul>
            </div>

            {/* Right Column: Top Products or Search Results */}
            <div className="md:col-span-9">
              <div className="flex items-center justify-between mb-5 sm:mb-6">
                <h3 className="font-display text-xs sm:text-sm tracking-[0.22em] uppercase font-medium text-[#000000]">
                  {query.trim() ? `Search Results (${filteredProducts.length})` : 'Top Products'}
                </h3>
                {query.trim() && (
                  <Link
                    href={`/collection?search=${encodeURIComponent(query.trim())}`}
                    onClick={onClose}
                    className="font-display text-[11px] tracking-[0.2em] text-[#000000] hover:underline uppercase font-medium"
                  >
                    View All in Catalog &rarr;
                  </Link>
                )}
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                  {filteredProducts.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/collection/${item.slug}`}
                      onClick={onClose}
                      className="group flex flex-col select-none"
                    >
                      {/* OG Product UI Container (Soft Luxury Surface) */}
                      <div className="relative w-full aspect-square bg-[#fafafa] rounded-[2px] p-4 sm:p-6 overflow-hidden flex items-center justify-center border border-black/5 group-hover:border-black/20 transition-all">
                        <div className="w-full h-full relative flex items-center justify-center">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="(max-width: 640px) 50vw, 30vw"
                            className={`object-contain object-center transition-all duration-500 ease-out pointer-events-none ${
                              item.hoverImage ? 'group-hover:opacity-0 group-hover:scale-95' : 'group-hover:scale-105'
                            }`}
                          />
                          {item.hoverImage && (
                            <Image
                              src={item.hoverImage}
                              alt={`${item.name} packaging cover`}
                              fill
                              sizes="(max-width: 640px) 50vw, 30vw"
                              className="object-contain object-center opacity-0 scale-[1.35] group-hover:opacity-100 group-hover:scale-[1.45] transition-all duration-500 ease-out pointer-events-none"
                            />
                          )}
                        </div>
                      </div>

                      {/* Product Title & Subtitle */}
                      <div className="pt-3 text-center flex flex-col items-center">
                        <h4 className="font-display text-xs sm:text-sm tracking-[0.22em] text-[#000000] uppercase font-medium group-hover:text-neutral-600 transition-colors">
                          {item.name}
                        </h4>
                        <p className="font-body text-[9.5px] sm:text-[10.5px] tracking-[0.14em] text-neutral-500 uppercase mt-0.5 font-light line-clamp-1">
                          {item.size || item.tagline}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center flex flex-col items-center justify-center">
                  <p className="font-body text-sm text-neutral-500 mb-4">
                    No fragrances found matching &ldquo;{query}&rdquo;
                  </p>
                  <Link
                    href="/collection"
                    onClick={onClose}
                    className="px-6 py-2.5 bg-[#000000] text-white font-display text-xs tracking-widest uppercase hover:bg-neutral-800 transition-colors rounded-[2px]"
                  >
                    View All Products
                  </Link>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
