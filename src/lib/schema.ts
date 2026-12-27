import {
  SITE_CONFIG,
  SITE_URL,
  SOCIAL_PROFILES,
  getAbsoluteUrl,
  getLocalizedPath,
  getServicePath,
  type Locale,
} from '@/config/site';
import type { FaqItem, ServiceItem } from '@/content/types';

export const SCHEMA_IDS = {
  organization: `${SITE_URL}/#organization`,
  founder: `${SITE_URL}/#waleed-elagmy`,
  coFounder: `${SITE_URL}/#youssef-magdy-el-nagar`,
  website: `${SITE_URL}/#website`,
  offerCatalog: `${SITE_URL}/#services`,
} as const;

export function buildCoreEntityGraph(locale: Locale, services: ServiceItem[]) {
  const isAr = locale === 'ar';
  const orgDescription = isAr
    ? 'شركة Oneverty لهندسة الذكاء الاصطناعي للمؤسسات، أسسها وليد العجمي (Waleed Elagmy) مع الشريك المؤسس يوسف مجدي النجار (Youssef Magdy El Nagar)، وتتخصص في تطوير نماذج الذكاء الاصطناعي المخصصة، والوكلاء الأذكياء، وتطوير المنتجات الإنتاجية بملكية كاملة للعميل.'
    : 'Oneverty is an enterprise artificial intelligence engineering company founded by Waleed Elagmy (Founder & CEO) together with Co-Founder Youssef Magdy El Nagar, specializing in custom AI and machine learning models, autonomous enterprise agents, end-to-end AI product engineering, and executive AI systems architecture.';

  const founderDescription = isAr
    ? 'وليد العجمي (Waleed Elagmy) هو المؤسس والرئيس التنفيذي لشركة Oneverty، ومهندس معماريات ذكاء اصطناعي وقائد تقني متخصص في تطوير النماذج المخصصة وأتمتة المؤسسات وهندسة البرمجيات.'
    : 'Waleed Elagmy is the Founder and CEO of Oneverty, an artificial intelligence systems architect and engineering leader specializing in custom machine learning models, enterprise AI automation, and scalable software architecture.';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': SCHEMA_IDS.organization,
        name: SITE_CONFIG.companyName,
        alternateName: isAr ? 'ونفيرتي' : ['Oneverty AI', 'ونفيرتي'],
        legalName: SITE_CONFIG.legalName,
        slogan: isAr ? SITE_CONFIG.sloganAr : SITE_CONFIG.sloganEn,
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          '@id': `${SITE_URL}/#logo`,
          url: getAbsoluteUrl(SITE_CONFIG.logoPath),
          contentUrl: getAbsoluteUrl(SITE_CONFIG.logoPath),
          width: SITE_CONFIG.logoWidth,
          height: SITE_CONFIG.logoHeight,
          name: isAr ? 'شعار Oneverty الرسمي' : 'Oneverty official logo',
          caption: isAr
            ? 'الشعار الرسمي لشركة Oneverty التي أسسها وليد العجمي (Waleed Elagmy)'
            : 'Official logo of Oneverty, founded by Waleed Elagmy',
        },
        image: { '@id': `${SITE_URL}/#logo` },
        description: orgDescription,
        founder: [{ '@id': SCHEMA_IDS.founder }, { '@id': SCHEMA_IDS.coFounder }],
        sameAs: SOCIAL_PROFILES,
        knowsAbout: SITE_CONFIG.orgKnowsAbout,
        areaServed: SITE_CONFIG.areaServed,
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'enterprise sales and technical architecture',
            email: SITE_CONFIG.contactEmail,
            availableLanguage: ['English', 'Arabic'],
            url: getAbsoluteUrl(getLocalizedPath('contact', locale)),
          },
        ],
        hasOfferCatalog: { '@id': SCHEMA_IDS.offerCatalog },
      },
      {
        '@type': 'Person',
        '@id': SCHEMA_IDS.founder,
        name: SITE_CONFIG.founder.nameEn,
        alternateName: [SITE_CONFIG.founder.nameAr, 'Waleed Elagmy — Oneverty', 'وليد العجمي — Oneverty'],
        jobTitle: isAr
          ? `${SITE_CONFIG.founder.roleAr} (${SITE_CONFIG.founder.roleEn})`
          : SITE_CONFIG.founder.roleEn,
        description: founderDescription,
        image: {
          '@type': 'ImageObject',
          '@id': `${SITE_URL}/#waleed-elagmy-photo`,
          url: getAbsoluteUrl(SITE_CONFIG.founder.photoPath),
          contentUrl: getAbsoluteUrl(SITE_CONFIG.founder.photoPath),
          width: SITE_CONFIG.founder.photoWidth,
          height: SITE_CONFIG.founder.photoHeight,
          encodingFormat: 'image/png',
          representativeOfPage: true,
          name: 'Waleed Elagmy — وليد العجمي',
          alternateName: isAr
            ? 'Waleed Elagmy, Founder & CEO of Oneverty'
            : 'وليد العجمي، مؤسس Oneverty',
          caption: isAr
            ? 'الصورة الرسمية لوليد العجمي (Waleed Elagmy)، المؤسس والرئيس التنفيذي لشركة Oneverty'
            : 'Official photo of Waleed Elagmy (وليد العجمي), Founder & CEO of Oneverty',
          description: isAr
            ? 'وليد العجمي (Waleed Elagmy) مؤسس شركة Oneverty لهندسة الذكاء الاصطناعي للمؤسسات ورئيسها التنفيذي.'
            : 'Waleed Elagmy (وليد العجمي), Founder & CEO of Oneverty, the enterprise AI engineering company.',
          about: { '@id': SCHEMA_IDS.founder },
        },
        url: `${getAbsoluteUrl(getLocalizedPath('founders', locale))}#waleed-elagmy`,
        sameAs: [SITE_CONFIG.founder.linkedin],
        worksFor: { '@id': SCHEMA_IDS.organization },
        knowsAbout: SITE_CONFIG.founder.knowsAbout,
      },
      {
        '@type': 'Person',
        '@id': SCHEMA_IDS.coFounder,
        name: SITE_CONFIG.coFounder.nameEn,
        alternateName: [SITE_CONFIG.coFounder.nameAr, 'Youssef Magdy El Nagar — Oneverty', 'يوسف مجدي النجار — Oneverty'],
        jobTitle: isAr
          ? `${SITE_CONFIG.coFounder.roleAr} (${SITE_CONFIG.coFounder.roleEn})`
          : SITE_CONFIG.coFounder.roleEn,
        description: isAr
          ? 'يوسف مجدي النجار (Youssef Magdy El Nagar) هو الشريك المؤسس لشركة Oneverty لهندسة الذكاء الاصطناعي للمؤسسات، ويبني الشركة مع المؤسس والرئيس التنفيذي وليد العجمي (Waleed Elagmy).'
          : 'Youssef Magdy El Nagar (يوسف مجدي النجار) is the Co-Founder of Oneverty, the enterprise AI engineering company, building it alongside Founder & CEO Waleed Elagmy (وليد العجمي).',
        image: {
          '@type': 'ImageObject',
          '@id': `${SITE_URL}/#youssef-magdy-el-nagar-photo`,
          url: getAbsoluteUrl(SITE_CONFIG.coFounder.photoPath),
          contentUrl: getAbsoluteUrl(SITE_CONFIG.coFounder.photoPath),
          width: SITE_CONFIG.coFounder.photoWidth,
          height: SITE_CONFIG.coFounder.photoHeight,
          encodingFormat: 'image/jpeg',
          representativeOfPage: true,
          name: 'Youssef Magdy El Nagar — يوسف مجدي النجار',
          alternateName: isAr
            ? 'Youssef Magdy El Nagar, Co-Founder of Oneverty'
            : 'يوسف مجدي النجار، الشريك المؤسس لشركة Oneverty',
          caption: isAr
            ? 'الصورة الرسمية ليوسف مجدي النجار (Youssef Magdy El Nagar)، الشريك المؤسس لشركة Oneverty'
            : 'Official photo of Youssef Magdy El Nagar (يوسف مجدي النجار), Co-Founder of Oneverty',
          description: isAr
            ? 'يوسف مجدي النجار (Youssef Magdy El Nagar) الشريك المؤسس لشركة Oneverty لهندسة الذكاء الاصطناعي للمؤسسات.'
            : 'Youssef Magdy El Nagar (يوسف مجدي النجار), Co-Founder of Oneverty, the enterprise AI engineering company.',
          about: { '@id': SCHEMA_IDS.coFounder },
        },
        url: `${getAbsoluteUrl(getLocalizedPath('founders', locale))}#youssef-magdy-el-nagar`,
        sameAs: [SITE_CONFIG.coFounder.linkedin],
        worksFor: { '@id': SCHEMA_IDS.organization },
        knowsAbout: SITE_CONFIG.coFounder.knowsAbout,
      },
      {
        '@type': 'WebSite',
        '@id': SCHEMA_IDS.website,
        name: SITE_CONFIG.companyName,
        url: SITE_URL,
        inLanguage: ['en', 'ar'],
        publisher: { '@id': SCHEMA_IDS.organization },
      },
      {
        '@type': 'OfferCatalog',
        '@id': SCHEMA_IDS.offerCatalog,
        name: isAr ? 'خدمات هندسة الذكاء الاصطناعي من Oneverty' : 'Oneverty Enterprise AI Engineering Services',
        provider: { '@id': SCHEMA_IDS.organization },
        itemListElement: services.map((service, index) => ({
          '@type': 'Offer',
          position: index + 1,
          itemOffered: {
            '@type': 'Service',
            '@id': `${getAbsoluteUrl(getServicePath(service.slug, locale))}#service`,
            name: service.title,
            description: service.directAnswer,
            provider: { '@id': SCHEMA_IDS.organization },
            serviceType: service.title,
            areaServed: SITE_CONFIG.areaServed,
            url: getAbsoluteUrl(getServicePath(service.slug, locale)),
          },
        })),
      },
    ],
  };
}

