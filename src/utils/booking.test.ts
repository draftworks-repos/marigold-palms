import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppHref,
  calculateNights,
  filterStays,
  formatINR,
  pexelsSized,
  pexelsSrcSet,
  validateBookingDates,
  validateBookingForm,
  validateContactForm,
} from './booking';
import { STAYS } from '../data/resortData';

test('pexelsSized and pexelsSrcSet rewrite w= query parameter cleanly', () => {
  const base = 'https://images.pexels.com/photos/123/pexels-photo-123.jpeg?auto=compress&cs=tinysrgb&w=1600';
  assert.equal(
    pexelsSized(base, 600),
    'https://images.pexels.com/photos/123/pexels-photo-123.jpeg?auto=compress&cs=tinysrgb&w=600'
  );
  const srcSet = pexelsSrcSet(base);
  assert.ok(srcSet.includes('w=600 600w'));
  assert.ok(srcSet.includes('w=1000 1000w'));
  assert.ok(srcSet.includes('w=1600 1600w'));
  assert.ok(srcSet.includes('w=2400 2400w'));
});

test('formatINR formats sample rupee estimates properly', () => {
  assert.equal(formatINR(11500), '₹11,500');
  assert.equal(formatINR(28500), '₹28,500');
});

test('validateBookingDates blocks past, reversed, same-day, and >30-night ranges', () => {
  const today = '2026-12-25';

  const past = validateBookingDates('2026-12-24', '2026-12-27', today);
  assert.equal(past.valid, false);
  assert.ok(past.checkInError);

  const sameDay = validateBookingDates('2026-12-28', '2026-12-28', today);
  assert.equal(sameDay.valid, false);
  assert.ok(sameDay.checkOutError);

  const reversed = validateBookingDates('2026-12-30', '2026-12-28', today);
  assert.equal(reversed.valid, false);
  assert.ok(reversed.checkOutError);

  const tooLong = validateBookingDates('2026-12-26', '2027-02-15', today);
  assert.equal(tooLong.valid, false);
  assert.ok(tooLong.checkOutError);

  const ok = validateBookingDates('2026-12-26', '2026-12-29', today);
  assert.equal(ok.valid, true);
  assert.equal(ok.nights, 3);
  assert.equal(calculateNights('2026-12-26', '2026-12-29'), 3);
});

test('validateBookingForm catches missing fields and honeypot triggers', () => {
  const today = '2026-12-25';
  const bot = validateBookingForm(
    {
      checkIn: '2026-12-26',
      checkOut: '2026-12-29',
      guests: 2,
      staySlug: 'seafoam-verandah-suite',
      name: 'Maya Rao',
      phone: '+91 98765 43210',
      email: 'maya@example.com',
      note: 'Late arrival',
      honeypot: 'spam-bot-value',
    },
    today
  );
  assert.equal(bot.valid, false);

  const valid = validateBookingForm(
    {
      checkIn: '2026-12-26',
      checkOut: '2026-12-29',
      guests: 2,
      staySlug: 'seafoam-verandah-suite',
      name: 'Maya Rao',
      phone: '+91 98765 43210',
      email: 'maya@example.com',
      note: 'Morning arrival if possible',
      honeypot: '',
    },
    today
  );
  assert.equal(valid.valid, true);
  assert.equal(valid.nights, 3);

  const badEmail = validateBookingForm(
    {
      checkIn: '2026-12-26',
      checkOut: '2026-12-29',
      guests: 2,
      staySlug: 'seafoam-verandah-suite',
      name: 'M',
      phone: '123',
      email: 'not-an-email',
      note: '',
    },
    today
  );
  assert.equal(badEmail.valid, false);
  assert.ok(badEmail.errors.name);
  assert.ok(badEmail.errors.phone);
  assert.ok(badEmail.errors.email);
});

test('validateContactForm validates inputs cleanly', () => {
  assert.equal(
    validateContactForm({
      name: 'Arjun',
      email: 'arjun@example.com',
      phone: '',
      message: 'Asking about a weekend stay in January.',
    }).valid,
    true
  );

  const bad = validateContactForm({
    name: '',
    email: 'bad',
    phone: '12',
    message: 'Hi',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.message);
});

test('filterStays filters by guest capacity and max sample price', () => {
  const all = filterStays(STAYS, { guests: 0, maxPrice: 30000 });
  assert.equal(all.length, 4);

  const fourPlus = filterStays(STAYS, { guests: 4, maxPrice: 20000 });
  assert.equal(fourPlus.length, 2);
  assert.ok(fourPlus.every((s) => s.maxGuests >= 4 && s.samplePrice <= 20000));

  const sixPlus = filterStays(STAYS, { guests: 6, maxPrice: 30000 });
  assert.equal(sixPlus.length, 1);
  assert.equal(sixPlus[0].slug, 'marigold-shore-house');

  const none = filterStays(STAYS, { guests: 6, maxPrice: 15000 });
  assert.equal(none.length, 0);
});

test('buildWhatsAppHref encodes message safely', () => {
  assert.equal(
    buildWhatsAppHref('+91 832 278 4410', 'Hello Marigold!'),
    'https://wa.me/918322784410?text=Hello%20Marigold!'
  );
});
