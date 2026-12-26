import React from 'react';
import type { Metadata } from 'next';
import { arContent } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import { LegalView } from '@/components/views/LegalView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'privacy',
  locale: 'ar',
  title: arContent.privacyPage.title,
  description: arContent.privacyPage.description,
});

export default function ArabicPrivacyPolicyPage() {
  return <LegalView locale="ar" page="privacy" />;
}
