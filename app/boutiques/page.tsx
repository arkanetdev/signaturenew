'use client';

import { Consultation } from '@/components/Atelier';
import { whatsapp } from '@/data/styleGuide';
import { useState, useEffect } from 'react';
import { boutiqueUrl } from '@/data/elixir';

const locations = [
  ['United Arab Emirates', 'Abu Dhabi', 'Marina Mall', 'Ground floor, Al Marina'],
  ['United Arab Emirates', 'Abu Dhabi', 'Dalma Mall', 'Ground floor, Industrial City'],
  ['United Arab Emirates', 'Abu Dhabi', 'Yas Mall', 'Ground floor, Yas Island'],
  ['Oman', 'Muscat', 'Mall of Oman', 'Level 3, Shop N20'],
  ['Bahrain', 'Manama', 'City Centre Bahrain', 'Ground floor, Shop 78'],
];

export default function Boutiques() {
  const [product, setProduct] = useState('');
  useEffect(() => {
    const value = new URLSearchParams(location.search).get('product');
    if (value && /^[a-z0-9-]{1,60}$/.test(value)) setProduct(value.replaceAll('-', ' '));
  }, []);
  const [place, setPlace] = useState('');
  const cities = Array.from(new Set(locations.map(([country, city]) => city + ', ' + country)));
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
      <a href="tel:+971567117700">Call Elixir · +971 56 711 7700</a>
      <Consultation name={product ? 'Signature ' + product : undefined} />
      <select aria-label="City and country" value={place} onChange={(e) => setPlace(e.target.value)}>
        <option value="">All locations</option>
        {cities.map((city) => (
          <option key={city}>{city}</option>
        ))}
      </select>
      <div className="house-stores">
        {locations
          .filter(([country, city]) => !place || city + ', ' + country === place)
          .map(([country, city, mall, address]) => (
            <article key={mall}>
              <small>
                {city} · {country}
              </small>
              <h2>{mall}</h2>
              <p>{address}</p>
              <a
                className="edition-link"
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
              <a
                href={
                  'https://www.google.com/maps/search/?api=1&query=' +
                  encodeURIComponent(mall + ', ' + city + ', ' + country)
                }
              >
                Directions ↗
              </a>
            </article>
          ))}
      </div>
      <a href={boutiqueUrl}>Opening hours and contact details at Elixir ↗</a>
    </main>
  );
}
