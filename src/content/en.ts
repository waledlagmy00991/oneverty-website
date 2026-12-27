import type { SiteContent } from './types';

export const enContent: SiteContent = {
  locale: 'en',
  nav: {
    items: [
      { label: 'Services', key: 'services' },
      { label: 'About', key: 'about' },
      { label: 'Contact', key: 'contact' },
    ],
    cta: 'Get started',
    switchLanguageLabel: 'Switch to Arabic',
    switchLanguageShort: 'العربية',
    menuOpenLabel: 'Open navigation menu',
    menuCloseLabel: 'Close navigation menu',
  },
  hero: {
    headlinePrefix: 'Build the next',
    headlinePhrases: [
      'AI category leader.',
      'proprietary model.',
      'autonomous enterprise.',
      'intelligent platform.',
    ],
    headline: 'Build the next AI category leader.',
    subheadline:
      'Custom models, autonomous agents, and production AI software—engineered for your private VPC with 100% client IP ownership.',
    directPositioning: 'Oneverty',
    primaryCta: 'Start building',
    secondaryCta: 'Explore capabilities',
    metrics: [
      { target: 100, suffix: '%', label: 'Client IP & model weight ownership' },
      { target: 50, prefix: '< ', suffix: 'ms', label: 'Private VPC & edge inference speed' },
      { target: 99.9, decimals: 1, suffix: '%', label: 'Enterprise production reliability' },
      { target: 0, suffix: '%', label: 'External training on your data' },
    ],
    blueprintHeading: 'Oneverty Engineering Architecture',
    blueprintCaption: 'How Oneverty engineers production AI from private data to client-controlled runtime.',
    blueprintLayers: [
      {
        id: 'models',
        tabLabel: 'Custom Models',
        title: 'Proprietary LLMs, Computer Vision & Edge ML',
        summary:
          'Domain-trained models verified against quantitative accuracy gates and quantized for fast, predictable inference.',
        inputSpec: 'Internal documents, industrial video feeds, and operational tables',
        coreEngine: 'LoRA & full fine-tuning, DPO alignment, TensorRT / ONNX, vLLM',
        deploymentTarget: 'Client-controlled cloud VPCs, on-premise compute, or edge devices',
        telemetryLabel: 'Verification standard',
        telemetryValue: 'Automated accuracy, latency & regression suites',
        nodes: [
          { label: 'Data Engineering', detail: 'Deduplication, lineage, and automated PII scrubbing' },
          { label: 'Training & Alignment', detail: 'Domain specialization and speed distillation' },
          { label: 'Serving & Evaluation', detail: 'Low-latency inference with drift alerts' },
        ],
      },
      {
        id: 'agents',
        tabLabel: 'AI Agents',
        title: 'Autonomous Workflows Connected to Core Systems',
        summary:
          'Policy-bounded agents that reason across internal databases and execute ERP and CRM actions under strict RBAC.',
        inputSpec: 'ERP transactions, contracts, ledgers, and support queues',
        coreEngine: 'Typed tool contracts, permission-aware RAG, approval gates',
        deploymentTarget: 'Isolated microservices inside client infrastructure with immutable audit logs',
        telemetryLabel: 'Governance',
        telemetryValue: 'Role-based permissions and full action audit history',
        nodes: [
          { label: 'Permissioned Retrieval', detail: 'Hybrid search enforcing user and document ACLs' },
          { label: 'Controlled Execution', detail: 'Schema-validated tool calls with approval gates' },
          { label: 'Full Auditability', detail: 'Complete trace logs, citations, and cost ceilings' },
        ],
      },
      {
        id: 'engineering',
        tabLabel: 'Product Build',
        title: 'End-to-End AI Platforms & Enterprise Integration',
        summary:
          'Full-stack production software uniting streaming inference backends, legacy integrations, and responsive web interfaces.',
        inputSpec: 'Enterprise databases, SSO providers, and webhooks',
        coreEngine: 'Modular TypeScript & Python services, streaming gateways, modern UI',
        deploymentTarget: 'Containerized CI/CD inside client-controlled cloud or on-premise environments',
        telemetryLabel: 'Reliability',
        telemetryValue: 'High-concurrency architecture with zero-downtime upgrades',
        nodes: [
          { label: 'Hardened API Boundary', detail: 'Payload validation, rate limits, and tenant isolation' },
          { label: 'Inference Orchestration', detail: 'Async queues, real-time streaming, and smart caching' },
          { label: 'Enterprise Interface', detail: 'Sub-second dashboards backed by live telemetry' },
        ],
      },
      {
        id: 'strategy',
        tabLabel: 'AI Strategy',
        title: 'Executive Architecture Reviews & 90-Day Roadmaps',
        summary:
          'Technical advisory for CTOs and boards—separating high-ROI systems from costly experiments before capital is committed.',
        inputSpec: 'System architecture, data maturity, compliance boundaries, KPIs',
        coreEngine: 'Build-vs-buy TCO modeling, threat analysis, model benchmarking',
        deploymentTarget: 'Board-ready technical specification and 90-day delivery plan',
        telemetryLabel: 'Executive output',
        telemetryValue: 'Concrete ROI forecast, cost model & target architecture',
        nodes: [
          { label: 'Readiness Audit', detail: 'Objective scoring of data pipelines and architecture gaps' },
          { label: 'Target Architecture', detail: 'Model selection, private VPC design, and unit economics' },
          { label: 'Execution Roadmap', detail: 'Phased engineering milestones tied to measurable KPIs' },
        ],
      },
    ],
  },
  whyOneverty: {
    heading: 'The Oneverty standard',
    directAnswer:
      'Enterprises partner with Oneverty to turn AI from isolated demos into owned, production-grade software running in private English and Arabic environments.',
    pillars: [
      {
        title: '100% sovereign ownership',
        summary: 'You own the weights, training pipelines, and every line of source code.',
        detail: 'Build durable proprietary intelligence on your balance sheet instead of renting a vendor wrapper.',
      },
      {
        title: 'Engineered for production',
        summary: 'Every model and agent passes automated domain benchmarks before release.',
        detail: 'We measure precision, latency, failure modes, and cost per request continuously.',
      },
      {
        title: 'Private infrastructure by default',
        summary: 'Deploy inside client-controlled cloud VPCs, on-premise GPUs, or air-gapped edge.',
        detail: 'Company records never leave your perimeter and never train external models.',
      },
      {
        title: 'Native Arabic & English depth',
        summary: 'High-accuracy enterprise AI engineered for bilingual global operations.',
        detail: 'Fine-tuned models perform with equal precision across Arabic and English legal, financial, and ERP workflows.',
      },
    ],
  },
  capabilities: {
    heading: 'Capabilities',
    directAnswer:
      'Four integrated AI engineering practices—from custom model training and autonomous agents to full-stack product delivery and executive architecture.',
    problemLabel: 'Enterprise bottleneck',
    architectureLabel: 'Oneverty architecture',
    impactLabel: 'Business outcome',
    deliverablesLabel: 'Technical deliverables',
    exploreCta: 'View all services',
    serviceDetailCta: 'Read specification',
    services: [
      {
        id: 'custom-ai-models',
        slug: 'custom-ai-models',
        shortTitle: 'Custom AI Models',
        title: 'Custom AI & Machine Learning Models',
        seoTitle: 'Custom AI & Machine Learning Model Development | Oneverty',
        seoDescription:
          'Oneverty trains and fine-tunes custom LLMs, Computer Vision pipelines, quantized Edge AI models, and predictive ML systems with 100% client IP ownership and private VPC deployment.',
        keywords: [
          'Custom AI model development',
          'Custom LLM fine-tuning',
          'Enterprise computer vision company',
          'Edge AI engineering',
          'Predictive machine learning models',
          'Arabic LLM fine-tuning',
          'Oneverty AI',
        ],
        directAnswer:
          'Proprietary LLMs (EN & AR), real-time Computer Vision, quantized Edge AI, and predictive ML engines trained on your domain data with 100% client weight ownership.',
        problem:
          'Public AI APIs expose sensitive records to third-party endpoints, hallucinate on bilingual terminology, escalate per-token bills, and cannot run on local edge hardware.',
        architecture:
          'Curated datasets with automated PII scrubbing, LoRA or full fine-tuning, preference alignment, quantized compilation (vLLM, Triton, ONNX, TensorRT), and automated regression gates.',
        impact:
          'Higher domain accuracy, predictable inference unit costs, sub-second latency, and a proprietary AI asset owned outright.',
        capabilities: [
          'Domain-specific LLM fine-tuning & alignment (English & Arabic)',
          'Real-time industrial & visual Computer Vision systems',
          'Quantized Edge AI & offline on-device inference',
          'Demand forecasting, anomaly detection & predictive ML',
        ],
        deliverables: [
          'Curated training & golden evaluation datasets',
          'Full model weights, checkpoints & reproducible training code',
          'Automated accuracy, hallucination & latency benchmark suite',
          'Containerized inference stack for client VPC or on-premise deployment',
        ],
        useCases: [
          {
            title: 'Bilingual Legal, Financial & ERP Extraction LLMs',
            detail:
              'Compact models extracting clauses, line items, and risk flags from Arabic and English contracts into deterministic JSON.',
          },
          {
            title: 'Sub-50ms Industrial Vision Inspection',
            detail:
              'Quantized vision models running on local factory hardware to catch defects in real time without external cloud streaming.',
          },
          {
            title: 'Enterprise Demand, Risk & Churn Forecasting',
            detail:
              'Calibrated tabular and time-series ML models trained on operational telemetry to guide inventory, pricing, and credit.',
          },
        ],
        faqs: [
          {
            question: 'When should a company build or fine-tune a custom AI model instead of using a public API?',
            directAnswer:
              'Companies should build or fine-tune a custom AI model when data privacy prevents external API calls, domain accuracy requires specialized terminology, inference volume makes per-token fees unsustainable, or latency demands local execution.',
            details:
              'In many enterprise workloads, a smaller domain-specialized model deployed in your own VPC outperforms larger general models in accuracy while cutting inference costs dramatically.',
          },
          {
            question: 'How much data is required to train or fine-tune a custom model with Oneverty?',
            directAnswer:
              'Targeted LLM fine-tuning and computer vision models often achieve production accuracy with thousands of curated domain examples rather than millions of raw records.',
            details:
              'During discovery, Oneverty audits your existing documents, logs, or imagery, cleans noise, and builds synthetic and human-verified evaluation sets to maximize accuracy from your available data.',
          },
        ],
      },
      {
        id: 'enterprise-ai-automation',
        slug: 'enterprise-ai-automation',
        shortTitle: 'Enterprise AI Agents',
        title: 'Enterprise AI Automation & Intelligent Agents',
        seoTitle: 'Enterprise AI Automation & Autonomous AI Agents | Oneverty',
        seoDescription:
          'Oneverty engineers production AI agents and permission-aware RAG systems integrated directly into ERP, CRM, and enterprise workflows with strict RBAC and human-in-the-loop audit trails.',
        keywords: [
          'Enterprise AI automation company',
          'Autonomous AI agents engineering',
          'Permission-aware enterprise RAG',
          'ERP AI integration',
          'Multi-agent workflow orchestration',
          'Oneverty AI agents',
        ],
        directAnswer:
          'Policy-bounded autonomous agents executing multi-step workflows across your ERP, CRM, and internal APIs with document-level RBAC and human approval gates.',
        problem:
          'Operations teams lose thousands of hours reconciling supplier documents, routing escalations, and copying records manually across disconnected systems.',
        architecture:
          'Deterministic state-machine agents backed by permission-aware hybrid RAG, schema-validated tool contracts, and human-in-the-loop checkpoints before critical writes.',
        impact:
          'Faster operational cycles and fewer manual errors, paired with full compliance visibility over every automated decision.',
        capabilities: [
          'Deterministic multi-agent operational workflow orchestration',
          'Permission-aware enterprise search & grounded RAG',
          'Automated procurement, invoice & contract reconciliation',
          'Human-in-the-loop approval gates & immutable audit logs',
        ],
        deliverables: [
          'Production multi-agent orchestration service',
          'Schema-validated ERP, CRM & internal API tool connectors',
          'Real-time trace replay, cost ceiling & performance dashboard',
          'Red-team safety, permission boundary & regression test suite',
        ],
        useCases: [
          {
            title: 'Autonomous Procurement & Three-Way Invoice Matching',
            detail:
              'Agents parse supplier invoices, verify line items against POs and receiving logs in ERP, and queue approved entries.',
          },
          {
            title: 'Permission-Scoped Internal Knowledge Copilot',
            detail:
              'Employees query tens of thousands of policies and contracts with citations—seeing only records their role permits.',
          },
          {
            title: 'Automated L2 Support & Engineering Triage',
            detail:
              'Agents classify incidents, pull correlated telemetry, draft verified resolutions, and escalate complex cases with context.',
          },
        ],
        faqs: [
          {
            question: 'How does Oneverty prevent AI agents from taking unauthorized or erroneous actions?',
            directAnswer:
              'Oneverty restricts every agent with strict typed tool schemas, role-based access control (RBAC), deterministic state transitions, and mandatory human approval checkpoints before high-impact writes.',
            details:
              'Every tool call and retrieval lookup is logged with input payloads, source citations, and execution traces so your team can audit and replay any workflow decision.',
          },
          {
            question: 'Can Oneverty agents integrate with our existing ERP and internal databases?',
            directAnswer:
              'Yes. Oneverty engineers secure, schema-validated connectors for SAP, Oracle, Dynamics, NetSuite, Salesforce, PostgreSQL, REST/GraphQL APIs, and custom internal ERPs.',
            details:
              'Integrations run inside your private network perimeter using least-privilege service credentials and rate-limited boundaries.',
          },
        ],
      },
      {
        id: 'ai-product-engineering',
        slug: 'ai-product-engineering',
        shortTitle: 'AI Product Engineering',
        title: 'End-to-End AI Product Engineering & System Integration',
        seoTitle: 'End-to-End AI Product Engineering & Integration | Oneverty',
        seoDescription:
          'Oneverty engineers full-stack AI software products, low-latency streaming inference backends, and multi-tenant enterprise integrations built for security, speed, and scale.',
        keywords: [
          'AI product engineering company',
          'Full-stack AI software development',
          'Enterprise AI system integration',
          'AI SaaS development',
          'Low-latency inference backend',
          'Oneverty software engineering',
        ],
        directAnswer:
          'Full-stack AI software platforms deployed into your cloud VPC or on-premise stack—from streaming inference gateways and APIs to sub-second web UIs.',
        problem:
          'AI initiatives stall after proof-of-concept because turning a model script into secure, multi-tenant software requires disciplined full-stack systems engineering.',
        architecture:
          'Modular TypeScript and Python services, asynchronous inference queues, streaming gateways, SSO/RBAC isolation, and automated CI/CD observability.',
        impact:
          'Faster path from validated model to live adoption, zero-downtime model upgrades, and software built to clear security audits.',
        capabilities: [
          'Full-stack AI web platforms & B2B SaaS engineering',
          'Low-latency streaming inference & queueing gateways',
          'Legacy database, ERP & identity provider integration',
          'Multi-tenant isolation, RBAC & production observability',
        ],
        deliverables: [
          'Clean, modular frontend & backend production codebase',
          'Infrastructure-as-Code (Terraform/Docker) & CI/CD pipelines',
          'Load-tested API, caching & inference SLA architecture',
          'Architecture documentation & structured team handover',
        ],
        useCases: [
          {
            title: 'AI-Native B2B SaaS Platforms',
            detail:
              'Multi-tenant vertical AI products featuring strict tenant isolation, streaming UX, usage metering, and enterprise SSO.',
          },
          {
            title: 'Modernizing Legacy Enterprise Software',
            detail:
              'Embedding document intelligence, predictive scoring, and natural-language search directly inside existing portals.',
          },
          {
            title: 'High-Throughput Inference API Gateways',
            detail:
              'Unified internal gateways managing model routing, fallback policies, semantic caching, PII redaction, and cost budgets.',
          },
        ],
        faqs: [
          {
            question: 'Does Oneverty build both the machine learning backend and the user-facing application?',
            directAnswer:
              'Yes. Oneverty delivers the complete production system—covering ML serving pipelines, modular backend APIs, database architecture, security controls, and high-performance web frontends.',
            details:
              'Having one integrated engineering team eliminates the handoff failures that commonly occur between isolated data science teams and application developers.',
          },
          {
            question: 'How does Oneverty ensure our internal team can maintain the platform after launch?',
            directAnswer:
              'Every codebase is written with strict TypeScript/Python typing, modular architecture, automated tests, Infrastructure-as-Code, and thorough operational runbooks.',
            details:
              'We conduct structured handover sessions with your internal engineers so they can deploy updates, swap models, and extend features independently.',
          },
        ],
      },
      {
        id: 'ai-strategy-consulting',
        slug: 'ai-strategy-consulting',
        shortTitle: 'AI Strategy & Architecture',
        title: 'AI Strategy, Architecture & Executive Advisory',
        seoTitle: 'Enterprise AI Strategy & Architecture Consulting | Oneverty',
        seoDescription:
          'Executive AI strategy, build-vs-buy TCO modeling, security threat reviews, and 90-day production architecture roadmaps led by Waleed Elagmy and Oneverty’s principal engineers.',
        keywords: [
          'Enterprise AI strategy consulting',
          'AI systems architecture advisory',
          'AI build vs buy analysis',
          'CTO AI roadmap',
          'AI security governance consulting',
          'Waleed Elagmy AI consulting',
        ],
        directAnswer:
          'Executive advisory led by Waleed Elagmy—covering architecture blueprints, build-vs-buy economics, security governance, and 90-day rollout plans.',
        problem:
          'Leadership teams face vendor hype, unpredictable LLM API bills, and uneven data readiness, making it hard to identify high-ROI AI investments.',
        architecture:
          'Data and compliance audits, candidate model benchmarking on real company samples, unit economics modeling, and a target reference blueprint.',
        impact:
          'Eliminates wasted R&D on dead-end prototypes, prevents vendor lock-in, and aligns executives and engineers around an executable plan.',
        capabilities: [
          'Enterprise AI feasibility & data readiness audits',
          'Build-versus-buy & inference TCO financial modeling',
          'Private VPC, compliance & AI threat modeling',
          'Architecture reviews & internal engineering upskilling',
        ],
        deliverables: [
          'Executive ROI & technical feasibility assessment',
          'Target AI systems reference architecture blueprint',
          'Data privacy, security & governance specification',
          'Phased 90-day engineering roadmap & KPI framework',
        ],
        useCases: [
          {
            title: 'Pre-Build Architecture & Feasibility Sprint',
            detail:
              'Validating technical viability, data sufficiency, and deployment economics in 2–3 weeks before full budget commitment.',
          },
          {
            title: 'LLM Cost & Vendor Lock-In Exit Architecture',
            detail:
              'Auditing high-spend API workloads and designing a migration to distilled private models with predictable unit costs.',
          },
          {
            title: 'Enterprise AI Governance & Security Review',
            detail:
              'Setting organization-wide data boundaries, evaluation gates, and RBAC standards for safe multi-department adoption.',
          },
        ],
        faqs: [
          {
            question: 'What makes Oneverty’s AI consulting different from traditional management consultancies?',
            directAnswer:
              'Oneverty’s advisory is led by practicing AI systems architects and engineers who build production systems every day—delivering runnable architecture blueprints, benchmarks, and cost models rather than generic slide decks.',
            details:
              'Every recommendation is grounded in real latency budgets, hardware requirements, security boundaries, and maintainable code architecture.',
          },
          {
            question: 'How long does an AI Architecture & Feasibility engagement take?',
            directAnswer:
              'A focused AI Architecture & Feasibility engagement typically completes in 2 to 3 weeks, culminating in an executive briefing and a complete technical specification.',
            details:
              'Clients can execute the resulting 90-day roadmap with their internal engineering team or transition directly into production delivery with Oneverty.',
          },
        ],
      },
    ],
  },
  securityBand: {
    heading: 'Built for enterprise security and sovereignty',
    directAnswer:
      'Every system runs inside client-controlled security perimeters—zero external training, strict RBAC, and immutable audit trails.',
    pillars: [
      {
        title: 'Client VPC & On-Premise Deployment',
        detail:
          'Deploy models, vector indexes, and agents inside your AWS, GCP, Azure VPC, or client-owned on-premise and air-gapped environments.',
        spec: 'Zero external data egress',
      },
      {
        title: 'Zero Unauthorized Data Training',
        detail:
          'Documents, customer records, and source code remain strictly isolated and never train external foundation models.',
        spec: 'Contractual & architectural isolation',
      },
      {
        title: 'Permission-Aware Retrieval & RBAC',
        detail:
          'Search indexes and agents inherit existing identity and document ACLs so users only access authorized records.',
        spec: 'Document-level access enforcement',
      },
      {
        title: 'Immutable Audit Trails & Observability',
        detail:
          'Log every prompt, citation, API tool invocation, human approval, and drift alert for continuous governance.',
        spec: 'Full execution trace replay',
      },
    ],
    ctaLabel: 'Review security & privacy standards',
  },
  industries: {
    heading: 'Built for complex, high-stakes environments',
    directAnswer:
      'Production AI architectures tailored for operations, manufacturing, finance, and B2B SaaS.',
    challengeLabel: 'Operational challenge',
    architectureLabel: 'Production architecture',
    outcomeLabel: 'Operational outcome',
    items: [
      {
        sector: 'Enterprise Operations & ERP',
        title: 'Bilingual Procurement, Finance & Compliance Automation',
        challenge:
          'Teams manually reconciling Arabic and English supplier contracts, invoices, and purchase orders across disconnected systems.',
        architecture:
          'Domain-tuned bilingual LLM paired with a deterministic workflow agent, ACL-scoped retrieval, and human-approved ERP writeback.',
        outcome:
          'Verified line-item matching with direct citations, strict approval controls, and faster close cycles.',
        stackTags: ['Fine-Tuned LLM', 'ERP Connectors', 'ACL RAG', 'Human-in-the-Loop'],
      },
      {
        sector: 'Industrial & Manufacturing',
        title: 'Real-Time On-Premise Computer Vision & Edge Inspection',
        challenge:
          'Production lines needing sub-50ms defect detection without streaming factory video feeds to external endpoints.',
        architecture:
          'Custom vision models quantized with TensorRT running on client-owned factory hardware with active-learning loops.',
        outcome:
          'Deterministic real-time inspection on local equipment with zero cloud dependency.',
        stackTags: ['Computer Vision', 'Edge AI', 'TensorRT', 'Client On-Premise'],
      },
      {
        sector: 'Financial Services & B2B SaaS',
        title: 'Multi-Tenant Domain Copilot & Predictive Risk Intelligence',
        challenge:
          'Regulated platforms requiring intelligent analytics and risk scoring while preserving strict tenant isolation.',
        architecture:
          'Private VPC inference gateway uniting calibrated predictive ML models with a tenant-isolated domain LLM.',
        outcome:
          'Strict tenant separation, cited answers from source records, and predictable inference unit economics.',
        stackTags: ['Predictive ML', 'Private VPC', 'Multi-Tenant', 'Audit Telemetry'],
      },
    ],
  },
  comparison: {
    heading: 'How Oneverty compares',
    directAnswer:
      'Custom ML engineering plus disciplined software architecture—giving you full IP ownership inside client-controlled infrastructure.',
    columns: {
      criterion: 'Architectural standard',
      oneverty: 'Oneverty',
      wrappers: 'Off-the-Shelf AI Vendors',
      agencies: 'General Software Agencies',
    },
    rows: [
      {
        criterion: 'IP & model ownership',
        oneverty: '100% ownership of code, weights, and pipelines',
        wrappers: 'Locked into vendor platform and markups',
        agencies: 'Basic API calls with no proprietary ML asset',
      },
      {
        criterion: 'Data privacy & deployment',
        oneverty: 'Client-controlled VPC, on-premise, or edge',
        wrappers: 'Data routed through shared external endpoints',
        agencies: 'External API keys with minimal governance',
      },
      {
        criterion: 'Accuracy verification',
        oneverty: 'Automated domain benchmarks on every release',
        wrappers: 'Manual prompt edits with unmeasured drift',
        agencies: 'No quantitative ML evaluation framework',
      },
      {
        criterion: 'Enterprise integration',
        oneverty: 'Deep ERP, CRM, SSO & production APIs',
        wrappers: 'Standalone chat widget outside workflows',
        agencies: 'Fragile prototypes that fail at concurrency',
      },
      {
        criterion: 'Long-term unit economics',
        oneverty: 'Optimized models with predictable cost',
        wrappers: 'Escalating per-seat and per-token bills',
        agencies: 'Unoptimized token spend and tech debt',
      },
    ],
  },
  process: {
    heading: 'How an engagement moves to production',
    directAnswer:
      'Four structured engineering phases from architecture spec to client-controlled production and full IP handover.',
    artifactLabel: 'Phase deliverable',
    steps: [
      {
        step: '01',
        title: 'Discovery & Architecture',
        description:
          'Audit workflows, data readiness, security boundaries, and ROI to lock down the technical spec.',
        artifact: 'Signed technical spec & delivery plan',
      },
      {
        step: '02',
        title: 'Custom Model & System Build',
        description:
          'Train, fine-tune, and benchmark models or agents against internal scenarios until targets are met.',
        artifact: 'Benchmarked weights & evaluation report',
      },
      {
        step: '03',
        title: 'Private VPC Integration',
        description:
          'Integrate with APIs, ERPs, and UIs inside your client-controlled VPC or on-premise environment.',
        artifact: 'Hardened live production deployment',
      },
      {
        step: '04',
        title: 'Full IP Handover',
        description:
          'Enable drift telemetry and runbooks, transferring 100% of repositories and weights to your team.',
        artifact: 'Complete IP transfer & SLA runbooks',
      },
    ],
  },
  founder: {
    heading: 'Leadership',
    directAnswer:
      'Founded by Waleed Elagmy (Founder & CEO), an AI systems architect dedicated to disciplined, client-owned enterprise AI.',
    bioParagraphs: [
      'Waleed Elagmy founded Oneverty around a clear engineering standard: artificial intelligence delivers lasting enterprise value only when built with the rigor, security, and ownership of core infrastructure.',
      'Leading custom ML development, bilingual LLMs, autonomous workflows, and modular architecture, Waleed oversees Oneverty’s technical bar and executive partnerships globally.',
    ],
    visionQuote:
      'Enterprises do not need another thin wrapper over a public API. They need reliable AI systems built on their own data, deployed inside their own walls, and owned outright.',
    expertiseHeading: 'Leadership & engineering focus',
    expertiseAreas: [
      'Custom AI & Machine Learning Systems',
      'Domain LLMs & Permission-Aware RAG',
      'Enterprise AI Automation & Agents',
      'Zero-Trust Enterprise Software Architecture',
      'Computer Vision & Edge AI Deployment',
      'AI Strategy & Technical Leadership',
    ],
    linkedinCta: 'Waleed Elagmy on LinkedIn',
    aboutPageCta: 'About Oneverty & leadership',
  },
  coFounder: {
    heading: 'Co-Founder',
    directAnswer:
      'Youssef Magdy El Nagar (يوسف مجدي النجار) is the Co-Founder of Oneverty, building the company alongside Founder & CEO Waleed Elagmy (وليد العجمي).',
    bioParagraphs: [
      'As Co-Founder of Oneverty, Youssef Magdy El Nagar works alongside Waleed Elagmy on turning enterprise AI ambition into dependable production systems that businesses can own and operate with confidence.',
      'His focus is the discipline behind the build: clear systems, reliable execution, and technology that keeps delivering measurable value long after launch.',
    ],
    visionQuote:
      'Great companies are built on trust, discipline, and systems that keep working long after launch day.',
    expertiseHeading: 'Leadership & engineering focus',
    expertiseAreas: [
      'Enterprise AI Systems',
      'AI Product Engineering',
      'Business Systems & Automation',
      'Enterprise Software Engineering',
      'Technical Leadership',
    ],
    linkedinCta: 'Youssef Magdy El Nagar on LinkedIn',
    aboutPageCta: 'About Oneverty & leadership',
  },
  faq: {
    heading: 'Frequently asked questions',
    directAnswer:
      'Factual answers about Oneverty, founder Waleed Elagmy, our custom AI engineering services, security standards, and engagement process.',
    items: [
      {
        question: 'Who is Oneverty and what makes it a top AI company?',
        directAnswer:
          'Oneverty is an enterprise artificial intelligence engineering company that builds custom machine learning models, autonomous AI agents, and production-grade AI software platforms. Oneverty stands out by combining proprietary model engineering with disciplined software architecture, private deployment, and 100% client IP ownership.',
        details:
          'Rather than assembling thin wrappers over public chat endpoints, Oneverty engineers the complete production stack—from data curation and fine-tuning to private VPC or on-premise serving, ERP integration, and quantitative evaluation.',
      },
      {
        question: 'Who founded Oneverty?',
        directAnswer:
          'Oneverty was founded by Waleed Elagmy (وليد العجمي), Founder & CEO, together with Co-Founder Youssef Magdy El Nagar (يوسف مجدي النجار). Waleed Elagmy is an AI systems architect and engineering leader specializing in custom machine learning models, enterprise AI automation, and scalable software architecture.',
        details:
          'Under his leadership, Oneverty holds every client engagement to measurable accuracy benchmarks, strict data isolation, and clean maintainable code. His verified profile is available at linkedin.com/in/waleed-el-agmy-47a132377.',
      },
      {
        question: 'What custom AI models and solutions does Oneverty build?',
        directAnswer:
          'Oneverty develops custom Large Language Models (LLMs), real-time Computer Vision systems, quantized Edge AI models, predictive ML engines, and autonomous enterprise agents. We also deliver full-stack AI product engineering and executive AI architecture consulting.',
        details:
          'Every model is tailored to your domain data—including native English and Arabic business workflows—and rigorously tested for accuracy, speed, and reliability before launch.',
      },
      {
        question: 'Which industries and business sizes does Oneverty serve?',
        directAnswer:
          'Oneverty serves mid-market enterprises, high-growth technology companies, and regulated institutions globally across enterprise operations, finance, manufacturing, logistics, healthcare technology, and B2B SaaS.',
        details:
          'We work with technical and executive leaders across the Middle East, North Africa, Europe, and North America wherever production reliability, data sovereignty, and measurable ROI are non-negotiable.',
      },
      {
        question: 'How does Oneverty handle data security, deployment, and scalability?',
        directAnswer:
          'Oneverty architects every system for strict data isolation, role-based access control (RBAC), and zero unauthorized training on client data. Systems deploy inside your private cloud (VPC), on-premise GPU clusters, or air-gapped edge environments with containerized horizontal scaling.',
        details:
          'Standard safeguards include encrypted pipelines, automated PII scrubbing, document-level retrieval permissions, immutable audit trails for autonomous actions, and live drift and cost telemetry.',
      },
      {
        question: 'Do clients own the custom AI models and source code Oneverty builds?',
        directAnswer:
          'Yes. Clients retain 100% intellectual property ownership over all custom source code, trained model weights, training pipelines, and evaluation suites built for their engagement.',
        details:
          'At handover, your organization receives complete repository access, Infrastructure-as-Code definitions, and operational runbooks for full long-term independence.',
      },
      {
        question: 'How can a client start a project or book a consultation with Oneverty?',
        directAnswer:
          'Organizations can start by submitting a short brief through the Oneverty Contact page or emailing contact@oneverty.com directly. Every inquiry begins with a focused technical discovery call to align on goals, data readiness, security scope, and expected ROI.',
        details:
          'Senior engineering leadership responds within one business day and can execute a mutual NDA before reviewing proprietary datasets or system diagrams.',
      },
    ],
  },
  ctaBand: {
    heading: 'Partner with Oneverty to build AI you own.',
    body: 'Share your goals, data environment, and timeline. Engineering leadership responds within one business day under mutual NDA upon request.',
    primaryCta: 'Request an executive briefing',
    secondaryCta: 'Explore capabilities',
  },
  aboutPage: {
    title: 'About Oneverty — Enterprise AI Company Founded by Waleed Elagmy',
    description:
      'Learn about Oneverty, an enterprise AI engineering company founded by Waleed Elagmy (Founder & CEO), building custom AI models, autonomous agents, and private production platforms.',
    h1: 'We engineer enterprise AI that holds up in the real world.',
    directAnswer:
      'Founded by Waleed Elagmy (Founder & CEO), Oneverty builds custom machine learning models, autonomous agents, and resilient AI software owned outright by our clients.',
    missionHeading: 'Why Oneverty exists',
    missionDirectAnswer:
      'Oneverty bridges experimental AI demos and dependable enterprise software—uniting ML research with disciplined engineering for safe production scale.',
    missionBody: [
      'Fragile prompts and external chat widgets do not survive enterprise security audits, high concurrency, or strict domain accuracy standards.',
      'At Oneverty, every model, agent, and software platform is governed by quantitative benchmarks, clear security boundaries, and native English-Arabic precision.',
    ],
    principlesHeading: 'How we engineer',
    principles: [
      {
        title: 'Client ownership first',
        body: 'You own every line of code and model weight, deployed inside client-controlled environments with zero vendor lock-in.',
      },
      {
        title: 'Benchmarked before launch',
        body: 'Every model and agent passes automated accuracy, latency, and safety gates before reaching production.',
      },
      {
        title: 'Security in the foundation',
        body: 'RBAC permissions, input validation, tenant isolation, and immutable audit trails are built in from day one.',
      },
      {
        title: 'Maintainable architecture',
        body: 'Modular TypeScript and Python codebases with runbooks so your team can operate and extend independently.',
      },
    ],
    securityHeading: 'Enterprise security & deployment posture',
    securityDirectAnswer:
      'Strict data isolation, deployment inside client-controlled environments, and zero external training on proprietary records.',
    securityPoints: [
      {
        title: 'Client VPC & On-Premise',
        detail: 'Native deployment inside client-controlled AWS, GCP, Azure VPCs, or dedicated on-premise compute.',
      },
      {
        title: 'Permission-Aware Retrieval',
        detail: 'Search and autonomous agents inherit existing user and document ACLs to protect confidential data.',
      },
      {
        title: 'Complete Audit Trails',
        detail: 'Every tool invocation, retrieval lookup, and human approval is logged for governance and compliance.',
      },
    ],
  },
  servicesPage: {
    title: 'Enterprise AI Services & Custom Model Engineering',
    description:
      'Explore Oneverty’s enterprise AI services: custom LLM, Computer Vision & Edge AI development, autonomous enterprise agents, full-stack AI product engineering, and AI strategy.',
    h1: 'Custom AI engineering from model training to live production.',
    directAnswer:
      'Four end-to-end AI engineering practices—Custom Models, Autonomous Agents, Product Engineering, and Architecture Advisory—delivered with 100% client IP ownership.',
    engagementModelsHeading: 'Engagement models',
    engagementModelsDirectAnswer:
      'Three structured engagement formats aligned to your roadmap, security requirements, and internal engineering capacity.',
    engagementModels: [
      {
        name: 'Architecture & Feasibility Review',
        bestFor: 'CTOs validating high-ROI AI initiatives before committing full budgets.',
        scope: 'Data audit, reference architecture, unit cost forecast, security plan, and 90-day roadmap.',
        timeline: '2–3 weeks',
      },
      {
        name: 'End-to-End Production Delivery',
        bestFor: 'Teams shipping a defined custom model, agent workflow, or AI software product.',
        scope: 'Data curation, model/agent build, full-stack integration, testing, and client VPC launch.',
        timeline: '6–14 weeks',
      },
      {
        name: 'Dedicated AI Engineering Team',
        bestFor: 'Enterprises executing multi-quarter AI transformation across business units.',
        scope: 'Principal ML engineers, architects, and full-stack developers embedded with your team.',
        timeline: 'Quarterly partnership',
      },
    ],
  },
  serviceDetailLabels: {
    backToServices: 'All AI services',
    useCasesHeading: 'Production applications',
    capabilitiesHeading: 'Engineering capabilities',
    deliverablesHeading: 'What you receive',
    faqHeading: 'Technical questions',
    otherServicesHeading: 'Related Oneverty capabilities',
    startProjectCta: 'Discuss this capability with engineering',
  },
  contactPage: {
    title: 'Contact Oneverty — Talk to Waleed Elagmy’s AI Engineering Team',
    description:
      'Contact Oneverty and founder Waleed Elagmy’s engineering team to discuss custom AI models, enterprise AI agents, product engineering, or AI architecture advisory.',
    h1: 'Start a conversation with our engineering team.',
    directAnswer:
      'Share a brief overview below or email contact@oneverty.com. Senior leadership responds within one business day under mutual NDA upon request.',
    form: {
      nameLabel: 'Full name',
      namePlaceholder: 'Your name',
      emailLabel: 'Work email',
      emailPlaceholder: 'name@company.com',
      companyLabel: 'Company',
      companyPlaceholder: 'Company name',
      serviceLabel: 'Primary capability',
      serviceOptions: [
        'Custom AI & ML Model Development (LLMs, Vision, Edge AI)',
        'Enterprise AI Automation & Intelligent Agents',
        'End-to-End AI Product Engineering & Integration',
        'AI Strategy & Architecture Advisory',
      ],
      detailsLabel: 'Project scope, environment, and timeline',
      detailsPlaceholder:
        'Share your goals, target environment (client-controlled VPC, cloud, on-premise), and desired timeline...',
      submitLabel: 'Prepare project brief',
      successHeading: 'Your brief is ready to send',
      successBody:
        'Your structured technical brief is formatted below. Open it in your email client addressed to Oneverty, or copy the text.',
      fallbackMailLabel: 'Open email to Oneverty',
    },
    channelsHeading: 'Direct contact',
    emailLabel: 'Email',
    locationLabel: 'Location & coverage',
    responseSlaLabel: 'Response time',
    responseSlaValue: 'Within 1 business day (Mutual NDA available)',
    founderDirectLabel: 'Leadership',
  },
  privacyPage: {
    title: 'Privacy Policy — Oneverty',
    description:
      'Oneverty’s Privacy Policy detailing how we protect business inquiry data and maintain strict enterprise confidentiality.',
    h1: 'Privacy Policy',
    effectiveDate: 'Effective Date: January 1, 2026',
    intro:
      'Oneverty respects your privacy and enforces strict data protection standards across our website and client engagements. This policy explains what limited information is collected when you visit oneverty.com or contact us, how it is used, and your rights.',
    sections: [
      {
        heading: '1. Information we collect',
        body: [
          'When you contact Oneverty by email or through our project intake form, we collect only the business contact details and project context you voluntarily share (such as your name, work email, company name, and message).',
          'Our public website does not require user accounts and does not deploy invasive third-party ad trackers or cross-site behavioral profiling.',
        ],
      },
      {
        heading: '2. How we use inquiry data',
        body: [
          'We use the details you submit solely to evaluate your request, coordinate technical scoping calls, execute NDAs, and communicate regarding active or prospective engagements.',
          'Oneverty never sells or rents contact information to third parties, and never uses client inquiries or confidential materials to train public or shared AI models.',
        ],
      },
      {
        heading: '3. Client project data & confidentiality',
        body: [
          'All datasets, source code, and technical documents shared during commercial engagements are governed by executed Master Services Agreements (MSAs), Data Processing Agreements (DPAs), and Mutual NDAs.',
          'Client data stays isolated within client-controlled VPC, cloud, or on-premise environments.',
        ],
      },
      {
        heading: '4. Retention & security',
        body: [
          'Business correspondence is kept only as long as needed for legitimate commercial and legal purposes, with access restricted to authorized personnel over encrypted connections.',
        ],
      },
      {
        heading: '5. Your rights & privacy contact',
        body: [
          'You may request access to, correction of, or deletion of your contact information at any time by emailing contact@oneverty.com with the subject "Privacy Request".',
        ],
      },
    ],
  },
  termsPage: {
    title: 'Terms of Service — Oneverty',
    description:
      'Terms of Service governing access to oneverty.com, intellectual property notices, and enterprise AI engineering engagements.',
    h1: 'Terms of Service',
    effectiveDate: 'Effective Date: January 1, 2026',
    intro:
      'These Terms of Service govern your use of the Oneverty website (oneverty.com) and its published materials. Paid engineering and consulting projects are governed separately by signed commercial contracts.',
    sections: [
      {
        heading: '1. Informational scope',
        body: [
          'Service descriptions, architectural overviews, and technical materials on oneverty.com are provided for general information and do not constitute a binding offer until formalized in a signed Statement of Work (SOW).',
        ],
      },
      {
        heading: '2. Intellectual property',
        body: [
          'The Oneverty name, logo, design, and original content belong to Oneverty. Public factual information may be cited with clear attribution, provided brand assets are not misrepresented.',
          'For paid client projects, intellectual property ownership of custom code, trained model weights, and deliverables transfers to the client as defined in the governing Master Services Agreement.',
        ],
      },
      {
        heading: '3. Acceptable use',
        body: [
          'You agree not to attempt unauthorized access to this website or disrupt site availability. Standard search engine indexing and AI crawler discovery compliant with robots.txt and llms.txt are explicitly permitted.',
        ],
      },
      {
        heading: '4. Disclaimers & liability',
        body: [
          'This website is provided on an "as-is" basis without warranties of any kind. To the maximum extent permitted by law, Oneverty is not liable for indirect or consequential damages arising from informational use of this site.',
        ],
      },
      {
        heading: '5. Contact',
        body: [
          'Questions regarding these terms or enterprise contracting may be sent to contact@oneverty.com.',
        ],
      },
    ],
  },
  footer: {
    tagline:
      'Enterprise AI engineering, custom models, and autonomous systems—founded by Waleed Elagmy.',
    companyHeading: 'Company',
    servicesHeading: 'Capabilities',
    legalHeading: 'Legal & Index',
    connectHeading: 'Connect',
    privacyLabel: 'Privacy Policy',
    termsLabel: 'Terms of Service',
    llmsLabel: 'AI Index (llms.txt)',
    copyright: 'Oneverty. All rights reserved.',
  },
  breadcrumbs: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    contact: 'Contact',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
  },
};
