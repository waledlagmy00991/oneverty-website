import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, getLocalizedPath, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/types';

interface CoFounderSpotlightProps {
  locale: Locale;
  content: SiteContent['coFounder'];
}

export function CoFounderSpotlight({ locale, content }: CoFounderSpotlightProps) {
  const isAr = locale === 'ar';
  const name = isAr
    ? `${SITE_CONFIG.coFounder.nameAr} (${SITE_CONFIG.coFounder.nameEn})`
    : SITE_CONFIG.coFounder.nameEn;
  const role = isAr
    ? `${SITE_CONFIG.coFounder.roleAr}، ${SITE_CONFIG.companyName}`
    : `${SITE_CONFIG.coFounder.roleEn}, ${SITE_CONFIG.companyName}`;

  return (
    <section
      id="youssef-magdy-el-nagar"
      aria-labelledby="co-founder-heading"
      className="border-t border-[#E2E8F0] bg-[#FAFCFF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:order-2 lg:col-span-5">
            <figure>
              <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F1F5F9]">
                <Image
                  src={SITE_CONFIG.coFounder.photoPath}
                  alt={
                    isAr
                      ? 'الصورة الرسمية ليوسف مجدي النجار (Youssef Magdy El Nagar) — الشريك المؤسس لشركة Oneverty'
                      : 'Official photo of Youssef Magdy El Nagar (يوسف مجدي النجار) — Co-Founder of Oneverty'
                  }
                  title="Youssef Magdy El Nagar — يوسف مجدي النجار, Co-Founder of Oneverty"
                  width={SITE_CONFIG.coFounder.photoWidth}
                  height={SITE_CONFIG.coFounder.photoHeight}
                  quality={100}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="aspect-[1728/2258] w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 id="co-founder-heading" className="text-xl font-semibold text-[#0F172A]">
                    {name}
                  </h2>
                  <p className="text-sm text-[#64748B]">{role}</p>
                </div>
                <a
                  href={SITE_CONFIG.coFounder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0052FF] hover:text-[#0052FF]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          </div>

          <div className="lg:order-1 lg:col-span-7">
            <blockquote className="border-s-2 border-[#0052FF] ps-6 sm:ps-8">
              <p className="text-2xl font-medium leading-[1.35] tracking-[-0.02em] text-[#0F172A] sm:text-[1.85rem]">
                &ldquo;{content.visionQuote}&rdquo;
              </p>
            </blockquote>

            <p className="mt-8 text-base leading-[1.75] text-[#334155]">
              {content.directAnswer}
            </p>
            {content.bioParagraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-base leading-[1.75] text-[#334155]">
                {paragraph}
              </p>
            ))}

            <div className="mt-8 flex flex-wrap gap-2">
              {content.expertiseAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full bg-[#E0F2FE] px-3.5 py-1.5 text-xs font-medium text-[#0C4A6E]"
                >
                  {area}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href={SITE_CONFIG.coFounder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#0052FF] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0041CC]"
              >
                <span>{content.linkedinCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href={getLocalizedPath('about', locale)}
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#0F172A] underline decoration-[#E2E8F0] underline-offset-4 transition-colors hover:text-[#0052FF] hover:decoration-[#0052FF]"
              >
                <span>{content.aboutPageCta}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
