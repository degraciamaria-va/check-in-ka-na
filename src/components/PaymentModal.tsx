import { FormEvent, useEffect, useState } from 'react';
import {
  CalendarCheck2,
  CheckCircle2,
  CreditCard,
  Landmark,
  Lock,
  Smartphone,
  X,
} from 'lucide-react';
import {
  BookingSummaryData,
  ConfirmedBookingReceipt,
  EWalletProvider,
  PaymentFormErrors,
  PaymentFormValues,
  PaymentMethod,
} from '../types/hotel';
import {
  formatCardNumberInput,
  formatDisplayDate,
  formatExpiryInput,
  formatPHP,
  validatePaymentForm,
} from '../utils/bookingLogic';

interface PaymentModalProps {
  summary: BookingSummaryData | null;
  onClose: () => void;
  onConfirmPayment: (
    summary: BookingSummaryData,
    values: PaymentFormValues
  ) => ConfirmedBookingReceipt;
}

const INITIAL_FORM: PaymentFormValues = {
  guestName: '',
  email: '',
  method: 'card',
  cardNumber: '',
  cardExpiry: '',
  cardCvv: '',
  ewalletProvider: 'GCash',
  ewalletMobile: '',
  bankName: 'BDO Unibank',
  bankReference: '',
};

const BANK_OPTIONS = [
  'BDO Unibank',
  'BPI',
  'Metrobank',
  'UnionBank',
  'Security Bank',
];

const METHOD_TABS: {
  id: PaymentMethod;
  label: string;
  icon: typeof CreditCard;
}[] = [
  { id: 'card', label: 'Card', icon: CreditCard },
  { id: 'ewallet', label: 'GCash / Maya', icon: Smartphone },
  { id: 'bank', label: 'Bank Transfer', icon: Landmark },
];

