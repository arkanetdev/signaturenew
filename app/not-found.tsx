import React from 'react';
import Link from 'next/link';


export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#ffffff] text-[#000000] flex flex-col items-center justify-center text-center px-6 pt-24 pb-16">
      <span className="font-display text-xs tracking-[0.35em] text-[#000000] uppercase block mb-3 font-semibold">
        404 &bull; PAGE NOT FOUND
      </span>
      
      <h1 className="font-display text-5xl sm:text-6xl tracking-[0.1em] uppercase mb-4 text-[#000000]">
        SEEKING THE UNSEEN
      </h1>
      
      <div className="w-16 h-[1.5px] bg-[#000000] mb-6" />

      <p className="font-body text-base text-[#666666] max-w-md mb-8 font-light italic">
        The fragrance path you are looking for does not exist or has dissolved like scent into the air.
      </p>

      <Link
        href="/"
        className="px-8 py-3.5 bg-[#000000] text-white font-display text-xs tracking-[0.25em] uppercase font-semibold hover:bg-[#222222] transition-colors shadow-sm rounded-[2px]"
      >
        RETURN TO HOMEPAGE &rarr;
      </Link>
    </div>
  );
}
