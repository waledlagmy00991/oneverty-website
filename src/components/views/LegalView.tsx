import React from 'react';
import { getLocalizedPath, type Locale } from '@/config/site';
import { getContent } from '@/content';
import { Breadcrumbs } from '@/components/Breadcrumbs';

interface LegalViewProps {
  locale: Locale;
  page: 'privacy' | 'terms';
}

export function LegalView({ locale, page }: LegalViewProps) {
  const content = getContent(locale);
  const legal = page === 'privacy' ? content.privacyPage : content.termsPage;
  const crumbLabel = page === 'privacy' ? content.breadcrumbs.privacy : content.breadcrumbs.terms;

  return (
    <section className="bg-[#FAFCFF] py-14 text-[#334155] sm:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Breadcrumbs
          locale={locale}
          items={[
            { name: content.breadcrumbs.home, path: getLocalizedPath('home', locale) },
            { name: crumbLabel, path: getLocalizedPath(page, locale) },
          ]}
        />

        <article className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-hairline sm:p-10">
          <div className="border-s-2 border-[#0052FF] ps-4">
            <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              {legal.h1}
            </h1>
            <p className="mt-2 font-mono text-xs text-[#64748B]">{legal.effectiveDate}</p>
          </div>

          <p className="mt-6 text-base leading-relaxed text-[#334155]">{legal.intro}</p>

          <div className="mt-10 space-y-8 border-t border-[#E2E8F0] pt-8">
            {legal.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-lg font-semibold text-[#0F172A]">{sec.heading}</h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                  {sec.body.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
