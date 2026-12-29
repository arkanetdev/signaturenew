import './finder.css';
import Link from 'next/link';
import { StoneFinder } from '@/components/StoneFinder';


export default function FinderPage(){
  return <div className="finder-page">
    <h2 className="panel-title">Scent finder</h2>
    <StoneFinder />
    <nav aria-label="Explore by scent note" className="notes-bar">
      <span>Explore by note</span>
      {['Amber','Rose','Sandalwood','Bergamot','Musk','Saffron'].map(note=>
        <Link key={note} href={'/collection?search='+note+'#catalog'}>{note}</Link>)}
      <Link href="/collection">All fragrances →</Link>
    </nav>
  </div>
}
