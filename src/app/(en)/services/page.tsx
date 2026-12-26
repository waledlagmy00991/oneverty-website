import React from 'react';
import type { Metadata } from 'next';
import { enContent } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import { ServicesView } from '@/components/views/ServicesView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'services',
  locale: 'en',
  title: `${enContent.servicesPage.title} | Oneverty`,
  description: enContent.servicesPage.description,
});

export default function ServicesPage() {
  return <ServicesView locale="en" />;
}
