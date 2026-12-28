'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export function MegaMenu({ isOpen, onClose, onMouseEnter, onMouseLeave }: MegaMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave || onClose}
      className="absolute top-full left-0 right-0 w-full bg-[#ffffff] text-[#000000] border-b border-black/10 shadow-2xl z-40 animate-fade-in"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-12 py-10 md:py-12">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Column 1: Sacred Gemstones */}
          <div className="col-span-4 lg:col-span-3 flex flex-col items-start">
            <h4 className="font-display text-[11px] tracking-[0.24em] uppercase font-medium text-[#000000] mb-5">
              Gemstone Collection
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  href="/collection/sapphire"
                  onClick={onClose}
                  className="font-body text-xs sm:text-[13px] text-neutral-700 hover:text-black transition-colors font-light"
                >
                  Sapphire
                </Link>
              </li>
              <li>
                <Link
                  href="/collection/jade"
                  onClick={onClose}
                  className="font-body text-xs sm:text-[13px] text-neutral-700 hover:text-black transition-colors font-light"
                >
                  Jade
                </Link>
              </li>
              <li>
                <Link
                  href="/collection/ambre"
                  onClick={onClose}
                  className="font-body text-xs sm:text-[13px] text-neutral-700 hover:text-black transition-colors font-light"
                >
                  Ambre
                </Link>
              </li>
              <li>
                <Link
                  href="/collection/diamond"
                  onClick={onClose}
                  className="font-body text-xs sm:text-[13px] text-neutral-700 hover:text-black transition-colors font-light"
                >
                  Diamond
                </Link>
              </li>
              <li>
                <Link
                  href="/collection/onyx"
                  onClick={onClose}
                  className="font-body text-xs sm:text-[13px] text-neutral-700 hover:text-black transition-colors font-light"
                >
                  Onyx
                </Link>
              </li>
              <li>
                <Link
                  href="/collection/opal"
                  onClick={onClose}
                  className="font-body text-xs sm:text-[13px] text-neutral-700 hover:text-black transition-colors font-light"
                >
                  Opal
                </Link>
              </li>
            </ul>
            <Link
              href="/collection?tab=gemstones#catalog"
              onClick={onClose}
              className="mt-6 font-display text-[10.5px] tracking-[0.22em] text-[#000000] uppercase font-medium underline underline-offset-4 hover:opacity-60 transition-opacity"
            >
              Explore Gemstones &rarr;
            </Link>
          </div>

          {/* Column 2: The Power of Scent */}
          <div className="col-span-4 lg:col-span-3 flex flex-col items-start">
            <h4 className="font-display text-[11px] tracking-[0.24em] uppercase font-medium text-[#000000] mb-5">
              The Power of Scent
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  href="/collection/rose"
                  onClick={onClose}
                  className="font-body text-xs sm:text-[13px] text-neutral-700 hover:text-black transition-colors font-light"
                >
                  Rose
                </Link>
              </li>
              <li>
                <Link
                  href="/collection/oud"
                  onClick={onClose}
                  className="font-body text-xs sm:text-[13px] text-neutral-700 hover:text-black transition-colors font-light"
                >
                  Oud
                </Link>
              </li>
              <li>
                <Link
                  href="/collection/musk"
                  onClick={onClose}
                  className="font-body text-xs sm:text-[13px] text-neutral-700 hover:text-black transition-colors font-light"
                >
                  Musk
                </Link>
              </li>
              <li>
                <Link
                  href="/collection/santal"
                  onClick={onClose}
                  className="font-body text-xs sm:text-[13px] text-neutral-700 hover:text-black transition-colors font-light"
                >
                  Santal
                </Link>
              </li>
              <li>
                <Link
                  href="/collection/charm"
                  onClick={onClose}
                  className="font-body text-xs sm:text-[13px] text-neutral-700 hover:text-black transition-colors font-light"
                >
                  Charm
                </Link>
              </li>
              <li>
                <Link
                  href="/collection/muse"
                  onClick={onClose}
                  className="font-body text-xs sm:text-[13px] text-neutral-700 hover:text-black transition-colors font-light"
                >
                  Muse
                </Link>
              </li>
            </ul>
            <Link
              href="/collection?tab=power-of-scent#catalog"
              onClick={onClose}
              className="mt-6 font-display text-[10.5px] tracking-[0.22em] text-[#000000] uppercase font-medium underline underline-offset-4 hover:opacity-60 transition-opacity"
            >
              Explore Power of Scent &rarr;
            </Link>
          </div>

          {/* Column 3: Femme & Homme */}
          <div className="col-span-4 lg:col-span-2 flex flex-col items-start">
            <h4 className="font-display text-[11px] tracking-[0.24em] uppercase font-medium text-[#000000] mb-5">
              Femme &amp; Homme
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { slug: 'femme-ivory', label: 'Femme Ivory' },
                { slug: 'femme-blush', label: 'Femme Blush' },
                { slug: 'homme-silver', label: 'Homme Silver' },
                { slug: 'homme-noir', label: 'Homme Noir' },
                { slug: 'homme-limited-edition', label: 'Homme Limited Edition' },
                { slug: 'signature-rouge', label: 'Rouge' },
              ].map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/collection/${item.slug}`}
                    onClick={onClose}
                    className="font-body text-xs sm:text-[13px] text-neutral-700 hover:text-black transition-colors font-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Featured Editorial Visual Card */}
          <div className="col-span-12 lg:col-span-4 flex flex-col items-center text-center pl-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-black/10 pt-6 lg:pt-0">
            <Link
              href="/collection"
              onClick={onClose}
              className="group w-full flex flex-col items-center"
            >
              <div className="relative w-full aspect-[16/10] bg-[#f9f9f9] rounded-[2px] overflow-hidden mb-4">
                <Image
                  src="/Signature/signature-trio-colored-rays.webp"
                  alt="Signature Sillage d'Orient gemstone fragrances"
                  fill
                  sizes="35vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <h4 className="font-display text-sm sm:text-base tracking-[0.2em] uppercase font-medium text-[#000000] mb-1.5 group-hover:text-neutral-600 transition-colors">
                The Sacred Gemstones
              </h4>

              <p className="font-body text-xs text-[#666666] max-w-xs leading-relaxed mb-4 font-light">
                &ldquo;To wear it, is to wield its power.&rdquo; Sacred gemstone identity crafted with rare French essences.
              </p>

              <span className="font-display text-[11px] tracking-[0.24em] uppercase font-medium text-[#000000] underline underline-offset-4 group-hover:opacity-60 transition-opacity">
                Discover the Collection &rarr;
              </span>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
