import { Fragment, useState } from 'react';
import { HOTEL_AMENITIES } from '../data/hotelData';
import { AmenityCategory } from '../types/hotel';

interface AmenitiesSectionProps {
  onInquireAmenity: () => void;
}

type AmenityFilter = 'all' | AmenityCategory;

const FILTER_OPTIONS: { id: AmenityFilter; label: string }[] = [
  { id: 'all', label: 'All Amenities' },
  { id: 'pool', label: 'Pool Area' },
  { id: 'spa', label: 'Spa' },
  { id: 'gym', label: 'Gym' },
  { id: 'events', label: 'Event Venues' },
];

export function AmenitiesSection({ onInquireAmenity }: AmenitiesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<AmenityFilter>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleAmenities =
    activeFilter === 'all'
      ? HOTEL_AMENITIES
      : HOTEL_AMENITIES.filter((item) => item.category === activeFilter);

  return (
    <section
      id="amenities"
      className="scroll-mt-16 border-b border-[#183A28]/10 bg-[#FEF9F0] py-20 dark:border-[#FEF9F0]/10 dark:bg-[#111814] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#7A5230] uppercase dark:text-[#C5A059]">
              HOTEL AMENITIES
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#183A28] [text-wrap:balance] sm:text-4xl lg:text-5xl dark:text-[#FEF9F0]">
              Spaces Crafted Beyond Your Suite.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#1B1C18]/80 dark:text-[#FEF9F0]/80">
              From morning laps beneath the palms and restorative spa rituals to
              daylight movement studios and private garden event salons.
            </p>
          </div>

          {/* Interactive Amenity Category Filter */}
          <div
            role="tablist"
            aria-label="Filter hotel amenities"
            className="flex flex-wrap items-center gap-1.5 rounded-sm border border-[#183A28]/12 bg-[#FFFFFF] p-1.5 dark:border-[#FEF9F0]/12 dark:bg-[#17221C]"
          >
            {FILTER_OPTIONS.map((option) => {
              const selected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-sm px-3.5 py-1.5 text-xs font-semibold tracking-[0.08em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C5A059] ${
                    selected
                      ? 'bg-[#183A28] text-[#FEF9F0] dark:bg-[#C5A059] dark:text-[#183A28]'
                      : 'text-[#56544D] hover:bg-[#183A28]/5 hover:text-[#183A28] dark:text-[#CFC9BC] dark:hover:bg-[#FEF9F0]/10 dark:hover:text-[#FEF9F0]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Amenities Grid */}
        <div
          className={`mt-10 grid grid-cols-1 gap-5 ${
            visibleAmenities.length === 1
              ? 'max-w-lg'
              : 'sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {visibleAmenities.map((amenity) => (
            <article
              key={amenity.id}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#183A28]/12 bg-[#FFFFFF] transition-colors duration-200 dark:border-[#FEF9F0]/12 dark:bg-[#17221C]"
            >
              {/* Amenity Photo Frame (4:3) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#183A28]">
                {!failedImages[amenity.id] ? (
                  <img
                    src={amenity.image}
                    alt={amenity.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [amenity.id]: true,
                      }))
                    }
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#183A28] to-[#0E2217] p-6 text-center text-[#FEF9F0]">
                    <p className="text-[10px] tracking-[0.2em] text-[#C5A059] uppercase">
                      {amenity.eyebrow}
                    </p>
                    <p className="font-editorial mt-1.5 text-xl font-semibold">
                      {amenity.title}
                    </p>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-[#7A5230] uppercase dark:text-[#C5A059]">
                    {amenity.eyebrow}
                  </p>
                  <h3 className="font-editorial mt-1.5 text-lg font-semibold leading-snug text-[#183A28] xl:text-xl dark:text-[#FEF9F0]">
                    {amenity.title}
                  </h3>

                  {/* Unboxed Hours & Access Metadata */}
                  <p className="mt-1.5 text-[11px] font-medium leading-snug tabular-nums text-[#56544D] dark:text-[#CFC9BC]">
                    <span>{amenity.hours}</span>
                    <span aria-hidden="true" className="mx-1.5 text-[#C5A059]">
                      ·
                    </span>
                    <span>{amenity.accessLabel}</span>
                  </p>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#1B1C18]/80 sm:text-[13px] dark:text-[#FEF9F0]/80">
                    {amenity.description}
                  </p>

                  {/* Unboxed Highlights */}
                  <div className="mt-3.5 border-t border-[#183A28]/10 pt-3 text-[11px] leading-relaxed text-[#56544D] dark:border-[#FEF9F0]/10 dark:text-[#CFC9BC]">
                    {amenity.highlights.map((highlight, idx) => (
                      <Fragment key={highlight}>
                        <span>{highlight}</span>
                        {idx < amenity.highlights.length - 1 && (
                          <span aria-hidden="true" className="mx-1.5 text-[#C5A059]">
                            ·
                          </span>
                        )}
                      </Fragment>
                    ))}
                  </div>
                </div>

                <div className="mt-4 border-t border-[#183A28]/10 pt-3.5 dark:border-[#FEF9F0]/10">
                  <button
                    type="button"
                    onClick={onInquireAmenity}
                    className="inline-flex min-h-[38px] w-full items-center justify-center rounded-sm border border-[#183A28]/25 px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#183A28] uppercase transition-colors duration-150 hover:border-[#183A28] hover:bg-[#183A28] hover:text-[#FEF9F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/25 dark:text-[#FEF9F0] dark:hover:border-[#C5A059] dark:hover:bg-[#C5A059] dark:hover:text-[#183A28]"
                  >
                    Inquire with Concierge
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
