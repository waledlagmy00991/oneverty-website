import React from 'react';
import type { Metadata } from 'next';
import { arContent } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import { AboutView } from '@/components/views/AboutView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'about',
  locale: 'ar',
  title: arContent.aboutPage.title,
  description: arContent.aboutPage.description,
});

export default function ArabicAboutPage() {
  return <AboutView locale="ar" />;
}
