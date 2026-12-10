import {
  ContactFormErrors,
  ContactFormValues,
  PaymentFormErrors,
  PaymentFormValues,
  QuizQuestion,
  Room,
  RoomId,
} from '../types/hotel';

export interface CalendarCell {
  dateKey: string;
  dayNumber: number;
  inCurrentMonth: boolean;
  isPast: boolean;
  isToday: boolean;
  isUnavailable: boolean;
  isSelectedStart: boolean;
  isSelectedEnd: boolean;
  isInRange: boolean;
}

export interface StayEstimate {
  nights: number;
  nightlyRate: number;
  roomsCount: number;
  estimatedTotal: number;
  isValidRange: boolean;
  exceedsCapacity: boolean;
  recommendedRoomsMin: number;
}

export function formatPHP(amount: number): string {
  const rounded = Math.round(amount);
  return `₱${rounded.toLocaleString('en-US')}`;
}

export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function addDays(dateKey: string, days: number): string {
  const d = parseDateKey(dateKey);
  d.setDate(d.getDate() + days);
  return toDateKey(d);
}

export function diffNights(checkInKey: string, checkOutKey: string): number {
  if (!checkInKey || !checkOutKey) return 0;
  const start = parseDateKey(checkInKey);
  const end = parseDateKey(checkOutKey);
  const msPerDay = 24 * 60 * 60 * 1000;
  const diff = Math.round((end.getTime() - start.getTime()) / msPerDay);
  return diff > 0 ? diff : 0;
}

