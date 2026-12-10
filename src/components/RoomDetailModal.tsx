import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Room } from '../types/hotel';
import { formatPHP } from '../utils/bookingLogic';

interface RoomDetailModalProps {
  room: Room | null;
  onClose: () => void;
  onBookRoom: (room: Room) => void;
}

export function RoomDetailModal({
  room,
  onClose,
  onBookRoom,
}: RoomDetailModalProps) {
  useEffect(() => {
    if (!room) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [room, onClose]);

  if (!room) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1710]/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-[#183A28]/20 bg-[#FEF9F0] text-[#1B1C18] shadow-2xl dark:border-[#FEF9F0]/20 dark:bg-[#17221C] dark:text-[#FEF9F0]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#183A28]">
          <img
            src={room.image}
            alt={room.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close room details"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#0D2116]/80 text-[#FEF9F0] transition-colors hover:bg-[#0D2116] focus-visible:outline-2 focus-visible:outline-[#C5A059]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold tracking-[0.18em] text-[#7A5230] uppercase dark:text-[#C5A059]">
            <span>
              {room.code} · {room.capacityLabel}
            </span>
            <span>
              {room.sizeSqm} sqm · {room.bedConfig}
            </span>
          </div>

          <h3
            id="room-modal-title"
            className="font-editorial mt-2 text-3xl font-semibold text-[#183A28] dark:text-[#FEF9F0]"
          >
            {room.name}
          </h3>

          <p className="mt-1 text-base font-semibold tabular-nums text-[#183A28] dark:text-[#E6C987]">
            {formatPHP(room.ratePerNight)}{' '}
            <span className="text-sm font-normal text-[#56544D] dark:text-[#CFC9BC]">
              / night (illustrative demo rate)
            </span>
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#1B1C18]/85 sm:text-base dark:text-[#FEF9F0]/85">
            {room.description}
          </p>

          <div className="mt-6 border-t border-[#183A28]/12 pt-5 dark:border-[#FEF9F0]/12">
            <h4 className="text-xs font-semibold tracking-[0.18em] text-[#56544D] uppercase dark:text-[#CFC9BC]">
              Included Sanctuary Details
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#1B1C18]/90 dark:text-[#FEF9F0]/90">
              {room.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C5A059]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#183A28]/25 px-6 text-xs font-semibold tracking-[0.14em] text-[#183A28] uppercase hover:border-[#183A28] dark:border-[#FEF9F0]/25 dark:text-[#FEF9F0]"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookRoom(room);
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#183A28] px-7 text-xs font-semibold tracking-[0.16em] text-[#FEF9F0] uppercase hover:bg-[#224F37] dark:bg-[#C5A059] dark:text-[#183A28] dark:hover:bg-[#D5B26E]"
            >
              BOOK THIS ROOM
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
