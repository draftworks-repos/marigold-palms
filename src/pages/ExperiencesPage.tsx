import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';
import { EXPERIENCES } from '../data/resortData';
import { PostcardImage } from '../components/PostcardImage';
import { GlidingBird, MarigoldMark } from '../components/ResortMotifs';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ExperiencesPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.exp-hero-rise', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.utils.toArray<HTMLElement>('.exp-row').forEach((row) => {
          gsap.from(row, {
            y: 28,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: row,
              start: 'top 88%',
              once: true,
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className="bg-[#FBF4E6] pb-24">
      {/* Intro */}
      <section className="gutter pt-12 sm:pt-16 pb-12 border-b border-[#3A2530]/15 relative overflow-x-clip">
        <GlidingBird
          className="hidden md:block absolute right-[clamp(24px,6vw,100px)] top-12 w-24 h-auto pointer-events-none"
          color="#3A2530"
          flip
        />
        <p className="exp-hero-rise font-script text-[2.2rem] sm:text-[2.6rem] text-[#D9603B] leading-none mb-2">
          Slow pursuits
        </p>
        <h1
          className="exp-hero-rise font-display font-normal text-[#3A2530] leading-[0.98] tracking-[-0.025em] max-w-4xl"
          style={{ fontSize: 'clamp(2.6rem, 6vw, 5.2rem)' }}
        >
          Unplanned hours filled with <em className="italic">sun & salt air</em>
        </h1>
        <p className="exp-hero-rise mt-4 text-[1rem] text-[#563B48] max-w-2xl leading-relaxed">
          From sunrise bicycle lanes to lantern-lit courtyard tables, everything
          at Marigold Palms moves at postcard pace.
        </p>
      </section>

      {/* Editorial alternating list */}
      <section className="gutter pt-8 sm:pt-12 flex flex-col">
        {EXPERIENCES.map((exp, idx) => {
          const reverse = idx % 2 === 1;
          return (
            <article
              key={exp.id}
              className="exp-row py-10 sm:py-14 border-b border-[#3A2530]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div
                className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
              >
                <div
                  className="p-3 sm:p-4 rounded-[6px] postcard-shadow"
                  style={{ backgroundColor: exp.tint }}
                >
                  <PostcardImage
                    src={exp.image}
                    alt={exp.imageAlt}
                    aspectClass="aspect-[16/10]"
                    sizes="(max-width: 1023px) 100vw, 46vw"
                    tint={exp.tint}
                    className="rounded-[4px]"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-6 flex flex-col gap-4 ${
                  reverse ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div className="flex items-center gap-3 text-xs font-medium text-[#725563]">
                  <span className="tabular-nums text-[#D9603B]">{exp.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{exp.timeLabel}</span>
                </div>
                <h2
                  className="font-display italic font-normal text-[#3A2530] leading-[1.04]"
                  style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)' }}
                >
                  {exp.title}
                </h2>
                <p className="text-[1rem] text-[#563B48] leading-relaxed max-w-xl">
                  {exp.description}
                </p>
                <ul className="pt-2 flex flex-col gap-2 text-sm text-[#3A2530]">
                  {exp.details.map((d) => (
                    <li key={d} className="flex items-center gap-2.5">
                      <MarigoldMark size={14} />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </section>

      {/* CTA band */}
      <section className="gutter pt-16">
        <div className="rounded-[6px] bg-[#3A2530] text-[#FBF4E6] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <p className="font-script text-3xl text-[#F5DC8C] leading-none">
              Plan your days
            </p>
            <h2 className="font-display italic text-2xl sm:text-4xl font-normal">
              Tell us what makes a perfect week for you.
            </h2>
          </div>
          <Link
            to="/contact#request-booking"
            className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-[6px] bg-[#D9603B] hover:bg-[#BA4A28] text-[#FBF4E6] text-sm font-medium shrink-0 transition-colors"
          >
            Request to book
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>
      </section>
    </div>
  );
}
