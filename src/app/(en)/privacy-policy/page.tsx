import React from 'react';
import type { Metadata } from 'next';
import { enContent } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import { LegalView } from '@/components/views/LegalView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'privacy',
  locale: 'en',
  title: enContent.privacyPage.title,
  description: enContent.privacyPage.description,
});

export default function PrivacyPolicyPage() {
  return <LegalView locale="en" page="privacy" />;
}
