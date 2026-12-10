import { useState } from 'react';
import { ABOUT_PILLARS, BRAND_ASSETS } from '../data/hotelData';

export function SanctuaryAbout() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-[#183A28]/10 bg-[#FEF9F0] py-20 dark:border-[#FEF9F0]/10 dark:bg-[#111814] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative & 3 Numbered Pillars */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-[#7A5230] uppercase dark:text-[#C5A059]">
                THE SANCTUARY
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#183A28] [text-wrap:balance] sm:text-4xl lg:text-5xl dark:text-[#FEF9F0]">
                Not Just a Place to Stay.
              </h2>
              <p className="font-editorial mt-3 text-xl italic text-[#7A5230] sm:text-2xl dark:text-[#D9C08B]">
                A little nature. A little luxury. A lot of personality.
              </p>
            </div>

            <div className="mt-10 divide-y divide-[#183A28]/12 border-t border-b border-[#183A28]/12 dark:divide-[#FEF9F0]/12 dark:border-[#FEF9F0]/12">
              {ABOUT_PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-6">
                  <h3 className="font-editorial text-xl font-semibold text-[#183A28] sm:text-2xl dark:text-[#FEF9F0]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1B1C18]/80 sm:text-base dark:text-[#FEF9F0]/80">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Editorial Lifestyle Photo */}
          <div className="flex flex-col lg:col-span-6">
            <div className="relative flex-1 overflow-hidden rounded-sm border border-[#183A28]/12 bg-[#F8F3EA] dark:border-[#FEF9F0]/12 dark:bg-[#17221C]">
              {!imgError ? (
                <img
                  src={BRAND_ASSETS.lifestyleCouple}
                  alt="Couple relaxing in embroidered ivory sanctuary robes on a teak daybed with French press coffee and caramelized banana dessert"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full min-h-[340px] w-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="flex min-h-[340px] h-full items-center justify-center bg-[#183A28] p-8 text-center text-[#FEF9F0]">
                  <p className="font-editorial text-2xl">
                    Ivory Sanctuary Robes &amp; Morning Coffee
                  </p>
                </div>
              )}
            </div>
            <p className="mt-3 text-xs tracking-[0.06em] text-[#56544D] dark:text-[#CFC9BC]">
              Morning inside The Canopy Suite — Ivory Sanctuary Robes, French
              press roast &amp; caramelized saba served on teak.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
