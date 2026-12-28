import React from 'react';

type PerfumeBottleSvgProps = {
  accentColor: string;
  name: string;
  isBlackBottle?: boolean;
  className?: string;
};

export function PerfumeBottleSvg({
  accentColor,
  name,
  isBlackBottle = false,
  className = "w-full max-w-[280px] h-auto mx-auto drop-shadow-[0_20px_35px_rgba(0,0,0,0.8)]",
}: PerfumeBottleSvgProps) {
  const bottleBgStart = isBlackBottle ? "#1c1917" : "#1e1b18";
  const bottleBgEnd = isBlackBottle ? "#090807" : "#0f0d0b";
  const labelBg = isBlackBottle ? "#0b0a08" : "#141210";

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 300 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto transition-transform duration-700 hover:scale-[1.03]"
      >
        <defs>
          {/* Gold Gradient */}
          <linearGradient id="goldCapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f7e6bb" />
            <stop offset="35%" stopColor="#c9a24a" />
            <stop offset="70%" stopColor="#8d6e27" />
            <stop offset="100%" stopColor="#e5c878" />
          </linearGradient>

          {/* Bottle Body Glass Gradient */}
          <linearGradient id="bottleBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={bottleBgStart} />
            <stop offset="50%" stopColor={bottleBgEnd} />
            <stop offset="100%" stopColor="#050404" />
          </linearGradient>

          {/* Inner Liquid Glow */}
          <radialGradient id="liquidGlow" cx="50%" cy="60%" r="50%">
            <stop offset="0%" stopColor={accentColor} stopOpacity={isBlackBottle ? "0.35" : "0.45"} />
            <stop offset="70%" stopColor={accentColor} stopOpacity="0.08" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>

          {/* Glass Highlight */}
          <linearGradient id="glassReflect" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
            <stop offset="15%" stopColor="#ffffff" stopOpacity="0.05" />
            <stop offset="85%" stopColor="#ffffff" stopOpacity="0.0" />
            <stop offset="100%" stopColor="#c9a24a" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Outer Aura Glow */}
        <circle cx="150" cy="270" r="140" fill="url(#liquidGlow)" />

        {/* BOTTLE CAP */}
        {/* Ornate Gold Crown Cap Top */}
        <path
          d="M 120 40 L 180 40 C 188 40 192 46 190 54 L 185 85 L 115 85 L 110 54 C 108 46 112 40 120 40 Z"
          fill="url(#goldCapGrad)"
          stroke="#906f23"
          strokeWidth="1.5"
        />

        {/* Cap Band Swatch (Accent Colored Velvet Band) */}
        <rect
          x="114"
          y="85"
          width="72"
          height="16"
          rx="2"
          fill={accentColor}
          stroke="#c9a24a"
          strokeWidth="1"
        />

        {/* Cap Base Ring */}
        <rect
          x="110"
          y="101"
          width="80"
          height="14"
          rx="1"
          fill="url(#goldCapGrad)"
          stroke="#795d1d"
          strokeWidth="1"
        />

        {/* BOTTLE NECK */}
        <rect
          x="124"
          y="115"
          width="52"
          height="25"
          fill="url(#goldCapGrad)"
          stroke="#5c4613"
          strokeWidth="1"
        />

        {/* BOTTLE SHOULDERS AND MAIN BODY */}
        <path
          d="M 124 140 L 80 165 C 65 174 58 190 58 208 L 58 410 C 58 424 69 435 83 435 L 217 435 C 231 435 242 424 242 410 L 242 208 C 242 190 235 174 220 165 L 176 140 Z"
          fill="url(#bottleBodyGrad)"
          stroke="url(#goldCapGrad)"
          strokeWidth="2.5"
        />

        {/* Glass Edge Bevel / Inner Frame */}
        <path
          d="M 88 175 C 75 183 70 196 70 210 L 70 405 C 70 415 78 423 88 423 L 212 423 C 222 423 230 415 230 405 L 230 210 C 230 196 225 183 212 175 Z"
          fill="none"
          stroke="#c9a24a"
          strokeOpacity="0.3"
          strokeWidth="1"
        />

        {/* Side Glass Highlight Reflection */}
        <path
          d="M 62 208 L 62 410 C 62 420 68 428 78 430 L 78 200 Z"
          fill="url(#glassReflect)"
        />

        {/* BOTTLE LABEL */}
        <rect
          x="85"
          y="235"
          width="130"
          height="145"
          rx="2"
          fill={labelBg}
          stroke="url(#goldCapGrad)"
          strokeWidth="1.5"
        />

        {/* Label Inner Gold Line */}
        <rect
          x="91"
          y="241"
          width="118"
          height="133"
          rx="1"
          fill="none"
          stroke={accentColor}
          strokeWidth="1"
          strokeDasharray="4 2"
        />

        {/* Monogram "S" Flourish Emblem on Label */}
        <g transform="translate(136, 252) scale(0.7)">
          <circle cx="20" cy="20" r="16" fill="none" stroke="#c9a24a" strokeWidth="1" />
          <path
            d="M 26 14 C 26 14 15 14 15 20 C 15 26 25 24 25 30 C 25 36 14 36 14 36"
            stroke="#c9a24a"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Label Brand Text */}
        <text
          x="150"
          y="302"
          textAnchor="middle"
          fill="#f3ede0"
          fontSize="11"
          letterSpacing="2"
          fontFamily="serif"
          fontWeight="bold"
        >
          SIGNATURE
        </text>

        {/* Product Name Subline */}
        <text
          x="150"
          y="320"
          textAnchor="middle"
          fill="#c9a24a"
          fontSize="13"
          letterSpacing="1.5"
          fontFamily="serif"
          fontStyle="italic"
        >
          {name.replace('Signature ', '')}
        </text>

        <line x1="115" y1="332" x2="185" y2="332" stroke="#c9a24a" strokeWidth="0.75" strokeOpacity="0.6" />

        <text
          x="150"
          y="346"
          textAnchor="middle"
          fill="#6f5c33"
          fontSize="7.5"
          letterSpacing="2"
          fontFamily="serif"
        >
          EAU DE PARFUM
        </text>

        <text
          x="150"
          y="358"
          textAnchor="middle"
          fill="#6b665c"
          fontSize="6.5"
          letterSpacing="1"
          fontFamily="serif"
        >
          100 ML / 3.4 FL.OZ.
        </text>

        {/* Base Heavy Glass Reflection */}
        <path
          d="M 68 412 L 232 412 C 225 428 210 432 190 432 L 110 432 C 90 432 75 428 68 412 Z"
          fill="url(#goldCapGrad)"
          fillOpacity="0.15"
        />
      </svg>
    </div>
  );
}
