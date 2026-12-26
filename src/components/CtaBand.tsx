import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getLocalizedPath, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/types';

interface CtaBandProps {
  locale: Locale;
  content: SiteContent['ctaBand'];
}

export function CtaBand({ locale, content }: CtaBandProps) {
  return (
    <section className="border-t border-[#E2E8F0] bg-[#FAFCFF] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#0F172A] px-6 py-16 text-[#FFFFFF] shadow-[0_24px_64px_-24px_rgba(15,23,42,0.35)] sm:px-12 sm:py-20">
          {/* Subtle Cobalt & Cyan Radial Luminescence */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_70%_at_50%_0%,rgba(0,82,255,0.28)_0%,rgba(0,210,255,0.08)_45%,rgba(15,23,42,0)_80%)]"
          />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#FFFFFF] sm:text-5xl">
              {content.heading}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              {content.body}
            </p>

            <div className="mt-10 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center">
              <Link
                href={getLocalizedPath('contact', locale)}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#0052FF] px-8 py-3.5 text-[15px] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0041CC]"
              >
                <span>{content.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={getLocalizedPath('services', locale)}
                className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/25 bg-white/5 px-8 py-3.5 text-[15px] font-medium text-[#FFFFFF] transition-colors hover:bg-white/15"
              >
                {content.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
