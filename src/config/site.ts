export type Locale = 'en' | 'ar';

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://oneverty.com';
export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');

export const SERVICE_SLUGS = [
  'custom-ai-models',
  'enterprise-ai-automation',
  'ai-product-engineering',
  'ai-strategy-consulting',
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export const SITE_CONFIG = {
  companyName: 'Oneverty',
  companyNameAr: 'ونفيرتي (Oneverty)',
  legalName: 'Oneverty',
  sloganEn: 'Enterprise AI built to run in production.',
  sloganAr: 'ذكاء اصطناعي مصمم خصيصاً لأعمالك. بملكية كاملة لك.',
  domain: SITE_URL,
  logoPath: '/images/oneverty-logo.png',
  logoWidth: 580,
  logoHeight: 439,
  // Update email and headquarters location below before going live
  contactEmail: 'contact@oneverty.com',
  locationEn: 'Cairo, Egypt — Serving Global Enterprises',
  locationAr: 'القاهرة، مصر — نخدم المؤسسات عالمياً',
  areaServed: [
    'Global',
    'Egypt',
    'United Arab Emirates',
    'Saudi Arabia',
    'Middle East',
    'North Africa',
    'Europe',
    'North America',
  ],
  orgKnowsAbout: [
    'Custom AI Model Development',
    'Large Language Models (LLMs)',
    'Arabic & Bilingual Enterprise NLP',
    'Computer Vision & Industrial Inspection',
    'Edge AI & Quantized On-Device Inference',
    'Enterprise AI Automation & Autonomous Agents',
    'Permission-Aware Enterprise RAG',
    'End-to-End AI Product Engineering',
    'Private VPC & On-Premise AI Infrastructure',
    'AI Strategy & Systems Architecture',
  ],
  founder: {
    nameEn: 'Waleed Elagmy',
    nameAr: 'وليد العجمي',
    roleEn: 'Founder & CEO',
    roleAr: 'المؤسس والرئيس التنفيذي',
    // Official founder photo file: waleed-elagmy-وليد-العجمي-oneverty-founder.png (URL-encoded below)
    photoPath:
      '/images/waleed-elagmy-%D9%88%D9%84%D9%8A%D8%AF-%D8%A7%D9%84%D8%B9%D8%AC%D9%85%D9%8A-oneverty-founder.png',
    photoWidth: 1091,
    photoHeight: 1122,
    linkedin: 'https://www.linkedin.com/in/waleed-el-agmy-47a132377',
    knowsAbout: [
      'Artificial Intelligence',
      'Machine Learning',
      'Custom AI Model Development',
      'Large Language Models (LLMs)',
      'Computer Vision',
      'Edge AI',
      'Enterprise AI Automation',
      'Autonomous AI Agents',
      'AI Systems Architecture',
      'Enterprise Software Engineering',
    ],
  },
  coFounder: {
    nameEn: 'Youssef Magdy El Nagar',
    nameAr: 'يوسف مجدي النجار',
    roleEn: 'Co-Founder',
    roleAr: 'الشريك المؤسس',
    // Official co-founder photo file: youssef-magdy-el-nagar-يوسف-مجدي-النجار-oneverty-co-founder.jpg (URL-encoded below)
    photoPath: '/images/youssef-magdy-el-nagar-%D9%8A%D9%88%D8%B3%D9%81-%D9%85%D8%AC%D8%AF%D9%8A-%D8%A7%D9%84%D9%86%D8%AC%D8%A7%D8%B1-oneverty-co-founder.jpg',
    photoWidth: 1728,
    photoHeight: 2258,
    linkedin: 'https://www.linkedin.com/in/youssef-magdi-37b547413',
    knowsAbout: [
      'Artificial Intelligence',
      'Enterprise AI Systems',
      'AI Product Engineering',
      'Enterprise Software Engineering',
      'Business Systems & Automation',
      'Technical Leadership',
    ],
  },
  social: {
    linkedin: 'https://www.linkedin.com/company/oneverty/',
    x: 'https://x.com/Oneverty_1',
    youtube: 'https://www.youtube.com/@Oneverty_1',
    instagram: 'https://www.instagram.com/oneverty_1/',
    tiktok: 'https://www.tiktok.com/@oneverty_1',
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || undefined,
  },
} as const;

export const SOCIAL_PROFILES = [
  SITE_CONFIG.social.linkedin,
  SITE_CONFIG.social.x,
  SITE_CONFIG.social.youtube,
  SITE_CONFIG.social.instagram,
  SITE_CONFIG.social.tiktok,
];

export const ROUTES = [
  { key: 'home', en: '/', ar: '/ar', priority: 1.0, changeFrequency: 'weekly' as const },
  { key: 'services', en: '/services', ar: '/ar/services', priority: 0.95, changeFrequency: 'weekly' as const },
  { key: 'about', en: '/about', ar: '/ar/about', priority: 0.9, changeFrequency: 'monthly' as const },
  { key: 'founders', en: '/founders', ar: '/ar/founders', priority: 0.9, changeFrequency: 'monthly' as const },
  { key: 'contact', en: '/contact', ar: '/ar/contact', priority: 0.85, changeFrequency: 'monthly' as const },
  { key: 'privacy', en: '/privacy-policy', ar: '/ar/privacy-policy', priority: 0.4, changeFrequency: 'yearly' as const },
  { key: 'terms', en: '/terms', ar: '/ar/terms', priority: 0.4, changeFrequency: 'yearly' as const },
] as const;

export type RouteKey = (typeof ROUTES)[number]['key'];

export function getLocalizedPath(key: RouteKey, locale: Locale): string {
  const match = ROUTES.find((r) => r.key === key);
  if (!match) return locale === 'ar' ? '/ar' : '/';
  return locale === 'ar' ? match.ar : match.en;
}

export function getServicePath(slug: ServiceSlug, locale: Locale): string {
  return locale === 'ar' ? `/ar/services/${slug}` : `/services/${slug}`;
}

export function getAbsoluteUrl(path: string): string {
  if (path === '/') return SITE_URL;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
