import type { Metadata } from 'next';
import {
  SITE_CONFIG,
  SITE_URL,
  getAbsoluteUrl,
  getLocalizedPath,
  getServicePath,
  type Locale,
  type RouteKey,
  type ServiceSlug,
} from '@/config/site';

interface PageMetadataOptions {
  routeKey: RouteKey;
  locale: Locale;
  title: string;
  description: string;
  keywords?: string[];
  image?: { url: string; width: number; height: number; alt: string };
}

interface ServiceMetadataOptions {
  slug: ServiceSlug;
  locale: Locale;
  title: string;
  description: string;
  keywords: string[];
}

function buildSharedMetadata({
  locale,
  title,
  description,
  keywords,
  enUrl,
  arUrl,
  image,
}: {
  locale: Locale;
  title: string;
  description: string;
  keywords: string[];
  enUrl: string;
  arUrl: string;
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const canonicalUrl = locale === 'ar' ? arUrl : enUrl;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords,
    authors: [
      {
        name: SITE_CONFIG.founder.nameEn,
        url: SITE_CONFIG.founder.linkedin,
      },
      {
        name: SITE_CONFIG.companyName,
        url: SITE_URL,
      },
    ],
    creator: SITE_CONFIG.companyName,
    publisher: SITE_CONFIG.companyName,
    category: 'Artificial Intelligence & Enterprise Software Engineering',
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        ar: arUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      siteName: SITE_CONFIG.companyName,
      title,
      description,
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      alternateLocale: locale === 'ar' ? ['en_US'] : ['ar_EG'],
      images: image
        ? [image]
        : [
            {
              url: `${SITE_URL}/opengraph-image`,
              width: 1200,
              height: 630,
              alt: `${SITE_CONFIG.companyName} — ${title}`,
            },
          ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@Oneverty_1',
      creator: '@Oneverty_1',
      title,
      description,
      images: [image ? image.url : `${SITE_URL}/opengraph-image`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: SITE_CONFIG.verification.google,
      other: SITE_CONFIG.verification.bing
        ? { 'msvalidate.01': SITE_CONFIG.verification.bing }
        : undefined,
    },
  };
}

export function buildPageMetadata({
  routeKey,
  locale,
  title,
  description,
  keywords,
  image,
}: PageMetadataOptions): Metadata {
  const enUrl = getAbsoluteUrl(getLocalizedPath(routeKey, 'en'));
  const arUrl = getAbsoluteUrl(getLocalizedPath(routeKey, 'ar'));

  const defaultKeywords =
    locale === 'ar'
      ? [
          'Oneverty',
          'ونفيرتي',
          'وليد العجمي',
          'Waleed Elagmy',
          'شركة ذكاء اصطناعي',
          'تطوير نماذج ذكاء اصطناعي مخصصة',
          'أتمتة المؤسسات بالذكاء الاصطناعي',
          'وكلاء الذكاء الاصطناعي',
          'هندسة منتجات الذكاء الاصطناعي',
          'استشارات الذكاء الاصطناعي للشركات',
        ]
      : [
          'Oneverty',
          'Waleed Elagmy',
          'Enterprise AI Engineering',
          'Custom AI Model Development',
          'Custom LLM Engineering',
          'Enterprise AI Automation',
          'Autonomous AI Agents',
          'Computer Vision',
          'Edge AI',
          'AI Architecture Consulting',
        ];

  return buildSharedMetadata({
    locale,
    title,
    description,
    keywords: keywords ?? defaultKeywords,
    enUrl,
    arUrl,
    image,
  });
}

export function buildServiceMetadata({
  slug,
  locale,
  title,
  description,
  keywords,
}: ServiceMetadataOptions): Metadata {
  return buildSharedMetadata({
    locale,
    title,
    description,
    keywords,
    enUrl: getAbsoluteUrl(getServicePath(slug, 'en')),
    arUrl: getAbsoluteUrl(getServicePath(slug, 'ar')),
  });
}
