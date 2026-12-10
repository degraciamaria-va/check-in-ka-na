import { Fragment, useState } from 'react';
import { ROOMS } from '../data/hotelData';
import { Room } from '../types/hotel';
import { formatPHP } from '../utils/bookingLogic';

interface RoomsSectionProps {
  onViewRoom: (room: Room) => void;
  onBookRoom: (room: Room) => void;
}

export function RoomsSection({ onViewRoom, onBookRoom }: RoomsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="rooms"
      className="scroll-mt-16 border-b border-[#183A28]/10 bg-[#FEF9F0] py-20 dark:border-[#FEF9F0]/10 dark:bg-[#111814] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#7A5230] uppercase dark:text-[#C5A059]">
            ACCOMMODATIONS — ILLUSTRATIVE DEMO
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#183A28] [text-wrap:balance] sm:text-4xl lg:text-5xl dark:text-[#FEF9F0]">
            Find Your Kind of Escape.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#1B1C18]/80 dark:text-[#FEF9F0]/80">
            Three thoughtfully scaled sanctuaries dressed in organic linen,
            hand-troweled limewash, and warm Philippine timber.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
          {ROOMS.map((room) => (
            <article
              key={room.id}
              className="flex flex-col overflow-hidden rounded-sm border border-[#183A28]/14 bg-[#FFFFFF] dark:border-[#FEF9F0]/14 dark:bg-[#17221C]"
            >
              {/* Room Photo */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#183A28]">
                {!failedImages[room.id] ? (
                  <img
                    src={room.image}
                    alt={room.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [room.id]: true }))
                    }
                    className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#183A28] p-6 text-center text-[#FEF9F0]">
                    <span className="font-editorial text-2xl">{room.name}</span>
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className="@container flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs tracking-[0.16em] text-[#7A5230] uppercase dark:text-[#C5A059]">
                    <span>{room.code}</span>
                    <span>{room.capacityLabel}</span>
                  </div>

                  <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#183A28] sm:text-[1.75rem] dark:text-[#FEF9F0]">
                    {room.name}
                  </h3>

                  <p className="mt-1 text-sm font-medium tabular-nums text-[#183A28] dark:text-[#E6C987]">
                    {formatPHP(room.ratePerNight)}{' '}
                    <span className="font-normal text-[#56544D] dark:text-[#CFC9BC]">
                      / night
                    </span>
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#1B1C18]/80 dark:text-[#FEF9F0]/80">
                    {room.description}
                  </p>

                  {/* Zero-Pill Unboxed Amenity Metadata */}
                  <div className="mt-5 border-t border-[#183A28]/10 pt-4 text-xs leading-relaxed text-[#56544D] dark:border-[#FEF9F0]/10 dark:text-[#CFC9BC]">
                    {room.amenities.map((amenity, idx) => (
                      <Fragment key={amenity}>
                        <span>{amenity}</span>
                        {idx < room.amenities.length - 1 && (
                          <span aria-hidden="true" className="mx-1.5 text-[#C5A059]">
                            ·
                          </span>
                        )}
                      </Fragment>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-7 grid w-full grid-cols-1 gap-2.5 @[315px]:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => onViewRoom(room)}
                    aria-label={`View room details for ${room.name}`}
                    className="inline-flex min-h-[44px] w-full min-w-0 items-center justify-center rounded-sm border border-[#183A28]/25 px-3 py-2.5 text-center text-[11px] leading-snug font-semibold tracking-[0.11em] text-[#183A28] uppercase transition-colors duration-150 hover:border-[#183A28] hover:bg-[#183A28]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/25 dark:text-[#FEF9F0] dark:hover:border-[#FEF9F0] dark:hover:bg-[#FEF9F0]/10"
                  >
                    VIEW ROOM DETAILS
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookRoom(room)}
                    aria-label={`Book ${room.name}`}
                    className="inline-flex min-h-[44px] w-full min-w-0 items-center justify-center rounded-sm bg-[#183A28] px-3 py-2.5 text-center text-[11px] leading-snug font-semibold tracking-[0.11em] text-[#FEF9F0] uppercase transition-colors duration-150 hover:bg-[#224F37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] dark:bg-[#C5A059] dark:text-[#183A28] dark:hover:bg-[#D5B26E]"
                  >
                    BOOK THIS ROOM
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
