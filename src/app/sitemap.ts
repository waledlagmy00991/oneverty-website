import type { MetadataRoute } from 'next';
import { ROUTES, SERVICE_SLUGS, SITE_CONFIG, getAbsoluteUrl, getServicePath } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-27T00:00:00.000Z');
  const entries: MetadataRoute.Sitemap = [];

  for (const route of ROUTES) {
    const enUrl = getAbsoluteUrl(route.en);
    const arUrl = getAbsoluteUrl(route.ar);

    const routeImages =
      route.key === 'founders'
        ? [getAbsoluteUrl(SITE_CONFIG.founder.photoPath), getAbsoluteUrl(SITE_CONFIG.coFounder.photoPath), getAbsoluteUrl(SITE_CONFIG.logoPath)]
        : route.key === 'home' || route.key === 'about'
          ? [getAbsoluteUrl(SITE_CONFIG.logoPath), getAbsoluteUrl('/images/oneverty-mark.png')]
          : undefined;

    entries.push({
      url: enUrl,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      images: routeImages,
      alternates: {
        languages: {
          en: enUrl,
          ar: arUrl,
        },
      },
    });

    entries.push({
      url: arUrl,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: Math.max(0.3, Number((route.priority - 0.05).toFixed(2))),
      images: routeImages,
      alternates: {
        languages: {
          en: enUrl,
          ar: arUrl,
        },
      },
    });
  }

  // Dedicated high-intent bilingual Service Pillar Pages
  for (const slug of SERVICE_SLUGS) {
    const enUrl = getAbsoluteUrl(getServicePath(slug, 'en'));
    const arUrl = getAbsoluteUrl(getServicePath(slug, 'ar'));

    entries.push({
      url: enUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.92,
      alternates: {
        languages: {
          en: enUrl,
          ar: arUrl,
        },
      },
    });

    entries.push({
      url: arUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.88,
      alternates: {
        languages: {
          en: enUrl,
          ar: arUrl,
        },
      },
    });
  }

  return entries;
}