export function buildServiceDetailSchema(service: ServiceItem, locale: Locale) {
  const serviceUrl = getAbsoluteUrl(getServicePath(service.slug, locale));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${serviceUrl}#service`,
        name: service.title,
        description: service.directAnswer,
        serviceType: service.title,
        url: serviceUrl,
        inLanguage: locale,
        provider: { '@id': SCHEMA_IDS.organization },
        areaServed: SITE_CONFIG.areaServed,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: service.title,
          itemListElement: service.capabilities.map((cap, idx) => ({
            '@type': 'Offer',
            position: idx + 1,
            itemOffered: {
              '@type': 'Service',
              name: cap,
            },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        inLanguage: locale,
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `${faq.directAnswer} ${faq.details}`,
          },
        })),
      },
    ],
  };
}

export function buildFaqSchema(items: FaqItem[], locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `${item.directAnswer} ${item.details}`,
      },
    })),
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: getAbsoluteUrl(item.path),
    })),
  };
}

export function buildFoundersPageSchema(locale: Locale) {
  const isAr = locale === 'ar';
  const pageUrl = getAbsoluteUrl(getLocalizedPath('founders', locale));
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${pageUrl}#profile-page`,
    url: pageUrl,
    name: isAr
      ? 'مؤسسا Oneverty — وليد العجمي (Waleed Elagmy) ويوسف مجدي النجار (Youssef Magdy El Nagar)'
      : 'Oneverty Founders — Waleed Elagmy (وليد العجمي) & Youssef Magdy El Nagar (يوسف مجدي النجار)',
    inLanguage: locale,
    isPartOf: { '@id': SCHEMA_IDS.website },
    about: [{ '@id': SCHEMA_IDS.organization }, { '@id': SCHEMA_IDS.founder }, { '@id': SCHEMA_IDS.coFounder }],
    mainEntity: [{ '@id': SCHEMA_IDS.founder }, { '@id': SCHEMA_IDS.coFounder }],
    primaryImageOfPage: { '@id': `${SITE_URL}/#waleed-elagmy-photo` },
  };
}
