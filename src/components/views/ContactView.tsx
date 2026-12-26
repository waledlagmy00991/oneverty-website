import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, getLocalizedPath, type Locale } from '@/config/site';
import { getContent } from '@/content';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ContactForm } from '@/components/ContactForm';

interface ContactViewProps {
  locale: Locale;
}

export function ContactView({ locale }: ContactViewProps) {
  const content = getContent(locale);
  const { contactPage, breadcrumbs } = content;
  const isAr = locale === 'ar';

  return (
    <div className="bg-[#FAFCFF] text-[#334155]">
      <section className="hero-light-optical border-b border-[#E2E8F0] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs
            locale={locale}
            items={[
              { name: breadcrumbs.home, path: getLocalizedPath('home', locale) },
              { name: breadcrumbs.contact, path: getLocalizedPath('contact', locale) },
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
              {contactPage.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#334155] sm:text-lg">
              {contactPage.directAnswer}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ContactForm formContent={contactPage.form} locale={locale} />
            </div>

            <aside className="space-y-8 lg:col-span-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-7">
                <h2 className="text-sm font-semibold text-[#0F172A]">
                  {contactPage.channelsHeading}
                </h2>

                <dl className="mt-6 space-y-5 text-sm">
                  <div>
                    <dt className="text-xs text-[#64748B]">{contactPage.emailLabel}</dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${SITE_CONFIG.contactEmail}`}
                        className="font-medium text-[#0052FF] underline decoration-[#E2E8F0] underline-offset-4 transition-colors hover:text-[#0041CC] hover:decoration-[#0041CC]"
                      >
                        {SITE_CONFIG.contactEmail}
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs text-[#64748B]">{contactPage.locationLabel}</dt>
                    <dd className="mt-1 font-medium text-[#0F172A]">
                      {isAr ? SITE_CONFIG.locationAr : SITE_CONFIG.locationEn}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs text-[#64748B]">{contactPage.responseSlaLabel}</dt>
                    <dd className="mt-1 font-medium text-[#0F172A]">
                      {contactPage.responseSlaValue}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs text-[#64748B]">{contactPage.founderDirectLabel}</dt>
                    <dd className="mt-1">
                      <a
                        href={SITE_CONFIG.founder.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#0052FF] transition-colors hover:text-[#0041CC]"
                      >
                        <span>
                          {SITE_CONFIG.founder.nameEn} (
                          {isAr ? SITE_CONFIG.founder.roleAr : SITE_CONFIG.founder.roleEn})
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-7">
                <h2 className="text-sm font-semibold text-[#0F172A]">
                  {content.footer.connectHeading}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {[
                    { label: 'LinkedIn', href: SITE_CONFIG.social.linkedin },
                    { label: 'X (@Oneverty_1)', href: SITE_CONFIG.social.x },
                    { label: 'YouTube (@Oneverty_1)', href: SITE_CONFIG.social.youtube },
                    { label: 'Instagram (@oneverty_1)', href: SITE_CONFIG.social.instagram },
                    { label: 'TikTok (@oneverty_1)', href: SITE_CONFIG.social.tiktok },
                  ].map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#334155] transition-colors hover:text-[#0052FF]"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
