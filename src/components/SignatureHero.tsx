'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const selection = [
  {name:'Muse',tone:'#346978',copy:'White flowers and heliotrope settle into soft white musk and vanilla.'},
  {name:'Ambre',tone:'#97502d',copy:'Saffron and warm spices unfold over labdanum, amber and sandalwood.'},
  {name:'Aura',tone:'#286453',copy:'Passionfruit and peach give way to lily of the valley and a soft musk finish.'},
  {name:'Rose',tone:'#8c4558',copy:'Bulgarian and Turkish roses, brightened by lemon and warmed by amber.'},
  {name:'Sapphire',tone:'#384c88',copy:'Juniper and sage open onto iris, with a lasting trace of leather and birch.'}
];
const bottle = (name:string) => '/images/products/'+name.toLowerCase()+'-duo-transparent.webp';
const path = (name:string) => '/collection/'+name.toLowerCase();

function Arrow(){
  return <svg viewBox="0 0 28 20" width="25" height="18" fill="none" stroke="currentColor" aria-hidden="true"><path d="M1 10h25m-8-8 8 8-8 8"/></svg>
}

export function SignatureHero(){
  const [index,setIndex]=useState(0);
  const [paused,setPaused]=useState(true);
  const [inView,setInView]=useState(false);
  const stage=useRef<HTMLElement>(null);
  const touch=useRef([0,0]);
  const current=selection[index];
  useEffect(()=>{
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    const update=()=>setPaused(motion.matches);
    update();
    motion.addEventListener('change',update);
    const observer=new IntersectionObserver(([entry])=>setInView(entry.intersectionRatio>.4),{threshold:.4});
    if(stage.current) observer.observe(stage.current);
    return ()=>{observer.disconnect();motion.removeEventListener('change',update)};
  },[]);
  useEffect(()=>{
    if(paused||!inView) return;
    const timer=setTimeout(()=>setIndex((index+1)%selection.length),7500);
    return ()=>clearTimeout(timer);
  },[index,paused,inView]);
  function select(next:number){
    setPaused(true);
    setIndex((next+selection.length)%selection.length);
  }
  return <>
    <section ref={stage} className="showcase" aria-label="Featured fragrances" aria-roledescription="carousel"
      onKeyDown={e=>{
        if(e.key==='ArrowRight') select(index+1);
        if(e.key==='ArrowLeft') select(index-1);
      }}
      onTouchStart={e=>touch.current=[e.touches[0].clientX,e.touches[0].clientY]}
      onTouchEnd={e=>{
        const dx=touch.current[0]-e.changedTouches[0].clientX;
        if(Math.abs(dx)>Math.max(50,Math.abs(touch.current[1]-e.changedTouches[0].clientY))) select(index+(dx>0?1:-1));
      }}>
      {selection.map((item,i)=><div key={item.name} className="aura-light" style={{background:'radial-gradient(ellipse at 51% 48%, '+item.tone+' 0%, transparent 68%)',opacity:i===index?1:0}}/>)}
      <div className="stage-caption">In the spotlight</div>
      <Link href={path(current.name)} className="stage-link" aria-label={'Explore '+current.name} onFocus={()=>setPaused(true)}>
        <h1 key={current.name} className="stage-name" style={{fontSize:'min('+ (current.name.length>6?18:current.name.length>4?24:29)+'vw, 40svh)'}}>{current.name}</h1>
        <div className="floating-flacon" key={index}>
          <img src={bottle(current.name)} alt="" fetchPriority="high" draggable={false}/>
        </div>
      </Link>
      <div className="stage-details" aria-live={paused?'polite':'off'}>
        <p key={index}>{current.copy}</p>
        <Link href={path(current.name)} onFocus={()=>setPaused(true)}>Discover {current.name} <Arrow/></Link>
      </div>
      <div className="stage-pages">
        {selection.map((item,i)=><button key={item.name} aria-label={'Show '+item.name} aria-current={i===index} onClick={()=>select(i)}><span/></button>)}
        <button aria-label={paused?'Play slideshow':'Pause slideshow'} onClick={()=>setPaused(!paused)}>
          <svg viewBox="0 0 16 16" width="13" fill="currentColor" aria-hidden="true"><path d={paused?'M4 2L14 8 4 14Z':'M3 2h3v12H3zM10 2h3v12h-3z'}/></svg>
        </button>
      </div>
      <div className="stage-controls">
        <span>0{index+1} <i>/</i> 05</span>
        <button aria-label="Previous fragrance" onClick={()=>select(index-1)}><Arrow/></button>
        <button aria-label="Next fragrance" onClick={()=>select(index+1)}><Arrow/></button>
      </div>
    </section>
    <section className="signature-shelf" aria-label="Signature fragrance selection">
      <div className="shelf-display">
        <h2>Signature</h2>
        <div className="shelf-row">
          {[3,0,1,4,2].map(i=>{
            const name=selection[i].name;
            return <Link key={name} href={path(name)} aria-label={'Discover '+name}>
              <img loading="lazy" src={bottle(name)} alt=""/><span>{name}</span>
            </Link>
          })}
        </div>
      </div>
      <div className="shelf-foot">
        <p>Five scents. Which one is yours?</p>
        <Link href="/collection#catalog">Explore all fragrances <Arrow/></Link>
      </div>
    </section>
  </>
}
