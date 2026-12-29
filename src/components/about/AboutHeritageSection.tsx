import React from 'react';
import Image from 'next/image';

export function AboutHeritageSection() {
  return (
    <section id="heritage" className="relative section-padding px-6 md:px-12 bg-[#fafafa] overflow-hidden">
      {/* Background Image with opacity */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Image
          src="/heritage.webp"
          alt="Signature Sillage d'Orient Heritage of Sophistication"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-5 md:opacity-[0.18]"
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="max-w-xl lg:max-w-2xl space-y-6">
          <h2 className="heading-section uppercase">
            A HERITAGE OF SOPHISTICATION
          </h2>

          <p className="body-text leading-relaxed">
            Sillage d&apos;Orient signature fragrances hold the names of precious stones and materials sought by kings and queens since the dawn of time. French royalty expanded their riches beyond stones: the perfumed court of Louis XV was known for applying daily perfume not only to skin but to clothing, furniture, and fans.
          </p>

          <p className="body-text leading-relaxed">
            France is to this day known as the heart of the perfume industry. It is no wonder that the most well known perfume companies in the world have French roots. The French art of perfume breeds sophistication, class, luxury, and beautiful scents. Sillage d&apos;Orient fragrances are produced in France at the hands of masters of the perfuming craft.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-black/10">
            <div className="text-center">
              <span className="card-title text-[#000000] uppercase block">100%</span>
              <span className="small-text tracking-wider uppercase text-[#666666] font-light">FRENCH MADE</span>
            </div>
            <div className="text-center border-x border-black/10">
              <span className="card-title text-[#000000] uppercase block">HAUTE</span>
              <span className="small-text tracking-wider uppercase text-[#666666] font-light">PARFUMERIE</span>
            </div>
            <div className="text-center">
              <span className="card-title text-[#000000] uppercase block">PARIS</span>
              <span className="small-text tracking-wider uppercase text-[#666666] font-light">ORIGIN</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

