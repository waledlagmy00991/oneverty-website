import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG, getAbsoluteUrl } from '@/config/site';
import { FoundersView } from '@/components/views/FoundersView';

export const metadata: Metadata = buildPageMetadata({
  routeKey: 'founders',
  locale: 'ar',
  title: 'مؤسسا Oneverty — وليد العجمي (Waleed Elagmy) ويوسف مجدي النجار (Youssef Magdy El Nagar)',
  description:
    'تعرف على مؤسسي Oneverty: وليد العجمي (Waleed Elagmy) المؤسس والرئيس التنفيذي، ويوسف مجدي النجار (Youssef Magdy El Nagar) الشريك المؤسس لشركة هندسة الذكاء الاصطناعي للمؤسسات المتخصصة في النماذج المخصصة والوكلاء الأذكياء وهندسة منتجات الذكاء الاصطناعي.',
  image: {
    url: getAbsoluteUrl(SITE_CONFIG.founder.photoPath),
    width: SITE_CONFIG.founder.photoWidth,
    height: SITE_CONFIG.founder.photoHeight,
    alt: 'الصورة الرسمية لوليد العجمي (Waleed Elagmy) — المؤسس والرئيس التنفيذي لشركة Oneverty',
  },
});

export default function ArabicFoundersPage() {
  return <FoundersView locale="ar" />;
}
