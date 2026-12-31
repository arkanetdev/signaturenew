'use client';
import { useEffect, useRef, useState } from 'react';

export function Turntable({ slug }: { slug: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const view = useRef<Awaited<ReturnType<typeof import('@/lib/flacon').flacon>> | null>(null);
  const [angle, rotate] = useState(0);
  const [status, set] = useState('Preparing the 3D study…');
  const start = useRef(0);
  useEffect(() => {
    let cancelled = false;
    const surface = canvas.current!;
    import('@/lib/flacon')
      .then((m) => m.flacon(surface, slug))
      .then((scene) => {
        if (cancelled) {
          scene.dispose();
          return;
        }
        view.current = scene;
        scene.draw(0);
        set('');
      })
      .catch(() => {
        if (!cancelled) set('3D unavailable on this device. Choose a gallery photograph instead.');
      });
    return () => {
      cancelled = true;
      view.current?.dispose();
      view.current = null;
    };
  }, [slug]);
  useEffect(() => {
    view.current?.draw((angle * Math.PI) / 180);
  }, [angle]);
  return (
    <div className="edition-turn">
      <canvas
        width={780}
        height={820}
        ref={canvas}
        aria-label="3D bottle study"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          start.current = e.clientX - angle;
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            rotate(((Math.round(e.clientX - start.current) % 360) + 360) % 360);
        }}
      />
      {status ? (
        <p role="status">{status}</p>
      ) : (
        <label>
          3D study · Drag to rotate
          <input
            aria-label="Bottle rotation"
            type="range"
            min="0"
            max="360"
            value={angle}
            onChange={(e) => rotate(+e.target.value)}
          />
        </label>
      )}
    </div>
  );
}
