import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Check, Plus } from 'lucide-react';
import { getLocalizedPath, getServicePath, type Locale, type ServiceSlug } from '@/config/site';
import { getContent } from '@/content';
import { buildServiceDetailSchema } from '@/lib/schema';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { CtaBand } from '@/components/CtaBand';
import { ServiceVisualBySlug } from '@/components/visuals/CapabilityVisuals';

interface ServiceDetailViewProps {
  locale: Locale;
  slug: ServiceSlug;
}

export function ServiceDetailView({ locale, slug }: ServiceDetailViewProps) {
  const content = getContent(locale);
  const service = content.capabilities.services.find((s) => s.slug === slug);
  if (!service) return null;

  const otherServices = content.capabilities.services.filter((s) => s.slug !== slug);
  const labels = content.serviceDetailLabels;
  const schema = buildServiceDetailSchema(service, locale);
  const isAr = locale === 'ar';

  return (
    <div className="bg-[#FAFCFF] text-[#334155]">
      <JsonLd data={schema} />

      <section className="hero-light-optical border-b border-[#E2E8F0] py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs
            locale={locale}
            items={[
              { name: content.breadcrumbs.home, path: getLocalizedPath('home', locale) },
              { name: content.breadcrumbs.services, path: getLocalizedPath('services', locale) },
              { name: service.shortTitle, path: getServicePath(service.slug, locale) },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h1
                className={`font-semibold text-[#0F172A] ${
                  isAr
                    ? 'text-3xl leading-[1.32] sm:text-5xl'
                    : 'text-3xl leading-[1.1] tracking-[-0.035em] sm:text-5xl'
                }`}
              >
                {service.title}
              </h1>
              <p className="mt-5 text-base leading-[1.75] text-[#334155] sm:text-lg">
                {service.directAnswer}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={getLocalizedPath('contact', locale)}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#0052FF] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0041CC]"
                >
                  {labels.startProjectCta}
                </Link>
                <Link
                  href={getLocalizedPath('services', locale)}
                  className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#0052FF] hover:text-[#0052FF]"
                >
                  <ArrowLeft className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} aria-hidden="true" />
                  <span>{labels.backToServices}</span>
                </Link>
              </div>
            </div>

            <div className="group lg:col-span-5">
              <ServiceVisualBySlug slug={service.slug} locale={locale} />
            </div>
          </div>
        </div>
      </section>

      {/* Problem -> Architecture -> Outcome Breakdown */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="border-t border-[#E2E8F0] pt-6">
              <h2 className="text-xs font-medium text-[#64748B]">
                {content.capabilities.problemLabel}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.75] text-[#334155]">{service.problem}</p>
            </div>
            <div className="border-t border-[#E2E8F0] pt-6">
              <h2 className="text-xs font-medium text-[#64748B]">
                {content.capabilities.architectureLabel}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.75] text-[#334155]">
                {service.architecture}
              </p>
            </div>
            <div className="border-t-2 border-[#0052FF] pt-6">
              <h2 className="text-xs font-semibold text-[#0052FF]">
                {content.capabilities.impactLabel}
              </h2>
              <p className="mt-3 text-[15px] font-medium leading-[1.75] text-[#0F172A]">
                {service.impact}
              </p>
            </div>
          </div>

          {/* Capabilities & Deliverables */}
          <div className="mt-14 grid grid-cols-1 gap-8 rounded-2xl border border-[#E2E8F0] bg-[#FAFCFF] p-6 sm:p-10 md:grid-cols-2">
            <div>
              <h2 className="text-lg font-semibold text-[#0F172A]">
                {labels.capabilitiesHeading}
              </h2>
              <ul className="mt-5 space-y-3">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#334155]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0052FF]" aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-[#0F172A]">
                {labels.deliverablesHeading}
              </h2>
              <ul className="mt-5 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#334155]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0052FF]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Production Use Cases */}
      <section className="border-t border-[#E2E8F0] bg-[#F1F5F9] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[#0F172A] sm:text-3xl">
            {labels.useCasesHeading}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {service.useCases.map((uc) => (
              <article
                key={uc.title}
                className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8"
              >
                <h3 className="text-lg font-semibold text-[#0F172A]">{uc.title}</h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#334155]">{uc.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Service-specific FAQs */}
      <section className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[#0F172A] sm:text-3xl">
                {labels.faqHeading}
              </h2>
            </div>

            <div className="divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] lg:col-span-8">
              {service.faqs.map((faq) => (
                <details key={faq.question} open className="group py-6">
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-start justify-between gap-4 text-start transition-colors hover:text-[#0052FF]">
                    <h3 className="text-base font-medium text-[#0F172A] transition-colors group-hover:text-[#0052FF] group-open:text-[#0052FF] sm:text-lg">
                      {faq.question}
                    </h3>
                    <Plus
                      className="mt-1 h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-200 group-hover:text-[#0052FF] group-open:rotate-45 group-open:text-[#0052FF] motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="mt-4 max-w-2xl space-y-3 text-[15px] leading-[1.7] text-[#334155]">
                    <p className="font-medium text-[#0F172A]">{faq.directAnswer}</p>
                    <p>{faq.details}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Internal Cross-Links to Other Pillars */}
      <section className="border-t border-[#E2E8F0] bg-[#FAFCFF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            {labels.otherServicesHeading}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={getServicePath(other.slug, locale)}
                className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 transition-colors hover:border-[#0052FF]"
              >
                <div>
                  <h3 className="text-base font-semibold text-[#0F172A] transition-colors group-hover:text-[#0052FF]">
                    {other.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#64748B]">
                    {other.directAnswer}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0052FF]">
                  <span>{content.capabilities.serviceDetailCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand locale={locale} content={content.ctaBand} />
    </div>
  );
}
