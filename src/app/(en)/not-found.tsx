import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="bg-[#FAFCFF] py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <p className="inline-flex items-center rounded-full border border-line bg-brand-50 px-3 py-1 font-mono text-xs font-semibold text-brand-600">
          404
        </p>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 text-base text-ink-body">
          The page you requested does not exist on oneverty.com. Return to the homepage or explore our AI engineering services.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Go to English Home
          </Link>
          <Link
            href="/ar"
            className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-surface px-6 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-brand-600 hover:bg-brand-50"
          >
            الانتقال للرئيسية بالعربية
          </Link>
        </div>
      </div>
    </section>
  );
}
