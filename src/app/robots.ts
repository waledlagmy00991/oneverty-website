import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  const disallowed = ['/api/', '/_next/'];
  const allowedCrawlers = [
    'Googlebot',
    'Google-Extended',
    'Bingbot',
    'OAI-SearchBot',
    'GPTBot',
    'ChatGPT-User',
    'PerplexityBot',
    'ClaudeBot',
    'Claude-Web',
    'Applebot',
    'Applebot-Extended',
    'DuckAssistBot',
    '*',
  ];

  return {
    rules: allowedCrawlers.map((userAgent) => ({
      userAgent,
      allow: '/',
      disallow: disallowed,
    })),
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
