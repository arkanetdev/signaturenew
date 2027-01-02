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
              <input id="footer-newsletter-email" name="email" type="email" required placeholder="Your email address" aria-label="Email address" />
              <button type="submit">Subscribe →</button>
            </form>

            <div className="sig-footer-social" aria-label="Social media">
              <a href="https://www.instagram.com/sillagedorient/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.2C6.59 2.2 2.2 6.59 2.2 12c0 4.89 3.58 8.94 8.27 9.68v-6.85H7.98V12h2.49V9.84c0-2.46 1.46-3.82 3.7-3.82 1.07 0 2.2.19 2.2.19v2.42h-1.24c-1.22 0-1.6.76-1.6 1.54V12h2.72l-.43 2.83h-2.29v6.85c4.69-.74 8.27-4.79 8.27-9.68 0-5.41-4.39-9.8-9.8-9.8z" />
                </svg>
              </a>
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15V9l5.2 3L10 15z" />
                </svg>
              </a>
              <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
            </div>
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
