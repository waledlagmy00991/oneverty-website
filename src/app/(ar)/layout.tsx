import React from 'react';
import type { Metadata } from 'next';
import '@/app/globals.css';
import { fontVariables } from '@/lib/fonts';
import { getContent } from '@/content';
import { buildCoreEntityGraph } from '@/lib/schema';
import { JsonLd } from '@/components/JsonLd';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'home',
  locale: 'ar',
  title: 'Oneverty — هندسة الذكاء الاصطناعي للمؤسسات وتطوير النماذج المخصصة',
  description:
    'شركة Oneverty لهندسة الذكاء الاصطناعي بقيادة المؤسس والرئيس التنفيذي وليد العجمي (Waleed Elagmy)، متخصصة في تطوير النماذج المخصصة، والوكلاء الأذكياء، ومنصات Zero-Trust.',
});

export default function ArabicRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const content = getContent('ar');
  const coreGraph = buildCoreEntityGraph('ar', content.capabilities.services);

  return (
    <html lang="ar" dir="rtl" className={fontVariables}>
      <body className="flex min-h-screen flex-col overflow-x-clip bg-[#FAFCFF] text-ink-body antialiased">
        <JsonLd data={coreGraph} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          تجاوز إلى المحتوى الرئيسي
        </a>
        <SiteHeader
          locale="ar"
          content={content.nav}
          services={content.capabilities.services.map((s) => ({
            slug: s.slug,
            shortTitle: s.shortTitle,
            title: s.title,
          }))}
        />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter locale="ar" content={content} />
      </body>
    </html>
  );
}
