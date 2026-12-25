import type { Stay } from '../data/resortData';

export const PEXELS_WIDTHS = [600, 1000, 1600, 2400] as const;

/**
 * Returns the Pexels URL adjusted to a specific w= width.
 */
export function pexelsSized(url: string, width: number): string {
  if (!url) return url;
  if (/([?&])w=\d+/.test(url)) {
    return url.replace(/([?&])w=\d+/, `$1w=${width}`);
  }
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}w=${width}`;
}

/**
 * Builds a responsive Pexels srcset string using w=600, 1000, 1600, 2400.
 */
export function pexelsSrcSet(
  url: string,
  widths: readonly number[] = PEXELS_WIDTHS
): string {
  return widths.map((w) => `${pexelsSized(url, w)} ${w}w`).join(', ');
}

/**
 * Formats an integer amount in Indian Rupees (e.g. ₹11,500).
 */
export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(safe);
}

/**
 * Returns today's local date in YYYY-MM-DD format.
 */
export function getTodayISO(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Parses a YYYY-MM-DD string strictly into UTC midnight ms, or null if invalid.
 */
export function parseISODateStrict(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt.getTime();
}

/**
 * Calculates whole nights between two YYYY-MM-DD strings. Returns 0 if invalid.
 */
export function calculateNights(checkIn: string, checkOut: string): number {
  const start = parseISODateStrict(checkIn);
  const end = parseISODateStrict(checkOut);
  if (start === null || end === null || end <= start) return 0;
  return Math.round((end - start) / 86_400_000);
}

export interface DateValidationResult {
  valid: boolean;
  checkInError?: string;
  checkOutError?: string;
  nights: number;
}

export function validateBookingDates(
  checkIn: string,
  checkOut: string,
  todayISO: string = getTodayISO()
): DateValidationResult {
  const todayMs = parseISODateStrict(todayISO);
  const inMs = parseISODateStrict(checkIn);
  const outMs = parseISODateStrict(checkOut);

  let checkInError: string | undefined;
  let checkOutError: string | undefined;

  if (!checkIn) {
    checkInError = 'Choose a check-in date.';
  } else if (inMs === null) {
    checkInError = 'Enter a valid check-in date.';
  } else if (todayMs !== null && inMs < todayMs) {
    checkInError = 'Check-in cannot be in the past.';
  }

  if (!checkOut) {
    checkOutError = 'Choose a check-out date.';
  } else if (outMs === null) {
    checkOutError = 'Enter a valid check-out date.';
  } else if (inMs !== null && outMs <= inMs) {
    checkOutError = 'Check-out must be after check-in.';
  } else if (inMs !== null && (outMs - inMs) / 86_400_000 > 30) {
    checkOutError = 'For stays longer than 30 nights, please call us directly.';
  }

  const nights = !checkInError && !checkOutError ? calculateNights(checkIn, checkOut) : 0;
  return {
    valid: !checkInError && !checkOutError,
    checkInError,
    checkOutError,
    nights,
  };
}

export interface BookingFormInput {
  checkIn: string;
  checkOut: string;
  guests: number;
  staySlug: string;
  name: string;
  phone: string;
  email: string;
  note: string;
  honeypot?: string;
}

export type BookingFormErrors = Partial<
  Record<keyof BookingFormInput | 'form', string>
>;

export function validateBookingForm(
  input: BookingFormInput,
  todayISO: string = getTodayISO()
): { valid: boolean; errors: BookingFormErrors; nights: number } {
  const errors: BookingFormErrors = {};

  if (input.honeypot && input.honeypot.trim().length > 0) {
    return {
      valid: false,
      errors: { form: 'Unable to send this request.' },
      nights: 0,
    };
  }

  const dates = validateBookingDates(input.checkIn, input.checkOut, todayISO);
  if (dates.checkInError) errors.checkIn = dates.checkInError;
  if (dates.checkOutError) errors.checkOut = dates.checkOutError;

  if (!Number.isInteger(input.guests) || input.guests < 1 || input.guests > 6) {
    errors.guests = 'Select between 1 and 6 guests.';
  }

  if (!input.staySlug.trim()) {
    errors.staySlug = 'Choose a preferred stay.';
  }

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const phoneDigits = input.phone.replace(/\D/g, '');
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Enter a valid phone number so we can call you.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    nights: dates.nights,
  };
}

export interface ContactFormInput {
  name: string;
  email: string;
  phone: string;
  message: string;
  honeypot?: string;
}

export type ContactFormErrors = Partial<
  Record<keyof ContactFormInput | 'form', string>
>;

export function validateContactForm(input: ContactFormInput): {
  valid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};

  if (input.honeypot && input.honeypot.trim().length > 0) {
    return {
      valid: false,
      errors: { form: 'Unable to send this message.' },
    };
  }

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (input.phone.trim().length > 0) {
    const phoneDigits = input.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      errors.phone = 'Enter a valid phone number or leave it blank.';
    }
  }

  if (input.message.trim().length < 10) {
    errors.message = 'Write a short note (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface StayFilters {
  guests: number; // 0 means Any
  maxPrice: number;
}

export function filterStays(stays: readonly Stay[], filters: StayFilters): Stay[] {
  return stays.filter((stay) => {
    const fitsGuests = filters.guests <= 0 || stay.maxGuests >= filters.guests;
    const fitsPrice = stay.samplePrice <= filters.maxPrice;
    return fitsGuests && fitsPrice;
  });
}

export function buildWhatsAppHref(number: string, text: string): string {
  const cleanNumber = number.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}
