import React, { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, Check } from 'lucide-react';
import { STAYS } from '../data/resortData';
import { formatINR } from '../utils/booking';
import { PostcardImage } from '../components/PostcardImage';
import { BookingRequestForm } from '../components/BookingRequestForm';
import { StayPostcard } from '../components/StayPostcard';
import { NotFoundPage } from './NotFoundPage';

gsap.registerPlugin(useGSAP);

export function StayDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const stay = STAYS.find((s) => s.slug === slug);
  const pageRef = useRef<HTMLDivElement>(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.detail-rise', {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });
      return () => mm.revert();
    },
    { scope: pageRef, dependencies: [slug] }
  );

  if (!stay) {
    return <NotFoundPage />;
  }

  const safeIdx = activePhotoIdx < stay.gallery.length ? activePhotoIdx : 0;
  const activePhoto = stay.gallery[safeIdx];
  const otherStays = STAYS.filter((s) => s.slug !== stay.slug).slice(0, 3);

  function scrollToBookingForm() {
    const el = document.getElementById('stay-booking-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div ref={pageRef} className="bg-[#FBF4E6] pb-28 lg:pb-24">
      {/* Breadcrumb & title header */}
      <section className="gutter pt-8 sm:pt-12 pb-8 border-b border-[#3A2530]/15">
        <Link
          to="/stays"
          className="inline-flex items-center gap-2 text-sm text-[#563B48] hover:text-[#D9603B] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
          Back to stays
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="detail-rise flex items-center gap-2 text-xs text-[#563B48]">
              <span>{stay.kicker}</span>
              <span aria-hidden="true">·</span>
              <span>{stay.category}</span>
              <span aria-hidden="true">·</span>
              <span>Up to {stay.maxGuests} guests</span>
              <span aria-hidden="true">·</span>
              <span>{stay.sizeSqm} sq m</span>
            </div>
            <h1
              className="detail-rise font-display italic font-normal text-[#3A2530] leading-[0.98] tracking-[-0.025em]"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5.2rem)' }}
            >
              {stay.name}
            </h1>
            <p className="detail-rise text-[1.05rem] text-[#563B48] max-w-2xl leading-relaxed">
              {stay.tagline}
            </p>
          </div>

          <div
            className="detail-rise rounded-[6px] px-5 py-3.5 shrink-0 self-start lg:self-end"
            style={{ backgroundColor: stay.tint }}
          >
            <span className="text-xs text-[#3A2530]/80 block">
              Sample estimate per night
            </span>
            <span className="font-display text-3xl font-medium tabular-nums text-[#3A2530]">
              {formatINR(stay.samplePrice)}
            </span>
          </div>
        </div>
      </section>

      {/* Main split: Gallery & Editorial left | Sticky booking request card right */}
      <section className="gutter pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-10">
            {/* Gallery */}
            <div className="flex flex-col gap-3.5">
              <PostcardImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 1023px) 100vw, 62vw"
                tint={stay.tint}
                eager
              />
              <div className="flex items-center justify-between text-xs text-[#563B48] px-0.5">
                <span>{activePhoto.caption}</span>
                <span className="tabular-nums">
                  {safeIdx + 1} / {stay.gallery.length}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {stay.gallery.map((photo, idx) => {
                  const selected = idx === safeIdx;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setActivePhotoIdx(idx)}
                      aria-label={`View gallery image ${idx + 1}: ${photo.caption}`}
                      aria-pressed={selected}
                      className={`rounded-[6px] overflow-hidden border-2 transition-colors ${
                        selected
                          ? 'border-[#D9603B]'
                          : 'border-transparent hover:border-[#3A2530]/35'
                      }`}
                    >
                      <PostcardImage
                        src={photo.src}
                        alt={photo.alt}
                        aspectClass="aspect-[4/3]"
                        sizes="240px"
                        tint={stay.tint}
                        className="rounded-none"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-4 pt-6 border-t border-[#3A2530]/15">
              <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#3A2530]">
                Inside the stay
              </h2>
              {stay.longDescription.map((para, i) => (
                <p
                  key={i}
                  className="text-[1rem] text-[#563B48] leading-relaxed max-w-2xl"
                >
                  {para}
                </p>
              ))}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-[#3A2530]">
                {stay.highlights.map((h) => (
                  <span key={h} className="inline-flex items-center gap-2">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#D9603B]"
                      aria-hidden="true"
                    />
                    {h}
                  </span>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="flex flex-col gap-5 pt-8 border-t border-[#3A2530]/15">
              <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#3A2530]">
                Thoughtful details & amenities
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
                {stay.amenities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 py-2 border-b border-[#3A2530]/10 text-[0.95rem] text-[#3A2530]"
                  >
                    <Check
                      className="w-4 h-4 text-[#D9603B] shrink-0 mt-1"
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: sticky booking request card */}
          <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-[96px]">
            <div
              id="stay-booking-form"
              className="scroll-mt-24 rounded-[6px] bg-[#F3E9D2]/75 border border-[#3A2530]/16 p-5 sm:p-7 flex flex-col gap-5"
            >
              <div className="pb-4 border-b border-[#3A2530]/14 flex items-baseline justify-between gap-3">
                <div>
                  <p className="font-script text-2xl text-[#D9603B] leading-none">
                    Stay request
                  </p>
                  <h2 className="font-display italic text-2xl text-[#3A2530] mt-1">
                    {stay.name}
                  </h2>
                </div>
                <span className="font-display text-xl font-medium tabular-nums text-[#3A2530] shrink-0">
                  {formatINR(stay.samplePrice)}
                  <span className="font-sans text-xs font-normal text-[#725563]">
                    {' '}
                    /night
                  </span>
                </span>
              </div>

              <BookingRequestForm
                key={stay.slug}
                defaultStaySlug={stay.slug}
                compact
                id={`detail-${stay.slug}`}
              />
            </div>
          </aside>
        </div>
      </section>

      {/* Other stays */}
      <section className="gutter mt-20 pt-14 border-t border-[#3A2530]/15">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-display italic text-3xl text-[#3A2530]">
            More postcards to explore
          </h2>
          <Link
            to="/stays"
            className="text-sm font-medium text-[#3A2530] hover:text-[#D9603B] border-b border-[#3A2530]/35 pb-0.5 transition-colors"
          >
            All stays
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherStays.map((item) => (
            <StayPostcard key={item.slug} stay={item} />
          ))}
        </div>
      </section>

      {/* Mobile/Tablet sticky bottom Book bar (compact height <= 68px) */}
      <div className="lg:hidden fixed left-0 right-0 bottom-0 z-30 bg-[#FBF4E6]/96 backdrop-blur-sm border-t border-[#3A2530]/18 px-4 py-2.5 flex items-center justify-between gap-3">
        <div>
          <span className="text-[0.7rem] text-[#725563] block leading-none">
            Sample / night
          </span>
          <span className="font-display text-xl font-medium tabular-nums text-[#3A2530]">
            {formatINR(stay.samplePrice)}
          </span>
        </div>
        <button
          type="button"
          onClick={scrollToBookingForm}
          className="h-11 px-6 rounded-[6px] bg-[#D9603B] hover:bg-[#BA4A28] text-[#FBF4E6] text-sm font-medium transition-colors"
        >
          Book
        </button>
      </div>
    </div>
  );
}
