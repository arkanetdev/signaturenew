'use client';
import Link from 'next/link';

export function HouseFooter() {
  return (
    <div className="sig-home">
      <footer className="sig-unified-footer">
        <div className="sig-footer-main">
          <div className="sig-footer-brand">
            <img src="/assets/signature-logo-new-black.png" alt="Signature Sillage d’Orient" />
            <p className="sig-footer-lead">
              French haute parfumerie inspired by sacred gemstones, light, and enduring sillage.
            </p>
            <span className="sig-footer-news-label">Join the House</span>
            <form
              className="sig-footer-news-form"
              onSubmit={async (e) => {
                e.preventDefault();
                const input = e.currentTarget.querySelector('input') as HTMLInputElement;
                if (!input.value.trim()) return;
                const response = await fetch('/api/inbox', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ subject: 'Newsletter signup', email: input.value }),
                });
                if (!response.ok) return alert('Please try again or contact the concierge.');
                input.value = '';
                alert('Thank you for subscribing.');
              }}
            >
              <input type="email" required placeholder="Your email address" aria-label="Email address" />
              <button type="submit">Subscribe →</button>
            </form>
          </div>

          <div className="sig-footer-cols">
            <div>
              <small>Explore</small>
              <Link href="/collection">All collections</Link>
              <Link href="/collection?tab=fresh-citrus">Fresh &amp; Citrus</Link>
              <Link href="/collection?tab=floral-rose">Floral &amp; Rose</Link>
              <Link href="/collection?tab=oriental-oud">Oriental &amp; Oud</Link>
            </div>
            <div>
              <small>Client services</small>
              <a href="mailto:concierge@sillagedorient.com">Email the concierge ↗</a>
              <Link href="/boutiques">Elixir boutiques</Link>
              <Link href="/contact">Contact us</Link>
            </div>
            <div>
              <small>Maison</small>
              <Link href="/about">About Us</Link>
              <Link href="/blog">Journal</Link>
              <Link href="/careers">Careers</Link>
            </div>
          </div>
        </div>

        <div className="sig-footer-bar">
          <span>© 2026 Sillage d’Orient. All rights reserved.</span>
          <span>
            Designed by{' '}
            <a href="https://arkanet.com" target="_blank" rel="noopener noreferrer">
              Arkanet Technologies LLC
            </a>
          </span>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
