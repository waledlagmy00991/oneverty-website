import React from 'react';
import type { Metadata } from 'next';
import { enContent } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import { AboutView } from '@/components/views/AboutView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'about',
  locale: 'en',
  title: `${enContent.aboutPage.title} | Oneverty`,
  description: enContent.aboutPage.description,
});

export default function AboutPage() {
  return <AboutView locale="en" />;
}
