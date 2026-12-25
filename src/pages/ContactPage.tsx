import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { ASSETS } from '../data/resortData';
import {
  buildWhatsAppHref,
  validateContactForm,
  type ContactFormErrors,
} from '../utils/booking';
import { BookingRequestForm } from '../components/BookingRequestForm';
import { PostcardImage } from '../components/PostcardImage';

gsap.registerPlugin(useGSAP);

export function ContactPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  // Quick general contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.contact-rise', {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });
      return () => mm.revert();
    },
    { scope: pageRef }
  );

  const waHref = buildWhatsAppHref(
    SITE_CONFIG.contacts.whatsappNumber,
    SITE_CONFIG.contacts.whatsappGeneralText
  );

  async function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('idle');
    setServerError('');

    const result = validateContactForm({ name, email, phone, message, honeypot });
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch(SITE_CONFIG.web3formsEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: SITE_CONFIG.web3formsKey,
          subject: `General Inquiry — ${name.trim()}`,
          from_name: SITE_CONFIG.brandName,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
          botcheck: honeypot,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(
          data?.message || 'Unable to send your note right now. Please call us directly.'
        );
      }
      setStatus('success');
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      const fallback = SITE_CONFIG.web3formsKey
        ? err instanceof Error
          ? err.message
          : 'Unable to send your note right now.'
        : 'Form delivery key is not configured in this preview yet. Set VITE_WEB3FORMS_KEY in site config, or use Call to book / Chat with us directly.';
      setServerError(fallback);
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    'w-full h-11 px-3.5 rounded-[6px] bg-[#FBF4E6] border border-[#3A2530]/25 text-[#3A2530] text-sm placeholder:text-[#725563]/70 focus:outline-none focus:border-[#D9603B] transition-colors';

  return (
    <div ref={pageRef} className="bg-[#FBF4E6] pb-24">
      {/* Header */}
      <section className="gutter pt-12 sm:pt-16 pb-10 border-b border-[#3A2530]/15">
        <p className="contact-rise font-script text-[2.2rem] sm:text-[2.6rem] text-[#D9603B] leading-none mb-2">
          Say hello
        </p>
        <h1
          className="contact-rise font-display font-normal text-[#3A2530] leading-[0.98] tracking-[-0.025em] max-w-3xl"
          style={{ fontSize: 'clamp(2.6rem, 6vw, 5.2rem)' }}
        >
          Request a stay or <em className="italic">write to our desk</em>
        </h1>
        <p className="contact-rise mt-4 text-[1rem] text-[#563B48] max-w-2xl leading-relaxed">
          We reply to every postcard personally—by phone call or chat—never via
          automated checkout screens.
        </p>
      </section>

      {/* Main grid: Booking Request form left | Desk contacts & general note right */}
      <section className="gutter pt-12 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Booking request */}
          <div className="lg:col-span-7">
            <div className="rounded-[6px] bg-[#F3E9D2]/70 border border-[#3A2530]/16 p-6 sm:p-8">
              <div className="pb-5 mb-6 border-b border-[#3A2530]/14">
                <h2 className="font-display italic text-3xl text-[#3A2530]">
                  Request to book
                </h2>
                <p className="text-sm text-[#563B48] mt-1">
                  Share your dates, preferred stay, and contact details. We will
                  call to confirm everything.
                </p>
              </div>
              <BookingRequestForm id="request-booking" />
            </div>
          </div>

          {/* Desk info + quick general note */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-5">
              <PostcardImage
                src={ASSETS.story_small}
                alt="Sunny corner of the Marigold Palms resort desk"
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 1023px) 100vw, 40vw"
                tint="#BFE0D2"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={SITE_CONFIG.contacts.phoneHref}
                  className="inline-flex items-center justify-center gap-2 h-12 rounded-[6px] bg-[#3A2530] hover:bg-[#563B48] text-[#FBF4E6] text-sm font-medium transition-colors"
                >
                  <Phone className="w-4 h-4" strokeWidth={1.75} />
                  Call to book
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-12 rounded-[6px] border border-[#3A2530]/30 hover:border-[#D9603B] hover:text-[#D9603B] text-[#3A2530] text-sm font-medium transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                  Chat with us
                </a>
              </div>

              <div className="flex flex-col gap-3 pt-2 border-t border-[#3A2530]/14 text-sm text-[#3A2530]">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#D9603B] shrink-0 mt-1"
                    strokeWidth={1.75}
                  />
                  <span>
                    {SITE_CONFIG.contacts.addressLine1},{' '}
                    {SITE_CONFIG.contacts.addressLine2}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail
                    className="w-4 h-4 text-[#D9603B] shrink-0"
                    strokeWidth={1.75}
                  />
                  <a
                    href={SITE_CONFIG.contacts.emailHref}
                    className="hover:text-[#D9603B] transition-colors"
                  >
                    {SITE_CONFIG.contacts.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock
                    className="w-4 h-4 text-[#D9603B] shrink-0"
                    strokeWidth={1.75}
                  />
                  <span>{SITE_CONFIG.contacts.hours}</span>
                </div>
              </div>
            </div>

            {/* General note form */}
            <div className="pt-6 border-t border-[#3A2530]/15 flex flex-col gap-4">
              <h2 className="font-display italic text-2xl text-[#3A2530]">
                Send a general note
              </h2>

              {status === 'success' ? (
                <div
                  role="status"
                  className="rounded-[6px] bg-[#BFE0D2]/45 border border-[#3A2530]/20 p-5 flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#3A2530] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                  />
                  <div className="flex flex-col gap-2">
                    <p className="text-sm font-medium text-[#3A2530]">
                      Message received. Our desk will reply soon.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="text-xs font-medium text-[#D9603B] hover:underline w-fit"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} noValidate className="flex flex-col gap-3.5">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-botcheck">Leave blank</label>
                    <input
                      id="contact-botcheck"
                      type="text"
                      name="botcheck"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#3A2530] mb-1">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className={inputClass}
                      required
                    />
                    {errors.name && <p className="mt-1 text-xs text-[#BA4A28]">{errors.name}</p>}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#3A2530] mb-1">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={inputClass}
                        required
                      />
                      {errors.email && <p className="mt-1 text-xs text-[#BA4A28]">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-medium text-[#3A2530] mb-1">
                        Phone (optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 ..."
                        className={inputClass}
                      />
                      {errors.phone && <p className="mt-1 text-xs text-[#BA4A28]">{errors.phone}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#3A2530] mb-1">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ask about bicycle rides, airport pickup, or celebrations..."
                      className="w-full p-3.5 rounded-[6px] bg-[#FBF4E6] border border-[#3A2530]/25 text-[#3A2530] text-sm placeholder:text-[#725563]/70 focus:outline-none focus:border-[#D9603B] transition-colors resize-y"
                      required
                    />
                    {errors.message && <p className="mt-1 text-xs text-[#BA4A28]">{errors.message}</p>}
                  </div>
                  {(errors.form || serverError) && (
                    <div
                      role="alert"
                      className="rounded-[6px] bg-[#D9603B]/12 border border-[#D9603B]/40 p-3 flex items-start gap-2 text-xs text-[#3A2530]"
                    >
                      <AlertCircle className="w-4 h-4 text-[#BA4A28] shrink-0 mt-0.5" />
                      <span>{errors.form || serverError}</span>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="h-11 rounded-[6px] bg-[#3A2530] hover:bg-[#D9603B] disabled:opacity-60 text-[#FBF4E6] text-sm font-medium transition-colors"
                  >
                    {submitting ? 'Sending...' : 'Send message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
