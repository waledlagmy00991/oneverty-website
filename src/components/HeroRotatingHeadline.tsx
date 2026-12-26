'use client';

import React, { useEffect, useState } from 'react';
import type { Locale } from '@/config/site';

interface HeroRotatingHeadlineProps {
  prefix: string;
  phrases: string[];
  locale: Locale;
}

export function HeroRotatingHeadline({
  prefix,
  phrases,
  locale,
}: HeroRotatingHeadlineProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const isAr = locale === 'ar';

  useEffect(() => {
    if (phrases.length <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % phrases.length);
    }, 2800);

    return () => window.clearInterval(interval);
  }, [phrases.length]);

  return (
    <h1
      className={`text-[#0F172A] ${
        isAr
          ? 'text-[2.25rem] font-bold leading-[1.24] sm:text-5xl lg:text-[3.75rem]'
          : 'text-[2.45rem] font-bold leading-[1.06] tracking-[-0.035em] sm:text-6xl lg:text-[4.35rem]'
      }`}
    >
      <span className="block">{prefix}</span>
      {/* CSS Grid overlap auto-sizes to the tallest phrase at every viewport — pb-2 prevents descender clipping */}
      <span className="mt-1.5 grid overflow-hidden pb-2 pt-0.5" aria-live="polite">
        {phrases.map((phrase, idx) => {
          const isActive = idx === activeIndex;
          const isPrev = idx === (activeIndex - 1 + phrases.length) % phrases.length;

          return (
            <span
              key={phrase}
              aria-hidden={!isActive}
              className={`col-start-1 row-start-1 block ${
                isAr
                  ? 'bg-gradient-to-l from-[#0041CC] via-[#0052FF] to-[#0EA5E9]'
                  : 'bg-gradient-to-r from-[#0041CC] via-[#0052FF] to-[#0EA5E9]'
              } bg-clip-text pb-2 text-transparent transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                isActive
                  ? 'translate-y-0 opacity-100'
                  : isPrev
                    ? '-translate-y-full opacity-0'
                    : 'translate-y-full opacity-0'
              }`}
            >
              {phrase}
            </span>
          );
        })}
      </span>
    </h1>
  );
}
