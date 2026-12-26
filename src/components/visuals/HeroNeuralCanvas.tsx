import React, { useId } from 'react';
import { Cpu, Database, Lock, ShieldCheck } from 'lucide-react';
import type { Locale } from '@/config/site';

export interface HeroNeuralCanvasProps {
  locale: Locale;
}

export function HeroNeuralCanvas({ locale }: HeroNeuralCanvasProps) {
  const isAr = locale === 'ar';
  const uid = useId().replace(/:/g, '');
  const ribbonStrokeId = `heroRibbonStroke-${uid}`;
  const ribbonGlowId = `heroRibbonGlow-${uid}`;

  const stages = [
    {
      step: '01',
      icon: Database,
      title: isAr ? 'بياناتك الخاصة' : 'Private Data',
      subtitle: isAr ? 'مستندات وأنظمة ERP' : 'ERP, docs & domain data',
      badge: isAr ? 'مشفر محلياً' : 'Scoped & encrypted',
    },
    {
      step: '02',
      icon: Cpu,
      title: isAr ? 'نموذج مخصص' : 'Custom Model',
      subtitle: isAr ? 'تدريب وتدقيق حتمي' : 'Trained & policy-grounded',
      badge: isAr ? 'أوزان مملوكة لك' : 'Owned weights',
      featured: true,
    },
    {
      step: '03',
      icon: ShieldCheck,
      title: isAr ? 'سحابتك الخاصة VPC' : 'Client VPC',
      subtitle: isAr ? 'تشغيل إنتاجي معزول' : 'Isolated production run',
      badge: isAr ? 'تحكم كامل' : 'Full control',
    },
  ];

  return (
    <div
      aria-label={
        isAr
          ? 'مخطط معماري يوضح تدفق البيانات الخاصة إلى نموذج مخصص وتشغيله داخل سحابة العميل VPC'
          : 'Architectural diagram showing private data flowing into a custom model deployed inside the client VPC'
      }
      className="group relative overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.12)] sm:p-7"
    >
      {/* Subtle Cobalt-to-Cyan Light Atmospheric Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_60%_at_90%_10%,rgba(0,210,255,0.12)_0%,rgba(0,82,255,0.05)_48%,rgba(255,255,255,0)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -start-16 h-52 w-52 rounded-full bg-[#E0F2FE]/70 blur-3xl"
      />

      {/* Top Architectural Header */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-2.5 w-2.5 rounded-full bg-[#0052FF] ring-4 ring-[#E0F2FE]"
          />
          <span className="text-xs font-semibold tracking-tight text-[#0F172A]">
            {isAr ? 'مسار الذكاء المؤسسي السيادي' : 'Sovereign AI Pipeline'}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F0F9FF] px-3 py-1 text-[11px] font-medium text-[#0C4A6E]">
          <Lock className="h-3 w-3 text-[#0052FF]" aria-hidden="true" />
          <span>{isAr ? 'ملكية كاملة للعميل' : '100% Client IP'}</span>
        </span>
      </div>

      {/* Infinity-Inspired Signal Ribbon Across 3 Architectural Stages */}
      <div className="relative z-10 my-5 rounded-2xl border border-[#E2E8F0] bg-[#FAFCFF] p-4 sm:p-5">
        {/* Continuous Cobalt -> Cyan Infinity Signal Ribbon SVG */}
        <svg
          viewBox="0 0 560 120"
          fill="none"
          aria-hidden="true"
          className={`h-24 w-full sm:h-28 ${isAr ? '-scale-x-100' : ''}`}
        >
          <defs>
            <linearGradient id={ribbonStrokeId} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#0052FF" />
              <stop offset="52%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#00D2FF" />
            </linearGradient>
            <linearGradient id={ribbonGlowId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0052FF" stopOpacity="0.14" />
              <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#00D2FF" stopOpacity="0.12" />
            </linearGradient>
          </defs>

          {/* Architectural Reference Hairlines */}
          <line x1="20" y1="30" x2="540" y2="30" stroke="#E2E8F0" strokeDasharray="4 4" />
          <line x1="20" y1="60" x2="540" y2="60" stroke="#E2E8F0" />
          <line x1="20" y1="90" x2="540" y2="90" stroke="#E2E8F0" strokeDasharray="4 4" />

          {/* Soft Infinity-Loop Under-Ribbon */}
          <path
            d="M 48 60 C 102 18, 168 18, 224 60 C 280 102, 346 102, 402 60 C 446 26, 488 26, 518 60 C 488 94, 446 94, 402 60 C 346 18, 280 18, 224 60 C 168 102, 102 102, 48 60 Z"
            fill={`url(#${ribbonGlowId})`}
            stroke="#E0F2FE"
            strokeWidth="1.25"
            opacity="0.85"
          />

          {/* Primary Luminous Signal Path */}
          <path
            d="M 48 60 C 108 18, 174 18, 232 60 C 290 102, 356 102, 414 60 C 454 30, 490 36, 518 60"
            stroke={`url(#${ribbonStrokeId})`}
            strokeWidth="3.2"
            strokeLinecap="round"
            className="transition-all duration-500 group-hover:stroke-[3.8] motion-reduce:transition-none"
          />

          {/* Three Architectural Stage Anchor Nodes */}
          <circle cx="64" cy="52" r="9" fill="#FFFFFF" stroke="#0052FF" strokeWidth="3" />
          <circle cx="280" cy="76" r="10" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="3" />
          <circle cx="280" cy="76" r="3.5" fill="#0052FF" />
          <circle cx="496" cy="48" r="9" fill="#FFFFFF" stroke="#00D2FF" strokeWidth="3" />
          <circle cx="496" cy="48" r="3.5" fill="#0EA5E9" />
        </svg>

        {/* Stage Cards */}
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {stages.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.step}
                className={`flex flex-col justify-between rounded-2xl border p-3.5 transition-all duration-300 motion-reduce:transition-none ${
                  stage.featured
                    ? 'border-[#0052FF]/35 bg-[#FFFFFF] shadow-[0_10px_28px_-14px_rgba(0,82,255,0.28)] group-hover:border-[#0052FF]/60'
                    : 'border-[#E2E8F0] bg-[#FFFFFF] group-hover:border-[#0EA5E9]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-xl ${
                      stage.featured
                        ? 'bg-[#0052FF] text-[#FFFFFF]'
                        : 'bg-[#E0F2FE] text-[#0052FF]'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#64748B]">
                    {stage.step}
                  </span>
                </div>

                <div className="mt-3">
                  <p className="text-sm font-semibold text-[#0F172A]">{stage.title}</p>
                  <p className="mt-0.5 text-xs leading-snug text-[#334155]">{stage.subtitle}</p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#F1F5F9]">
                  <span className="inline-block rounded-full bg-[#F0F9FF] px-2.5 py-0.5 text-[10px] font-medium text-[#0C4A6E]">
                    {stage.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Ownership & Deployment Strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-[#F1F5F9] px-2.5 py-1 font-medium text-[#334155]">
            {isAr ? 'صفر تدريب خارجي' : 'Zero External Training'}
          </span>
          <span className="rounded-lg bg-[#F1F5F9] px-2.5 py-1 font-medium text-[#334155]">
            {isAr ? 'نشر داخل بيئتك الخاصة' : 'Private VPC Deployment'}
          </span>
        </div>
        <span dir="ltr" className="font-mono text-[11px] font-medium text-[#0052FF]">
          oneverty · enterprise
        </span>
      </div>
    </div>
  );
}
