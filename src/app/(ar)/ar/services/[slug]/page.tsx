import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SERVICE_SLUGS, type ServiceSlug } from '@/config/site';
import { arContent } from '@/content';
import { buildServiceMetadata } from '@/lib/seo';
import { ServiceDetailView } from '@/components/views/ServiceDetailView';

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = arContent.capabilities.services.find((s) => s.slug === slug);
  if (!service) return {};

  return buildServiceMetadata({
    slug: service.slug,
    locale: 'ar',
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: service.keywords,
  });
}

export default async function ArabicServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!SERVICE_SLUGS.includes(slug as ServiceSlug)) {
    notFound();
  }

  return <ServiceDetailView locale="ar" slug={slug as ServiceSlug} />;
}
