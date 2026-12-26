import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { getLocalizedPath, getServicePath, type Locale } from '@/config/site';
import { getContent } from '@/content';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CtaBand } from '@/components/CtaBand';
import { ServiceVisualBySlug } from '@/components/visuals/CapabilityVisuals';

interface ServicesViewProps {
  locale: Locale;
}

export function ServicesView({ locale }: ServicesViewProps) {
  const content = getContent(locale);
  const { servicesPage, capabilities, comparison, breadcrumbs } = content;
  const isAr = locale === 'ar';

  return (
    <div className="bg-[#FAFCFF] text-[#334155]">
      <section className="hero-light-optical border-b border-[#E2E8F0] py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs
            locale={locale}
            items={[
              { name: breadcrumbs.home, path: getLocalizedPath('home', locale) },
              { name: breadcrumbs.services, path: getLocalizedPath('services', locale) },
            ]}
          />

          <div className="max-w-3xl">
            <h1
              className={`font-semibold text-[#0F172A] ${
                isAr
                  ? 'text-3xl leading-[1.32] sm:text-5xl'
                  : 'text-3xl leading-[1.1] tracking-[-0.035em] sm:text-5xl'
              }`}
            >
              {servicesPage.h1}
            </h1>
            <p className="mt-5 text-base leading-[1.75] text-[#334155] sm:text-lg">
              {servicesPage.directAnswer}
            </p>
          </div>

          <nav
            aria-label={isAr ? 'أقسام الخدمات' : 'Service sections'}
            className="mt-8 flex flex-wrap gap-2.5 sm:mt-10"
          >
            {capabilities.services.map((service) => (
              <Link
                key={service.id}
                href={getServicePath(service.slug, locale)}
                className="inline-flex min-h-[40px] items-center rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0052FF] hover:text-[#0052FF]"
              >
                {service.shortTitle}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl divide-y divide-[#E2E8F0] px-5 sm:px-8">
          {capabilities.services.map((service) => (
            <article
              key={service.id}
              id={service.slug}
              className="scroll-mt-24 py-14 first:pt-0 last:pb-0 sm:py-16"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                  <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[#0F172A] sm:text-3xl">
                    <Link
                      href={getServicePath(service.slug, locale)}
                      className="transition-colors hover:text-[#0052FF]"
                    >
                      {service.title}
                    </Link>
                  </h2>
                  <p className="mt-3.5 text-base leading-[1.75] text-[#334155]">
                    {service.directAnswer}
                  </p>

                  <div className="mt-6">
                    <Link
                      href={getServicePath(service.slug, locale)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#0052FF] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0041CC]"
                    >
                      <span>{capabilities.serviceDetailCta}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="group lg:col-span-5">
                  <ServiceVisualBySlug slug={service.slug} locale={locale} compact />
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="border-t border-[#E2E8F0] pt-5">
                  <h3 className="text-xs font-medium text-[#64748B]">
                    {capabilities.problemLabel}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7] text-[#334155]">{service.problem}</p>
                </div>
                <div className="border-t border-[#E2E8F0] pt-5">
                  <h3 className="text-xs font-medium text-[#64748B]">
                    {capabilities.architectureLabel}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7] text-[#334155]">
                    {service.architecture}
                  </p>
                </div>
                <div className="border-t-2 border-[#0052FF] pt-5">
                  <h3 className="text-xs font-semibold text-[#0052FF]">
                    {capabilities.impactLabel}
                  </h3>
                  <p className="mt-2.5 text-sm font-medium leading-[1.7] text-[#0F172A]">
                    {service.impact}
                  </p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 rounded-2xl border border-[#E2E8F0] bg-[#FAFCFF] p-6 sm:p-8 md:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    {isAr ? 'القدرات الأساسية' : 'Core capabilities'}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-sm text-[#334155]">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0052FF]"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    {capabilities.deliverablesLabel}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {service.deliverables.map((deliv) => (
                      <li key={deliv} className="flex items-start gap-2.5 text-sm text-[#334155]">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0052FF]"
                          aria-hidden="true"
                        />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="engagement-heading"
        className="border-t border-[#E2E8F0] bg-[#F1F5F9] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <h2
              id="engagement-heading"
              className="scroll-mt-24 text-3xl font-semibold tracking-[-0.03em] text-[#0F172A] sm:text-4xl"
            >
              {servicesPage.engagementModelsHeading}
            </h2>
            <p className="mt-4 text-base leading-[1.75] text-[#334155]">
              {servicesPage.engagementModelsDirectAnswer}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {servicesPage.engagementModels.map((model) => (
              <div
                key={model.name}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8"
              >
                <div>
                  <span className="inline-flex rounded-full bg-[#E0F2FE] px-3 py-1 font-mono text-xs font-semibold text-[#0C4A6E]">
                    {model.timeline}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-[#0F172A]">
                    {model.name}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-[#334155]">{model.bestFor}</p>
                  <p className="mt-4 border-t border-[#E2E8F0] pt-4 text-sm leading-[1.7] text-[#64748B]">
                    {model.scope}
                  </p>
                </div>
                <div className="mt-8">
                  <Link
                    href={getLocalizedPath('contact', locale)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-5 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0052FF] hover:text-[#0052FF]"
                  >
                    {isAr ? 'ناقش هذا النموذج' : 'Discuss this engagement'}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Responsive Comparison — Clean Stacked Cards on Mobile, Light Enterprise Table on Desktop */}
      <section
        aria-labelledby="services-comparison"
        className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <h2
              id="services-comparison"
              className="text-3xl font-semibold tracking-[-0.03em] text-[#0F172A] sm:text-4xl"
            >
              {comparison.heading}
            </h2>
            <p className="mt-4 text-base leading-[1.75] text-[#334155]">
              {comparison.directAnswer}
            </p>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="mt-10 space-y-4 md:hidden">
            {comparison.rows.map((row) => (
              <div
                key={row.criterion}
                className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5"
              >
                <h3 className="text-sm font-semibold text-[#0F172A]">{row.criterion}</h3>
                <dl className="mt-4 space-y-3 text-xs">
                  <div className="rounded-xl border border-[#E0F2FE] border-t-2 border-t-[#0052FF] bg-[#F0F9FF] p-3">
                    <dt className="font-semibold text-[#0052FF]">{comparison.columns.oneverty}</dt>
                    <dd className="mt-1 font-medium text-[#0F172A]">{row.oneverty}</dd>
                  </div>
                  <div className="px-1">
                    <dt className="font-medium text-[#64748B]">{comparison.columns.wrappers}</dt>
                    <dd className="mt-0.5 text-[#334155]">{row.wrappers}</dd>
                  </div>
                  <div className="px-1">
                    <dt className="font-medium text-[#64748B]">{comparison.columns.agencies}</dt>
                    <dd className="mt-0.5 text-[#334155]">{row.agencies}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          {/* Desktop Enterprise Table */}
          <div className="mt-12 hidden overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] md:block">
            <table className="w-full border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0]">
                  <th scope="col" className="px-6 py-5 text-start font-medium text-[#64748B]">
                    {comparison.columns.criterion}
                  </th>
                  <th
                    scope="col"
                    className="border-t-2 border-[#0052FF] bg-[#E0F2FE]/60 px-6 py-5 text-start font-semibold text-[#0F172A]"
                  >
                    {comparison.columns.oneverty}
                  </th>
                  <th scope="col" className="px-6 py-5 text-start font-medium text-[#64748B]">
                    {comparison.columns.wrappers}
                  </th>
                  <th scope="col" className="px-6 py-5 text-start font-medium text-[#64748B]">
                    {comparison.columns.agencies}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {comparison.rows.map((row) => (
                  <tr key={row.criterion}>
                    <th scope="row" className="px-6 py-5 text-start font-medium text-[#0F172A]">
                      {row.criterion}
                    </th>
                    <td className="bg-[#F0F9FF] px-6 py-5 font-medium text-[#0F172A]">
                      {row.oneverty}
                    </td>
                    <td className="px-6 py-5 text-[#64748B]">{row.wrappers}</td>
                    <td className="px-6 py-5 text-[#64748B]">{row.agencies}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBand locale={locale} content={content.ctaBand} />
    </div>
  );
}
