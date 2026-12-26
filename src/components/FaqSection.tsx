import React from 'react';
import { Plus } from 'lucide-react';
import type { Locale } from '@/config/site';
import type { SiteContent } from '@/content/types';
import { buildFaqSchema } from '@/lib/schema';
import { JsonLd } from './JsonLd';

interface FaqSectionProps {
  locale: Locale;
  content: SiteContent['faq'];
  includeSchema?: boolean;
}

export function FaqSection({ locale, content, includeSchema = true }: FaqSectionProps) {
  const faqSchema = buildFaqSchema(content.items, locale);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#E2E8F0] bg-[#FAFCFF] py-20 sm:py-24"
    >
      {includeSchema && <JsonLd data={faqSchema} />}
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2
              id="faq-heading"
              className="text-3xl font-semibold tracking-[-0.03em] text-[#0F172A] sm:text-4xl"
            >
              {content.heading}
            </h2>
          </div>

          <div className="divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] lg:col-span-8">
            {content.items.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-6 text-start transition-colors hover:text-[#0052FF]">
                  <h3 className="text-base font-medium text-[#0F172A] transition-colors group-hover:text-[#0052FF] group-open:text-[#0052FF] sm:text-lg">
                    {item.question}
                  </h3>
                  <Plus
                    className="h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-200 group-hover:text-[#0052FF] group-open:rotate-45 group-open:text-[#0052FF] motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </summary>
                <div className="mt-4 max-w-2xl space-y-3 pb-2 text-[15px] leading-[1.7] text-[#334155]">
                  <p className="font-medium text-[#0F172A]">{item.directAnswer}</p>
                  <p>{item.details}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
