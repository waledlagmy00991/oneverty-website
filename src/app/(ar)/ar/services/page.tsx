import React from 'react';
import type { Metadata } from 'next';
import { arContent } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import { ServicesView } from '@/components/views/ServicesView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'services',
  locale: 'ar',
  title: arContent.servicesPage.title,
  description: arContent.servicesPage.description,
});

export default function ArabicServicesPage() {
  return <ServicesView locale="ar" />;
}
