'use client';
import Link from 'next/link';
import {useState,useRef} from 'react';

const slides = [
  {image:'contact',title:'Aura',label:'The Power of Scent',text:'Peach and passionfruit meet lily of the valley, with a soft trail of vanilla and musk.',href:'/collection/aura',action:'Discover Aura'},
  {image:'home-3', title:'Ambre', label:'Gemstone Collection', text:'Golden amber and saffron, softened by the warmth of sandalwood.', href:'/collection/ambre', action:'Discover Ambre'},
  {image:'home-2', title:'Santal', label:'Power of Scent', text:'Creamy sandalwood, a hint of cardamom and the soft texture of leather.', href:'/collection/santal', action:'Discover Santal'},
  {image:'home-1', title:'Signature', label:'Sillage d’Orient', text:'To bottle each Sillage d’Orient fragrance is to capture the mystery of scent within.', href:'/about', action:'Our Story'}
];
export function SignatureHero(){
  const [index,setIndex]=useState(0);
  const start=useRef([0,0]);
  const move=(step:number)=>setIndex(i=>(i+step+slides.length)%slides.length);
  const slide=slides[index];
  return <section className="campaign" aria-label="Featured fragrances" data-slide={index}
    onTouchStart={e=>start.current=[e.touches[0].clientX,e.touches[0].clientY]}
    onTouchEnd={e=>{
      const dx=start.current[0]-e.changedTouches[0].clientX;
      if(Math.abs(dx)>Math.max(60,Math.abs(start.current[1]-e.changedTouches[0].clientY))) move(dx>0?1:-1);
    }}>
    {slides.map((s,i)=><img key={s.image} className={'scene '+(i===index?'current':'')} alt="" src={'/hero-'+s.image+'.webp'} fetchPriority={i===0?'high':'low'}/>)}
    <div className="copy" aria-live="polite">
      <div className="label">{slide.label}</div>
      <h1>{slide.title}</h1><p>{slide.text}</p>
      <Link className="cta" href={slide.href}>{slide.action}</Link>
    </div>
    <div className="controls">
      <button id="prev" aria-label="Previous slide" onClick={()=>move(-1)}/>
      <button id="next" aria-label="Next slide" onClick={()=>move(1)}/>
      <div className="progress"><b>0{index+1}</b><span style={{'--offset':index*100+'%'} as React.CSSProperties}/>04</div>
    </div>
    <Link className="scroll" href="#editions">Explore collections ↓</Link>
  </section>
}
