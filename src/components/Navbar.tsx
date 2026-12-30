'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { MegaMenu, shopAll, type MenuName } from './MegaMenu';
import { MobileDrawer } from './MobileDrawer';
import { SearchModal } from './SearchModal';
import { Heart } from './Favorites';
import './navigation.css';

export function Navbar() {
  const path = usePathname();
  const [panel, setPanel] = useState<MenuName | 'mobile' | 'search' | null>(
    null,
  );
  const [compact, setCompact] = useState(false);
  const timeout = useRef<number | undefined>(undefined);
  const header = useRef<HTMLElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const hovering = useRef(false);
  const cancel = useCallback(() => window.clearTimeout(timeout.current), []);
  const close = useCallback(() => {
    cancel();
    setPanel(null);
    hovering.current = false;
  }, [cancel]);
  const dismiss = useCallback(() => {
    close();
    opener.current?.focus({ preventScroll: true });
  }, [close]);
  const expanded = panel === 'collections' || panel === 'maison';
  useEffect(() => {
    close();
  }, [path, close]);
  useEffect(() => {
    const scroll = () => setCompact(window.scrollY > 32);
    const outside = (event: PointerEvent) => {
      if (expanded && !header.current?.contains(event.target as Node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && expanded) dismiss();
    };
    const media = window.matchMedia('(min-width: 1024px)');
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    media.addEventListener('change', close);
    return () => {
      cancel();
      window.removeEventListener('scroll', scroll);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
      media.removeEventListener('change', close);
    };
  }, [close, cancel, dismiss, expanded]);
  function leave() {
    cancel();
    if (hovering.current)
      timeout.current = window.setTimeout(() => {
        if (!header.current?.querySelector('.nav-mega:focus-within')) close();
      }, 170);
  }
  function disclosure(name: MenuName, label: string) {
    const open = panel === name;
    return (
      <div
        className="nav-disclosure"
        onPointerEnter={cancel}
        onPointerLeave={leave}
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls={open ? 'nav-' + name : undefined}
          onPointerEnter={(event) => {
            if (event.pointerType !== 'mouse' || open) return;
            const button = event.currentTarget;
            cancel();
            timeout.current = window.setTimeout(() => {
              opener.current = button;
              hovering.current = true;
              setPanel(name);
            }, 120);
          }}
          onClick={(event) => {
            const toggle = open && !hovering.current;
            cancel();
            opener.current = event.currentTarget;
            hovering.current = false;
            setPanel(toggle ? null : name);
          }}
          onKeyDown={(event) => {
            if (event.key !== 'ArrowDown') return;
            event.preventDefault();
            cancel();
            opener.current = event.currentTarget;
            hovering.current = false;
            setPanel(name);
            requestAnimationFrame(() =>
              document
                .querySelector<HTMLElement>(
                  '#nav-' + name + ' button, #nav-' + name + ' a',
                )
                ?.focus(),
            );
          }}
        >
          {label}
          <svg viewBox="0 0 12 7" aria-hidden="true">
            <path d="M1 1l5 5 5-5" />
          </svg>
        </button>
        {open && <MegaMenu name={name} close={dismiss} />}
      </div>
    );
  }
  return (
    <>
      {expanded && <div className="nav-shade" aria-hidden="true" />}
      <header
        ref={header}
        className={'signature-nav' + (compact ? ' compact' : '')}
        onBlur={(event) => {
          if (
            expanded &&
            event.relatedTarget &&
            !event.currentTarget.contains(event.relatedTarget)
          )
            close();
        }}
      >
        <div className="nav-main">
          <button
            className="nav-hamburger"
            aria-label="Open Navigation Menu"
            aria-haspopup="dialog"
            onClick={(e) => {
              opener.current = e.currentTarget;
              setPanel('mobile');
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M1 8h22M1 16h22" />
            </svg>
          </button>
          <nav className="nav-left" aria-label="Fragrances">
            <Link href="/collection" onClick={close}>
              Perfumes
            </Link>
            <Link href="/collection?tab=home-fragrance" onClick={close}>
              Home Fragrance
            </Link>
            <Link href="/collection?tab=discovery-set" onClick={close}>
              Discovery Set
            </Link>
          </nav>
          <Link href="/" className="nav-logo" onClick={close}>
            <Image
              src="/images/signature-logo-horizontal.webp"
              width={320}
              height={98}
              alt="Signature by Sillage d’Orient"
              priority
            />
          </Link>
          <nav className="nav-right" aria-label="Maison and services">
            <Link className="nav-text" href="/about" onClick={close}>
              Our Story
            </Link>
            <Link className="nav-text" href="/contact" onClick={close}>
              Contact
            </Link>
            <button
              aria-label="Search"
              className="nav-icon"
              onClick={(event) => {
                close();
                opener.current = event.currentTarget;
                setPanel('search');
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="8" />
                <path d="m16 16 6 6" />
              </svg>
            </button>
            <a
              className="nav-icon"
              aria-label="Favorites"
              href="#favorites"
              onClick={close}
            >
              <Heart />
            </a>
            <button
              className="nav-icon"
              aria-label="Open Menu"
              aria-haspopup="dialog"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setPanel('mobile');
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </nav>
        </div>
      </header>
      {panel === 'mobile' && <MobileDrawer close={dismiss} />}
      <SearchModal isOpen={panel === 'search'} onClose={dismiss} />
    </>
  );
}
