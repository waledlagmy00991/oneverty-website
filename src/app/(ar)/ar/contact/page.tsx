import React from 'react';
import type { Metadata } from 'next';
import { arContent } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import { ContactView } from '@/components/views/ContactView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'contact',
  locale: 'ar',
  title: arContent.contactPage.title,
  description: arContent.contactPage.description,
});

export default function ArabicContactPage() {
  return <ContactView locale="ar" />;
}
