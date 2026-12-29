'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';

const panels = {
  'scent-finder': dynamic(() => import('./scent-finder')),
  favorites: dynamic(() => import('./favorites')),
  privacy: dynamic(() => import('./privacy')),
  terms: dynamic(() => import('./terms')),
};
type PanelName = keyof typeof panels;

export function StorePanels() {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [panel, setPanel] = useState<PanelName | null>(null);

  useEffect(() => {
    const sync = () => {
      const key = location.hash.slice(1);
      setPanel(Object.prototype.hasOwnProperty.call(panels, key) ? key as PanelName : null);
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, [pathname]);

  useEffect(() => {
    const element = dialog.current;
    if (!element || !panel) return;
    element.showModal();
    element.scrollTop = 0;
    return () => element.close();
  }, [panel]);

  if (!panel) return null;
  const Content = panels[panel];
  function dismiss() {
    if (location.hash === '#'+panel) history.replaceState(history.state, '', location.pathname+location.search);
    setPanel(null);
  }
  return <dialog ref={dialog} className="store-panel" aria-label={panel.replace('-', ' ')}
    onCancel={dismiss} onClick={event=>{
      if(event.target===event.currentTarget) dismiss();
    }}>
    <div>
      <div className="sticky top-0 z-10 flex justify-end bg-white">
        <button className="h-12 w-12 text-3xl" aria-label="Close" onClick={dismiss}>×</button>
      </div>
      <Content/>
    </div>
  </dialog>;
}
