import React from 'react';
import { Link } from 'react-router-dom';
import type { Stay } from '../data/resortData';
import { formatINR } from '../utils/booking';
import { PostcardImage } from './PostcardImage';

interface StayPostcardProps {
  stay: Stay;
  tilt?: boolean;
  className?: string;
  sizes?: string;
}

/**
 * Vintage tinted stay postcard matching the Marigold Palms palette.
 * Rectangular photo frame with small corners, unboxed metadata row,
 * Fraunces italic title, and tabular ₹ sample price.
 */
export function StayPostcard({
  stay,
  tilt = false,
  className = '',
  sizes = '(max-width: 767px) 84vw, (max-width: 1023px) 46vw, 24vw',
}: StayPostcardProps) {
  return (
    <Link
      to={`/stays/${stay.slug}`}
      className={`group block rounded-[6px] p-3.5 sm:p-4 text-[#3A2530] postcard-shadow transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:!rotate-0 hover:-translate-y-1.5 ${className}`}
      style={{
        backgroundColor: stay.tint,
        transform: tilt ? `rotate(${stay.tiltDeg}deg)` : undefined,
      }}
    >
      <PostcardImage
        src={stay.image}
        alt={stay.imageAlt}
        aspectClass="aspect-[4/3]"
        sizes={sizes}
        tint={stay.tint}
        className="rounded-[4px]"
        imgClassName="group-hover:scale-[1.04]"
      />

      {/* Quiet unboxed metadata line matching postcard reference */}
      <div className="mt-3 flex items-center justify-between gap-2 text-[0.75rem] font-medium text-[#3A2530]/80">
        <span>{stay.kicker}</span>
        <span>{stay.category}</span>
      </div>

      {/* Bottom title & sample price */}
      <div className="mt-3.5 pt-2.5 border-t border-[#3A2530]/14 flex items-end justify-between gap-3">
        <h3 className="font-display italic font-normal text-[1.45rem] sm:text-[1.6rem] leading-[1.06] text-[#3A2530]">
          {stay.name}
        </h3>
        <div className="text-right shrink-0">
          <span className="font-display text-[1.15rem] sm:text-[1.25rem] font-medium tabular-nums text-[#3A2530] leading-none block">
            {formatINR(stay.samplePrice)}
          </span>
          <span className="text-[0.7rem] text-[#3A2530]/75 block mt-0.5">
            sample / night
          </span>
        </div>
      </div>
    </Link>
  );
}
