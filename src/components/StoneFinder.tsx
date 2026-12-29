'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';

const questions = [
  { title: 'Which scent draws you in?', choices: [
    ['Bright citrus', 'jade diamond onyx'],
    ['Rose and jasmine', 'opal onyx'],
    ['Amber and spice', 'ambre diamond'],
    ['Woods and leather', 'sapphire ambre diamond']
  ]},
  { title: 'How should it feel?', choices: [
    ['Quiet and soft', 'opal jade'],
    ['Fresh and lively', 'onyx jade'],
    ['Rich and enveloping', 'ambre diamond'],
    ['Distinctive and bold', 'sapphire onyx']
  ]},
  { title: 'When will you wear it?', choices: [
    ['An everyday ritual', 'jade sapphire'],
    ['A weekend outdoors', 'onyx jade'],
    ['Dinner for two', 'opal ambre'],
    ['A special celebration', 'diamond sapphire']
  ]}
];

function score(slug: string, answers: number[]) {
  return answers.reduce((sum, answer, i) => {
    const order = questions[i].choices[answer][1].split(' ').indexOf(slug);
    return order < 0 ? sum : sum + [6,4,2][i] - order;
  }, 0);
}

export function StoneFinder(){
  const [answers,setAnswers] = useState<number[]>([]);
  const title = useRef<HTMLHeadingElement>(null);
  const step = answers.length;
  const question = questions[step];
  const [catalog,setCatalog] = useState(PRODUCTS);
  useEffect(()=>{
    const controller = new AbortController();
    fetch('/api/products',{signal:controller.signal})
      .then(r=>r.ok?r.json():null)
      .then(data=>{if(Array.isArray(data?.products)) setCatalog(data.products)})
      .catch(()=>{/* Keep the bundled catalog when offline. */});
    return ()=>controller.abort();
  },[]);
  const match = catalog.filter(p=>['jade','ambre','sapphire','opal','onyx','diamond'].includes(p.slug) && p.status !== 'Inactive')
    .sort((a,b)=>score(b.slug,answers)-score(a.slug,answers))[0];
  if(!match) return null;
  function change(next:number[]){
    setAnswers(next);
    requestAnimationFrame(()=>{
      title.current?.focus({preventScroll:true});
      if(next.length===questions.length) document.getElementById('finder')?.scrollIntoView({block:'start'});
    });
  }
  return <section id="finder" className="stone-finder" aria-label="Find your signature stone">
    <div className="finder-art">
      <img loading="lazy" src={question ? '/hero-about.webp' : match.image} alt="" className={question ? 'still-life' : 'flacon'} />
    </div>
    <div className="finder-body">
      <span className="finder-label">{question ? 'Find your signature stone · 0'+(step+1)+' / 03' : 'Your signature stone'}</span>
      <h2 tabIndex={-1} ref={title}>{question ? question.title : match.slug[0].toUpperCase()+match.slug.slice(1)}</h2>
      {question ? <div className="finder-answers">
        {question.choices.map(([label],i)=><button key={label} onClick={()=>change([...answers,i])}>{label}<span aria-hidden="true">↗</span></button>)}
      </div> : <>
        <p>{match.story.split('\n')[0]}</p>
        <p className="finder-notes">{[match.notes.top[0],match.notes.heart[0],match.notes.base[0]].filter(Boolean).join(' · ')}</p>
        <Link className="finder-link" href={'/collection/'+match.slug}>Discover {match.slug} →</Link>
      </>}
      {step>0 && <div className="finder-controls"><button onClick={()=>change(answers.slice(0,-1))}>← Back</button>
      {step>1 && <button onClick={()=>change([])}>Start again</button>}</div>}
    </div>
  </section>
}
