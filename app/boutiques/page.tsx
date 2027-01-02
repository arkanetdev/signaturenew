'use client';

import Image from 'next/image';
import { whatsapp } from '@/data/styleGuide';
import { useState, useEffect } from 'react';
import { boutiqueUrl } from '@/data/elixir';

// Location details and mall photography from https://www.elixirbeauty.com/pages/contact
const locations = [
  [
    'United Arab Emirates',
    'Abu Dhabi',
    'Marina Mall',
    'Ground floor, Ring Road, Al Kasir, Al Marina',
    'marina',
    'Elixir Artistic Perfumery',
  ],
  [
    'United Arab Emirates',
    'Abu Dhabi',
    'Dalma Mall',
    'Ground floor, Al Wazn Street, Industrial City',
    'dalma',
    'Elixir Artistic Perfumery',
  ],
  [
    'United Arab Emirates',
    'Abu Dhabi',
    'Yas Mall',
    'Ground floor, Yas Island',
    'yas',
    'Elixir Beauty',
  ],
  [
    'Oman',
    'Muscat',
    'Mall of Oman',
    'Level 3, Shop N20, Bawshar',
    'oman',
    'Home of Scent',
  ],
  [
    'Bahrain',
    'Manama',
    'City Centre Bahrain',
    'Ground floor, Shop 78, Building 2758, Road 4650, Block 346, Manama Sea Front',
    'bahrain',
    'Elixir Perfumery W.L.L',
  ],
];

export default function Boutiques() {
  const [product, setProduct] = useState('');
  useEffect(() => {
    const value = new URLSearchParams(location.search).get('product');
    if (value && /^[a-z0-9-]{1,60}$/.test(value))
      setProduct(value.replaceAll('-', ' '));
  }, []);
  const [place, setPlace] = useState('');
  const [openMap, setOpenMap] = useState('');
  const cities = ['', ...new Set(locations.map(([, city]) => city))];
  return (
    <main className="house-guide">
      <small>Signature · Elixir Beauty</small>
      <h1>Find a boutique</h1>
      <p>
        Ask Elixir to confirm stock and testers{' '}
        {product && (
          <>
            for <strong className="capitalize">Signature {product}</strong>{' '}
          </>
        )}
        before your visit.
      </p>
      <div className="boutique-tools">
        <div role="group" aria-label="Filter boutiques by city">
          {cities.map(city => (
            <button key={city} type="button" aria-pressed={place === city}
              onClick={() => { setPlace(city); setOpenMap(''); }}>
              {city || 'All locations'}
            </button>
          ))}
        </div>
        <a href="tel:+971567117700">
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
            <path d="M5 3h4l2 5-3 2a16 16 0 0 0 6 6l2-3 5 2v4c0 1.1-.9 2-2 2A17 17 0 0 1 3 5c0-1.1.9-2 2-2Z" />
          </svg>
          Call Elixir <span>+971 56 711 7700</span>
        </a>
      </div>
      <div className="house-stores">
        {locations
          .filter(([, city]) => !place || city === place)
          .map(([country, city, mall, address, photo, shop]) => {
            const destination = encodeURIComponent(
              [shop, mall, city, country].join(', '),
            );
            const expanded = openMap === mall;
            return (
              <article key={mall}>
                <div className="store-photo">
                  <Image
                    src={'/images/boutiques/mall-' + photo + '.jpg'}
                    alt=""
                    fill
                    sizes="(max-width: 700px) 100vw, 540px"
                  />
                  <small>
                    {city} · {country}
                  </small>
                  <h2>{mall}</h2>
                  <p>
                    {shop}
                    <br />
                    {address}
                  </p>
                  <div className="store-actions">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={'map-' + photo}
                      onClick={() => setOpenMap(expanded ? '' : mall)}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        aria-hidden="true"
                      >
                        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {expanded ? 'Hide map' : 'View map'}
                    </button>
                    <a
                      href={
                        'https://www.google.com/maps/dir/?api=1&destination=' +
                        destination
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Directions ↗
                    </a>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href={whatsapp(
                        'Hello Elixir, can you confirm stock and testers for Signature ' +
                          (product || 'fragrances') +
                          ' at ' +
                          mall +
                          ', ' +
                          city +
                          '?',
                      )}
                    >
                      Ask about stock ↗
                    </a>
                  </div>
                </div>
                <div id={'map-' + photo} hidden={!expanded}>
                  {expanded && (
                    <iframe
                      title={'Map of ' + mall}
                      width="100%"
                      height="270"
                      src={
                        'https://www.google.com/maps?q=' +
                        destination +
                        '&z=16&output=embed'
                      }
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  )}
                </div>
              </article>
            );
          })}
      </div>
      <a href={boutiqueUrl}>Opening hours and contact details at Elixir ↗</a>
    </main>
  );
}
