import React, { useMemo, useState } from 'react';
import { Phone, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { STAYS } from '../data/resortData';
import {
  buildWhatsAppHref,
  formatINR,
  getTodayISO,
  validateBookingForm,
  type BookingFormErrors,
} from '../utils/booking';

interface BookingRequestFormProps {
  defaultStaySlug?: string;
  compact?: boolean;
  id?: string;
}

export function BookingRequestForm({
  defaultStaySlug,
  compact = false,
  id,
}: BookingRequestFormProps) {
  const today = useMemo(() => getTodayISO(), []);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [staySlug, setStaySlug] = useState(defaultStaySlug || STAYS[0].slug);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');

  const selectedStay = STAYS.find((s) => s.slug === staySlug) || STAYS[0];
  const liveValidation = validateBookingForm(
    { checkIn, checkOut, guests, staySlug, name, phone, email, note, honeypot },
    today
  );
  const previewNights =
    checkIn && checkOut && !liveValidation.errors.checkIn && !liveValidation.errors.checkOut
      ? liveValidation.nights
      : 0;

  const waHref = buildWhatsAppHref(
    SITE_CONFIG.contacts.whatsappNumber,
    `${SITE_CONFIG.contacts.whatsappBookingText} (${selectedStay.name})`
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('idle');
    setServerError('');

    const result = validateBookingForm(
      { checkIn, checkOut, guests, staySlug, name, phone, email, note, honeypot },
      today
    );

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const payload = {
        access_key: SITE_CONFIG.web3formsKey,
        subject: `Stay Request — ${selectedStay.name} (${name.trim()})`,
        from_name: SITE_CONFIG.brandName,
        stay: selectedStay.name,
        check_in: checkIn,
        check_out: checkOut,
        nights: String(result.nights),
        guests: String(guests),
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        note: note.trim(),
        botcheck: honeypot,
      };

      const res = await fetch(SITE_CONFIG.web3formsEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(
          data?.message ||
            'Could not send the request right now. Please try again or call us directly.'
        );
      }

      setStatus('success');
      setCheckIn('');
      setCheckOut('');
      setName('');
      setPhone('');
      setEmail('');
      setNote('');
    } catch (err) {
      setStatus('error');
      const fallbackMsg = SITE_CONFIG.web3formsKey
        ? err instanceof Error
          ? err.message
          : 'Something went wrong sending your request. Please call or chat with us.'
        : 'Form delivery key is not configured in this preview yet. Set VITE_WEB3FORMS_KEY in site config, or use Call to book / Chat with us below.';
      setServerError(fallbackMsg);
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    'w-full h-11 px-3.5 rounded-[6px] bg-[#FBF4E6] border border-[#3A2530]/25 text-[#3A2530] text-sm placeholder:text-[#725563]/70 focus:outline-none focus:border-[#D9603B] transition-colors';
  const labelClass = 'block text-xs font-medium text-[#3A2530] mb-1.5';

  if (status === 'success') {
    return (
      <div
        id={id}
        className="rounded-[6px] bg-[#BFE0D2]/45 border border-[#3A2530]/20 p-6 sm:p-8 flex flex-col gap-4"
        role="status"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="w-6 h-6 text-[#3A2530] shrink-0 mt-0.5"
            strokeWidth={1.75}
          />
          <div className="flex flex-col gap-1.5">
            <h3 className="font-display italic text-2xl text-[#3A2530]">
              Thank you, postcard sent.
            </h3>
            <p className="text-[0.95rem] text-[#3A2530] font-medium">
              Request received. We will call to confirm availability.
            </p>
            <p className="text-sm text-[#563B48]">
              Keep an eye on your phone during desk hours ({SITE_CONFIG.contacts.hours}).
            </p>
          </div>
        </div>
        <div className="pt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="h-10 px-4 rounded-[6px] border border-[#3A2530]/30 text-sm font-medium text-[#3A2530] hover:bg-[#3A2530] hover:text-[#FBF4E6] transition-colors"
          >
            Send another request
          </button>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-[6px] bg-[#3A2530] text-[#FBF4E6] text-sm font-medium hover:bg-[#563B48] transition-colors"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
            Chat with us
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-4"
    >
      {/* Honeypot field for bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${id || 'booking'}-botcheck`}>Leave blank</label>
        <input
          id={`${id || 'booking'}-botcheck`}
          type="text"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Stay selector */}
      <div>
        <label htmlFor={`${id || 'booking'}-stay`} className={labelClass}>
          Preferred stay
        </label>
        <select
          id={`${id || 'booking'}-stay`}
          value={staySlug}
          onChange={(e) => setStaySlug(e.target.value)}
          className={inputClass}
        >
          {STAYS.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name} — {formatINR(s.samplePrice)} sample / night
            </option>
          ))}
        </select>
        {errors.staySlug && (
          <p className="mt-1 text-xs text-[#BA4A28]">{errors.staySlug}</p>
        )}
      </div>

      {/* Dates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor={`${id || 'booking'}-checkin`} className={labelClass}>
            Check-in
          </label>
          <input
            id={`${id || 'booking'}-checkin`}
            type="date"
            min={today}
            value={checkIn}
            onChange={(e) => {
              setCheckIn(e.target.value);
              if (errors.checkIn) setErrors((prev) => ({ ...prev, checkIn: undefined }));
            }}
            className={inputClass}
            required
          />
          {errors.checkIn && (
            <p className="mt-1 text-xs text-[#BA4A28]">{errors.checkIn}</p>
          )}
        </div>
        <div>
          <label htmlFor={`${id || 'booking'}-checkout`} className={labelClass}>
            Check-out
          </label>
          <input
            id={`${id || 'booking'}-checkout`}
            type="date"
            min={checkIn || today}
            value={checkOut}
            onChange={(e) => {
              setCheckOut(e.target.value);
              if (errors.checkOut) setErrors((prev) => ({ ...prev, checkOut: undefined }));
            }}
            className={inputClass}
            required
          />
          {errors.checkOut && (
            <p className="mt-1 text-xs text-[#BA4A28]">{errors.checkOut}</p>
          )}
        </div>
      </div>

      {/* Guests + live sample estimate */}
      <div className={compact ? 'flex flex-col gap-3' : 'grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-end'}>
        <div>
          <label htmlFor={`${id || 'booking'}-guests`} className={labelClass}>
            Guests
          </label>
          <select
            id={`${id || 'booking'}-guests`}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className={inputClass}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
          {errors.guests && (
            <p className="mt-1 text-xs text-[#BA4A28]">{errors.guests}</p>
          )}
        </div>

        <div className="rounded-[6px] bg-[#F3E9D2]/75 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-[#3A2530]">
          <span>
            {previewNights > 0
              ? `Sample estimate (${previewNights} ${previewNights === 1 ? 'night' : 'nights'})`
              : 'Sample rate per night'}
          </span>
          <span className="font-display text-base font-medium tabular-nums">
            {previewNights > 0
              ? formatINR(previewNights * selectedStay.samplePrice)
              : formatINR(selectedStay.samplePrice)}
          </span>
        </div>
      </div>

      {/* Name & Phone */}
      <div className={compact ? 'flex flex-col gap-3.5' : 'grid grid-cols-1 sm:grid-cols-2 gap-3.5'}>
        <div>
          <label htmlFor={`${id || 'booking'}-name`} className={labelClass}>
            Full name
          </label>
          <input
            id={`${id || 'booking'}-name`}
            type="text"
            placeholder="e.g. Ananya Deshmukh"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            className={inputClass}
            required
          />
          {errors.name && (
            <p className="mt-1 text-xs text-[#BA4A28]">{errors.name}</p>
          )}
        </div>
        <div>
          <label htmlFor={`${id || 'booking'}-phone`} className={labelClass}>
            Phone number
          </label>
          <input
            id={`${id || 'booking'}-phone`}
            type="tel"
            placeholder="+91 98200 00000"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            className={inputClass}
            required
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#BA4A28]">{errors.phone}</p>
          )}
        </div>
      </div>

      {/* Email */}
      <div>
        <label htmlFor={`${id || 'booking'}-email`} className={labelClass}>
          Email address
        </label>
        <input
          id={`${id || 'booking'}-email`}
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          className={inputClass}
          required
        />
        {errors.email && (
          <p className="mt-1 text-xs text-[#BA4A28]">{errors.email}</p>
        )}
      </div>

      {/* Note */}
      <div>
        <label htmlFor={`${id || 'booking'}-note`} className={labelClass}>
          Note for the desk (optional)
        </label>
        <textarea
          id={`${id || 'booking'}-note`}
          rows={compact ? 2 : 3}
          placeholder="Arrival window, celebration, dietary notes..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full p-3.5 rounded-[6px] bg-[#FBF4E6] border border-[#3A2530]/25 text-[#3A2530] text-sm placeholder:text-[#725563]/70 focus:outline-none focus:border-[#D9603B] transition-colors resize-y"
        />
      </div>

      {/* Errors */}
      {(errors.form || serverError) && (
        <div
          role="alert"
          className="rounded-[6px] bg-[#D9603B]/12 border border-[#D9603B]/40 p-3.5 flex items-start gap-2.5 text-xs text-[#3A2530]"
        >
          <AlertCircle className="w-4 h-4 text-[#BA4A28] shrink-0 mt-0.5" />
          <span>{errors.form || serverError}</span>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={submitting}
        className="h-12 rounded-[6px] bg-[#D9603B] hover:bg-[#BA4A28] disabled:opacity-60 text-[#FBF4E6] text-sm font-medium transition-colors"
      >
        {submitting ? 'Sending request...' : 'Request to book'}
      </button>

      <p className="text-[11px] text-[#725563] leading-relaxed">
        This sends a stay request only—no payment is taken here. We will call you
        back to review dates and confirm details.
      </p>

      {/* Direct Call & Chat actions */}
      <div className="pt-2 border-t border-[#3A2530]/12 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <a
          href={SITE_CONFIG.contacts.phoneHref}
          className="inline-flex items-center justify-center gap-2 h-10 rounded-[6px] border border-[#3A2530]/25 hover:border-[#3A2530] text-[#3A2530] text-xs font-medium transition-colors"
        >
          <Phone className="w-3.5 h-3.5" strokeWidth={1.75} />
          Call to book
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 h-10 rounded-[6px] border border-[#3A2530]/25 hover:border-[#D9603B] hover:text-[#D9603B] text-[#3A2530] text-xs font-medium transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
          Chat with us
        </a>
      </div>
    </form>
  );
}
