import { SEAMLESS_HOSPITALITY_ITEMS } from '../data/hotelData';

export function SeamlessHospitalitySection() {
  return (
    <section className="border-b border-[#183A28]/10 bg-[#F8F3EA] py-20 dark:border-[#FEF9F0]/10 dark:bg-[#151F19] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#7A5230] uppercase dark:text-[#C5A059]">
            SEAMLESS HOSPITALITY
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#183A28] [text-wrap:balance] sm:text-4xl lg:text-5xl dark:text-[#FEF9F0]">
            Thoughtfully Connected. Effortlessly Comfortable.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#1B1C18]/80 dark:text-[#FEF9F0]/80">
            Quiet technology stays tucked behind warm wood and linen—ready when
            you want convenience, invisible when you want stillness.
          </p>
        </div>

        {/* Balanced 2 + 3 Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {SEAMLESS_HOSPITALITY_ITEMS.map((item, idx) => {
            const spanClass =
              idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <article
                key={item.code}
                className={`flex flex-col justify-between rounded-sm border border-[#183A28]/12 bg-[#FFFFFF] p-7 dark:border-[#FEF9F0]/12 dark:bg-[#1B2820] ${spanClass}`}
              >
                <div>
                  <span className="text-xs font-semibold tracking-[0.2em] tabular-nums text-[#7A5230] dark:text-[#C5A059]">
                    {item.code}
                  </span>
                  <h3 className="font-editorial mt-3 text-2xl font-semibold text-[#183A28] dark:text-[#FEF9F0]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#1B1C18]/80 sm:text-base dark:text-[#FEF9F0]/80">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
