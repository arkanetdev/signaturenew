import './finder.css';
import Link from 'next/link';
import { StoneFinder } from '@/components/StoneFinder';
import { constructMetadata } from '@/lib/seo';

export const metadata = constructMetadata({
  title: 'Scent Finder | Signature by Sillage d’Orient',
  description: 'Answer three questions to discover your gemstone fragrance or explore perfumes by note.',
  canonical: 'https://www.sillagedorient.com/scent-finder',
});

export default function FinderPage(){
  return <div className="finder-page">
    <h1>Scent finder</h1>
    <StoneFinder />
    <nav aria-label="Explore by scent note" className="notes-bar">
      <span>Explore by note</span>
      {['Amber','Rose','Sandalwood','Bergamot','Musk','Saffron'].map(note=>
        <Link key={note} href={'/collection?search='+note+'#catalog'}>{note}</Link>)}
      <Link href="/collection">All fragrances →</Link>
    </nav>
  </div>
}
