import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { FoundersView } from '@/components/views/FoundersView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'founders',
  locale: 'ar',
  title: 'مؤسس Oneverty — وليد العجمي (Waleed Elagmy) | Oneverty',
  description:
    'وليد العجمي (Waleed Elagmy) هو المؤسس والرئيس التنفيذي لشركة Oneverty لهندسة الذكاء الاصطناعي للمؤسسات، المتخصصة في النماذج المخصصة والوكلاء الأذكياء وهندسة منتجات الذكاء الاصطناعي.',
});

export default function ArabicFoundersPage() {
  return <FoundersView locale="ar" />;
}
