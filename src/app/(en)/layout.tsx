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
  locale: 'en',
  title: 'Oneverty — Enterprise AI Engineering & Custom Model Development',
  description:
    'Oneverty is an enterprise AI engineering company founded by Waleed Elagmy, building custom machine learning models, autonomous enterprise agents, and zero-trust AI software platforms.',
});

export default function EnglishRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const content = getContent('en');
  const coreGraph = buildCoreEntityGraph('en', content.capabilities.services);

  return (
    <html lang="en" dir="ltr" className={fontVariables}>
      <body className="flex min-h-screen flex-col overflow-x-clip bg-[#FAFCFF] text-ink-body antialiased">
        <JsonLd data={coreGraph} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <SiteHeader
          locale="en"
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
        <SiteFooter locale="en" content={content} />
      </body>
    </html>
  );
}
