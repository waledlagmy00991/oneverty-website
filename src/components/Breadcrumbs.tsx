import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { Locale } from '@/config/site';
import { buildBreadcrumbSchema, type BreadcrumbItem } from '@/lib/schema';
import { JsonLd } from './JsonLd';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  locale: Locale;
}

export function Breadcrumbs({ items, locale }: BreadcrumbsProps) {
  const schema = buildBreadcrumbSchema(items);

  return (
    <>
      <JsonLd data={schema} />
      <nav
        aria-label={locale === 'ar' ? 'مسار التنقل' : 'Breadcrumb'}
        className="mb-8"
      >
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#64748B]">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {index > 0 && (
                  <ChevronRight
                    className={`h-3.5 w-3.5 text-[#64748B] ${locale === 'ar' ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                )}
                {isLast ? (
                  <span aria-current="page" className="font-medium text-[#0F172A]">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className="transition-colors hover:text-[#0052FF]"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
