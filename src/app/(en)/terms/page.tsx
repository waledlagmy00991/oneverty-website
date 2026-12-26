import React from 'react';
import type { Metadata } from 'next';
import { enContent } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import { LegalView } from '@/components/views/LegalView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'terms',
  locale: 'en',
  title: enContent.termsPage.title,
  description: enContent.termsPage.description,
});

export default function TermsPage() {
  return <LegalView locale="en" page="terms" />;
}
