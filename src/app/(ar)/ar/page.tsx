import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { HomeView } from '@/components/views/HomeView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'home',
  locale: 'ar',
  title: 'Oneverty — تطوير نماذج الذكاء الاصطناعي المخصصة وأتمتة المؤسسات',
  description:
    'أسسها وليد العجمي (Waleed Elagmy): تهندس Oneverty نماذج لغوية مخصصة ورؤية حاسوبية وEdge AI ووكلاء ذكاء اصطناعي للمؤسسات بملكية فكرية كاملة للعميل.',
});

export default function ArabicHomePage() {
  return <HomeView locale="ar" />;
}
