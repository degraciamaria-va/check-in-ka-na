import test from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTIONS, ROOMS } from '../data/hotelData';
import {
  addDays,
  buildCalendarMonth,
  calculateStayEstimate,
  diffNights,
  findDefaultAvailableRange,
  formatCardNumberInput,
  formatExpiryInput,
  formatPHP,
  formatPaymentMethodSummary,
  getNightKeysInRange,
  getUnavailableDateKeys,
  hasUnavailableInRange,
  recommendRoomFromAnswers,
  toDateKey,
  validateContactForm,
  validatePaymentForm,
} from './bookingLogic';

test('formatPHP formats Philippine Peso totals cleanly', () => {
  assert.equal(formatPHP(4500), '₱4,500');
  assert.equal(formatPHP(20400), '₱20,400');
  assert.equal(formatPHP(0), '₱0');
});

test('diffNights computes exact night count and guards reversed dates', () => {
  assert.equal(diffNights('2026-12-10', '2026-12-13'), 3);
  assert.equal(diffNights('2026-12-10', '2026-12-10'), 0);
  assert.equal(diffNights('2026-12-15', '2026-12-10'), 0);
});

test('calculateStayEstimate multiplies nights x rate x roomsCount and checks capacity', () => {
  const canopy = ROOMS.find((r) => r.id === 'canopy-suite')!;
  const estimate = calculateStayEstimate({
    room: canopy,
    checkInKey: '2026-12-10',
    checkOutKey: '2026-12-13',
    adults: 2,
    children: 1,
    roomsCount: 1,
  });

  assert.equal(estimate.nights, 3);
  assert.equal(estimate.estimatedTotal, 20400);
  assert.equal(estimate.exceedsCapacity, false);

  const overCapacity = calculateStayEstimate({
    room: ROOMS[0], // maxGuests = 2
    checkInKey: '2026-12-10',
    checkOutKey: '2026-12-12',
    adults: 4,
    children: 0,
    roomsCount: 1,
  });

  assert.equal(overCapacity.exceedsCapacity, true);
  assert.equal(overCapacity.recommendedRoomsMin, 2);
});

test('calendar availability & default range never include unavailable or confirmed booked dates', () => {
  const today = new Date(2026, 11, 9); // Dec 9, 2026
  const unavailable = getUnavailableDateKeys(today, 'emerald-retreat');
  const range = findDefaultAvailableRange(today, 'emerald-retreat', 2);

  assert.equal(diffNights(range.checkInKey, range.checkOutKey), 2);
  assert.equal(
    hasUnavailableInRange(range.checkInKey, range.checkOutKey, unavailable),
    false
  );

  // Confirming the chosen range blocks its nights [checkIn, checkOut) on calendar & future searches
  const confirmedNights = getNightKeysInRange(
    range.checkInKey,
    range.checkOutKey
  );
  assert.deepEqual(confirmedNights, [
    range.checkInKey,
    addDays(range.checkInKey, 1),
  ]);

  const unavailableAfterBooking = getUnavailableDateKeys(
    today,
    'emerald-retreat',
    confirmedNights
  );
  for (const night of confirmedNights) {
    assert.equal(unavailableAfterBooking.has(night), true);
  }
  // Checkout morning itself remains available as a check-in for the next guest
  assert.equal(unavailableAfterBooking.has(range.checkOutKey), false);

  const nextDefaultRange = findDefaultAvailableRange(
    today,
    'emerald-retreat',
    2,
    confirmedNights
  );
  assert.equal(
    hasUnavailableInRange(
      nextDefaultRange.checkInKey,
      nextDefaultRange.checkOutKey,
      unavailableAfterBooking
    ),
    false
  );
  assert.notEqual(nextDefaultRange.checkInKey, range.checkInKey);

  const cells = buildCalendarMonth({
    year: 2026,
    monthIndex: 11,
    todayKey: toDateKey(today),
    checkInKey: range.checkInKey,
    checkOutKey: range.checkOutKey,
    unavailable,
  });

  assert.ok(cells.length === 35 || cells.length === 42);
  assert.equal(
    cells.some((c) => c.isToday && c.dateKey === '2026-12-09'),
    true
  );
  assert.equal(
    cells.some((c) => c.isSelectedStart && c.dateKey === range.checkInKey),
    true
  );
  assert.equal(
    cells.some((c) => c.isSelectedEnd && c.dateKey === range.checkOutKey),
    true
  );

  const blockedCheck = addDays(toDateKey(today), 4);
  assert.equal(unavailable.has(blockedCheck), true);
});

