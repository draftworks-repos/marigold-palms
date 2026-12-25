import React, { useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { pexelsSized, pexelsSrcSet } from '../utils/booking';
import { MarigoldMark } from './ResortMotifs';

let refreshTimer: number | null = null;

function scheduleScrollTriggerRefresh() {
  if (typeof window === 'undefined') return;
  if (refreshTimer !== null) {
    window.clearTimeout(refreshTimer);
  }
  refreshTimer = window.setTimeout(() => {
    refreshTimer = null;
    try {
      ScrollTrigger.refresh();
    } catch {
      // ignore if ScrollTrigger isn't mounted yet
    }
  }, 160);
}

interface PostcardImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  fallbackWidth?: number;
  aspectClass?: string;
  tint?: string;
  eager?: boolean;
  onImageLoad?: () => void;
}

/**
 * Rectangular postcard photo frame with small corners, Pexels responsive srcset,
 * fixed aspect ratio, lazy loading below the fold, ScrollTrigger refresh hook,
 * and styled fallback surface.
 */
export function PostcardImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  sizes = '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw',
  fallbackWidth = 1600,
  aspectClass = 'aspect-[4/3]',
  tint = '#F3E9D2',
  eager = false,
  onImageLoad,
}: PostcardImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-[6px] ${aspectClass} ${className}`}
      style={{ backgroundColor: tint }}
    >
      {!failed ? (
        <img
          src={pexelsSized(src, fallbackWidth)}
          srcSet={pexelsSrcSet(src)}
          sizes={sizes}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => {
            scheduleScrollTriggerRefresh();
            onImageLoad?.();
          }}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-transform duration-500 ease-out ${imgClassName}`}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center text-[#3A2530]/70"
          role="img"
          aria-label={alt}
        >
          <MarigoldMark size={36} />
          <span className="font-display italic text-base">{alt}</span>
        </div>
      )}
    </div>
  );
}
