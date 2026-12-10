import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ROOMS } from '../data/hotelData';
import { BookingSummaryData, RoomId } from '../types/hotel';
import {
  addDays,
  buildCalendarMonth,
  calculateStayEstimate,
  formatDisplayDate,
  formatPHP,
  getUnavailableDateKeys,
  hasUnavailableInRange,
  toDateKey,
} from '../utils/bookingLogic';

interface ReservationsSectionProps {
  selectedRoomId: RoomId;
  onSelectRoomId: (roomId: RoomId) => void;
  checkInKey: string;
  checkOutKey: string;
  onChangeDates: (checkInKey: string, checkOutKey: string) => void;
  adults: number;
  onChangeAdults: (adults: number) => void;
  childrenCount: number;
  onChangeChildrenCount: (children: number) => void;
  roomsCount: number;
  onChangeRoomsCount: (rooms: number) => void;
  todayDate: Date;
  bookedDateKeys: string[];
  confirmedNotice?: string | null;
  onClearBookedDates?: () => void;
  onContinueToBooking: (summary: BookingSummaryData) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function ReservationsSection({
  selectedRoomId,
  onSelectRoomId,
  checkInKey,
  checkOutKey,
  onChangeDates,
  adults,
  onChangeAdults,
  childrenCount,
  onChangeChildrenCount,
  roomsCount,
  onChangeRoomsCount,
  todayDate,
  bookedDateKeys,
  confirmedNotice,
  onClearBookedDates,
  onContinueToBooking,
}: ReservationsSectionProps) {
  const [viewYear, setViewYear] = useState(todayDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(todayDate.getMonth());
  const [calendarNotice, setCalendarNotice] = useState<string | null>(null);

  const todayKey = useMemo(() => toDateKey(todayDate), [todayDate]);

  const selectedRoom = useMemo(
    () => ROOMS.find((r) => r.id === selectedRoomId) ?? ROOMS[0],
    [selectedRoomId]
  );

  const unavailable = useMemo(
    () => getUnavailableDateKeys(todayDate, selectedRoomId, bookedDateKeys),
    [todayDate, selectedRoomId, bookedDateKeys]
  );

  const cells = useMemo(
    () =>
      buildCalendarMonth({
        year: viewYear,
        monthIndex: viewMonth,
        todayKey,
        checkInKey,
        checkOutKey,
        unavailable,
      }),
    [viewYear, viewMonth, todayKey, checkInKey, checkOutKey, unavailable]
  );

  const estimate = useMemo(
    () =>
      calculateStayEstimate({
        room: selectedRoom,
        checkInKey,
        checkOutKey,
        adults,
        children: childrenCount,
        roomsCount,
      }),
    [selectedRoom, checkInKey, checkOutKey, adults, childrenCount, roomsCount]
  );

  const monthLabel = useMemo(() => {
    const d = new Date(viewYear, viewMonth, 1);
    return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }, [viewYear, viewMonth]);

  const isPrevDisabled =
    viewYear < todayDate.getFullYear() ||
    (viewYear === todayDate.getFullYear() && viewMonth <= todayDate.getMonth());

  const handlePrevMonth = () => {
    if (isPrevDisabled) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleDayClick = (dateKey: string) => {
    setCalendarNotice(null);

    if (!checkInKey || (checkInKey && checkOutKey)) {
      onChangeDates(dateKey, '');
      return;
    }

    if (dateKey <= checkInKey) {
      onChangeDates(dateKey, '');
      return;
    }

    if (hasUnavailableInRange(checkInKey, dateKey, unavailable)) {
      setCalendarNotice(
        'Selected range crosses an unavailable night. Starting a new check-in from your clicked date.'
      );
      onChangeDates(dateKey, '');
      return;
    }

    onChangeDates(checkInKey, dateKey);
  };

  const handleCheckInInput = (nextIn: string) => {
    setCalendarNotice(null);
    if (!nextIn || nextIn < todayKey || unavailable.has(nextIn)) {
      setCalendarNotice('Please pick an available future check-in date.');
      return;
    }
    if (checkOutKey && nextIn >= checkOutKey) {
      const candidateOut = addDays(nextIn, 1);
      onChangeDates(
        nextIn,
        unavailable.has(candidateOut) ? '' : candidateOut
      );
      return;
    }
    if (checkOutKey && hasUnavailableInRange(nextIn, checkOutKey, unavailable)) {
      onChangeDates(nextIn, '');
      return;
    }
    onChangeDates(nextIn, checkOutKey);
  };

  const handleCheckOutInput = (nextOut: string) => {
    setCalendarNotice(null);
    if (!nextOut) {
      onChangeDates(checkInKey, '');
      return;
    }
    if (!checkInKey || nextOut <= checkInKey) {
      setCalendarNotice('Check-out must be at least one night after check-in.');
      return;
    }
    if (hasUnavailableInRange(checkInKey, nextOut, unavailable)) {
      setCalendarNotice(
        'Those dates cross an unavailable sanctuary night. Please choose consecutive available nights.'
      );
      return;
    }
    onChangeDates(checkInKey, nextOut);
  };

  const handleRoomChange = (nextRoomId: RoomId) => {
    setCalendarNotice(null);
    onSelectRoomId(nextRoomId);
  };

  const handleContinue = () => {
    if (!estimate.isValidRange) {
      setCalendarNotice('Please select both check-in and check-out dates.');
      return;
    }
    onContinueToBooking({
      room: selectedRoom,
      checkInKey,
      checkOutKey,
      nights: estimate.nights,
      adults,
      children: childrenCount,
      roomsCount: estimate.roomsCount,
      estimatedTotal: estimate.estimatedTotal,
    });
  };

  return (
    <section
      id="reservations"
      className="scroll-mt-16 border-b border-[#183A28]/10 bg-[#F8F3EA] py-20 dark:border-[#FEF9F0]/10 dark:bg-[#151F19] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#7A5230] uppercase dark:text-[#C5A059]">
            RESERVATIONS
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#183A28] [text-wrap:balance] sm:text-4xl lg:text-5xl dark:text-[#FEF9F0]">
            Your Stay Starts Here.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#1B1C18]/80 dark:text-[#FEF9F0]/80">
            Select your room, test available dates on the calendar below, and
            preview an instant stay estimate in Philippine Pesos.
          </p>
        </div>

        {/* Reservation Form Controls Bar */}
        <div className="mt-10 grid grid-cols-1 gap-4 rounded-sm border border-[#183A28]/14 bg-[#FFFFFF] p-5 sm:grid-cols-2 lg:grid-cols-6 dark:border-[#FEF9F0]/14 dark:bg-[#1B2820]">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="res-checkin"
              className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
            >
              Check-in Date
            </label>
            <input
              id="res-checkin"
              type="date"
              min={todayKey}
              value={checkInKey}
              onChange={(e) => handleCheckInInput(e.target.value)}
              className="min-h-[42px] rounded-sm border border-[#183A28]/20 bg-[#FEF9F0] px-3 text-sm tabular-nums text-[#1B1C18] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="res-checkout"
              className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
            >
              Check-out Date
            </label>
            <input
              id="res-checkout"
              type="date"
              min={checkInKey ? addDays(checkInKey, 1) : addDays(todayKey, 1)}
              value={checkOutKey}
              onChange={(e) => handleCheckOutInput(e.target.value)}
              className="min-h-[42px] rounded-sm border border-[#183A28]/20 bg-[#FEF9F0] px-3 text-sm tabular-nums text-[#1B1C18] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0]"
            />
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-1">
            <label
              htmlFor="res-room-category"
              className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
            >
              Room Category
            </label>
            <select
              id="res-room-category"
              value={selectedRoomId}
              onChange={(e) => handleRoomChange(e.target.value as RoomId)}
              className="min-h-[42px] rounded-sm border border-[#183A28]/20 bg-[#FEF9F0] px-3 text-sm text-[#1B1C18] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0]"
            >
              {ROOMS.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="res-adults"
              className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
            >
              Adults
            </label>
            <select
              id="res-adults"
              value={adults}
              onChange={(e) => onChangeAdults(Number(e.target.value))}
              className="min-h-[42px] rounded-sm border border-[#183A28]/20 bg-[#FEF9F0] px-3 text-sm tabular-nums text-[#1B1C18] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0]"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Adult' : 'Adults'}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="res-children"
              className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
            >
              Children
            </label>
            <select
              id="res-children"
              value={childrenCount}
              onChange={(e) => onChangeChildrenCount(Number(e.target.value))}
              className="min-h-[42px] rounded-sm border border-[#183A28]/20 bg-[#FEF9F0] px-3 text-sm tabular-nums text-[#1B1C18] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0]"
            >
              {[0, 1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Child' : 'Children'}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="res-rooms"
              className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
            >
              Rooms
            </label>
            <select
              id="res-rooms"
              value={roomsCount}
              onChange={(e) => onChangeRoomsCount(Number(e.target.value))}
              className="min-h-[42px] rounded-sm border border-[#183A28]/20 bg-[#FEF9F0] px-3 text-sm tabular-nums text-[#1B1C18] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0]"
            >
              {[1, 2, 3].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Room' : 'Rooms'}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Calendar + Stay Summary Split */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Interactive Monthly Availability Calendar */}
          <div className="rounded-sm border border-[#183A28]/14 bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-7 dark:border-[#FEF9F0]/14 dark:bg-[#1B2820]">
            <div className="flex items-center justify-between gap-4 border-b border-[#183A28]/10 pb-4 dark:border-[#FEF9F0]/10">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#7A5230] uppercase dark:text-[#C5A059]">
                  Availability Calendar
                </p>
                <h3 className="font-editorial mt-0.5 text-2xl font-semibold text-[#183A28] dark:text-[#FEF9F0]">
                  {monthLabel}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  disabled={isPrevDisabled}
                  aria-label="Previous month"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#183A28]/20 text-[#183A28] transition-colors hover:border-[#183A28] hover:bg-[#183A28]/5 disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:text-[#FEF9F0] dark:hover:bg-[#FEF9F0]/10"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  aria-label="Next month"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#183A28]/20 text-[#183A28] transition-colors hover:border-[#183A28] hover:bg-[#183A28]/5 focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:text-[#FEF9F0] dark:hover:bg-[#FEF9F0]/10"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Weekday Header */}
            <div
              className="mt-5 grid grid-cols-7 gap-1 text-center"
              aria-hidden="true"
            >
              {WEEKDAYS.map((day) => (
                <div
                  key={day}
                  className="py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Day Grid */}
            <div
              role="grid"
              aria-label={`Availability for ${monthLabel}`}
              className="mt-1 grid grid-cols-7 gap-1"
            >
              {cells.map((cell) => {
                const disabled = cell.isPast || cell.isUnavailable;
                const isEndpoint = cell.isSelectedStart || cell.isSelectedEnd;

                let cellStyle =
                  'bg-[#FEF9F0]/60 text-[#1B1C18] border-transparent hover:border-[#C5A059] hover:bg-[#183A28]/8 dark:bg-[#111814]/60 dark:text-[#FEF9F0] dark:hover:bg-[#FEF9F0]/10';

                if (!cell.inCurrentMonth) {
                  cellStyle =
                    'bg-transparent text-[#56544D]/55 border-transparent hover:border-[#C5A059]/60 dark:text-[#CFC9BC]/40';
                }

                if (disabled) {
                  cellStyle =
                    'bg-transparent text-[#56544D]/45 line-through cursor-not-allowed border-transparent dark:text-[#CFC9BC]/35';
                }

                if (cell.isInRange && !disabled) {
                  cellStyle =
                    'bg-[#183A28]/12 text-[#183A28] border-transparent font-medium dark:bg-[#C5A059]/22 dark:text-[#FEF9F0]';
                }

                if (isEndpoint && !disabled) {
                  cellStyle =
                    'bg-[#183A28] text-[#FEF9F0] border-[#183A28] font-semibold dark:bg-[#C5A059] dark:text-[#183A28] dark:border-[#C5A059]';
                }

                const todayRing = cell.isToday
                  ? 'ring-2 ring-[#C5A059] ring-offset-1 ring-offset-[#FFFFFF] dark:ring-offset-[#1B2820]'
                  : '';

                const statusText =
                  cell.isSelectedStart && !disabled
                    ? 'Check-in selected'
                    : cell.isSelectedEnd && !disabled
                    ? 'Check-out selected'
                    : cell.isInRange && !disabled
                    ? 'In selected stay range'
                    : cell.isUnavailable
                    ? 'Unavailable'
                    : cell.isPast
                    ? 'Past date'
                    : 'Available';

                return (
                  <button
                    key={cell.dateKey}
                    type="button"
                    disabled={disabled}
                    onClick={() => handleDayClick(cell.dateKey)}
                    aria-label={`${formatDisplayDate(cell.dateKey)}, ${statusText}${
                      cell.isToday ? ', Today' : ''
                    }`}
                    aria-pressed={isEndpoint && !disabled}
                    className={`flex h-11 w-full items-center justify-center rounded-sm border text-sm tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C5A059] ${cellStyle} ${todayRing}`}
                  >
                    {cell.dayNumber}
                  </button>
                );
              })}
            </div>

            {(calendarNotice || confirmedNotice) && (
              <p
                role="status"
                data-testid="calendar-status-notice"
                className="mt-4 rounded-sm border border-[#7A5230]/30 bg-[#FEF9F0] px-3.5 py-2.5 text-xs text-[#7A5230] dark:border-[#C5A059]/35 dark:bg-[#111814] dark:text-[#E6C987]"
              >
                {calendarNotice || confirmedNotice}
              </p>
            )}

            {/* Clear Calendar Legend (Visual + Text) */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-[#183A28]/10 pt-4 text-xs text-[#56544D] dark:border-[#FEF9F0]/10 dark:text-[#CFC9BC]">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-3.5 w-3.5 rounded-xs border border-[#183A28]/25 bg-[#FEF9F0] dark:border-[#FEF9F0]/25 dark:bg-[#111814]" />
                  <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-3.5 w-3.5 items-center justify-center text-[10px] line-through opacity-55">
                    8
                  </span>
                  <span>Unavailable / Past</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-3.5 w-3.5 rounded-xs ring-2 ring-[#C5A059]" />
                  <span>Today</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-3.5 w-3.5 rounded-xs bg-[#183A28] dark:bg-[#C5A059]" />
                  <span>Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-3.5 w-3.5 rounded-xs bg-[#183A28]/15 dark:bg-[#C5A059]/25" />
                  <span>Range</span>
                </div>
              </div>

              {bookedDateKeys.length > 0 && onClearBookedDates && (
                <button
                  type="button"
                  onClick={() => {
                    setCalendarNotice(null);
                    onClearBookedDates();
                  }}
                  className="font-medium text-[#7A5230] underline underline-offset-4 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:text-[#C5A059]"
                >
                  Reset confirmed demo dates
                </button>
              )}
            </div>
          </div>

          {/* Stay Summary Card */}
          <aside
            aria-label="Stay Summary"
            className="rounded-sm border border-[#183A28]/16 bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-5 dark:border-[#FEF9F0]/16 dark:bg-[#1B2820]"
          >
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#7A5230] uppercase dark:text-[#C5A059]">
              STAY SUMMARY
            </p>
            <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-[#183A28] sm:text-3xl dark:text-[#FEF9F0]">
              {selectedRoom.name}
            </h3>
            <p className="mt-1 text-xs text-[#56544D] dark:text-[#CFC9BC]">
              {selectedRoom.subtitle} · {selectedRoom.capacityLabel}
            </p>

            <dl className="mt-6 divide-y divide-[#183A28]/10 border-t border-b border-[#183A28]/10 text-sm dark:divide-[#FEF9F0]/10 dark:border-[#FEF9F0]/10">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[#56544D] dark:text-[#CFC9BC]">Room</dt>
                <dd className="text-right font-medium text-[#183A28] dark:text-[#FEF9F0]">
                  {selectedRoom.name}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[#56544D] dark:text-[#CFC9BC]">Dates</dt>
                <dd className="text-right font-medium tabular-nums text-[#183A28] dark:text-[#FEF9F0]">
                  {checkInKey ? formatDisplayDate(checkInKey) : 'Pick check-in'}{' '}
                  –{' '}
                  {checkOutKey
                    ? formatDisplayDate(checkOutKey)
                    : 'Pick check-out'}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[#56544D] dark:text-[#CFC9BC]">Duration</dt>
                <dd className="text-right font-medium tabular-nums text-[#183A28] dark:text-[#FEF9F0]">
                  {estimate.nights > 0
                    ? `${estimate.nights} ${
                        estimate.nights === 1 ? 'night' : 'nights'
                      }`
                    : 'Select check-out'}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[#56544D] dark:text-[#CFC9BC]">Guests</dt>
                <dd className="text-right font-medium tabular-nums text-[#183A28] dark:text-[#FEF9F0]">
                  {adults} {adults === 1 ? 'Adult' : 'Adults'}
                  {childrenCount > 0
                    ? `, ${childrenCount} ${
                        childrenCount === 1 ? 'Child' : 'Children'
                      }`
                    : ''}{' '}
                  · {estimate.roomsCount}{' '}
                  {estimate.roomsCount === 1 ? 'Room' : 'Rooms'}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[#56544D] dark:text-[#CFC9BC]">
                  Nightly Rate
                </dt>
                <dd className="text-right font-medium tabular-nums text-[#183A28] dark:text-[#FEF9F0]">
                  {formatPHP(estimate.nightlyRate)} / night
                </dd>
              </div>
            </dl>

            {estimate.exceedsCapacity && (
              <div className="mt-4 rounded-sm border border-[#7A5230]/35 bg-[#FEF9F0] p-3.5 text-xs text-[#7A5230] dark:border-[#C5A059]/40 dark:bg-[#111814] dark:text-[#E6C987]">
                <p>
                  {adults + childrenCount} guests exceed a single{' '}
                  {selectedRoom.name} ({selectedRoom.capacityLabel}).
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onChangeRoomsCount(
                      Math.min(3, estimate.recommendedRoomsMin)
                    )
                  }
                  className="mt-1.5 font-semibold underline underline-offset-4 hover:opacity-80"
                >
                  Adjust to {Math.min(3, estimate.recommendedRoomsMin)} rooms
                </button>
              </div>
            )}

            <div className="mt-6 flex items-baseline justify-between gap-4">
              <span className="text-xs font-semibold tracking-[0.16em] text-[#56544D] uppercase dark:text-[#CFC9BC]">
                Estimated Total
              </span>
              <span
                data-testid="estimated-total"
                className="font-editorial text-3xl font-semibold tabular-nums text-[#183A28] dark:text-[#E6C987]"
              >
                {estimate.isValidRange
                  ? formatPHP(estimate.estimatedTotal)
                  : '—'}
              </span>
            </div>

            <button
              type="button"
              onClick={handleContinue}
              disabled={!estimate.isValidRange}
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center whitespace-nowrap rounded-sm bg-[#183A28] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#FEF9F0] uppercase transition-colors duration-150 hover:bg-[#224F37] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] dark:bg-[#C5A059] dark:text-[#183A28] dark:hover:bg-[#D5B26E]"
            >
              CONTINUE TO BOOKING
            </button>

            <p className="mt-4 text-xs leading-relaxed text-[#56544D] dark:text-[#CFC9BC]">
              Illustrative Demo: Continuing opens the checkout payment modal and
              marks your confirmed dates unavailable in this browser.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
