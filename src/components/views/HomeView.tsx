import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getLocalizedPath, type Locale } from '@/config/site';
import { getContent } from '@/content';
import { HeroRotatingHeadline } from '@/components/HeroRotatingHeadline';
import { HeroNeuralCanvas } from '@/components/visuals/HeroNeuralCanvas';
import { VisualBentoShowcase } from '@/components/VisualBentoShowcase';
import { FounderSpotlight } from '@/components/FounderSpotlight';
import { FaqSection } from '@/components/FaqSection';
import { CtaBand } from '@/components/CtaBand';

interface HomeViewProps {
  locale: Locale;
}

export function HomeView({ locale }: HomeViewProps) {
  const content = getContent(locale);
  const { hero, capabilities, process, industries } = content;
  const isAr = locale === 'ar';

  return (
    <div className="bg-[#FAFCFF] text-[#334155]">
      {/* 1. Light-First Optical Hero with Cobalt-to-Cyan HeroNeuralCanvas */}
      <section className="hero-light-optical relative overflow-hidden border-b border-[#E2E8F0] py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <HeroRotatingHeadline
                prefix={hero.headlinePrefix}
                phrases={hero.headlinePhrases}
                locale={locale}
              />

              <p className="mt-5 max-w-xl text-base font-normal leading-[1.85] text-[#334155] sm:text-lg sm:leading-[1.8]">
                {hero.subheadline}
              </p>

              <div className="mt-9 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href={getLocalizedPath('contact', locale)}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#0052FF] px-8 py-3.5 text-[15px] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0041CC]"
                >
                  <span>{hero.primaryCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={getLocalizedPath('services', locale)}
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-8 py-3.5 text-[15px] font-medium text-[#0F172A] transition-colors hover:border-[#0052FF] hover:text-[#0052FF]"
                >
                  {hero.secondaryCta}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroNeuralCanvas locale={locale} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Capabilities Bento Showcase (Hover & Visual Hierarchy, Zero Click-to-Toggle) */}
      <VisualBentoShowcase
        locale={locale}
        heading={capabilities.heading}
        subheading={capabilities.directAnswer}
      />

      {/* 3. 4-Phase Delivery Strip (Exclusive to HomeView) */}
      <section
        aria-labelledby="process-heading"
        className="border-t border-[#E2E8F0] bg-[#F1F5F9] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <h2
              id="process-heading"
              className={`font-semibold text-[#0F172A] ${
                isAr
                  ? 'text-3xl leading-[1.32] sm:text-4xl'
                  : 'text-3xl tracking-[-0.03em] sm:text-4xl'
              }`}
            >
              {process.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#334155]">
              {process.directAnswer}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.steps.map((step) => (
              <article
                key={step.step}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 transition-colors hover:border-[#0052FF]/40"
              >
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#E0F2FE] px-3 py-1 font-mono text-xs font-semibold text-[#0052FF]">
                    {step.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-[#0F172A]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                  <span className="inline-block rounded-full bg-[#F0F9FF] px-3 py-1 text-xs font-medium text-[#0C4A6E]">
                    {step.artifact}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Focused Industries Strip */}
      <section
        aria-labelledby="industries-heading"
        className="border-t border-[#E2E8F0] bg-[#FAFCFF] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2
              id="industries-heading"
              className={`font-semibold text-[#0F172A] ${
                isAr
                  ? 'text-3xl leading-[1.32] sm:text-4xl'
                  : 'text-3xl tracking-[-0.03em] sm:text-4xl'
              }`}
            >
              {industries.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#334155]">
              {industries.directAnswer}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {industries.items.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 transition-colors hover:border-[#0052FF]/40 sm:p-8"
              >
                <div>
                  <span className="inline-flex rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-semibold text-[#0C4A6E]">
                    {item.sector}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-[#334155]">{item.outcome}</p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-4">
                  {item.stackTags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-medium text-[#334155]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Leadership — Waleed Elagmy */}
      <FounderSpotlight locale={locale} content={content.founder} showAboutLink />

      {/* 6. Minimal Airy FAQ (All SSR HTML + Verbatim FAQPage JSON-LD) */}
      <FaqSection locale={locale} content={content.faq} includeSchema />

      {/* 7. Deliberate Contrast CTA Card */}
      <CtaBand locale={locale} content={content.ctaBand} />
    </div>
  );
}
