'use client';

import React, { useEffect, useRef } from 'react';

/**
 * A muted background film that starts when it scrolls into view and stops when
 * it leaves. Browsers defer autoplay for video that loads far below the fold,
 * so leaving it to the autoplay attribute alone means it can sit on the first
 * frame until the visitor interacts. Waiting for visibility also avoids pulling
 * the file down for someone who never scrolls that far.
 */
export function AutoPlayVideo({
  src,
  poster,
  className = '',
  label,
}: {
  src: string;
  poster?: string;
  className?: string;
  label?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Set on the element itself: React does not always carry this through,
    // and an unmuted video is refused autoplay outright.
    el.muted = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {
            /* a refused play is not worth surfacing; the poster still shows */
          });
        } else {
          el.pause();
        }
      },
      // a tall film is only ever fractionally visible as it enters, so keep
      // the threshold low and start it slightly before it reaches the fold
      { threshold: 0.01, rootMargin: '200px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      className={className}
    />
  );
}
