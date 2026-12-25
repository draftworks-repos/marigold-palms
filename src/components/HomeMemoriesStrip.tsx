import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HOME_COPY, MEMORIES } from '../data/resortData';
import { PostcardImage } from './PostcardImage';

/**
 * Slow moving horizontal strip of tilted memory postcard cards.
 * Pauses on hover, supports pointer drag and arrow nudge controls,
 * and respects prefers-reduced-motion.
 */
export function HomeMemoriesStrip() {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartX = useRef(0);
  const dragStartOffset = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  // Duplicate list once for seamless looping strip
  const items = [...MEMORIES, ...MEMORIES];

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      const track = trackRef.current;
      if (track) {
        const halfWidth = track.scrollWidth / 2;
        if (!pausedRef.current && !draggingRef.current && !media.matches && halfWidth > 0) {
          offsetRef.current -= dt * 0.032; // slow gentle drift
        }
        if (halfWidth > 0) {
          while (offsetRef.current <= -halfWidth) offsetRef.current += halfWidth;
          while (offsetRef.current > 0) offsetRef.current -= halfWidth;
        }
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  function nudge(delta: number) {
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    offsetRef.current += delta;
    if (halfWidth > 0) {
      while (offsetRef.current <= -halfWidth) offsetRef.current += halfWidth;
      while (offsetRef.current > 0) offsetRef.current -= halfWidth;
    }
    track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    draggingRef.current = true;
    setIsDragging(true);
    dragStartX.current = e.clientX;
    dragStartOffset.current = offsetRef.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragStartX.current;
    offsetRef.current = dragStartOffset.current + dx;
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
  }

  return (
    <section
      aria-labelledby="memories-heading"
      className="bg-[#3A2530] text-[#FBF4E6] py-20 sm:py-28 overflow-x-clip"
    >
      <div className="gutter mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <p className="font-script text-[2rem] sm:text-[2.3rem] text-[#F6BE98] leading-none">
            {HOME_COPY.memoriesKicker}
          </p>
          <h2
            id="memories-heading"
            className="font-display italic font-normal text-[#FBF4E6] leading-[1.04] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)' }}
          >
            {HOME_COPY.memoriesTitle}
          </h2>
          <p className="text-sm text-[#FBF4E6]/75 max-w-md">
            {HOME_COPY.memoriesSub}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => nudge(320)}
            aria-label="Scroll memories left"
            className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-[#FBF4E6]/30 text-[#FBF4E6] hover:bg-[#FBF4E6] hover:text-[#3A2530] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => nudge(-320)}
            aria-label="Scroll memories right"
            className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-[#FBF4E6]/30 text-[#FBF4E6] hover:bg-[#FBF4E6] hover:text-[#3A2530] transition-colors"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Draggable infinite marquee strip */}
      <div
        className={`relative w-full overflow-hidden py-6 select-none touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-label="Draggable memory postcard strip"
      >
        <div
          ref={trackRef}
          className="flex items-center gap-6 sm:gap-8 w-max will-change-transform"
        >
          {items.map((card, idx) => (
            <figure
              key={`${card.id}-${idx}`}
              className="w-[240px] sm:w-[290px] lg:w-[320px] shrink-0 rounded-[6px] p-3 text-[#3A2530] postcard-shadow-dark transition-transform duration-300 hover:!rotate-0 hover:-translate-y-2"
              style={{
                backgroundColor: card.tint,
                transform: `rotate(${card.tiltDeg}deg)`,
              }}
            >
              <PostcardImage
                src={card.image}
                alt={card.imageAlt}
                aspectClass="aspect-[4/4.2]"
                sizes="320px"
                fallbackWidth={1000}
                tint={card.tint}
                className="rounded-[4px] pointer-events-none"
                eager
              />
              <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 px-0.5">
                <span className="font-display italic text-[1.15rem] leading-tight">
                  {card.title}
                </span>
                <span className="text-[0.72rem] text-[#3A2530]/75">
                  {card.kicker}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
