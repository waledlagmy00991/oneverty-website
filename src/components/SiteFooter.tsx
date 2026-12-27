import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Globe } from 'lucide-react';
import { SITE_CONFIG, getLocalizedPath, getServicePath, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/types';

interface SiteFooterProps {
  locale: Locale;
  content: SiteContent;
}

function SocialBadge({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF] text-[#0F172A] transition-all duration-150 hover:scale-105 hover:bg-[#E0F2FE] hover:text-[#0052FF] motion-reduce:transform-none motion-reduce:transition-none"
    >
      {children}
    </a>
  );
}

export function SiteFooter({ locale, content }: SiteFooterProps) {
  const { footer, capabilities } = content;
  const isAr = locale === 'ar';
  const altLocale: Locale = isAr ? 'en' : 'ar';

  return (
    <footer className="bg-[#0F172A] text-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-20 sm:px-8 sm:pt-24">
        {/* Top Row: Larger Crisp Oneverty Lockup + 4 Clean Navigation Columns */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href={getLocalizedPath('home', locale)}
              className="inline-flex items-center gap-3.5 transition-opacity hover:opacity-90"
              aria-label={SITE_CONFIG.companyName}
            >
              <Image
                src="/images/oneverty-mark.png"
                alt={isAr ? 'شعار Oneverty الرسمي' : 'Oneverty official logo'}
                width={439}
                height={236}
                className="h-11 w-auto object-contain sm:h-12"
              />
              <span
                dir="ltr"
                translate="no"
                className="font-sans text-[1.9rem] font-semibold leading-none tracking-[-0.04em] text-[#FFFFFF] sm:text-[2.15rem]"
              >
                oneverty
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#E2E8F0]/80">
              {footer.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h2 className="text-[15px] font-semibold text-[#FFFFFF]">
                {SITE_CONFIG.companyName}
              </h2>
              <ul className="mt-5 space-y-3.5 text-[14px]">
                <li>
                  <Link
                    href={getLocalizedPath('about', locale)}
                    className="text-[#E2E8F0] transition-colors hover:text-[#00D2FF]"
                  >
                    {isAr ? 'عن الشركة' : 'About'}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`${getLocalizedPath('founders', locale)}#waleed-elagmy`}
                    className="text-[#E2E8F0] transition-colors hover:text-[#00D2FF]"
                  >
                    {isAr ? 'وليد العجمي' : 'Leadership'}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`${getLocalizedPath('about', locale)}#security-heading`}
                    className="text-[#E2E8F0] transition-colors hover:text-[#00D2FF]"
                  >
                    {isAr ? 'الأمان المؤسسي' : 'Security'}
                  </Link>
                </li>
                <li>
                  <Link
                    href={getLocalizedPath('contact', locale)}
                    className="text-[#E2E8F0] transition-colors hover:text-[#00D2FF]"
                  >
                    {isAr ? 'تواصل معنا' : 'Contact'}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-[15px] font-semibold text-[#FFFFFF]">
                {footer.servicesHeading}
              </h2>
              <ul className="mt-5 space-y-3.5 text-[14px]">
                {capabilities.services.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={getServicePath(service.slug, locale)}
                      className="text-[#E2E8F0] transition-colors hover:text-[#00D2FF]"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[15px] font-semibold text-[#FFFFFF]">
                {isAr ? 'الموارد' : 'Resources'}
              </h2>
              <ul className="mt-5 space-y-3.5 text-[14px]">
                <li>
                  <Link
                    href={getLocalizedPath('services', locale)}
                    className="text-[#E2E8F0] transition-colors hover:text-[#00D2FF]"
                  >
                    {isAr ? 'كافة الخدمات' : 'All capabilities'}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`${getLocalizedPath('home', locale)}#faq`}
                    className="text-[#E2E8F0] transition-colors hover:text-[#00D2FF]"
                  >
                    {isAr ? 'الأسئلة الشائعة' : 'FAQ'}
                  </Link>
                </li>
                <li>
                  <a
                    href="/llms.txt"
                    className="text-[#E2E8F0] transition-colors hover:text-[#00D2FF]"
                  >
                    llms.txt
                  </a>
                </li>
                <li>
                  <a
                    href="/llms-full.txt"
                    className="text-[#E2E8F0] transition-colors hover:text-[#00D2FF]"
                  >
                    llms-full.txt
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-[15px] font-semibold text-[#FFFFFF]">
                {isAr ? 'المؤسسة' : 'Enterprise'}
              </h2>
              <ul className="mt-5 space-y-3.5 text-[14px]">
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="text-[#E2E8F0] transition-colors hover:text-[#00D2FF]"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E2E8F0] transition-colors hover:text-[#00D2FF]"
                  >
                    {isAr ? 'وليد العجمي (LinkedIn)' : 'Waleed Elagmy'}
                  </a>
                </li>
                <li className="text-[#E2E8F0]/75">
                  {isAr ? 'القاهرة · تغطية عالمية' : 'Cairo · Global'}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Hairline + Locale / Legal / Circular White Social Badges */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-8 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-[#E2E8F0]">
            <Link
              href={getLocalizedPath('home', altLocale)}
              className="inline-flex items-center gap-2 font-medium text-[#FFFFFF] transition-colors hover:text-[#00D2FF]"
            >
              <Globe className="h-4 w-4 text-[#00D2FF]" aria-hidden="true" />
              <span>{isAr ? 'Global | العربية' : 'Global | English'}</span>
            </Link>

            <Link
              href={getLocalizedPath('terms', locale)}
              className="transition-colors hover:text-[#00D2FF]"
            >
              {footer.termsLabel}
            </Link>
            <Link
              href={getLocalizedPath('privacy', locale)}
              className="transition-colors hover:text-[#00D2FF]"
            >
              {footer.privacyLabel}
            </Link>
            <a href="/sitemap.xml" className="transition-colors hover:text-[#00D2FF]">
              {isAr ? 'خريطة الموقع' : 'Sitemap'}
            </a>
            <span className="text-[#E2E8F0]/70">
              &copy; 2026 {SITE_CONFIG.companyName}
            </span>
          </div>

          {/* 5 Circular Pure-White Social Icon Badges */}
          <div className="flex items-center gap-3">
            <SocialBadge href={SITE_CONFIG.social.linkedin} label="Oneverty on LinkedIn">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </SocialBadge>

            <SocialBadge href={SITE_CONFIG.social.x} label="Oneverty on X">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </SocialBadge>

            <SocialBadge href={SITE_CONFIG.social.youtube} label="Oneverty on YouTube">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
              </svg>
            </SocialBadge>

            <SocialBadge href={SITE_CONFIG.social.instagram} label="Oneverty on Instagram">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
              </svg>
            </SocialBadge>

            <SocialBadge href={SITE_CONFIG.social.tiktok} label="Oneverty on TikTok">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </SocialBadge>
          </div>
        </div>
      </div>
    </footer>
  );
}
