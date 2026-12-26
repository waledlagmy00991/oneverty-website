import React, { useId } from 'react';
import {
  CheckCircle2,
  Cpu,
  Lock,
  Shield,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { Locale, ServiceSlug } from '@/config/site';

interface VisualProps {
  locale: Locale;
  compact?: boolean;
}

export function CustomModelsVisual({ locale, compact = false }: VisualProps) {
  const isAr = locale === 'ar';
  const uid = useId().replace(/:/g, '');
  const curveFillId = `onevertyLightCurveFill-${uid}`;
  const curveStrokeId = `onevertyLightCurveStroke-${uid}`;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F0F9FF] ${
        compact ? 'p-4 sm:p-5' : 'h-64 p-5 sm:h-72 sm:p-6'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 end-0 h-44 w-56 rounded-full bg-[#00D2FF]/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span
          dir="ltr"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F172A]"
        >
          <Cpu className="h-3.5 w-3.5 text-[#0052FF]" aria-hidden="true" />
          <span>oneverty-domain-llm-v4</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0EA5E9]/30 bg-[#E0F2FE] px-2.5 py-0.5 text-[11px] font-semibold text-[#0C4A6E]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0052FF]" aria-hidden="true" />
          {isAr ? 'مملوك للعميل' : 'Client-Owned Weights'}
        </span>
      </div>

      {/* Precision Training & Evaluation Curve */}
      <div className={`relative z-10 w-full ${compact ? 'mt-4 h-28' : 'mt-5 h-32 sm:h-36'}`}>
        <svg
          viewBox="0 0 600 150"
          fill="none"
          className={`h-full w-full ${isAr ? '-scale-x-100' : ''}`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={curveFillId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00D2FF" stopOpacity="0.26" />
              <stop offset="60%" stopColor="#0052FF" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#F0F9FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={curveStrokeId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0052FF" />
              <stop offset="55%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#00D2FF" />
            </linearGradient>
          </defs>

          <line x1="0" y1="32" x2="600" y2="32" stroke="#E2E8F0" strokeDasharray="4 4" />
          <line x1="0" y1="74" x2="600" y2="74" stroke="#E2E8F0" />
          <line x1="0" y1="116" x2="600" y2="116" stroke="#E2E8F0" strokeDasharray="4 4" />

          <path
            d="M 0 128 C 80 124, 130 98, 200 84 C 270 70, 320 44, 410 34 C 480 26, 540 22, 600 20 L 600 150 L 0 150 Z"
            fill={`url(#${curveFillId})`}
          />
          <path
            d="M 0 128 C 80 124, 130 98, 200 84 C 270 70, 320 44, 410 34 C 480 26, 540 22, 600 20"
            stroke={`url(#${curveStrokeId})`}
            strokeWidth="3.2"
            strokeLinecap="round"
            className="transition-all duration-500 group-hover:stroke-[3.8] motion-reduce:transition-none"
          />
          <circle cx="200" cy="84" r="4.5" fill="#FFFFFF" stroke="#0052FF" strokeWidth="2.5" />
          <circle cx="410" cy="34" r="5" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="2" />
          <circle
            cx="578"
            cy="21"
            r="6"
            fill="#FFFFFF"
            stroke="#00D2FF"
            strokeWidth="3"
            className="transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none"
          />
        </svg>
      </div>

      <div className="relative z-10 mt-3 flex flex-wrap items-center gap-2 text-[11px] font-medium text-[#0C4A6E]">
        <span className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1">
          {isAr ? 'نماذج لغوية (AR / EN)' : 'Bilingual LLMs'}
        </span>
        <span className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1">
          {isAr ? 'رؤية حاسوبية' : 'Computer Vision'}
        </span>
        <span className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1">
          {isAr ? 'ذكاء طرفي Edge AI' : 'Quantized Edge AI'}
        </span>
      </div>
    </div>
  );
}

export function AgentsGraphVisual({ locale, compact = false }: VisualProps) {
  const isAr = locale === 'ar';

  const nodes = [
    {
      icon: Sparkles,
      title: isAr ? 'قراءة وتحليل مستندات ERP' : 'Ingest ERP & Contracts',
      meta: isAr ? 'استخراج منظم فوري' : 'Structured extraction',
      active: false,
    },
    {
      icon: Shield,
      title: isAr ? 'التحقق من الصلاحيات والسياسات' : 'RBAC & Policy Gate',
      meta: isAr ? 'استرجاع مقيد بالصلاحية' : 'ACL-scoped grounding',
      active: true,
    },
    {
      icon: CheckCircle2,
      title: isAr ? 'تنفيذ معتمد وسجل تدقيق' : 'Audited Action & Log',
      meta: isAr ? 'موافقة بشرية + ترحيل آمن' : 'Human approval loop',
      active: false,
    },
  ];

  return (
    <div
      className={`relative flex flex-col justify-center overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F0F9FF] ${
        compact ? 'p-4 sm:p-5' : 'h-64 p-5 sm:h-72 sm:p-6'
      }`}
    >
      {/* Vertical Signal Connector Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-10 start-9 w-0.5 bg-gradient-to-b from-[#0052FF] via-[#0EA5E9] to-[#00D2FF] opacity-35"
      />

      <div className="relative z-10 space-y-2.5">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          return (
            <div
              key={node.title}
              className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 transition-all duration-300 motion-reduce:transform-none motion-reduce:transition-none ${
                node.active
                  ? 'border-[#0052FF]/45 bg-[#FFFFFF] shadow-[0_8px_24px_-12px_rgba(0,82,255,0.28)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1'
                  : 'border-[#E2E8F0] bg-[#FFFFFF]/90 group-hover:border-[#0EA5E9]/40'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                    node.active
                      ? 'bg-[#0052FF] text-[#FFFFFF]'
                      : 'bg-[#E0F2FE] text-[#0052FF]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#0F172A]">{node.title}</p>
                  <p className="text-[11px] text-[#64748B]">{node.meta}</p>
                </div>
              </div>
              <span className="font-mono text-[10px] font-semibold text-[#0052FF]">
                0{index + 1}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProductGatewayVisual({ locale, compact = false }: VisualProps) {
  const isAr = locale === 'ar';

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9] ${
        compact ? 'p-4 sm:p-5' : 'h-60 p-5 sm:h-64 sm:p-6'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0F172A]">
          <Terminal className="h-3.5 w-3.5 text-[#0052FF]" aria-hidden="true" />
          <span>{isAr ? 'بوابة الاستدلال الخاصة' : 'Private Inference Gateway'}</span>
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-[10px] font-semibold text-[#0C4A6E]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0052FF]" aria-hidden="true" />
          <span>{isAr ? 'تدفق نشط' : 'TLS + RBAC'}</span>
        </span>
      </div>

      <div
        dir="ltr"
        className="mt-3 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 font-mono text-xs leading-6 text-[#334155] shadow-[0_6px_18px_-10px_rgba(15,23,42,0.08)] transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
      >
        <p className="flex items-center gap-2">
          <span className="rounded bg-[#0052FF] px-1.5 py-0.5 text-[10px] font-semibold text-[#FFFFFF]">
            POST
          </span>
          <span className="font-semibold text-[#0F172A]">/v1/enterprise/infer</span>
        </p>
        <div className="mt-3 space-y-1 rounded-lg border border-[#E2E8F0] bg-[#FAFCFF] p-3 text-[11px]">
          <p>
            <span className="text-[#64748B]">tenant:</span>{' '}
            <span className="font-medium text-[#0C4A6E]">&quot;isolated-vpc-prod&quot;</span>
          </p>
          <p>
            <span className="text-[#64748B]">model:</span>{' '}
            <span className="font-medium text-[#0C4A6E]">&quot;custom-bilingual-v4&quot;</span>
          </p>
          <p>
            <span className="text-[#64748B]">pii_guard:</span>{' '}
            <span className="font-semibold text-[#0052FF]">enforced</span>
          </p>
          <p>
            <span className="text-[#64748B]">stream:</span>{' '}
            <span className="font-semibold text-[#0052FF]">active</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function SovereigntyVpcVisual({ locale, compact = false }: VisualProps) {
  const isAr = locale === 'ar';
  const uid = useId().replace(/:/g, '');
  const vpcRingGradId = `vpcRingGrad-${uid}`;

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F0F9FF] ${
        compact ? 'min-h-[220px] p-4 sm:p-5' : 'h-60 p-5 sm:h-64 sm:p-6'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(0,210,255,0.18),rgba(0,82,255,0.06)_45%,rgba(255,255,255,0)_75%)]"
      />

      {/* Top Policy Chips */}
      <div className="relative z-10 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1 text-[11px] font-semibold text-[#0F172A]">
          <Lock className="h-3.5 w-3.5 text-[#0052FF]" aria-hidden="true" />
          <span>{isAr ? 'سحابة خاصة VPC أو محلياً' : 'Private VPC & On-Premise'}</span>
        </span>
        <span className="rounded-full bg-[#E0F2FE] px-3 py-1 text-[11px] font-semibold text-[#0C4A6E]">
          {isAr ? 'صفر تدريب خارجي' : 'Zero External Training'}
        </span>
      </div>

      {/* Concentric Geometric VPC Boundary Schematic (Zero Server-Rack Imagery) */}
      <div className="relative z-10 my-2 flex items-center justify-between gap-4">
        <div className="relative flex h-28 w-28 shrink-0 items-center justify-center sm:h-32 sm:w-32">
          <svg viewBox="0 0 140 140" fill="none" className="h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id={vpcRingGradId} x1="0" y1="0" x2="140" y2="140">
                <stop offset="0%" stopColor="#0052FF" />
                <stop offset="50%" stopColor="#0EA5E9" />
                <stop offset="100%" stopColor="#00D2FF" />
              </linearGradient>
            </defs>
            <circle
              cx="70"
              cy="70"
              r="62"
              stroke="#E0F2FE"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            <circle
              cx="70"
              cy="70"
              r="46"
              fill="#FFFFFF"
              stroke={`url(#${vpcRingGradId})`}
              strokeWidth="2.5"
              className="transition-transform duration-500 origin-center group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
            />
            <circle cx="70" cy="70" r="28" fill="#E0F2FE" />
          </svg>
          <ShieldCheck
            className="absolute h-7 w-7 text-[#0052FF]"
            aria-hidden="true"
          />
        </div>

        {/* Boundary Verification Checklist */}
        <div className="grid flex-1 grid-cols-1 gap-2">
          {[
            {
              title: isAr ? 'بيئة تشغيل معزولة للعميل' : 'Client-Controlled VPC Perimeter',
              tag: 'VPC',
            },
            {
              title: isAr ? 'ملكية الكود وأوزان النماذج' : '100% Code & Weights Ownership',
              tag: 'IP',
            },
            {
              title: isAr ? 'صلاحيات RBAC وسجلات تدقيق' : 'RBAC & Full Audit Trails',
              tag: 'ACL',
            },
          ].map((row) => (
            <div
              key={row.tag}
              className="flex items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF]/95 px-3 py-2"
            >
              <span className="text-[11px] font-medium text-[#0F172A]">{row.title}</span>
              <span className="rounded bg-[#E0F2FE] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#0052FF]">
                {row.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ServiceVisualBySlug({
  slug,
  locale,
  compact = false,
}: {
  slug: ServiceSlug;
  locale: Locale;
  compact?: boolean;
}) {
  switch (slug) {
    case 'custom-ai-models':
      return <CustomModelsVisual locale={locale} compact={compact} />;
    case 'enterprise-ai-automation':
      return <AgentsGraphVisual locale={locale} compact={compact} />;
    case 'ai-product-engineering':
      return <ProductGatewayVisual locale={locale} compact={compact} />;
    case 'ai-strategy-consulting':
      return <SovereigntyVpcVisual locale={locale} compact={compact} />;
    default:
      return <CustomModelsVisual locale={locale} compact={compact} />;
  }
}
