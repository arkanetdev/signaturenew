'use client';
import {useState,useEffect} from 'react';
import {getStoredProducts} from '@/lib/productStorage';
import {getProductCardItem} from '@/data/products';
import {ProductCard} from './ProductCard';

function useFavorites(){
  const [items,setItems]=useState<string[]>([]);
  useEffect(()=>{
    function load(){
      try {
        const saved=JSON.parse(localStorage.getItem('signature') || '[]');
        if(Array.isArray(saved)) setItems(saved);
      } catch {}
    }
    load();
    window.addEventListener('storage',load);
    window.addEventListener('favorites',load);
    return ()=>{
      window.removeEventListener('storage',load);
      window.removeEventListener('favorites',load);
    }
  },[]);
  return items;
}
export function Save({slug}:{slug:string}){
  const items=useFavorites();
  const active=items.includes(slug);
  function toggle(){
    try {
      localStorage.setItem('signature',JSON.stringify(active?items.filter(s=>s!==slug):[...items,slug]));
      window.dispatchEvent(new Event('favorites'));
    } catch { alert('Allow browser storage to save fragrances.'); }
  }
  return <button type="button" aria-label={'Favorite '+slug} aria-pressed={active} onClick={toggle}
    className="inline-flex items-center justify-center rounded-full w-10 h-10 bg-white/90 text-2xl hover:text-amber-800">{active?'♥':'♡'}</button>
}
export function Saved(){
  const items=useFavorites();
  const list=getStoredProducts().filter(p=>items.includes(p.slug)&&p.status!=='Inactive');
  return <section className="max-w-7xl mx-auto px-6 pt-40 pb-24 text-center">
    <h1 className="heading-section mb-10">Your favorites</h1>
    {!list.length && <p className="mb-10">Select the heart on a fragrance to save it on this device.</p>}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">{list.map(p=>
      <div key={p.slug} className="relative"><ProductCard {...getProductCardItem(p)}/><div className="absolute top-2 right-2"><Save slug={p.slug}/></div></div>)}</div>
    <a href="/collection#catalog" className="underline underline-offset-8">Explore all fragrances</a>
  </section>
}