export function formatDisplayDate(dateKey: string): string {
  if (!dateKey) return 'Select date';
  const d = parseDateKey(dateKey);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Generates deterministic demo unavailable dates relative to `todayDate`
 * so the calendar always looks lived-in regardless of the current month/year.
 */
export function getUnavailableDateKeys(
  todayDate: Date,
  roomId: RoomId,
  extraBookedKeys?: Iterable<string>
): Set<string> {
  const baseYear = todayDate.getFullYear();
  const baseMonth = todayDate.getMonth();
  const todayKey = toDateKey(todayDate);

  // Room-specific offsets create subtle realistic availability differences
  const offsetsByRoom: Record<RoomId, number[]> = {
    'emerald-retreat': [4, 5, 11, 12, 18, 24, 25, 33, 39],
    'canopy-suite': [6, 7, 14, 15, 21, 28, 34, 42],
    'grand-sanctuary': [3, 8, 9, 16, 17, 23, 31, 32, 40],
  };

  const blocked = new Set<string>();
  const offsets = offsetsByRoom[roomId];
  for (const offset of offsets) {
    const candidate = new Date(baseYear, baseMonth, todayDate.getDate() + offset);
    const key = toDateKey(candidate);
    if (key > todayKey) {
      blocked.add(key);
    }
  }
  if (extraBookedKeys) {
    for (const key of extraBookedKeys) {
      if (key >= todayKey) {
        blocked.add(key);
      }
    }
  }
  return blocked;
}

export function getNightKeysInRange(
  checkInKey: string,
  checkOutKey: string
): string[] {
  const nights = diffNights(checkInKey, checkOutKey);
  const keys: string[] = [];
  for (let i = 0; i < nights; i++) {
    keys.push(addDays(checkInKey, i));
  }
  return keys;
}

/**
 * Finds the nearest consecutive available check-in / check-out pair of `nights`
 * starting on or after `todayDate + 1`.
 */
export function findDefaultAvailableRange(
  todayDate: Date,
  roomId: RoomId,
  desiredNights = 2,
  extraBookedKeys?: Iterable<string>
): { checkInKey: string; checkOutKey: string } {
  const unavailable = getUnavailableDateKeys(todayDate, roomId, extraBookedKeys);
  const startBase = toDateKey(todayDate);

  for (let startOffset = 1; startOffset <= 90; startOffset++) {
    const candidateIn = addDays(startBase, startOffset);
    let clear = true;
    for (let n = 0; n < desiredNights; n++) {
      if (unavailable.has(addDays(candidateIn, n))) {
        clear = false;
        break;
      }
    }
    if (clear) {
      return {
        checkInKey: candidateIn,
        checkOutKey: addDays(candidateIn, desiredNights),
      };
    }
  }

  return {
    checkInKey: '',
    checkOutKey: '',
  };
}

export function hasUnavailableInRange(
  checkInKey: string,
  checkOutKey: string,
  unavailable: Set<string>
): boolean {
  const nights = diffNights(checkInKey, checkOutKey);
  if (nights <= 0) return false;
  for (let i = 0; i < nights; i++) {
    if (unavailable.has(addDays(checkInKey, i))) {
      return true;
    }
  }
  return false;
}

export function buildCalendarMonth(params: {
  year: number;
  monthIndex: number; // 0-11
  todayKey: string;
  checkInKey: string;
  checkOutKey: string;
  unavailable: Set<string>;
}): CalendarCell[] {
  const { year, monthIndex, todayKey, checkInKey, checkOutKey, unavailable } =
    params;

  const firstOfMonth = new Date(year, monthIndex, 1);
  const startWeekday = firstOfMonth.getDay(); // 0 (Sun) - 6 (Sat)
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const cells: CalendarCell[] = [];

  // Leading days from previous month
  for (let i = startWeekday - 1; i >= 0; i--) {
    const d = new Date(year, monthIndex, -i);
    const dateKey = toDateKey(d);
    cells.push({
      dateKey,
      dayNumber: d.getDate(),
      inCurrentMonth: false,
      isPast: dateKey < todayKey,
      isToday: dateKey === todayKey,
      isUnavailable: unavailable.has(dateKey),
      isSelectedStart: dateKey === checkInKey,
      isSelectedEnd: dateKey === checkOutKey,
      isInRange:
        Boolean(checkInKey && checkOutKey) &&
        dateKey > checkInKey &&
        dateKey < checkOutKey,
    });
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    const d = new Date(year, monthIndex, day);
    const dateKey = toDateKey(d);
    cells.push({
      dateKey,
      dayNumber: day,
      inCurrentMonth: true,
      isPast: dateKey < todayKey,
      isToday: dateKey === todayKey,
      isUnavailable: unavailable.has(dateKey),
      isSelectedStart: dateKey === checkInKey,
      isSelectedEnd: dateKey === checkOutKey,
      isInRange:
        Boolean(checkInKey && checkOutKey) &&
        dateKey > checkInKey &&
        dateKey < checkOutKey,
    });
  }

  // Trailing days to complete full 6-row or 5-row grid (42 or 35 cells)
  const targetCells = cells.length <= 35 ? 35 : 42;
  let nextDay = 1;
  while (cells.length < targetCells) {
    const d = new Date(year, monthIndex + 1, nextDay++);
    const dateKey = toDateKey(d);
    cells.push({
      dateKey,
      dayNumber: d.getDate(),
      inCurrentMonth: false,
      isPast: dateKey < todayKey,
      isToday: dateKey === todayKey,
      isUnavailable: unavailable.has(dateKey),
      isSelectedStart: dateKey === checkInKey,
      isSelectedEnd: dateKey === checkOutKey,
      isInRange:
        Boolean(checkInKey && checkOutKey) &&
        dateKey > checkInKey &&
        dateKey < checkOutKey,
    });
  }

  return cells;
}

export function calculateStayEstimate(params: {
  room: Room;
  checkInKey: string;
  checkOutKey: string;
  adults: number;
  children: number;
  roomsCount: number;
}): StayEstimate {
  const { room, checkInKey, checkOutKey, adults, children, roomsCount } =
    params;
  const nights = diffNights(checkInKey, checkOutKey);
  const safeRooms = Math.max(1, roomsCount);
  const totalGuests = Math.max(1, adults) + Math.max(0, children);
  const recommendedRoomsMin = Math.ceil(totalGuests / room.maxGuests);
  const exceedsCapacity = totalGuests > room.maxGuests * safeRooms;

  return {
    nights,
    nightlyRate: room.ratePerNight,
    roomsCount: safeRooms,
    estimatedTotal: nights * room.ratePerNight * safeRooms,
    isValidRange: nights > 0,
    exceedsCapacity,
    recommendedRoomsMin,
  };
}

export function recommendRoomFromAnswers(
  answers: Record<string, string>,
  questions: QuizQuestion[],
  rooms: Room[]
): { room: Room; reason: string } {
  const totals: Record<RoomId, number> = {
    'emerald-retreat': 0,
    'canopy-suite': 0,
    'grand-sanctuary': 0,
  };

  for (const question of questions) {
    const selectedId = answers[question.id];
    const option = question.options.find((o) => o.id === selectedId);
    if (option) {
      totals['emerald-retreat'] += option.scores['emerald-retreat'];
      totals['canopy-suite'] += option.scores['canopy-suite'];
      totals['grand-sanctuary'] += option.scores['grand-sanctuary'];
    }
  }

  const order: RoomId[] = ['emerald-retreat', 'canopy-suite', 'grand-sanctuary'];
  let bestId: RoomId = 'canopy-suite';
  let bestScore = -1;

  for (const id of order) {
    if (totals[id] > bestScore) {
      bestScore = totals[id];
      bestId = id;
    }
  }

  const matchedRoom = rooms.find((r) => r.id === bestId) ?? rooms[0];

  const reasons: Record<RoomId, string> = {
    'emerald-retreat':
      'You value deep hush, tactile intimacy, and an unhurried cocoon where forest limewash and acoustic stillness block out the city.',
    'canopy-suite':
      'You crave breezy indoor-outdoor space—a sunny teak lounge, deep soaking tub, and private canopy terrace for lingering mornings.',
    'grand-sanctuary':
      'You are gathering people you care about for an unforgettable stay—with a private plunge terrace and six-seat dining salon.',
  };

  return {
    room: matchedRoom,
    reason: reasons[matchedRoom.id],
  };
}

export function validateContactForm(
  values: ContactFormValues
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject for your inquiry.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }
  return errors;
}

