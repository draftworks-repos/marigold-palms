import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';
import {
  ASSETS,
  DAY_MOMENTS,
  HOME_COPY,
  STAYS,
  STORY_FACTS,
} from '../data/resortData';
import { PostcardImage } from '../components/PostcardImage';
import { StayPostcard } from '../components/StayPostcard';
import { HomeInsideList } from '../components/HomeInsideList';
import { HomeMemoriesStrip } from '../components/HomeMemoriesStrip';
import { GlidingBird, MarigoldMark, SmallBird } from '../components/ResortMotifs';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroFrameRef = useRef<HTMLDivElement>(null);
  const staysWrapRef = useRef<HTMLDivElement>(null);
  const daySectionRef = useRef<HTMLElement>(null);
  const dayTrackRef = useRef<HTMLDivElement>(null);
  const closingImgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Reduced motion fallback ensures everything stays crisp and visible
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Hero headline words rise softly on load (crisp and quick so content is immediately readable)
        gsap.from('.hero-rise', {
          y: 18,
          opacity: 0.01,
          duration: 0.55,
          stagger: 0.045,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        // Birds gentle glide drift
        gsap.to('.hero-bird-left', {
          x: 24,
          y: -14,
          rotation: 3,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to('.hero-bird-right', {
          x: -20,
          y: -10,
          rotation: -3,
          duration: 4.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // Expanding hero_main frame on scroll (uses scale/clip-path only)
        if (heroFrameRef.current) {
          gsap.fromTo(
            heroFrameRef.current,
            { clipPath: 'inset(0% 5% 0% 5% round 6px)', scale: 0.96 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 0px)',
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: heroFrameRef.current,
                start: 'top 90%',
                end: 'top 20%',
                scrub: 0.6,
              },
            }
          );
        }

        // Gentle image wipe-in on story photos
        gsap.utils.toArray<HTMLElement>('.wipe-in').forEach((el) => {
          gsap.from(el, {
            clipPath: 'inset(10% 0% 0% 0% round 6px)',
            y: 24,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity,clipPath',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });

        // Story count-up numbers: keep final values in DOM until entered, then animate up cleanly
        gsap.utils.toArray<HTMLElement>('.count-up').forEach((el) => {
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

        // Closing parallax (transform only)
        if (closingImgRef.current) {
          gsap.fromTo(
            closingImgRef.current,
            { yPercent: -8, scale: 1.12 },
            {
              yPercent: 8,
              scale: 1.12,
              ease: 'none',
              scrollTrigger: {
                trigger: closingImgRef.current.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });

      // Desktop & Laptop (>= 1024px) choreography: fan-out postcards + pinned day-here scroll
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        // 2. Stay postcards start stacked near centre and fan out on scroll
        if (staysWrapRef.current) {
          const cards = staysWrapRef.current.querySelectorAll<HTMLElement>('.fan-card');
          const offsetsX = ['130%', '45%', '-45%', '-130%'];
          const startRotations = [-9, 6, -4, 9];
          const endRotations = STAYS.map((s) => s.tiltDeg);

          gsap.fromTo(
            cards,
            {
              x: (i) => offsetsX[i] || '0%',
              y: (i) => (i % 2 === 0 ? 18 : -10),
              rotation: (i) => startRotations[i] || 0,
            },
            {
              x: 0,
              y: 0,
              rotation: (i) => endRotations[i] || 0,
              duration: 0.9,
              ease: 'power2.out',
              stagger: 0.04,
              clearProps: 'willChange',
              scrollTrigger: {
                trigger: staysWrapRef.current,
                start: 'top 82%',
                end: 'center 52%',
                scrub: 0.7,
              },
            }
          );
        }

        // 3. A day here: pinned horizontal scroll across day_1 to day_4
        if (daySectionRef.current && dayTrackRef.current) {
          const getDistance = () => {
            if (!dayTrackRef.current) return 0;
            return Math.max(0, dayTrackRef.current.scrollWidth - window.innerWidth + 120);
          };

          gsap.to(dayTrackRef.current, {
            x: () => -getDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: daySectionRef.current,
              pin: true,
              scrub: 0.7,
              start: 'top top',
              end: () => `+=${Math.max(900, getDistance())}`,
              invalidateOnRefresh: true,
            },
          });
        }
      });

      return () => {
        mm.revert();
      };
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className="w-full overflow-x-clip">
      {/* 1. HERO */}
      <section className="relative bg-[#FBF4E6] paper-grain pt-7 sm:pt-10 md:pt-10 pb-0 overflow-x-clip">
        <div className="gutter relative z-10 text-center flex flex-col items-center">
          {/* Gliding birds */}
          <GlidingBird
            className="hero-bird-left hidden sm:block absolute left-[clamp(16px,6vw,120px)] top-3 md:top-6 w-16 md:w-24 lg:w-28 h-auto pointer-events-none"
            color="#3A2530"
          />
          <SmallBird
            className="hero-bird-left hidden md:block absolute left-[clamp(110px,19vw,270px)] top-0 w-9 h-auto pointer-events-none"
            color="#3A2530"
          />
          <GlidingBird
            className="hero-bird-right hidden sm:block absolute right-[clamp(16px,6vw,120px)] top-2 md:top-6 w-20 md:w-28 lg:w-32 h-auto pointer-events-none"
            color="#3A2530"
            flip
          />

          <p
            className="hero-rise font-script text-[#D9603B] leading-none mb-1.5 sm:mb-2"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
          >
            {HOME_COPY.heroScript}
          </p>

          <h1
            className="font-display font-normal text-[#3A2530] tracking-[-0.03em] leading-[0.94] max-w-[14ch] mx-auto"
            style={{ fontSize: 'clamp(2.85rem, 6.8vw, 6.8rem)' }}
          >
            <span className="hero-rise block">{HOME_COPY.heroHeadlineLine1}</span>
            <span className="hero-rise block italic">{HOME_COPY.heroHeadlineLine2}</span>
          </h1>

          <p className="hero-rise mt-3.5 sm:mt-4 text-[0.95rem] sm:text-[1.02rem] text-[#563B48] max-w-xl leading-relaxed">
            {HOME_COPY.heroSub}
          </p>

          <div className="hero-rise mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact#request-booking"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-[6px] bg-[#3A2530] hover:bg-[#D9603B] text-[#FBF4E6] text-sm font-medium transition-colors"
            >
              Request to book
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Link>
            <Link
              to="/stays"
              className="inline-flex items-center h-11 px-6 rounded-[6px] border border-[#3A2530]/25 hover:border-[#3A2530] text-[#3A2530] text-sm font-medium transition-colors"
            >
              Browse stays
            </Link>
          </div>
        </div>

        {/* Expanding wide hero_main frame */}
        <div className="mt-8 sm:mt-10 w-full relative z-0">
          <div ref={heroFrameRef} className="w-full origin-center will-change-transform">
            <PostcardImage
              src={ASSETS.hero_main}
              alt="Marigold Palms sunlit coastal architecture across calm water"
              aspectClass="aspect-[16/10] sm:aspect-[16/8] lg:aspect-[21/8.6]"
              sizes="100vw"
              fallbackWidth={2400}
              tint="#BFE0D2"
              className="rounded-none sm:rounded-[4px]"
              eager
            />
          </div>
        </div>
      </section>

      {/* 2. STAY POSTCARDS */}
      <section
        aria-labelledby="stays-heading"
        className="bg-[#FBF4E6] text-[#3A2530] py-20 sm:py-28 overflow-x-clip"
      >
        <div className="gutter">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[#3A2530]/16">
            <div>
              <p className="font-script text-[1.9rem] sm:text-[2.2rem] text-[#D9603B] leading-none mb-2">
                {HOME_COPY.staysKicker}
              </p>
              <h2
                id="stays-heading"
                className="font-display italic font-normal text-[#3A2530] leading-[1.04] tracking-[-0.02em]"
                style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)' }}
              >
                {HOME_COPY.staysTitle}
              </h2>
            </div>
            <div className="flex flex-col md:items-end gap-2">
              <p className="text-sm text-[#563B48] max-w-sm md:text-right">
                {HOME_COPY.staysSub}
              </p>
              <Link
                to="/stays"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3A2530] hover:text-[#D9603B] transition-colors"
              >
                See all stays
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>

          {/* Mobile: swipe carousel | Tablet: 2x2 grid | Desktop: fanned row */}
          <div
            ref={staysWrapRef}
            className="mt-10 sm:mt-14 flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-6 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0"
          >
            {STAYS.map((stay) => (
              <div
                key={stay.slug}
                className="fan-card w-[82vw] max-w-[340px] md:w-auto md:max-w-none shrink-0 snap-center will-change-transform"
              >
                <StayPostcard stay={stay} tilt />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. A DAY HERE (plum-brown pinned horizontal scroll on desktop/laptop, swipe on tablet/mobile) */}
      <section
        ref={daySectionRef}
        aria-labelledby="day-heading"
        className="bg-[#3A2530] text-[#FBF4E6] py-16 sm:py-20 lg:py-0 lg:min-h-[calc(100vh-76px)] lg:flex lg:flex-col lg:justify-center overflow-hidden"
      >
        <div className="pb-6 lg:pb-7 pt-2 lg:pt-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#FBF4E6]/16 mx-[clamp(16px,4vw,80px)]">
          <div>
            <p className="font-script text-[1.9rem] sm:text-[2.1rem] text-[#F6BE98] leading-none mb-1.5">
              {HOME_COPY.dayKicker}
            </p>
            <h2
              id="day-heading"
              className="font-display font-normal text-[#FBF4E6] leading-[1.04] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.1rem)' }}
            >
              {HOME_COPY.dayTitle}
            </h2>
          </div>
          <p className="text-sm text-[#FBF4E6]/75 max-w-xs">
            {HOME_COPY.daySub}
          </p>
        </div>

        <div className="mt-7 lg:mt-8 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar px-[clamp(16px,4vw,80px)]">
          <div
            ref={dayTrackRef}
            className="flex items-stretch gap-6 lg:gap-9 w-max pb-4 lg:pb-10 will-change-transform"
          >
            {DAY_MOMENTS.map((moment, idx) => (
              <article
                key={moment.id}
                className="w-[82vw] sm:w-[58vw] lg:w-[40vw] max-w-[580px] shrink-0 snap-center flex flex-col gap-3"
              >
                <PostcardImage
                  src={moment.image}
                  alt={moment.imageAlt}
                  aspectClass="aspect-[16/9]"
                  sizes="(max-width: 767px) 84vw, (max-width: 1023px) 58vw, 40vw"
                  tint="#563B48"
                  className="postcard-shadow-dark"
                />
                <div className="flex items-baseline justify-between gap-3 pt-1 border-b border-[#FBF4E6]/18 pb-2">
                  <span className="text-xs font-medium tracking-[0.1em] uppercase text-[#F5DC8C] tabular-nums">
                    {moment.time} · Chapter 0{idx + 1}
                  </span>
                  <span className="font-script text-[1.55rem] text-[#F6BE98] leading-none">
                    {moment.script}
                  </span>
                </div>
                <h3 className="font-display italic font-normal text-[1.6rem] sm:text-[1.9rem] text-[#FBF4E6] leading-[1.08]">
                  {moment.title}
                </h3>
                <p className="text-[0.9rem] text-[#FBF4E6]/80 leading-relaxed max-w-lg">
                  {moment.caption}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INSIDE (ruled italic list + cursor-following preview / tap reveal) */}
      <HomeInsideList />

      {/* 5. STORY (story_portrait + story_small + 3 count-up sample facts) */}
      <section
        aria-labelledby="story-heading"
        className="bg-[#F3E9D2]/60 text-[#3A2530] py-20 sm:py-28 border-t border-[#3A2530]/14 overflow-x-clip"
      >
        <div className="gutter">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Portrait photo */}
            <div className="lg:col-span-5 wipe-in">
              <PostcardImage
                src={ASSETS.story_portrait}
                alt="Sun-drenched palm courtyard portrait at Marigold Palms"
                aspectClass="aspect-[4/5]"
                sizes="(max-width: 1023px) 100vw, 40vw"
                tint="#F6BE98"
              />
            </div>

            {/* Text, small photo, and 3 sample facts */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <p className="font-script text-[2rem] sm:text-[2.3rem] text-[#D9603B] leading-none">
                    {HOME_COPY.storyKicker}
                  </p>
                  <MarigoldMark size={24} />
                </div>
                <h2
                  id="story-heading"
                  className="font-display font-normal text-[#3A2530] leading-[1.05] tracking-[-0.02em] max-w-xl"
                  style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)' }}
                >
                  {HOME_COPY.storyTitle}
                </h2>
                <p className="mt-5 text-[1rem] text-[#563B48] leading-relaxed max-w-2xl">
                  {HOME_COPY.storyBody}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end pt-2">
                <div className="sm:col-span-6 wipe-in">
                  <PostcardImage
                    src={ASSETS.story_small}
                    alt="Warm resort corner framed like a holiday snapshot"
                    aspectClass="aspect-[4/3]"
                    sizes="(max-width: 639px) 100vw, 30vw"
                    tint="#BFE0D2"
                  />
                </div>
                <div className="sm:col-span-6 flex flex-col gap-4">
                  <p className="text-sm text-[#563B48] leading-relaxed">
                    Every corridor opens to garden air, lime walls stay cool
                    through the afternoon, and our welcome desk is always happy
                    to mail a real postcard home.
                  </p>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#3A2530] hover:text-[#D9603B] border-b border-[#3A2530]/40 hover:border-[#D9603B] pb-0.5 w-fit transition-colors"
                  >
                    Read our story
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>

              {/* 3 Count-up sample facts */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#3A2530]/18">
                {STORY_FACTS.map((fact) => (
                  <div key={fact.label} className="flex flex-col gap-1">
                    <span
                      className="count-up font-display italic text-[2.6rem] sm:text-[3rem] leading-none text-[#D9603B] tabular-nums"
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
        </div>
      </section>

      {/* 6. MEMORIES (slow moving tilted strip, pauses on hover, draggable) */}
      <HomeMemoriesStrip />

      {/* 7. CLOSING (closing_wide parallax + headline + Request to book) */}
      <section className="relative w-full min-h-[520px] sm:min-h-[620px] lg:min-h-[680px] overflow-hidden flex items-center justify-center bg-[#3A2530]">
        <div
          ref={closingImgRef}
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <PostcardImage
            src={ASSETS.closing_wide}
            alt="Golden coastal vista closing the day at Marigold Palms"
            aspectClass="h-full w-full"
            sizes="100vw"
            fallbackWidth={2400}
            tint="#3A2530"
            className="rounded-none"
          />
        </div>
        {/* Measured scrim for crisp WCAG AA contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#3A2530]/85 via-[#3A2530]/50 to-[#3A2530]/40"
        />

        <div className="relative z-10 gutter py-20 text-center text-[#FBF4E6] flex flex-col items-center gap-4 max-w-4xl">
          <p className="font-script text-[2.4rem] sm:text-[3rem] text-[#F5DC8C] leading-none">
            {HOME_COPY.closingScript}
          </p>
          <h2
            className="font-display italic font-normal text-[#FBF4E6] leading-[1.02] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(2.4rem, 5.8vw, 5.2rem)' }}
          >
            {HOME_COPY.closingTitle}
          </h2>
          <p className="text-[1rem] sm:text-[1.08rem] text-[#FBF4E6]/90 max-w-xl leading-relaxed">
            {HOME_COPY.closingSub}
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact#request-booking"
              className="inline-flex items-center gap-2 h-12 px-8 rounded-[6px] bg-[#D9603B] hover:bg-[#BA4A28] text-[#FBF4E6] text-sm font-medium transition-colors"
            >
              {HOME_COPY.closingCta}
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Link>
            <Link
              to="/stays"
              className="inline-flex items-center h-12 px-6 rounded-[6px] border border-[#FBF4E6]/45 hover:bg-[#FBF4E6] hover:text-[#3A2530] text-[#FBF4E6] text-sm font-medium transition-colors"
            >
              Explore stays
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
