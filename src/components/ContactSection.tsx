import { FormEvent, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BRAND_ASSETS } from '../data/hotelData';
import { ContactFormErrors, ContactFormValues } from '../types/hotel';
import { validateContactForm } from '../utils/bookingLogic';

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedValues, setSubmittedValues] =
    useState<ContactFormValues | null>(null);
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    setSubmittedValues(values);
    setValues(INITIAL_VALUES);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-[#F8F3EA] py-20 dark:bg-[#151F19] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Validated Demo Form */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#7A5230] uppercase dark:text-[#C5A059]">
              GET IN TOUCH
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#183A28] [text-wrap:balance] sm:text-4xl lg:text-5xl dark:text-[#FEF9F0]">
              We&apos;d Love to Host Your Escape.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#1B1C18]/80 dark:text-[#FEF9F0]/80">
              Planning an anniversary dinner at The Sanctuary Table, early
              check-in, or a private buyout? Send a note to our sanctuary hosts.
            </p>

            {submittedValues ? (
              <div
                role="status"
                className="mt-8 rounded-sm border border-[#183A28]/20 bg-[#FFFFFF] p-7 dark:border-[#C5A059]/30 dark:bg-[#1B2820]"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#183A28] dark:text-[#C5A059]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#183A28] dark:text-[#FEF9F0]">
                      Message Received (Demo)
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#1B1C18]/85 dark:text-[#FEF9F0]/85">
                      Thank you,{' '}
                      <span className="font-semibold">
                        {submittedValues.fullName}
                      </span>
                      . Our concierge team has logged your inquiry regarding{' '}
                      <span className="font-semibold">
                        &ldquo;{submittedValues.subject}&rdquo;
                      </span>{' '}
                      and would reply to {submittedValues.email} in a live
                      environment.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedValues(null)}
                      className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-sm border border-[#183A28]/25 px-5 text-xs font-semibold tracking-[0.14em] text-[#183A28] uppercase hover:border-[#183A28] dark:border-[#FEF9F0]/25 dark:text-[#FEF9F0]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 space-y-5 rounded-sm border border-[#183A28]/14 bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#FEF9F0]/14 dark:bg-[#1B2820]"
              >
                <div>
                  <label
                    htmlFor="contact-fullname"
                    className="block text-xs font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-fullname"
                    name="fullName"
                    type="text"
                    value={values.fullName}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, fullName: e.target.value }));
                      if (errors.fullName)
                        setErrors((err) => ({ ...err, fullName: undefined }));
                    }}
                    placeholder="Camille Santos"
                    aria-invalid={Boolean(errors.fullName)}
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#183A28]/20 bg-[#FEF9F0] px-3.5 text-sm text-[#1B1C18] placeholder:text-[#56544D]/60 focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0] dark:placeholder:text-[#CFC9BC]/45"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#9E2A2B] dark:text-[#F28B82]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, email: e.target.value }));
                      if (errors.email)
                        setErrors((err) => ({ ...err, email: undefined }));
                    }}
                    placeholder="camille@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#183A28]/20 bg-[#FEF9F0] px-3.5 text-sm text-[#1B1C18] placeholder:text-[#56544D]/60 focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0] dark:placeholder:text-[#CFC9BC]/45"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#9E2A2B] dark:text-[#F28B82]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, subject: e.target.value }));
                      if (errors.subject)
                        setErrors((err) => ({ ...err, subject: undefined }));
                    }}
                    placeholder="Weekend Retreat & Dining Request"
                    aria-invalid={Boolean(errors.subject)}
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#183A28]/20 bg-[#FEF9F0] px-3.5 text-sm text-[#1B1C18] placeholder:text-[#56544D]/60 focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0] dark:placeholder:text-[#CFC9BC]/45"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-[#9E2A2B] dark:text-[#F28B82]">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold tracking-[0.14em] text-[#56544D] uppercase dark:text-[#CFC9BC]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, message: e.target.value }));
                      if (errors.message)
                        setErrors((err) => ({ ...err, message: undefined }));
                    }}
                    placeholder="Tell us about your preferred dates, arrival time, or special requests..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 w-full rounded-sm border border-[#183A28]/20 bg-[#FEF9F0] p-3.5 text-sm text-[#1B1C18] placeholder:text-[#56544D]/60 focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:bg-[#111814] dark:text-[#FEF9F0] dark:placeholder:text-[#CFC9BC]/45"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#9E2A2B] dark:text-[#F28B82]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center whitespace-nowrap rounded-sm bg-[#183A28] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#FEF9F0] uppercase transition-colors hover:bg-[#224F37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] dark:bg-[#C5A059] dark:text-[#183A28] dark:hover:bg-[#D5B26E]"
                >
                  SEND MESSAGE
                </button>
              </form>
            )}
          </div>

          {/* Right Sanctuary Details & Brand Plaque Photo */}
          <div className="flex flex-col gap-8 lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[#183A28]/14 bg-[#183A28] dark:border-[#FEF9F0]/14">
              {!imgError ? (
                <img
                  src={BRAND_ASSETS.brandPlaque}
                  alt="Smiling sanctuary host in a forest green blazer holding an emerald CHECK-IN KA NA Urban Nature Sanctuary keycard in the lobby"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="aspect-[16/10] w-full scale-[1.12] object-cover object-center"
                />
              ) : (
                <div className="flex aspect-[16/10] items-center justify-center bg-[#183A28] p-8 text-[#E6C987]">
                  <span className="font-editorial text-2xl">
                    CHECK-IN KA NA — Urban Nature Sanctuary
                  </span>
                </div>
              )}
            </div>

            <div className="rounded-sm border border-[#183A28]/14 bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#FEF9F0]/14 dark:bg-[#1B2820]">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#7A5230] uppercase dark:text-[#C5A059]">
                  Concierge Hours
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#1B1C18] dark:text-[#FEF9F0]">
                  24/7 Sanctuary Host Desk
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
