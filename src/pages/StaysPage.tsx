import React, { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SlidersHorizontal, X, RotateCcw } from 'lucide-react';
import { STAYS } from '../data/resortData';
import { filterStays, formatINR } from '../utils/booking';
import { StayPostcard } from '../components/StayPostcard';
import { GlidingBird } from '../components/ResortMotifs';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MIN_PRICE = 10000;
const MAX_PRICE = 30000;

export function StaysPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [guests, setGuests] = useState<number>(0); // 0 = Any
  const [maxPrice, setMaxPrice] = useState<number>(MAX_PRICE);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filtered = useMemo(
    () => filterStays(STAYS, { guests, maxPrice }),
    [guests, maxPrice]
  );

  const hasActiveFilter = guests > 0 || maxPrice < MAX_PRICE;

  function resetFilters() {
    setGuests(0);
    setMaxPrice(MAX_PRICE);
  }

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.stays-hero-rise', {
          y: 26,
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

  const filterControls = (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end gap-6 lg:gap-10 flex-1">
        {/* Guest selector */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-[#563B48]">Guests</span>
          <div
            role="group"
            aria-label="Filter by number of guests"
            className="flex flex-wrap items-center gap-1.5"
          >
            {[
              { value: 0, label: 'Any' },
              { value: 2, label: '2+' },
              { value: 4, label: '4+' },
              { value: 6, label: '6' },
            ].map((opt) => {
              const active = guests === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setGuests(opt.value)}
                  aria-pressed={active}
                  className={`h-10 px-4 rounded-[6px] text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#3A2530] text-[#FBF4E6]'
                      : 'border border-[#3A2530]/22 text-[#3A2530] hover:border-[#D9603B] hover:text-[#D9603B]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Max price slider */}
        <div className="flex flex-col gap-2 flex-1 max-w-sm">
          <div className="flex items-center justify-between gap-3">
            <label
              htmlFor="stays-price-filter"
              className="text-xs font-medium text-[#563B48]"
            >
              Max sample rate / night
            </label>
            <span className="font-display text-base font-medium tabular-nums text-[#3A2530]">
              {formatINR(maxPrice)}
            </span>
          </div>
          <input
            id="stays-price-filter"
            type="range"
            min={MIN_PRICE}
            max={MAX_PRICE}
            step={500}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="coral-range w-full my-2"
          />
          <div className="flex items-center justify-between text-[0.7rem] text-[#725563] tabular-nums">
            <span>{formatINR(MIN_PRICE)}</span>
            <span>{formatINR(MAX_PRICE)}</span>
          </div>
        </div>
      </div>

      {/* Reset & count summary (no room availability claims) */}
      <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0">
        <span className="text-xs text-[#563B48] tabular-nums">
          Showing {filtered.length} {filtered.length === 1 ? 'postcard' : 'postcards'}
        </span>
        {hasActiveFilter && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[6px] border border-[#3A2530]/25 text-xs font-medium text-[#3A2530] hover:border-[#D9603B] hover:text-[#D9603B] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
            Reset
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div ref={pageRef} className="bg-[#FBF4E6] min-h-screen pb-20 sm:pb-28">
      {/* Header band */}
      <section className="gutter pt-12 sm:pt-16 pb-10 border-b border-[#3A2530]/15 relative overflow-x-clip">
        <GlidingBird
          className="hidden md:block absolute right-[clamp(24px,6vw,100px)] top-12 w-24 h-auto opacity-85 pointer-events-none"
          color="#3A2530"
          flip
        />
        <p className="stays-hero-rise font-script text-[2.2rem] sm:text-[2.6rem] text-[#D9603B] leading-none mb-2">
          Stay collection
        </p>
        <h1
          className="stays-hero-rise font-display font-normal text-[#3A2530] leading-[0.98] tracking-[-0.025em] max-w-3xl"
          style={{ fontSize: 'clamp(2.6rem, 6vw, 5.2rem)' }}
        >
          Four sunny corners, dressed in <em className="italic">vintage calm</em>
        </h1>
        <p className="stays-hero-rise mt-4 text-[1rem] text-[#563B48] max-w-2xl leading-relaxed">
          Browse our suites, villas, orchard bungalow, and shore house. All prices
          below are illustrative sample ₹ estimates per night.
        </p>
      </section>

      {/* Desktop inline filter bar */}
      <section
        aria-label="Filter stays"
        className="hidden lg:block gutter py-7 border-b border-[#3A2530]/15 bg-[#F3E9D2]/45"
      >
        {filterControls}
      </section>

      {/* Mobile & Tablet filter bar trigger */}
      <div className="lg:hidden gutter py-4 border-b border-[#3A2530]/15 bg-[#F3E9D2]/45 flex items-center justify-between gap-3">
        <span className="text-sm text-[#563B48] tabular-nums">
          {filtered.length} {filtered.length === 1 ? 'stay shown' : 'stays shown'}
        </span>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-haspopup="dialog"
          className="inline-flex items-center gap-2 h-10 px-4 rounded-[6px] bg-[#3A2530] text-[#FBF4E6] text-sm font-medium transition-colors"
        >
          <SlidersHorizontal className="w-4 h-4" strokeWidth={1.75} />
          Filter{hasActiveFilter ? ' (active)' : ''}
        </button>
      </div>

      {/* Stay cards grid */}
      <section className="gutter pt-10 sm:pt-14">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-7">
            {filtered.map((stay) => (
              <div key={stay.slug} className="flex flex-col gap-3">
                <StayPostcard stay={stay} />
                <div className="px-1 flex items-center justify-between text-xs text-[#563B48]">
                  <span>Up to {stay.maxGuests} guests</span>
                  <span aria-hidden="true">·</span>
                  <span>{stay.sizeSqm} sq m</span>
                  <span aria-hidden="true">·</span>
                  <span>{stay.bedLabel}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center flex flex-col items-center gap-4 border border-[#3A2530]/16 rounded-[6px] bg-[#F3E9D2]/40 px-6">
            <p className="font-script text-3xl text-[#D9603B] leading-none">
              Nothing in that range
            </p>
            <h2 className="font-display italic text-2xl text-[#3A2530]">
              Try widening your guest count or sample price.
            </h2>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 h-11 px-6 rounded-[6px] bg-[#3A2530] hover:bg-[#D9603B] text-[#FBF4E6] text-sm font-medium transition-colors"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>

      {/* Bottom drawer filter sheet (mobile & tablet) */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-200 ${
          drawerOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!drawerOpen}
      >
        <button
          type="button"
          aria-label="Close filter drawer backdrop"
          onClick={() => setDrawerOpen(false)}
          tabIndex={drawerOpen ? 0 : -1}
          className="absolute inset-0 bg-[#3A2530]/55 border-0 w-full h-full"
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter stays"
          className={`absolute left-0 right-0 bottom-0 bg-[#FBF4E6] text-[#3A2530] rounded-t-[10px] border-t border-[#3A2530]/20 p-6 pb-8 flex flex-col gap-6 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            drawerOpen ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <div className="flex items-center justify-between pb-4 border-b border-[#3A2530]/15">
            <h2 className="font-display italic text-2xl text-[#3A2530]">
              Filter stays
            </h2>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              tabIndex={drawerOpen ? 0 : -1}
              aria-label="Close filter drawer"
              className="w-10 h-10 inline-flex items-center justify-center rounded-[6px] border border-[#3A2530]/20 text-[#3A2530]"
            >
              <X className="w-5 h-5" strokeWidth={1.75} />
            </button>
          </div>

          {filterControls}

          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="h-12 rounded-[6px] bg-[#D9603B] text-[#FBF4E6] text-sm font-medium"
          >
            Show {filtered.length} {filtered.length === 1 ? 'stay' : 'stays'}
          </button>
        </div>
      </div>
    </div>
  );
}