export function generateDemoBookingRef(roomId: RoomId, checkInKey: string): string {
  const prefixMap: Record<RoomId, string> = {
    'emerald-retreat': 'EMR',
    'canopy-suite': 'CNP',
    'grand-sanctuary': 'GRD',
  };
  const compactDate = checkInKey.replace(/-/g, '').slice(2);
  return `CKN-${prefixMap[roomId]}-${compactDate || 'DEMO'}`;
}

export function formatCardNumberInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 19);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
}

export function formatExpiryInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function validatePaymentForm(
  values: PaymentFormValues,
  referenceDate: Date = new Date()
): PaymentFormErrors {
  const errors: PaymentFormErrors = {};

  if (!values.guestName.trim() || values.guestName.trim().length < 2) {
    errors.guestName = 'Please enter the primary guest or cardholder name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please provide a valid email address for your receipt.';
  }

  if (values.method === 'card') {
    const digits = values.cardNumber.replace(/\D/g, '');
    if (digits.length < 13 || digits.length > 19) {
      errors.cardNumber = 'Enter a valid 13 to 19-digit card number.';
    }

    const expiryMatch = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(
      values.cardExpiry.trim()
    );
    if (!expiryMatch) {
      errors.cardExpiry = 'Use MM/YY format.';
    } else {
      const expMonth = Number(expiryMatch[1]);
      const expYear = 2000 + Number(expiryMatch[2]);
      const currentYear = referenceDate.getFullYear();
      const currentMonth = referenceDate.getMonth() + 1;
      if (
        expYear < currentYear ||
        (expYear === currentYear && expMonth < currentMonth)
      ) {
        errors.cardExpiry = 'Card expiry date is in the past.';
      }
    }

    if (!/^\d{3,4}$/.test(values.cardCvv.trim())) {
      errors.cardCvv = 'Enter 3 or 4 digits.';
    }
  } else if (values.method === 'ewallet') {
    const mobileDigits = values.ewalletMobile.replace(/\D/g, '');
    if (!/^(09\d{9}|639\d{9}|9\d{9})$/.test(mobileDigits)) {
      errors.ewalletMobile =
        'Enter a valid mobile number (e.g. 0917 123 4567).';
    }
  } else if (values.method === 'bank') {
    if (!values.bankName.trim() || values.bankName.trim().length < 2) {
      errors.bankName = 'Select or enter your bank name.';
    }
    if (
      !values.bankReference.trim() ||
      values.bankReference.trim().length < 4
    ) {
      errors.bankReference =
        'Enter a transfer reference (at least 4 characters).';
    }
  }

  return errors;
}

export function formatPaymentMethodSummary(values: PaymentFormValues): string {
  if (values.method === 'card') {
    const digits = values.cardNumber.replace(/\D/g, '');
    const last4 = digits.slice(-4) || '0000';
    return `Card ending in ${last4}`;
  }
  if (values.method === 'ewallet') {
    return `${values.ewalletProvider} · ${values.ewalletMobile.trim()}`;
  }
  return `${values.bankName.trim()} · Ref ${values.bankReference.trim()}`;
}

