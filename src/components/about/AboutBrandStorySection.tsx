import React from 'react';

export function AboutBrandStorySection() {
  return (
    <section id="story" className="py-12 sm:py-14 md:py-16 px-6 md:px-12 bg-[#ffffff] text-center border-b border-black/[0.06]">
      <div className="max-w-4xl mx-auto space-y-5 sm:space-y-6">
        
        {/* Subheading / Eyebrow */}
        <span className="font-display text-[10.5px] sm:text-[11.5px] tracking-[0.28em] uppercase text-[#666666] block font-light">
          LA MAISON SILLAGE D&apos;ORIENT
        </span>

        {/* Main Heading (Using common thin heading-section font) */}
        <h2 className="heading-section uppercase">
          BRAND STORY
        </h2>

        {/* Exact Text from PDF Page 7: BRAND STORY */}
        <div className="max-w-3xl mx-auto space-y-4 pt-1">
          <p className="font-body text-sm sm:text-[15px] md:text-[15.5px] text-[#333333] font-light leading-[1.8] sm:leading-[1.9]">
            The power of scent lies in its unknowability. You can touch the finest brocade. You can gaze out over a Mediterranean seascape. You can taste a foie gras as it melts in your mouth. But the hit of a heady scent takes you by surprise. It slips into your purview, unannounced, uninvited, unexpected. It fills your senses as vividly as it fills your imagination. A beloved memory, a favorite place in time, a friend from far away. It leaps to mind, all at once. And then, as furtively as it came, the linger of a scent begins to fade. It drifts away, into the ether.
          </p>

          <p className="font-body text-sm sm:text-[15px] text-[#444444] font-light leading-relaxed">
            Scent summons those emotions brimming just beneath the surface in all of us. We can&apos;t explain the power of scent, but you can feel it when it strikes. To bottle each Sillage d&apos;Orient fragrance is to capture the mystery of scent within.
          </p>

          <p className="font-display text-xs sm:text-[13px] tracking-[0.24em] uppercase text-[#000000] font-normal pt-3">
            &ldquo;To wear it, is to wield its power.&rdquo;
          </p>
        </div>

      </div>
    </section>
  );
}
