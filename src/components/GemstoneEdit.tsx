'use client';
import Link from 'next/link';
import { useState } from 'react';
import type { Product } from '@/data/products';

export function GemstoneEdit({gems,campaign=false}:{gems:Product[];campaign?:boolean}){
 const [stone,setStone]=useState(campaign?'jade':'onyx');
 const gem=gems.find(p=>p.slug===stone)??gems[0];
 if(!gem)return null;
 return (<section id="gemstone-edit" aria-label="From stone to scent">
            <Link className="gem-scene" href={'/collection/' + gem.slug} data-stone={campaign ? gem.slug : 'bottle'}>
              <img key={gem.slug} loading="lazy" alt={gem.name}
                src={campaign && gem.slug === 'jade' ? '/assets/jade-sunset.png' : gem.image} />
            </Link>
            <div className="gem-panel">
              <div aria-live="polite">
                <small>From stone to scent</small>
                <h2>{gem.slug}</h2>
                <p>{campaign && gem.slug === 'jade' ? 'Bergamot, Bourbon vanilla and white musk' :
                  [gem.notes?.top?.[0], gem.notes?.heart?.[0], gem.notes?.base?.[0]].filter(Boolean).join(' · ') || gem.tagline}</p>
                <Link href={'/collection/' + gem.slug}>Discover {gem.slug}</Link>
              </div>
              <div className="gem-choices" role="group" aria-label="Choose a gemstone fragrance">
                {gems.map(item => <button key={item.slug} aria-pressed={gem.slug === item.slug}
                  onClick={() => setStone(item.slug)}>{item.slug}</button>)}
              </div>
            </div>
          </section>);
}
