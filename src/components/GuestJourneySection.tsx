import { GUEST_JOURNEY_STEPS } from '../data/hotelData';

export function GuestJourneySection() {
  return (
    <section
      id="our-story"
      className="scroll-mt-16 bg-[#183A28] py-20 text-[#FEF9F0] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#E6C987] uppercase">
            OUR STORY · THE GUEST JOURNEY
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#FEF9F0] [text-wrap:balance] sm:text-4xl lg:text-5xl">
            From Hello to One More Night.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#FEF9F0]/85">
            Born in Legazpi Village from the belief that city stays should feel
            restorative rather than rushed—every chapter of a stay is paced so
            the city fades softly behind you.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-8 border-t border-[#FEF9F0]/15 pt-10 md:grid-cols-5 md:gap-6">
          {GUEST_JOURNEY_STEPS.map((item) => (
            <li key={item.step} className="flex flex-col">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C5A059] text-xs font-semibold tabular-nums text-[#E6C987]">
                  {item.step}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-px flex-1 bg-[#FEF9F0]/18 md:block"
                />
              </div>
              <h3 className="font-editorial mt-5 text-xl font-semibold text-[#FEF9F0]">
                {item.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#FEF9F0]/80">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
