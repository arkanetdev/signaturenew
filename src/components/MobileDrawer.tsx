'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Campaign,
  Fragrances,
  maisonLinks,
  shopAll,
  useMenuGroups,
} from './MegaMenu';

export function MobileDrawer({ close }: { close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { groups, scents } = useMenuGroups();
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="nav-drawer"
      aria-label="Navigation"
      onCancel={close}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div>
        <div className="nav-drawer-head">
          <button aria-label="Close menu" onClick={close}>
            ×
          </button>
          <Link href="/" onClick={close}>
            <Image
              src="/images/signature-logo-horizontal.webp"
              width={136}
              height={42}
              alt="Signature by Sillage d’Orient"
            />
          </Link>
        </div>
        <nav aria-label="Mobile navigation">
          <Link href={shopAll} onClick={close}>
            Shop all fragrances
          </Link>
          <Link href="/showcase" onClick={close}>Fragrance showcase</Link>
          <details>
            <summary>Collections</summary>
            {groups.map((group) => (
              <Fragrances key={group.id} group={group} close={close} />
            ))}
          </details>
          <details>
            <summary>By scent family</summary>
            {scents.map((group) => (
              <Link
                key={group.id}
                onClick={close}
                href={'/collection?tab=' + group.id + '#catalog'}
              >
                {group.title}
              </Link>
            ))}
          </details>
          <details>
            <summary>The Maison</summary>
            {maisonLinks.map(([url, title]) => (
              <Link key={url} href={url} onClick={close}>
                {title}
              </Link>
            ))}
          </details>
          <Link href="/blog" onClick={close}>
            Journal
          </Link>
          <Link href="/careers" onClick={close}>
            Careers
          </Link>
          <Link href="/contact" onClick={close}>
            Client Concierge
          </Link>
          <a href="#scent-finder" onClick={close}>
            Scent Finder
          </a>
        </nav>
        <Campaign close={close} />
      </div>
    </dialog>
  );
}