test('Sanctuary Match quiz recommends matching room deterministically', () => {
  const grandResult = recommendRoomFromAnswers(
    {
      companion: 'group-gathering',
      rhythm: 'hosted-dusk',
      ritual: 'concierge-luxury',
    },
    QUIZ_QUESTIONS,
    ROOMS
  );
  assert.equal(grandResult.room.id, 'grand-sanctuary');

  const emeraldResult = recommendRoomFromAnswers(
    {
      companion: 'solo-or-partner',
      rhythm: 'deep-rest',
      ritual: 'quiet-focus',
    },
    QUIZ_QUESTIONS,
    ROOMS
  );
  assert.equal(emeraldResult.room.id, 'emerald-retreat');
});

test('validateContactForm rejects empty or invalid inputs and passes valid submission', () => {
  const emptyErrors = validateContactForm({
    fullName: '',
    email: 'bad-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.subject);
  assert.ok(emptyErrors.message);

  const validErrors = validateContactForm({
    fullName: 'Camille Santos',
    email: 'camille@example.com',
    subject: 'Private Terrace Inquiry',
    message: 'Looking forward to reserving two nights in December.',
  });
  assert.deepEqual(validErrors, {});
});

test('payment input formatters normalize card numbers and expiry dates', () => {
  assert.equal(
    formatCardNumberInput('4242424242424242abc'),
    '4242 4242 4242 4242'
  );
  assert.equal(formatExpiryInput('0829'), '08/29');
  assert.equal(formatExpiryInput('12'), '12');
});

test('validatePaymentForm validates card, e-wallet, and bank methods strictly', () => {
  const refDate = new Date(2026, 11, 10); // Dec 2026

  const invalidCard = validatePaymentForm(
    {
      guestName: 'A',
      email: 'not-an-email',
      method: 'card',
      cardNumber: '4242',
      cardExpiry: '11/26', // past relative to Dec 2026
      cardCvv: '12',
      ewalletProvider: 'GCash',
      ewalletMobile: '',
      bankName: '',
      bankReference: '',
    },
    refDate
  );
  assert.ok(invalidCard.guestName);
  assert.ok(invalidCard.email);
  assert.ok(invalidCard.cardNumber);
  assert.ok(invalidCard.cardExpiry);
  assert.ok(invalidCard.cardCvv);

  const validCardValues = {
    guestName: 'Camille Santos',
    email: 'camille@example.com',
    method: 'card' as const,
    cardNumber: '4242 4242 4242 4242',
    cardExpiry: '12/28',
    cardCvv: '842',
    ewalletProvider: 'GCash' as const,
    ewalletMobile: '',
    bankName: '',
    bankReference: '',
  };
  assert.deepEqual(validatePaymentForm(validCardValues, refDate), {});
  assert.equal(formatPaymentMethodSummary(validCardValues), 'Card ending in 4242');

  const invalidEwallet = validatePaymentForm(
    {
      ...validCardValues,
      method: 'ewallet',
      ewalletMobile: '12345',
    },
    refDate
  );
  assert.ok(invalidEwallet.ewalletMobile);

  const validEwallet = {
    ...validCardValues,
    method: 'ewallet' as const,
    ewalletProvider: 'Maya' as const,
    ewalletMobile: '0917 555 0199',
  };
  assert.deepEqual(validatePaymentForm(validEwallet, refDate), {});
  assert.equal(
    formatPaymentMethodSummary(validEwallet),
    'Maya · 0917 555 0199'
  );

  const invalidBank = validatePaymentForm(
    {
      ...validCardValues,
      method: 'bank',
      bankName: 'B',
      bankReference: '12',
    },
    refDate
  );
  assert.ok(invalidBank.bankName);
  assert.ok(invalidBank.bankReference);

  const validBank = {
    ...validCardValues,
    method: 'bank' as const,
    bankName: 'BPI',
    bankReference: 'BPI-908124',
  };
  assert.deepEqual(validatePaymentForm(validBank, refDate), {});
  assert.equal(formatPaymentMethodSummary(validBank), 'BPI · Ref BPI-908124');
});

