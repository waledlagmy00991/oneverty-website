import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/config/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.companyName} — Enterprise AI Engineering`,
    short_name: SITE_CONFIG.companyName,
    description: SITE_CONFIG.sloganEn,
    start_url: '/',
    display: 'standalone',
    background_color: '#FAFCFF',
    theme_color: '#0052FF',
    icons: [
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
