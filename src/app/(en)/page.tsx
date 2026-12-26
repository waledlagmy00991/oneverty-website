import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { HomeView } from '@/components/views/HomeView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'home',
  locale: 'en',
  title: 'Oneverty — Custom AI Models, Enterprise AI Agents & Product Engineering',
  description:
    'Founded by Waleed Elagmy, Oneverty engineers custom LLMs, Computer Vision, Edge AI, autonomous enterprise agents, and zero-trust AI platforms with 100% client IP ownership.',
});

export default function HomePage() {
  return <HomeView locale="en" />;
}
