import { permanentRedirect } from 'next/navigation';

export default function StoneRedirect() {
  permanentRedirect('/collection?category=gemstone-collection');
}
