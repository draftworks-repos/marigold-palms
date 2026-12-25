import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { HOME_COPY, INSIDE_ROOMS, type InsideRoom } from '../data/resortData';
import { PostcardImage } from './PostcardImage';
import { MarigoldMark, SmallBird } from './ResortMotifs';

/**
 * Ruled list of large italic room names.
 * Hovering with a fine pointer floats a photo following the cursor;
 * tapping on touch devices (or clicking) reveals the photo inline below.
 */
export function HomeInsideList() {
  const containerRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);

  const [hoveredRoom, setHoveredRoom] = useState<InsideRoom | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  function ensureQuickTo() {
    if (!previewRef.current) return;
    if (!quickX.current) {
      quickX.current = gsap.quickTo(previewRef.current, 'x', {
        duration: 0.35,
        ease: 'power3.out',
      });
    }
    if (!quickY.current) {
      quickY.current = gsap.quickTo(previewRef.current, 'y', {
        duration: 0.35,
        ease: 'power3.out',
      });
    }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse') return;
    if (!containerRef.current || !previewRef.current) return;
    ensureQuickTo();
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left + 28;
    const y = e.clientY - rect.top - 110;
    const clampedX = Math.min(Math.max(12, x), Math.max(12, rect.width - 300));
    const clampedY = Math.min(Math.max(-20, y), Math.max(0, rect.height - 190));
    quickX.current?.(clampedX);
    quickY.current?.(clampedY);
  }

  return (
    <section
      aria-labelledby="inside-heading"
      className="bg-[#FBF4E6] text-[#3A2530] py-20 sm:py-28 relative overflow-x-clip"
    >
      <div className="gutter">
        {/* Heading row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[#3A2530]/20">
          <div>
            <p className="font-script text-[1.9rem] sm:text-[2.2rem] text-[#D9603B] leading-none mb-2">
              {HOME_COPY.insideKicker}
            </p>
            <h2
              id="inside-heading"
              className="font-display font-normal text-[#3A2530] leading-[1.04] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(2.2rem, 4.6vw, 4rem)' }}
            >
              {HOME_COPY.insideTitle}
            </h2>
          </div>
          <div className="flex items-center gap-3 text-sm text-[#563B48]">
            <SmallBird className="w-8 h-4 hidden sm:block" color="#3A2530" />
            <span className="hidden md:inline">{HOME_COPY.insideSubHover}</span>
            <span className="md:hidden">{HOME_COPY.insideSubTouch}</span>
          </div>
        </div>

        {/* Ruled interactive rows + floating cursor preview */}
        <div
          ref={containerRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setHoveredRoom(null)}
          className="relative"
        >
          {/* Floating cursor photo (desktop hover only) */}
          <div
            ref={previewRef}
            aria-hidden="true"
            className={`hidden md:block pointer-events-none absolute top-0 left-0 z-20 w-[270px] lg:w-[310px] transition-opacity duration-200 ${
              hoveredRoom ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {hoveredRoom && (
              <div className="bg-[#FBF4E6] p-2 rounded-[6px] postcard-shadow rotate-[2.2deg] border border-[#3A2530]/12">
                <PostcardImage
                  src={hoveredRoom.image}
                  alt={hoveredRoom.imageAlt}
                  aspectClass="aspect-[4/3]"
                  sizes="310px"
                  tint="#F3E9D2"
                  className="rounded-[4px]"
                  eager
                />
                <div className="px-1 pt-2 pb-1 flex items-center justify-between text-[0.75rem] text-[#3A2530]">
                  <span className="font-script text-xl text-[#D9603B] leading-none">
                    {hoveredRoom.scriptTag}
                  </span>
                  <span className="text-[#725563]">{hoveredRoom.spec}</span>
                </div>
              </div>
            )}
          </div>

          {INSIDE_ROOMS.map((room, index) => {
            const isExpanded = expandedId === room.id;
            const isHovered = hoveredRoom?.id === room.id;

            return (
              <div
                key={room.id}
                className="border-b border-[#3A2530]/20 transition-colors"
              >
                <button
                  type="button"
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setHoveredRoom(room);
                  }}
                  onFocus={() => setHoveredRoom(room)}
                  onBlur={() => setHoveredRoom(null)}
                  onClick={() =>
                    setExpandedId((prev) => (prev === room.id ? null : room.id))
                  }
                  aria-expanded={isExpanded}
                  className="w-full py-6 sm:py-8 flex items-center justify-between gap-4 text-left group"
                >
                  <div className="flex items-baseline gap-3 sm:gap-6 min-w-0">
                    <span className="text-xs text-[#725563] tabular-nums shrink-0">
                      0{index + 1}
                    </span>
                    <span
                      className={`font-display italic font-normal leading-[1.06] tracking-[-0.02em] transition-colors truncate ${
                        isHovered || isExpanded
                          ? 'text-[#D9603B]'
                          : 'text-[#3A2530] group-hover:text-[#D9603B]'
                      }`}
                      style={{ fontSize: 'clamp(1.75rem, 4.2vw, 3.6rem)' }}
                    >
                      {room.name}
                    </span>
                    {(isHovered || isExpanded) && (
                      <MarigoldMark
                        size={22}
                        className="hidden sm:inline-block shrink-0 self-center"
                      />
                    )}
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden lg:inline text-sm text-[#563B48]">
                      {room.spec}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#3A2530] transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-[#D9603B]' : ''
                      }`}
                      strokeWidth={1.75}
                    />
                  </div>
                </button>

                {/* Inline expandable photo & link (great for touch & keyboard) */}
                {isExpanded && (
                  <div className="pb-8 pt-1 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-5 lg:col-span-4">
                      <PostcardImage
                        src={room.image}
                        alt={room.imageAlt}
                        aspectClass="aspect-[4/3]"
                        sizes="(max-width: 767px) 100vw, 420px"
                        tint="#F3E9D2"
                      />
                    </div>
                    <div className="md:col-span-7 lg:col-span-8 flex flex-col gap-3">
                      <span className="font-script text-[1.8rem] text-[#D9603B] leading-none">
                        {room.scriptTag}
                      </span>
                      <p className="text-[1rem] text-[#3A2530]/85 max-w-xl leading-relaxed">
                        {room.detail}
                      </p>
                      <p className="text-xs text-[#725563]">{room.spec}</p>
                      <div className="pt-2">
                        <Link
                          to={`/stays/${room.staySlug}`}
                          className="inline-flex items-center gap-2 text-sm font-medium text-[#3A2530] hover:text-[#D9603B] border-b border-[#3A2530]/40 hover:border-[#D9603B] pb-0.5 transition-colors"
                        >
                          See matching stay
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
