import type { Locale } from '@/config/site';
import { arContent } from './ar';
import { enContent } from './en';
import type { SiteContent } from './types';

export function getContent(locale: Locale): SiteContent {
  return locale === 'ar' ? arContent : enContent;
}

export { arContent, enContent };
export type { SiteContent };
