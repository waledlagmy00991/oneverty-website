'use client';

import React, { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import type { SiteContent } from '@/content/types';

interface ContactFormProps {
  formContent: SiteContent['contactPage']['form'];
  locale: 'en' | 'ar';
}

export function ContactForm({ formContent, locale }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(formContent.serviceOptions[0] ?? '');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const briefText = [
    `Name: ${name}`,
    `Work Email: ${email}`,
    `Company: ${company}`,
    `Focus: ${service}`,
    '',
    'Project Overview:',
    details,
  ].join('\n');

  const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `[Oneverty Inquiry] ${company || name} — ${service}`
  )}&body=${encodeURIComponent(briefText)}`;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9] p-6 sm:p-8">
        <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0052FF] text-[#FFFFFF]">
          <Check className="h-4 w-4" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-xl font-semibold text-[#0F172A]">
          {formContent.successHeading}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#334155]">
          {formContent.successBody}
        </p>

        <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 font-mono text-xs leading-relaxed text-[#0F172A]">
          {briefText}
        </pre>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0052FF] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0041CC]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{formContent.fallbackMailLabel}</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#0052FF] hover:text-[#0052FF]"
          >
            <Copy className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
            <span>
              {copied
                ? locale === 'ar'
                  ? 'تم النسخ'
                  : 'Copied'
                : locale === 'ar'
                  ? 'نسخ النص'
                  : 'Copy text'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="min-h-[44px] px-2 text-sm font-medium text-[#64748B] underline underline-offset-4 hover:text-[#0052FF]"
          >
            {locale === 'ar' ? 'تعديل' : 'Edit'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9] p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-[#0F172A]">
            {formContent.nameLabel}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={formContent.namePlaceholder}
            className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0052FF] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-[#0F172A]">
            {formContent.emailLabel}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={formContent.emailPlaceholder}
            className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0052FF] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-company" className="block text-sm font-medium text-[#0F172A]">
            {formContent.companyLabel}
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={formContent.companyPlaceholder}
            className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0052FF] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-service" className="block text-sm font-medium text-[#0F172A]">
            {formContent.serviceLabel}
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0F172A] focus:border-[#0052FF] focus:outline-none"
          >
            {formContent.serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-details" className="block text-sm font-medium text-[#0F172A]">
          {formContent.detailsLabel}
        </label>
        <textarea
          id="contact-details"
          name="details"
          rows={5}
          required
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder={formContent.detailsPlaceholder}
          className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0052FF] focus:outline-none"
        />
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#0052FF] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0041CC]"
        >
          {formContent.submitLabel}
        </button>
        <p className="text-xs text-[#334155]">
          {locale === 'ar'
            ? `أو راسلنا مباشرة: ${SITE_CONFIG.contactEmail}`
            : `Or email directly: ${SITE_CONFIG.contactEmail}`}
        </p>
      </div>
    </form>
  );
}
