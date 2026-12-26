import React from 'react';
import type { Metadata } from 'next';
import { arContent } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import { LegalView } from '@/components/views/LegalView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'terms',
  locale: 'ar',
  title: arContent.termsPage.title,
  description: arContent.termsPage.description,
});

export default function ArabicTermsPage() {
  return <LegalView locale="ar" page="terms" />;
}
