'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Cpu,
  Layers,
  Menu,
  ShieldCheck,
  Terminal,
  UserCheck,
  Workflow,
  X,
} from 'lucide-react';
import {
  SITE_CONFIG,
  getLocalizedPath,
  getServicePath,
  type Locale,
  type ServiceSlug,
} from '@/config/site';
import type { SiteContent } from '@/content/types';

interface SiteHeaderProps {
  locale: Locale;
  content: SiteContent['nav'];
  services: { slug: ServiceSlug; shortTitle: string; title: string }[];
}

type MegaMenuKey = 'solutions' | 'enterprise';

function resolveAlternateLocalePath(pathname: string, currentLocale: Locale): string {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (currentLocale === 'en') {
    return clean === '/' ? '/ar' : `/ar${clean}`;
  }
  const stripped = clean.replace(/^\/ar(\/|$)/, '/');
  return stripped === '' ? '/' : stripped;
}

function getServiceIcon(slug: ServiceSlug) {
  switch (slug) {
    case 'custom-ai-models':
      return Cpu;
    case 'enterprise-ai-automation':
      return Workflow;
    case 'ai-product-engineering':
      return Terminal;
    case 'ai-strategy-consulting':
      return ShieldCheck;
    default:
      return Cpu;
  }
}

export function SiteHeader({ locale, content, services }: SiteHeaderProps) {
  const pathname = usePathname() || (locale === 'ar' ? '/ar' : '/');
  const [openMenu, setOpenMenu] = useState<MegaMenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(true);
  const [mobileEnterpriseOpen, setMobileEnterpriseOpen] = useState(false);

  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const solutionsRef = useRef<HTMLDivElement | null>(null);
  const enterpriseRef = useRef<HTMLDivElement | null>(null);
  const solutionsBtnRef = useRef<HTMLButtonElement | null>(null);
  const enterpriseBtnRef = useRef<HTMLButtonElement | null>(null);

  const isAr = locale === 'ar';
  const homeHref = getLocalizedPath('home', locale);
  const servicesHref = getLocalizedPath('services', locale);
  const aboutHref = getLocalizedPath('about', locale);
  const contactHref = getLocalizedPath('contact', locale);
  const altLocaleHref = resolveAlternateLocalePath(pathname, locale);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenuImmediately = (key: MegaMenuKey) => {
    clearCloseTimer();
    setOpenMenu(key);
  };

  const scheduleMenuClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 140);
  };

  useEffect(() => {
    return () => {
      clearCloseTimer();
    };
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const inSolutions = solutionsRef.current?.contains(target);
      const inEnterprise = enterpriseRef.current?.contains(target);
      if (!inSolutions && !inEnterprise) {
        setOpenMenu(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && openMenu) {
        const activeKey = openMenu;
        setOpenMenu(null);
        if (activeKey === 'solutions') {
          solutionsBtnRef.current?.focus();
        } else {
          enterpriseBtnRef.current?.focus();
        }
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [openMenu]);

  const handleMenuKeyDown = (
    event: React.KeyboardEvent,
    key: MegaMenuKey,
    containerRef: React.RefObject<HTMLDivElement | null>
  ) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      openMenuImmediately(key);
      window.requestAnimationFrame(() => {
        const firstPanelLink = containerRef.current?.querySelector<HTMLAnchorElement>(
          '[data-mega-panel] a'
        );
        firstPanelLink?.focus();
      });
    }
  };

  const handleMenuBlur = (
    event: React.FocusEvent<HTMLDivElement>,
    key: MegaMenuKey
  ) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      if (openMenu === key) {
        setOpenMenu(null);
      }
    }
  };

  const enterpriseLinks = [
    {
      href: aboutHref,
      icon: Building2,
      title: isAr ? 'عن Oneverty' : 'About Oneverty',
      subtitle: isAr
        ? 'منهجيتنا الهندسية ومهمتنا المؤسسية'
        : 'Engineering ethos and sovereign AI mission',
    },
    {
      href: `${getLocalizedPath('founders', locale)}#waleed-elagmy`,
      icon: UserCheck,
      title: isAr ? 'القيادة — وليد العجمي' : 'Leadership — Waleed Elagmy',
      subtitle: isAr
        ? 'المؤسس والرئيس التنفيذي'
        : 'Founder & CEO vision and AI architecture',
    },
    {
      href: `${servicesHref}#engagement-heading`,
      icon: Layers,
      title: isAr ? 'نماذج التعاقد' : 'Engagement Models',
      subtitle: isAr
        ? 'مشاريع محددة النطاق أو فرق هندسية مخصصة'
        : 'Fixed-scope builds and dedicated AI squads',
    },
    {
      href: `${aboutHref}#security-heading`,
      icon: ShieldCheck,
      title: isAr ? 'الأمان المؤسسي و VPC' : 'Enterprise Security',
      subtitle: isAr
        ? 'نشر معزول وملكية كاملة للكود والأوزان'
        : 'Private VPC deployment and 100% IP ownership',
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 text-[#0F172A] backdrop-blur-md">
      <div className="relative mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Left/Start: Iconic Oneverty Mark + Wordmark + Hover Mega-Menu Nav */}
        <div className="flex items-center gap-8 lg:gap-10">
          <Link
            href={homeHref}
            className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
            aria-label={SITE_CONFIG.companyName}
          >
            <Image
              src="/images/oneverty-mark.png"
              alt={isAr ? 'شعار Oneverty الرسمي' : 'Oneverty official logo'}
              width={439}
              height={236}
              className="h-[28px] w-auto object-contain"
              priority
            />
            <span
              dir="ltr"
              translate="no"
              className="font-sans text-[1.45rem] font-semibold leading-none tracking-[-0.04em] text-[#0F172A]"
            >
              oneverty
            </span>
          </Link>

          <nav
            aria-label={isAr ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="hidden items-center gap-6 md:flex lg:gap-7"
          >
            {/* 1. Solutions Hover Mega-Menu */}
            <div
              ref={solutionsRef}
              onMouseEnter={() => openMenuImmediately('solutions')}
              onMouseLeave={scheduleMenuClose}
              onBlur={(e) => handleMenuBlur(e, 'solutions')}
              className="flex h-[74px] items-center md:static lg:relative"
            >
              <div className="inline-flex items-center gap-1">
                <Link
                  href={servicesHref}
                  onKeyDown={(e) => handleMenuKeyDown(e, 'solutions', solutionsRef)}
                  className={`inline-flex min-h-[40px] items-center text-[15px] font-medium transition-colors ${
                    pathname.startsWith(servicesHref) || openMenu === 'solutions'
                      ? 'text-[#0052FF]'
                      : 'text-[#334155] hover:text-[#0F172A]'
                  }`}
                >
                  {isAr ? 'الحلول' : 'Solutions'}
                </Link>
                <button
                  ref={solutionsBtnRef}
                  type="button"
                  onClick={() =>
                    setOpenMenu((prev) => (prev === 'solutions' ? null : 'solutions'))
                  }
                  onKeyDown={(e) => handleMenuKeyDown(e, 'solutions', solutionsRef)}
                  aria-expanded={openMenu === 'solutions'}
                  aria-controls="mega-menu-solutions"
                  aria-label={isAr ? 'قائمة الحلول' : 'Toggle Solutions menu'}
                  className={`inline-flex h-8 w-7 items-center justify-center rounded-lg transition-colors ${
                    openMenu === 'solutions'
                      ? 'bg-[#E0F2FE] text-[#0052FF]'
                      : 'text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                  }`}
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${
                      openMenu === 'solutions' ? 'rotate-180 text-[#0052FF]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {openMenu === 'solutions' && (
                <div
                  id="mega-menu-solutions"
                  data-mega-panel="solutions"
                  className="absolute start-5 top-full z-50 w-[620px] max-w-[calc(100vw-2.5rem)] pt-2 sm:start-8 lg:start-0"
                >
                  <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-[0_24px_64px_-20px_rgba(15,23,42,0.16)]">
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {services.map((service) => {
                        const Icon = getServiceIcon(service.slug);
                        return (
                          <Link
                            key={service.slug}
                            href={getServicePath(service.slug, locale)}
                            onClick={() => setOpenMenu(null)}
                            className="group flex items-start gap-3.5 rounded-xl p-3 transition-colors hover:bg-[#F0F9FF]"
                          >
                            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0052FF] transition-colors group-hover:bg-[#0052FF] group-hover:text-[#FFFFFF]">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#0F172A] group-hover:text-[#0052FF]">
                                {service.shortTitle}
                              </p>
                              <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#64748B]">
                                {service.title}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[#E2E8F0] pt-3 px-2">
                      <span className="text-xs text-[#64748B]">
                        {isAr
                          ? 'هندسة ذكاء اصطناعي كاملة الملكية لمؤسستك'
                          : 'End-to-end enterprise AI engineering'}
                      </span>
                      <Link
                        href={servicesHref}
                        onClick={() => setOpenMenu(null)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0052FF] transition-colors hover:text-[#0041CC]"
                      >
                        <span>
                          {isAr ? 'عرض جميع القدرات الهندسية' : 'Explore all capabilities'}
                        </span>
                        <ArrowRight
                          className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 2. Enterprise Hover Mega-Menu */}
            <div
              ref={enterpriseRef}
              onMouseEnter={() => openMenuImmediately('enterprise')}
              onMouseLeave={scheduleMenuClose}
              onBlur={(e) => handleMenuBlur(e, 'enterprise')}
              className="flex h-[74px] items-center md:static lg:relative"
            >
              <div className="inline-flex items-center gap-1">
                <Link
                  href={aboutHref}
                  onKeyDown={(e) => handleMenuKeyDown(e, 'enterprise', enterpriseRef)}
                  className={`inline-flex min-h-[40px] items-center text-[15px] font-medium transition-colors ${
                    pathname === aboutHref || openMenu === 'enterprise'
                      ? 'text-[#0052FF]'
                      : 'text-[#334155] hover:text-[#0F172A]'
                  }`}
                >
                  {isAr ? 'المؤسسة' : 'Enterprise'}
                </Link>
                <button
                  ref={enterpriseBtnRef}
                  type="button"
                  onClick={() =>
                    setOpenMenu((prev) => (prev === 'enterprise' ? null : 'enterprise'))
                  }
                  onKeyDown={(e) => handleMenuKeyDown(e, 'enterprise', enterpriseRef)}
                  aria-expanded={openMenu === 'enterprise'}
                  aria-controls="mega-menu-enterprise"
                  aria-label={isAr ? 'قائمة المؤسسة' : 'Toggle Enterprise menu'}
                  className={`inline-flex h-8 w-7 items-center justify-center rounded-lg transition-colors ${
                    openMenu === 'enterprise'
                      ? 'bg-[#E0F2FE] text-[#0052FF]'
                      : 'text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                  }`}
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${
                      openMenu === 'enterprise' ? 'rotate-180 text-[#0052FF]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {openMenu === 'enterprise' && (
                <div
                  id="mega-menu-enterprise"
                  data-mega-panel="enterprise"
                  className="absolute start-5 top-full z-50 w-[460px] max-w-[calc(100vw-2.5rem)] pt-2 sm:start-8 lg:start-0"
                >
                  <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-[0_24px_64px_-20px_rgba(15,23,42,0.16)]">
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {enterpriseLinks.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpenMenu(null)}
                            className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[#F0F9FF]"
                          >
                            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0052FF] transition-colors group-hover:bg-[#0052FF] group-hover:text-[#FFFFFF]">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#0F172A] group-hover:text-[#0052FF]">
                                {item.title}
                              </p>
                              <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#64748B]">
                                {item.subtitle}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Direct Contact Link */}
            <Link
              href={contactHref}
              className={`inline-flex min-h-[40px] items-center text-[15px] font-medium transition-colors ${
                pathname === contactHref
                  ? 'text-[#0052FF]'
                  : 'text-[#334155] hover:text-[#0F172A]'
              }`}
            >
              {isAr ? 'تواصل معنا' : 'Contact'}
            </Link>
          </nav>
        </div>

        {/* Right/End: Locale Switch + Cobalt CTA Pill */}
        <div className="hidden items-center gap-5 md:flex">
          <Link
            href={altLocaleHref}
            aria-label={content.switchLanguageLabel}
            className="inline-flex min-h-[40px] items-center px-2 text-[14px] font-medium text-[#334155] transition-colors hover:text-[#0052FF]"
          >
            {content.switchLanguageShort}
          </Link>

          <Link
            href={contactHref}
            className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#0052FF] px-6 py-2 text-[14px] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0041CC]"
          >
            {content.cta}
          </Link>
        </div>

        {/* Mobile Controls (<768px) */}
        <div className="flex items-center gap-2.5 md:hidden">
          <Link
            href={altLocaleHref}
            aria-label={content.switchLanguageLabel}
            className="inline-flex min-h-[44px] items-center px-2.5 text-xs font-semibold text-[#334155] hover:text-[#0052FF]"
          >
            {content.switchLanguageShort}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? content.menuCloseLabel : content.menuOpenLabel}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] transition-colors hover:border-[#0052FF] hover:text-[#0052FF]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Light Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E2E8F0] bg-[#FFFFFF] px-5 py-5 md:hidden">
          <nav
            aria-label={isAr ? 'التنقل عبر الجوال' : 'Mobile navigation'}
            className="flex flex-col gap-1"
          >
            {/* Mobile Solutions Group */}
            <div className="flex items-center justify-between">
              <Link
                href={servicesHref}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] flex-1 items-center rounded-xl px-3 text-base font-semibold text-[#0F172A] hover:bg-[#F0F9FF]"
              >
                {isAr ? 'الحلول والخدمات' : 'Solutions'}
              </Link>
              <button
                type="button"
                onClick={() => setMobileSolutionsOpen((prev) => !prev)}
                aria-expanded={mobileSolutionsOpen}
                aria-label={isAr ? 'توسيع قائمة الحلول' : 'Expand Solutions'}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mobileSolutionsOpen ? 'rotate-180 text-[#0052FF]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
            {mobileSolutionsOpen && (
              <div className="mb-2 ms-3 flex flex-col gap-1 border-s border-[#E2E8F0] ps-3">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={getServicePath(service.slug, locale)}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-lg px-2 text-sm font-medium text-[#334155] hover:bg-[#F0F9FF] hover:text-[#0052FF]"
                  >
                    {service.shortTitle}
                  </Link>
                ))}
              </div>
            )}

            {/* Mobile Enterprise Group */}
            <div className="flex items-center justify-between">
              <Link
                href={aboutHref}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] flex-1 items-center rounded-xl px-3 text-base font-semibold text-[#0F172A] hover:bg-[#F0F9FF]"
              >
                {isAr ? 'المؤسسة' : 'Enterprise'}
              </Link>
              <button
                type="button"
                onClick={() => setMobileEnterpriseOpen((prev) => !prev)}
                aria-expanded={mobileEnterpriseOpen}
                aria-label={isAr ? 'توسيع قائمة المؤسسة' : 'Expand Enterprise'}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mobileEnterpriseOpen ? 'rotate-180 text-[#0052FF]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
            {mobileEnterpriseOpen && (
              <div className="mb-2 ms-3 flex flex-col gap-1 border-s border-[#E2E8F0] ps-3">
                {enterpriseLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-lg px-2 text-sm font-medium text-[#334155] hover:bg-[#F0F9FF] hover:text-[#0052FF]"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            )}

            <Link
              href={contactHref}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-[#0F172A] hover:bg-[#F0F9FF]"
            >
              {isAr ? 'تواصل معنا' : 'Contact'}
            </Link>

            <Link
              href={contactHref}
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#0052FF] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0041CC]"
            >
              {content.cta}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
