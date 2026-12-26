import React from 'react';
import type { Metadata } from 'next';
import { enContent } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import { ContactView } from '@/components/views/ContactView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'contact',
  locale: 'en',
  title: enContent.contactPage.title,
  description: enContent.contactPage.description,
});

export default function ContactPage() {
  return <ContactView locale="en" />;
}
