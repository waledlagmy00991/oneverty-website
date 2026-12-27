import type { ServiceSlug } from '@/config/site';

export interface NavItem {
  label: string;
  key: 'home' | 'services' | 'about' | 'contact';
}

export interface BlueprintLayer {
  id: string;
  tabLabel: string;
  title: string;
  summary: string;
  inputSpec: string;
  coreEngine: string;
  deploymentTarget: string;
  telemetryLabel: string;
  telemetryValue: string;
  nodes: { label: string; detail: string }[];
}

export interface WhyPillar {
  title: string;
  summary: string;
  detail: string;
}

export interface SecurityPillar {
  title: string;
  detail: string;
  spec: string;
}

export interface ServiceFaq {
  question: string;
  directAnswer: string;
  details: string;
}

export interface ServiceItem {
  id: string;
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  directAnswer: string;
  problem: string;
  architecture: string;
  impact: string;
  capabilities: string[];
  deliverables: string[];
  useCases: { title: string; detail: string }[];
  faqs: ServiceFaq[];
}

export interface ComparisonRow {
  criterion: string;
  oneverty: string;
  wrappers: string;
  agencies: string;
}

export interface IndustryTrack {
  sector: string;
  title: string;
  challenge: string;
  architecture: string;
  outcome: string;
  stackTags: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  artifact: string;
}

export interface FaqItem {
  question: string;
  directAnswer: string;
  details: string;
}

export interface LegalSection {
  heading: string;
  body: string[];
}

export interface SiteContent {
  locale: 'en' | 'ar';
  nav: {
    items: NavItem[];
    cta: string;
    switchLanguageLabel: string;
    switchLanguageShort: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };
  hero: {
    headlinePrefix: string;
    headlinePhrases: string[];
    headline: string;
    subheadline: string;
    directPositioning: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: {
      target: number;
      decimals?: number;
      prefix?: string;
      suffix?: string;
      label: string;
    }[];
    blueprintHeading: string;
    blueprintCaption: string;
    blueprintLayers: BlueprintLayer[];
  };
  whyOneverty: {
    heading: string;
    directAnswer: string;
    pillars: WhyPillar[];
  };
  capabilities: {
    heading: string;
    directAnswer: string;
    problemLabel: string;
    architectureLabel: string;
    impactLabel: string;
    deliverablesLabel: string;
    exploreCta: string;
    serviceDetailCta: string;
    services: ServiceItem[];
  };
  securityBand: {
    heading: string;
    directAnswer: string;
    pillars: SecurityPillar[];
    ctaLabel: string;
  };
  industries: {
    heading: string;
    directAnswer: string;
    challengeLabel: string;
    architectureLabel: string;
    outcomeLabel: string;
    items: IndustryTrack[];
  };
  comparison: {
    heading: string;
    directAnswer: string;
    columns: {
      criterion: string;
      oneverty: string;
      wrappers: string;
      agencies: string;
    };
    rows: ComparisonRow[];
  };
  process: {
    heading: string;
    directAnswer: string;
    artifactLabel: string;
    steps: ProcessStep[];
  };
  founder: {
    heading: string;
    directAnswer: string;
    bioParagraphs: string[];
    visionQuote: string;
    expertiseHeading: string;
    expertiseAreas: string[];
    linkedinCta: string;
    aboutPageCta: string;
  };
  coFounder: {
    heading: string;
    directAnswer: string;
    bioParagraphs: string[];
    visionQuote: string;
    expertiseHeading: string;
    expertiseAreas: string[];
    linkedinCta: string;
    aboutPageCta: string;
  };
  faq: {
    heading: string;
    directAnswer: string;
    items: FaqItem[];
  };
  ctaBand: {
    heading: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
  };
  aboutPage: {
    title: string;
    description: string;
    h1: string;
    directAnswer: string;
    missionHeading: string;
    missionDirectAnswer: string;
    missionBody: string[];
    principlesHeading: string;
    principles: { title: string; body: string }[];
    securityHeading: string;
    securityDirectAnswer: string;
    securityPoints: { title: string; detail: string }[];
  };
  servicesPage: {
    title: string;
    description: string;
    h1: string;
    directAnswer: string;
    engagementModelsHeading: string;
    engagementModelsDirectAnswer: string;
    engagementModels: { name: string; bestFor: string; scope: string; timeline: string }[];
  };
  serviceDetailLabels: {
    backToServices: string;
    useCasesHeading: string;
    capabilitiesHeading: string;
    deliverablesHeading: string;
    faqHeading: string;
    otherServicesHeading: string;
    startProjectCta: string;
  };
  contactPage: {
    title: string;
    description: string;
    h1: string;
    directAnswer: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      serviceLabel: string;
      serviceOptions: string[];
      detailsLabel: string;
      detailsPlaceholder: string;
      submitLabel: string;
      successHeading: string;
      successBody: string;
      fallbackMailLabel: string;
    };
    channelsHeading: string;
    emailLabel: string;
    locationLabel: string;
    responseSlaLabel: string;
    responseSlaValue: string;
    founderDirectLabel: string;
  };
  privacyPage: {
    title: string;
    description: string;
    h1: string;
    effectiveDate: string;
    intro: string;
    sections: LegalSection[];
  };
  termsPage: {
    title: string;
    description: string;
    h1: string;
    effectiveDate: string;
    intro: string;
    sections: LegalSection[];
  };
  footer: {
    tagline: string;
    companyHeading: string;
    servicesHeading: string;
    legalHeading: string;
    connectHeading: string;
    privacyLabel: string;
    termsLabel: string;
    llmsLabel: string;
    copyright: string;
  };
  breadcrumbs: {
    home: string;
    about: string;
    services: string;
    contact: string;
    privacy: string;
    terms: string;
  };
}
