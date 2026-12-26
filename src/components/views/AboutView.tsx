import React from 'react';
import { getLocalizedPath, type Locale } from '@/config/site';
import { getContent } from '@/content';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FounderSpotlight } from '@/components/FounderSpotlight';
import { CtaBand } from '@/components/CtaBand';
import { SovereigntyVpcVisual } from '@/components/visuals/CapabilityVisuals';

interface AboutViewProps {
  locale: Locale;
}

export function AboutView({ locale }: AboutViewProps) {
  const content = getContent(locale);
  const { aboutPage, breadcrumbs } = content;
  const isAr = locale === 'ar';

  return (
    <div className="bg-[#FAFCFF] text-[#334155]">
      <section className="hero-light-optical border-b border-[#E2E8F0] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs
            locale={locale}
            items={[
              { name: breadcrumbs.home, path: getLocalizedPath('home', locale) },
              { name: breadcrumbs.about, path: getLocalizedPath('about', locale) },
            ]}
          />

          <div className="max-w-3xl">
            <h1
              className={`font-semibold text-[#0F172A] ${
                isAr
                  ? 'text-4xl leading-[1.32] sm:text-5xl'
                  : 'text-4xl leading-[1.1] tracking-[-0.035em] sm:text-5xl'
              }`}
            >
              {aboutPage.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#334155] sm:text-lg">
              {aboutPage.directAnswer}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="mission-heading" className="bg-[#FFFFFF] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2
                id="mission-heading"
                className="text-3xl font-semibold tracking-[-0.03em] text-[#0F172A]"
              >
                {aboutPage.missionHeading}
              </h2>
              <p className="mt-4 text-base font-medium leading-relaxed text-[#0F172A]">
                {aboutPage.missionDirectAnswer}
              </p>
            </div>
            <div className="space-y-5 text-base leading-[1.75] text-[#334155] lg:col-span-7">
              {aboutPage.missionBody.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FounderSpotlight locale={locale} content={content.founder} showAboutLink={false} />

      <section
        aria-labelledby="principles-heading"
        className="border-t border-[#E2E8F0] bg-[#F1F5F9] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2
            id="principles-heading"
            className="max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-[#0F172A] sm:text-4xl"
          >
            {aboutPage.principlesHeading}
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {aboutPage.principles.map((principle, idx) => (
              <div
                key={principle.title}
                className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-7 sm:p-8"
              >
                <span className="inline-flex rounded-full bg-[#E0F2FE] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0052FF]">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-[-0.015em] text-[#0F172A]">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-[#334155] sm:text-[15px]">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="security-heading-section"
        aria-labelledby="security-heading"
        className="border-t border-[#E2E8F0] bg-[#FAFCFF] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h2
                id="security-heading"
                className="scroll-mt-24 text-3xl font-semibold tracking-[-0.03em] text-[#0F172A] sm:text-4xl"
              >
                {aboutPage.securityHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#334155]">
                {aboutPage.securityDirectAnswer}
              </p>

              <div className="mt-8 space-y-5">
                {aboutPage.securityPoints.map((point) => (
                  <div
                    key={point.title}
                    className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5"
                  >
                    <h3 className="text-base font-semibold text-[#0F172A]">{point.title}</h3>
                    <p className="mt-1.5 text-sm leading-[1.7] text-[#334155]">{point.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="group lg:col-span-6">
              <SovereigntyVpcVisual locale={locale} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand locale={locale} content={content.ctaBand} />
    </div>
  );
}
