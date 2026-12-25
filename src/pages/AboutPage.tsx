import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';
import { ABOUT_COPY, ASSETS, STORY_FACTS } from '../data/resortData';
import { PostcardImage } from '../components/PostcardImage';
import { MarigoldMark } from '../components/ResortMotifs';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.about-rise', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.utils.toArray<HTMLElement>('.about-count').forEach((el) => {
          const target = Number(el.dataset.target || '0');
          const suffix = el.dataset.suffix || '';
          ScrollTrigger.create({
            trigger: el,
            start: 'top 90%',
            once: true,
            onEnter: () => {
              const obj = { val: 0 };
              gsap.to(obj, {
                val: target,
                duration: 1.15,
                ease: 'power2.out',
                onUpdate: () => {
                  el.textContent = `${Math.round(obj.val)}${suffix}`;
                },
              });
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
      <section className="gutter pt-12 sm:pt-16 pb-10">
        <div className="flex items-center gap-3 mb-2">
          <p className="about-rise font-script text-[2.2rem] sm:text-[2.6rem] text-[#D9603B] leading-none">
            {ABOUT_COPY.script}
          </p>
          <MarigoldMark size={26} />
        </div>
        <h1
          className="about-rise font-display font-normal text-[#3A2530] leading-[0.98] tracking-[-0.025em] max-w-4xl"
          style={{ fontSize: 'clamp(2.6rem, 6vw, 5.2rem)' }}
        >
          {ABOUT_COPY.title}
        </h1>
        <p className="about-rise mt-5 text-[1.05rem] text-[#563B48] max-w-2xl leading-relaxed">
          {ABOUT_COPY.intro}
        </p>
      </section>

      {/* Wide rectangular about_wide hero frame */}
      <section className="gutter pb-16 sm:pb-24">
        <PostcardImage
          src={ASSETS.about_wide}
          alt="Wide view across Marigold Palms courtyard and tropical grounds"
          aspectClass="aspect-[16/9] lg:aspect-[21/9]"
          sizes="100vw"
          fallbackWidth={2400}
          tint="#BFE0D2"
          eager
        />
        <p className="mt-3 text-xs text-[#725563]">{ABOUT_COPY.wideCaption}</p>
      </section>

      {/* Portrait + narrative + sample facts */}
      <section className="bg-[#F3E9D2]/60 py-16 sm:py-24 border-y border-[#3A2530]/14">
        <div className="gutter grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <PostcardImage
              src={ASSETS.story_portrait}
              alt="Sunlit coastal resort architecture framed vertically"
              aspectClass="aspect-[4/5]"
              sizes="(max-width: 1023px) 100vw, 40vw"
              tint="#F6BE98"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex flex-col gap-6">
              {ABOUT_COPY.ethos.map((item) => (
                <div
                  key={item.number}
                  className="pb-6 border-b border-[#3A2530]/16 flex flex-col gap-2"
                >
                  <span className="text-xs font-medium text-[#D9603B] tabular-nums">
                    {item.number}
                  </span>
                  <h2 className="font-display italic text-2xl sm:text-3xl font-normal text-[#3A2530]">
                    {item.title}
                  </h2>
                  <p className="text-[0.98rem] text-[#563B48] leading-relaxed max-w-xl">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
              {STORY_FACTS.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-1">
                  <span
                    className="about-count font-display italic text-[2.6rem] leading-none text-[#D9603B] tabular-nums"
                    data-target={fact.value}
                    data-suffix={fact.suffix}
                  >
                    {fact.value}
                    {fact.suffix}
                  </span>
                  <span className="text-sm font-medium text-[#3A2530] mt-1">
                    {fact.label}
                  </span>
                  <span className="text-xs text-[#725563]">{fact.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Small photo + closing CTA */}
      <section className="gutter pt-16 sm:pt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5">
          <PostcardImage
            src={ASSETS.story_small}
            alt="Intimate sunlit corner at Marigold Palms"
            aspectClass="aspect-[4/3]"
            sizes="(max-width: 1023px) 100vw, 40vw"
            tint="#F5DC8C"
          />
        </div>
        <div className="lg:col-span-7 flex flex-col gap-4">
          <p className="font-script text-3xl text-[#D9603B] leading-none">
            Come visit
          </p>
          <h2 className="font-display italic font-normal text-3xl sm:text-4xl text-[#3A2530]">
            Ready to write your own postcard?
          </h2>
          <p className="text-[1rem] text-[#563B48] max-w-xl leading-relaxed">
            Explore our four stay moods or send a quick request with your ideal
            dates—we will call you personally to confirm every detail.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/stays"
              className="inline-flex items-center gap-2 h-12 px-6 rounded-[6px] bg-[#3A2530] hover:bg-[#D9603B] text-[#FBF4E6] text-sm font-medium transition-colors"
            >
              Browse stays
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center h-12 px-6 rounded-[6px] border border-[#3A2530]/25 hover:border-[#3A2530] text-[#3A2530] text-sm font-medium transition-colors"
            >
              Contact desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
