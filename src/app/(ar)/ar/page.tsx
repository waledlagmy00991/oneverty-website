import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { HomeView } from '@/components/views/HomeView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'home',
  locale: 'ar',
  title: 'Oneverty — وليد العجمي | نماذج ذكاء اصطناعي مخصصة وأتمتة مؤسسات',
  description:
    'أسسها وليد العجمي (Waleed Elagmy): تهندس Oneverty نماذج لغوية مخصصة ورؤية حاسوبية وEdge AI ووكلاء ذكاء اصطناعي للمؤسسات بملكية فكرية كاملة للعميل.',
});

export default function ArabicHomePage() {
  return <HomeView locale="ar" />;
}
