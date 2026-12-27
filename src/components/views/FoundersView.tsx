import React from 'react';
import { getLocalizedPath, type Locale } from '@/config/site';
import { getContent } from '@/content';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FounderSpotlight } from '@/components/FounderSpotlight';
import { CoFounderSpotlight } from '@/components/CoFounderSpotlight';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { buildFoundersPageSchema } from '@/lib/schema';

interface FoundersViewProps {
  locale: Locale;
}

export function FoundersView({ locale }: FoundersViewProps) {
  const content = getContent(locale);
  const { breadcrumbs } = content;
  const isAr = locale === 'ar';

  return (
    <div className="bg-[#FAFCFF] text-[#334155]">
      <JsonLd data={buildFoundersPageSchema(locale)} />
      <section className="hero-light-optical border-b border-[#E2E8F0] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs
            locale={locale}
            items={[
              { name: breadcrumbs.home, path: getLocalizedPath('home', locale) },
              {
                name: isAr ? 'المؤسسون' : 'Founders',
                path: getLocalizedPath('founders', locale),
              },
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
              {isAr
                ? 'مؤسسا Oneverty — وليد العجمي ويوسف مجدي النجار'
                : 'Oneverty Founders — Waleed Elagmy & Youssef Magdy El Nagar'}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#334155] sm:text-lg">
              {content.founder.directAnswer} {content.coFounder.directAnswer}
            </p>
          </div>
        </div>
      </section>

      <FounderSpotlight locale={locale} content={content.founder} showAboutLink />

      <CoFounderSpotlight locale={locale} content={content.coFounder} />

      <CtaBand locale={locale} content={content.ctaBand} />
    </div>
  );
}
