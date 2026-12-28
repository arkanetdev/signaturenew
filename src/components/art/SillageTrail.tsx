import React from 'react';

/**
 * Sillage: the trail a fragrance leaves behind.
 *
 * Drawn as ribbons that rise from a single point, open out, and dissolve
 * before they reach the top, echoing the copy beside it: scent arrives
 * unannounced, fills the senses, then fades as furtively as it came.
 * Brass line work on transparent so it sits on any of the page surfaces.
 */
export function SillageTrail({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {/* Each ribbon fades out as it rises, so the trail dissolves upward */}
        <linearGradient id="sillage-rise" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#b89243" stopOpacity="0.8" />
          <stop offset="45%" stopColor="#b89243" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#b89243" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sillage-rise-soft" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#b89243" stopOpacity="0.5" />
          <stop offset="55%" stopColor="#b89243" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#b89243" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="sillage-source" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b89243" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#b89243" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* The source: a quiet glow where the scent leaves the flacon */}
      <ellipse cx="210" cy="486" rx="132" ry="34" fill="url(#sillage-source)" />
      <ellipse cx="210" cy="486" rx="46" ry="9" stroke="#b89243" strokeOpacity="0.4" />

      {/* Central ribbon */}
      <path
        d="M210 486 C210 430 186 402 190 356 C194 310 224 288 220 244 C216 200 188 176 194 132 C198 100 214 78 210 44"
        stroke="url(#sillage-rise)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Ribbons opening outward */}
      <path
        d="M210 486 C186 440 146 420 138 372 C130 324 158 300 150 258 C143 222 120 202 122 168"
        stroke="url(#sillage-rise)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M210 486 C234 440 274 420 282 372 C290 324 262 300 270 258 C277 222 300 202 298 168"
        stroke="url(#sillage-rise)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M210 486 C170 452 108 442 88 400 C68 358 92 330 78 296"
        stroke="url(#sillage-rise-soft)"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M210 486 C250 452 312 442 332 400 C352 358 328 330 342 296"
        stroke="url(#sillage-rise-soft)"
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {/* Particles carried on the trail, thinning as they climb */}
      <circle cx="196" cy="300" r="1.9" fill="#b89243" fillOpacity="0.54" />
      <circle cx="252" cy="256" r="1.5" fill="#b89243" fillOpacity="0.42" />
      <circle cx="152" cy="238" r="1.4" fill="#b89243" fillOpacity="0.38" />
      <circle cx="226" cy="188" r="1.2" fill="#b89243" fillOpacity="0.3" />
      <circle cx="176" cy="150" r="1.1" fill="#b89243" fillOpacity="0.24" />
      <circle cx="268" cy="146" r="1" fill="#b89243" fillOpacity="0.21" />
      <circle cx="206" cy="104" r="0.9" fill="#b89243" fillOpacity="0.16" />
      <circle cx="150" cy="92" r="0.8" fill="#b89243" fillOpacity="0.13" />
    </svg>
  );
}
