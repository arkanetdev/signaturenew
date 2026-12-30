'use client';

import {Consultation} from '@/components/Atelier';
import { useState } from 'react';
import { boutiqueUrl } from '@/data/elixir';

const locations = [
  ['United Arab Emirates', 'Abu Dhabi', 'Marina Mall', 'Ground floor, Al Marina'],
  ['United Arab Emirates', 'Abu Dhabi', 'Dalma Mall', 'Ground floor, Industrial City'],
  ['United Arab Emirates', 'Abu Dhabi', 'Yas Mall', 'Ground floor, Yas Island'],
  ['Oman', 'Muscat', 'Mall of Oman', 'Level 3, Shop N20'],
  ['Bahrain', 'Manama', 'City Centre Bahrain', 'Ground floor, Shop 78'],
];

export default function Boutiques() {
  const [place, setPlace] = useState('');
  const cities = Array.from(new Set(locations.map(([country, city]) => city + ', ' + country)));
  return (
    <main className="house-guide">
      <small>Signature · Elixir Beauty</small>
      <h1>Find a boutique</h1>
      <p>Contact the boutique before your visit to confirm Signature stock and testers.</p>
      <a href="tel:+971567117700">Call Elixir · +971 56 711 7700</a><Consultation/><select aria-label="City and country" value={place} onChange={(e) => setPlace(e.target.value)}>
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