export function PaymentModal({
  summary,
  onClose,
  onConfirmPayment,
}: PaymentModalProps) {
  const [values, setValues] = useState<PaymentFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<PaymentFormErrors>({});
  const [receipt, setReceipt] = useState<ConfirmedBookingReceipt | null>(null);

  useEffect(() => {
    if (!summary) return;
    setValues(INITIAL_FORM);
    setErrors({});
    setReceipt(null);
  }, [summary]);

  useEffect(() => {
    if (!summary) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [summary, onClose]);

  if (!summary) return null;

  const updateField = <K extends keyof PaymentFormValues>(
    field: K,
    value: PaymentFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof PaymentFormErrors];
        return next;
      });
    }
  };

  const handleMethodChange = (method: PaymentMethod) => {
    setValues((prev) => ({ ...prev, method }));
    setErrors((prev) => ({
      guestName: prev.guestName,
      email: prev.email,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validatePaymentForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const confirmed = onConfirmPayment(summary, values);
    setReceipt(confirmed);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1710]/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-[#183A28]/20 bg-[#FEF9F0] p-6 text-[#1B1C18] shadow-2xl sm:p-8 dark:border-[#FEF9F0]/20 dark:bg-[#17221C] dark:text-[#FEF9F0]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close payment window"
          className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#56544D] hover:bg-[#183A28]/5 hover:text-[#183A28] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:text-[#CFC9BC] dark:hover:bg-[#FEF9F0]/10 dark:hover:text-[#FEF9F0]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {receipt ? (
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#7A5230] uppercase dark:text-[#C5A059]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>PAYMENT CONFIRMED — DEMO RECEIPT</span>
            </div>

            <h3
              id="payment-modal-title"
              className="font-editorial mt-2 text-3xl font-semibold text-[#183A28] dark:text-[#FEF9F0]"
            >
              Your Sanctuary Is Reserved.
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#1B1C18]/80 dark:text-[#FEF9F0]/80">
              Thank you, <span className="font-semibold">{receipt.guestName}</span>.
              Confirmation details have been prepared for{' '}
              <span className="font-medium">{receipt.email}</span>. Reference:{' '}
              <span
                data-testid="booking-reference"
                className="font-semibold tabular-nums text-[#183A28] dark:text-[#E6C987]"
              >
                {receipt.reference}
              </span>
            </p>

            <div className="mt-5 flex items-start gap-3 rounded-sm border border-[#183A28]/20 bg-[#FFFFFF] p-4 text-xs leading-relaxed text-[#183A28] dark:border-[#C5A059]/35 dark:bg-[#111814] dark:text-[#E6C987]">
              <CalendarCheck2
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>
                The reserved nights from{' '}
                <strong>{formatDisplayDate(receipt.summary.checkInKey)}</strong>{' '}
                to{' '}
                <strong>{formatDisplayDate(receipt.summary.checkOutKey)}</strong>{' '}
                are now marked unavailable on the calendar for{' '}
                {receipt.summary.room.name}.
              </span>
            </div>

            <dl className="mt-6 divide-y divide-[#183A28]/12 border-t border-b border-[#183A28]/12 text-sm dark:divide-[#FEF9F0]/12 dark:border-[#FEF9F0]/12">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#56544D] dark:text-[#CFC9BC]">Suite</dt>
                <dd className="text-right font-medium text-[#183A28] dark:text-[#FEF9F0]">
                  {receipt.summary.room.name}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#56544D] dark:text-[#CFC9BC]">Check-in</dt>
                <dd className="text-right font-medium tabular-nums text-[#183A28] dark:text-[#FEF9F0]">
                  {formatDisplayDate(receipt.summary.checkInKey)} (3:00 PM)
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#56544D] dark:text-[#CFC9BC]">Check-out</dt>
                <dd className="text-right font-medium tabular-nums text-[#183A28] dark:text-[#FEF9F0]">
                  {formatDisplayDate(receipt.summary.checkOutKey)} (12:00 PM)
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#56544D] dark:text-[#CFC9BC]">Stay</dt>
                <dd className="text-right font-medium tabular-nums text-[#183A28] dark:text-[#FEF9F0]">
                  {receipt.summary.nights}{' '}
                  {receipt.summary.nights === 1 ? 'night' : 'nights'} ·{' '}
                  {receipt.summary.roomsCount}{' '}
                  {receipt.summary.roomsCount === 1 ? 'room' : 'rooms'}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#56544D] dark:text-[#CFC9BC]">
                  Payment Method
                </dt>
                <dd className="text-right font-medium text-[#183A28] dark:text-[#FEF9F0]">
                  {receipt.methodSummary}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="font-semibold text-[#183A28] dark:text-[#FEF9F0]">
                  Total Paid
                </dt>
                <dd className="font-editorial text-2xl font-semibold tabular-nums text-[#183A28] dark:text-[#E6C987]">
                  {formatPHP(receipt.summary.estimatedTotal)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#183A28] px-6 text-xs font-semibold tracking-[0.16em] text-[#FEF9F0] uppercase transition-colors hover:bg-[#224F37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] dark:bg-[#C5A059] dark:text-[#183A28] dark:hover:bg-[#D5B26E]"
            >
              Done & View Calendar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#7A5230] uppercase dark:text-[#C5A059]">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>CHECKOUT & PAYMENT — DEMO</span>
            </div>

            <h3
              id="payment-modal-title"
              className="font-editorial mt-2 text-3xl font-semibold text-[#183A28] dark:text-[#FEF9F0]"
            >
              Confirm Your Stay & Payment
            </h3>

            {/* Booking & Price Recap */}
            <div className="mt-5 rounded-sm border border-[#183A28]/14 bg-[#FFFFFF] p-4 sm:p-5 dark:border-[#FEF9F0]/14 dark:bg-[#111814]">
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#183A28]/10 pb-3 dark:border-[#FEF9F0]/10">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#7A5230] uppercase dark:text-[#C5A059]">
                    {summary.room.name}
                  </p>
                  <p className="mt-0.5 text-sm font-medium tabular-nums text-[#183A28] dark:text-[#FEF9F0]">
                    {formatDisplayDate(summary.checkInKey)} –{' '}
                    {formatDisplayDate(summary.checkOutKey)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]">
                    Total Due
                  </p>
                  <p
                    data-testid="payment-total-due"
                    className="font-editorial text-2xl font-semibold tabular-nums text-[#183A28] dark:text-[#E6C987]"
                  >
                    {formatPHP(summary.estimatedTotal)}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#56544D] tabular-nums dark:text-[#CFC9BC]">
                <span>
                  {summary.nights} {summary.nights === 1 ? 'night' : 'nights'} ·{' '}
                  {summary.roomsCount}{' '}
                  {summary.roomsCount === 1 ? 'room' : 'rooms'}
                </span>
                <span>
                  {summary.adults} {summary.adults === 1 ? 'Adult' : 'Adults'}
                  {summary.children > 0
                    ? `, ${summary.children} ${
                        summary.children === 1 ? 'Child' : 'Children'
                      }`
                    : ''}
                </span>
                <span>
                  {formatPHP(summary.room.ratePerNight)} / night
                </span>
              </div>
            </div>

            {/* Guest Information */}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="pay-guest-name"
                  className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
                >
                  Full Name
                </label>
                <input
                  id="pay-guest-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Camille Santos"
                  value={values.guestName}
                  onChange={(e) => updateField('guestName', e.target.value)}
                  aria-invalid={Boolean(errors.guestName)}
                  className="min-h-[42px] rounded-sm border border-[#183A28]/20 bg-[#FFFFFF] px-3 text-sm text-[#1B1C18] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0]"
                />
                {errors.guestName && (
                  <p
                    role="alert"
                    className="text-xs text-[#9B2C2C] dark:text-[#FCA5A5]"
                  >
                    {errors.guestName}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="pay-email"
                  className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
                >
                  Receipt Email
                </label>
                <input
                  id="pay-email"
                  type="email"
                  autoComplete="email"
                  placeholder="camille@example.com"
                  value={values.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  className="min-h-[42px] rounded-sm border border-[#183A28]/20 bg-[#FFFFFF] px-3 text-sm text-[#1B1C18] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0]"
                />
                {errors.email && (
                  <p
                    role="alert"
                    className="text-xs text-[#9B2C2C] dark:text-[#FCA5A5]"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="mt-5">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]">
                Payment Method
              </p>
              <div
                role="radiogroup"
                aria-label="Payment method"
                className="mt-2 grid grid-cols-3 gap-2"
              >
                {METHOD_TABS.map(({ id, label, icon: Icon }) => {
                  const selected = values.method === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => handleMethodChange(id)}
                      className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border px-2 py-2 text-[11px] font-semibold tracking-[0.04em] transition-colors focus-visible:outline-2 focus-visible:outline-[#C5A059] sm:gap-2 sm:px-3 sm:text-xs sm:tracking-[0.06em] ${
                        selected
                          ? 'border-[#183A28] bg-[#183A28] text-[#FEF9F0] dark:border-[#C5A059] dark:bg-[#C5A059] dark:text-[#183A28]'
                          : 'border-[#183A28]/20 bg-[#FFFFFF] text-[#183A28] hover:border-[#183A28] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0] dark:hover:border-[#C5A059]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Method-Specific Payment Inputs */}
            {values.method === 'card' && (
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-6">
                <div className="flex flex-col gap-1.5 sm:col-span-6">
                  <label
                    htmlFor="pay-card-number"
                    className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
                  >
                    Card Number
                  </label>
                  <input
                    id="pay-card-number"
                    type="text"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="4242 4242 4242 4242"
                    value={values.cardNumber}
                    onChange={(e) =>
                      updateField(
                        'cardNumber',
                        formatCardNumberInput(e.target.value)
                      )
                    }
                    aria-invalid={Boolean(errors.cardNumber)}
                    className="min-h-[42px] rounded-sm border border-[#183A28]/20 bg-[#FFFFFF] px-3 text-sm tabular-nums text-[#1B1C18] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0]"
                  />
                  {errors.cardNumber && (
                    <p
                      role="alert"
                      className="text-xs text-[#9B2C2C] dark:text-[#FCA5A5]"
                    >
                      {errors.cardNumber}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5 sm:col-span-3">
                  <label
                    htmlFor="pay-card-expiry"
                    className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
                  >
                    Expiry (MM/YY)
                  </label>
                  <input
                    id="pay-card-expiry"
                    type="text"
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    placeholder="08/28"
                    value={values.cardExpiry}
                    onChange={(e) =>
                      updateField(
                        'cardExpiry',
                        formatExpiryInput(e.target.value)
                      )
                    }
                    aria-invalid={Boolean(errors.cardExpiry)}
                    className="min-h-[42px] rounded-sm border border-[#183A28]/20 bg-[#FFFFFF] px-3 text-sm tabular-nums text-[#1B1C18] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0]"
                  />
                  {errors.cardExpiry && (
                    <p
                      role="alert"
                      className="text-xs text-[#9B2C2C] dark:text-[#FCA5A5]"
                    >
                      {errors.cardExpiry}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5 sm:col-span-3">
                  <label
                    htmlFor="pay-card-cvv"
                    className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
                  >
                    Security Code (CVV)
                  </label>
                  <input
                    id="pay-card-cvv"
                    type="text"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    placeholder="424"
                    maxLength={4}
                    value={values.cardCvv}
                    onChange={(e) =>
                      updateField(
                        'cardCvv',
                        e.target.value.replace(/\D/g, '').slice(0, 4)
                      )
                    }
                    aria-invalid={Boolean(errors.cardCvv)}
                    className="min-h-[42px] rounded-sm border border-[#183A28]/20 bg-[#FFFFFF] px-3 text-sm tabular-nums text-[#1B1C18] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0]"
                  />
                  {errors.cardCvv && (
                    <p
                      role="alert"
                      className="text-xs text-[#9B2C2C] dark:text-[#FCA5A5]"
                    >
                      {errors.cardCvv}
                    </p>
                  )}
                </div>
              </div>
            )}

            {values.method === 'ewallet' && (
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="pay-ewallet-provider"
                    className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
                  >
                    E-Wallet Provider
                  </label>
                  <select
                    id="pay-ewallet-provider"
                    value={values.ewalletProvider}
                    onChange={(e) =>
                      updateField(
                        'ewalletProvider',
                        e.target.value as EWalletProvider
                      )
                    }
                    className="min-h-[42px] rounded-sm border border-[#183A28]/20 bg-[#FFFFFF] px-3 text-sm text-[#1B1C18] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0]"
                  >
                    <option value="GCash">GCash</option>
                    <option value="Maya">Maya</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="pay-ewallet-mobile"
                    className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
                  >
                    Registered Mobile Number
                  </label>
                  <input
                    id="pay-ewallet-mobile"
                    type="tel"
                    inputMode="tel"
                    placeholder="0917 123 4567"
                    value={values.ewalletMobile}
                    onChange={(e) => updateField('ewalletMobile', e.target.value)}
                    aria-invalid={Boolean(errors.ewalletMobile)}
                    className="min-h-[42px] rounded-sm border border-[#183A28]/20 bg-[#FFFFFF] px-3 text-sm tabular-nums text-[#1B1C18] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0]"
                  />
                  {errors.ewalletMobile && (
                    <p
                      role="alert"
                      className="text-xs text-[#9B2C2C] dark:text-[#FCA5A5]"
                    >
                      {errors.ewalletMobile}
                    </p>
                  )}
                </div>
              </div>
            )}

            {values.method === 'bank' && (
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="pay-bank-name"
                    className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
                  >
                    Issuing Bank
                  </label>
                  <select
                    id="pay-bank-name"
                    value={values.bankName}
                    onChange={(e) => updateField('bankName', e.target.value)}
                    aria-invalid={Boolean(errors.bankName)}
                    className="min-h-[42px] rounded-sm border border-[#183A28]/20 bg-[#FFFFFF] px-3 text-sm text-[#1B1C18] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0]"
                  >
                    {BANK_OPTIONS.map((bank) => (
                      <option key={bank} value={bank}>
                        {bank}
                      </option>
                    ))}
                  </select>
                  {errors.bankName && (
                    <p
                      role="alert"
                      className="text-xs text-[#9B2C2C] dark:text-[#FCA5A5]"
                    >
                      {errors.bankName}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="pay-bank-reference"
                    className="text-[11px] font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
                  >
                    Transfer Reference Number
                  </label>
                  <input
                    id="pay-bank-reference"
                    type="text"
                    placeholder="INSTAPAY-482910"
                    value={values.bankReference}
                    onChange={(e) => updateField('bankReference', e.target.value)}
                    aria-invalid={Boolean(errors.bankReference)}
                    className="min-h-[42px] rounded-sm border border-[#183A28]/20 bg-[#FFFFFF] px-3 text-sm text-[#1B1C18] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0]"
                  />
                  {errors.bankReference && (
                    <p
                      role="alert"
                      className="text-xs text-[#9B2C2C] dark:text-[#FCA5A5]"
                    >
                      {errors.bankReference}
                    </p>
                  )}
                </div>
              </div>
            )}

            <p className="mt-4 text-xs leading-relaxed text-[#56544D] dark:text-[#CFC9BC]">
              Illustrative Static Prototype: No real card charge or external
              transfer occurs. Confirming payment marks your selected dates as
              unavailable on the sanctuary calendar.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[46px] items-center justify-center rounded-sm border border-[#183A28]/25 px-5 text-xs font-semibold tracking-[0.16em] text-[#183A28] uppercase transition-colors hover:border-[#183A28] hover:bg-[#183A28]/5 focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/25 dark:text-[#FEF9F0] dark:hover:bg-[#FEF9F0]/10"
              >
                Back to Dates
              </button>
              <button
                type="submit"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-sm bg-[#183A28] px-6 text-xs font-semibold tracking-[0.18em] text-[#FEF9F0] uppercase transition-colors hover:bg-[#224F37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] dark:bg-[#C5A059] dark:text-[#183A28] dark:hover:bg-[#D5B26E]"
              >
                CONFIRM & PAY {formatPHP(summary.estimatedTotal)}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
