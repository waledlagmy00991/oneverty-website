import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { FoundersView } from '@/components/views/FoundersView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'founders',
  locale: 'en',
  title: 'Oneverty Founder — Waleed Elagmy | Oneverty',
  description:
    'Waleed Elagmy is the Founder & CEO of Oneverty, the enterprise AI engineering company specializing in custom AI models, autonomous agents, and AI product engineering.',
});

export default function FoundersPage() {
  return <FoundersView locale="en" />;
}
