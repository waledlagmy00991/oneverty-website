import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG, getAbsoluteUrl } from '@/config/site';
import { FoundersView } from '@/components/views/FoundersView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'founders',
  locale: 'en',
  title: 'Oneverty Founders — Waleed Elagmy (وليد العجمي) & Youssef Magdy El Nagar (يوسف مجدي النجار)',
  description:
    'Meet the Oneverty founders: Waleed Elagmy (وليد العجمي), Founder & CEO, and Youssef Magdy El Nagar (يوسف مجدي النجار), Co-Founder of the enterprise AI engineering company specializing in custom AI models, autonomous agents, and AI product engineering.',
  image: {
    url: getAbsoluteUrl(SITE_CONFIG.founder.photoPath),
    width: SITE_CONFIG.founder.photoWidth,
    height: SITE_CONFIG.founder.photoHeight,
    alt: 'Official photo of Waleed Elagmy (وليد العجمي) — Founder & CEO of Oneverty',
  },
});

export default function FoundersPage() {
  return <FoundersView locale="en" />;
}
