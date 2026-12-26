import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getServicePath, type Locale } from '@/config/site';
import {
  AgentsGraphVisual,
  CustomModelsVisual,
  ProductGatewayVisual,
  SovereigntyVpcVisual,
} from '@/components/visuals/CapabilityVisuals';

export interface VisualBentoShowcaseProps {
  locale: Locale;
  heading: string;
  subheading: string;
}

export function VisualBentoShowcase({
  locale,
  heading,
  subheading,
}: VisualBentoShowcaseProps) {
  const isAr = locale === 'ar';

  return (
    <section
      aria-labelledby="bento-showcase-heading"
      className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-20 text-[#0F172A] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <h2
            id="bento-showcase-heading"
            className={`font-semibold text-[#0F172A] ${
              isAr
                ? 'text-3xl leading-[1.32] sm:text-5xl'
                : 'text-3xl leading-[1.1] tracking-[-0.035em] sm:text-5xl'
            }`}
          >
            {heading}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
            {subheading}
          </p>
        </div>

        {/* Light Architectural Bento Showcase — Hover & Visual Hierarchy, Zero Click-to-Toggle */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1 (7 cols): Custom AI & ML Models */}
          <Link
            href={getServicePath('custom-ai-models', locale)}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#FAFCFF] p-6 transition-all duration-300 hover:border-[#0052FF]/45 hover:bg-[#FFFFFF] hover:shadow-[0_20px_48px_-20px_rgba(0,82,255,0.16)] motion-reduce:transition-none sm:p-8 lg:col-span-7"
          >
            <CustomModelsVisual locale={locale} />

            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-2xl">
                  {isAr ? 'نماذج ذكاء اصطناعي مخصصة' : 'Custom AI & ML Models'}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                  {isAr
                    ? 'نماذج مدربة على بيانات شركتك بدقة عالية وملكية كاملة.'
                    : 'Proprietary LLMs, vision, and edge models trained on your domain data.'}
                </p>
              </div>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#FFFFFF] text-[#0052FF] transition-colors group-hover:border-[#0052FF] group-hover:bg-[#0052FF] group-hover:text-[#FFFFFF]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* Card 2 (5 cols): Autonomous AI Agents */}
          <Link
            href={getServicePath('enterprise-ai-automation', locale)}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#FAFCFF] p-6 transition-all duration-300 hover:border-[#0052FF]/45 hover:bg-[#FFFFFF] hover:shadow-[0_20px_48px_-20px_rgba(0,82,255,0.16)] motion-reduce:transition-none sm:p-8 lg:col-span-5"
          >
            <AgentsGraphVisual locale={locale} />

            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-2xl">
                  {isAr ? 'الوكلاء الأذكياء والأتمتة' : 'Autonomous AI Agents'}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                  {isAr
                    ? 'أتمتة العمليات اليومية داخل أنظمة ERP و CRM بأمان تام.'
                    : 'Policy-bounded workflows connected directly to your ERP and CRM.'}
                </p>
              </div>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#FFFFFF] text-[#0052FF] transition-colors group-hover:border-[#0052FF] group-hover:bg-[#0052FF] group-hover:text-[#FFFFFF]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* Card 3 (5 cols): AI Product Engineering */}
          <Link
            href={getServicePath('ai-product-engineering', locale)}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#FAFCFF] p-6 transition-all duration-300 hover:border-[#0052FF]/45 hover:bg-[#FFFFFF] hover:shadow-[0_20px_48px_-20px_rgba(0,82,255,0.16)] motion-reduce:transition-none sm:p-8 lg:col-span-5"
          >
            <ProductGatewayVisual locale={locale} />

            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-2xl">
                  {isAr ? 'تطوير منتجات الذكاء الاصطناعي' : 'AI Product Engineering'}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                  {isAr
                    ? 'منصات ويب وواجهات سريعة تندمج بسلاسة مع أنظمتك القائمة.'
                    : 'Full-stack AI platforms, streaming APIs, and legacy system integration.'}
                </p>
              </div>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#FFFFFF] text-[#0052FF] transition-colors group-hover:border-[#0052FF] group-hover:bg-[#0052FF] group-hover:text-[#FFFFFF]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* Card 4 (7 cols): AI Strategy & Private VPC Sovereignty */}
          <Link
            href={getServicePath('ai-strategy-consulting', locale)}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#FAFCFF] p-6 transition-all duration-300 hover:border-[#0052FF]/45 hover:bg-[#FFFFFF] hover:shadow-[0_20px_48px_-20px_rgba(0,82,255,0.16)] motion-reduce:transition-none sm:p-8 lg:col-span-7"
          >
            <SovereigntyVpcVisual locale={locale} />

            <div className="mt-6 flex items-end justify-between gap-4">
              <div className="max-w-lg">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-2xl">
                  {isAr
                    ? 'استراتيجية الذكاء وبنية VPC الخاصة'
                    : 'AI Strategy & Private VPC Sovereignty'}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                  {isAr
                    ? 'بياناتك لا تغادر محيط شركتك أبداً، والكود وأوزان النماذج ملك خالص لك.'
                    : 'Your data never leaves your security perimeter—with full ownership of code and weights.'}
                </p>
              </div>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#FFFFFF] text-[#0052FF] transition-colors group-hover:border-[#0052FF] group-hover:bg-[#0052FF] group-hover:text-[#FFFFFF]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
