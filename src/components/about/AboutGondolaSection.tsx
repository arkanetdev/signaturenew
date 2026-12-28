import React from 'react';
import Image from 'next/image';

export function AboutGondolaSection() {
  return (
    <section id="gondola" className="section-padding px-6 md:px-12 bg-[#fafafa] border-b border-black/10">
      <div className="max-w-7xl mx-auto space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="heading-section uppercase">
            BOUTIQUE GONDOLA & PLANOGRAM
          </h2>
          <p className="body-text font-light">
            Designed for luxury flagship boutiques and high-end department store bays, Sillage d&apos;Orient retail units utilize warm architectural lighting, lacquered podiums, and gold accents.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          <div className="bg-[#ffffff] border border-black/10 p-6 rounded-[2px] shadow-sm space-y-4">
            <div className="relative w-full aspect-[4/3] rounded-[2px] overflow-hidden border border-black/10">
              <Image
                src="/images/trade/gondola-full-display.webp"
                alt="Boutique Gondola Retail Unit"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
            <h3 className="card-title uppercase">
              BOUTIQUE GONDOLA UNIT
            </h3>
            <p className="small-text font-light">
              Free-standing double-sided luxury display unit with dedicated Eye-Level, Visual, and Lower merchandising zones for Signature flacons and hair mists.
            </p>
          </div>

          <div className="bg-[#ffffff] border border-black/10 p-6 rounded-[2px] shadow-sm space-y-4">
            <div className="relative w-full aspect-[4/3] rounded-[2px] overflow-hidden border border-black/10">
              <Image
                src="/images/trade/boutique-counter-display.webp"
                alt="Illuminated Counter Top Tester Unit"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
            <h3 className="card-title uppercase">
              ILLUMINATED COUNTER TESTER UNIT
            </h3>
            <p className="small-text font-light">
              Custom-lit glass podiums providing clients with an immersive olfactory ritual to sample top, heart, and base accords.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
