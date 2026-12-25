import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { GlidingBird, MarigoldMark } from '../components/ResortMotifs';

export function NotFoundPage() {
  return (
    <section className="gutter py-24 sm:py-32 bg-[#FBF4E6] text-[#3A2530] text-center flex flex-col items-center gap-5 relative overflow-x-clip min-h-[65vh] justify-center">
      <GlidingBird
        className="hidden sm:block absolute left-[10vw] top-16 w-20 h-auto opacity-80 pointer-events-none"
        color="#3A2530"
      />
      <GlidingBird
        className="hidden sm:block absolute right-[10vw] bottom-16 w-24 h-auto opacity-80 pointer-events-none"
        color="#3A2530"
        flip
      />
      <MarigoldMark size={42} />
      <p className="font-script text-[2.6rem] text-[#D9603B] leading-none">
        Lost postcard
      </p>
      <h1
        className="font-display italic font-normal text-[#3A2530] leading-[0.98]"
        style={{ fontSize: 'clamp(2.8rem, 7vw, 5.6rem)' }}
      >
        Page not found
      </h1>
      <p className="text-[1rem] text-[#563B48] max-w-md leading-relaxed">
        That coastal lane seems to have drifted off the map. Let us take you
        back to the front verandah.
      </p>
      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 h-12 px-7 rounded-[6px] bg-[#3A2530] hover:bg-[#D9603B] text-[#FBF4E6] text-sm font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
          Back home
        </Link>
        <Link
          to="/stays"
          className="inline-flex items-center h-12 px-6 rounded-[6px] border border-[#3A2530]/25 hover:border-[#3A2530] text-[#3A2530] text-sm font-medium transition-colors"
        >
          Browse stays
        </Link>
      </div>
    </section>
  );
}
