import React from 'react';
import Image from 'next/image';

export function AboutPhilosophySection() {
  return (
    /* Split in half rather than sitting inside the page container, so the
       photograph reaches the left edge of the viewport and runs the full height
       of the section, meeting the bands above and below with no gap. */
    <section id="philosophy">
      <div className="flex flex-col-reverse lg:flex-row items-stretch">

        {/* Left half: photograph, flush to the top, bottom and left edges */}
        <div className="lg:w-1/2 relative min-h-[420px] sm:min-h-[520px] lg:min-h-[640px]">
          <Image
            src="/Signature/paradiso-travel-refill.webp"
            alt="Signature Paradiso"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* Right half: text, held to the page's own right margin */}
        <div className="lg:w-1/2 flex items-center">
          <div className="w-full max-w-[640px] mr-auto space-y-6 px-6 md:px-12 py-14 lg:py-20">
            <h2 className="heading-section uppercase">
              THE POWER OF SCENT
            </h2>

            <p className="body-text leading-relaxed">
              You can touch the finest brocade, gaze over a Mediterranean seascape, taste foie gras as it melts in your mouth. But the hit of a heady scent takes you by surprise, unannounced, uninvited, unexpected.
            </p>

            <p className="body-text leading-relaxed">
              It fills your senses as vividly as it fills your imagination, a beloved memory, a favorite place, a friend from faraway. It leaps to mind, then fades as furtively as it came, drifting into the ether.
            </p>

            <div className="bg-[#ffffff] border-l-2 border-black pl-6 pr-6 py-5">
              <p className="body-text text-[#000000] italic font-light">
                &ldquo;Scents summon those emotions brimming just beneath the surface in all of us. We can&apos;t explain the power of scent, but you can feel it when it strikes. To bottle each Sillage d&apos;Orient fragrance is to capture the mystery of scent within. To wear it, is to wield its power.&rdquo;
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
