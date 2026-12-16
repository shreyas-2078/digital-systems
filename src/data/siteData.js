export const BRAND = {
  name: 'AXIOM',
  fullName: 'Axiom Digital Systems',
  tagline: 'Precision Software, Cloud & Applied AI Engineering',
  email: 'hello@axiomdigital.io',
  phone: '+91 20 6724 8900',
  hq: 'Pune • Bengaluru • San Francisco • London',
  copyrightYear: '2026',
};

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Engagement', href: '#engagement' },
  { label: 'Contact', href: '#contact' },
];

export const CLIENT_LOGOS = [
  'KINETIC PAY',
  'VERIDIAN CLOUD',
  'NEXUS HEALTH',
  'STRATOS LOGISTICS',
  'AETHER AI',
  'MONOLITH BANK',
  'ORBITAL GRID',
  'SOLSTICE RETAIL',
];

export const HERO_METRICS = [
  { value: 99.99, suffix: '%', decimals: 2, label: 'Production Uptime SLA' },
  { value: 140, suffix: '+', decimals: 0, label: 'Enterprise Systems Shipped' },
  { value: 4.8, suffix: 'x', decimals: 1, label: 'Faster Release Velocity' },
  { value: 38, suffix: '%', decimals: 0, label: 'Avg. Cloud Cost Reduction' },
];

export const SERVICES = [
  {
    id: 'cloud',
    title: 'Cloud Architecture & DevOps',
    shortDesc: 'Multi-region Kubernetes, Terraform IaC, and zero-downtime CI/CD pipelines built for global scale.',
    icon: 'Cloud',
    accent: 'from-cyan-500/20 to-indigo-500/20',
    borderGlow: 'group-hover:border-cyan-400/40',
    deliverables: [
      'AWS / GCP / Azure Landing Zones',
      'Kubernetes & Service Mesh Automation',
      'FinOps & Cloud Cost Telemetry',
      '24/7 SRE & Observability Stacks',
    ],
    stack: ['Kubernetes', 'Terraform', 'AWS', 'Prometheus'],
  },
  {
    id: 'ai',
    title: 'Applied AI & LLM Engineering',
    shortDesc: 'Production-grade RAG pipelines, autonomous enterprise agents, and fine-tuned domain models.',
    icon: 'Cpu',
    accent: 'from-violet-500/20 to-fuchsia-500/20',
    borderGlow: 'group-hover:border-violet-400/40',
    deliverables: [
      'Enterprise RAG & Vector Search',
      'Agentic Workflow Orchestration',
      'LLM Guardrails & Eval Harnesses',
      'Real-Time Inference Optimization',
    ],
    stack: ['Python', 'PyTorch', 'LangGraph', 'pgvector'],
  },
  {
    id: 'product',
    title: 'Full-Stack Product Engineering',
    shortDesc: 'High-craft SaaS platforms, resilient APIs, and responsive design systems that users genuinely love.',
    icon: 'Layers',
    accent: 'from-indigo-500/20 to-blue-500/20',
    borderGlow: 'group-hover:border-indigo-400/40',
    deliverables: [
      'React / Next.js Design Systems',
      'High-Throughput Microservices',
      'Real-Time Collaborative Interfaces',
      'Mobile Apps & Cross-Platform SDKs',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Go'],
  },
  {
    id: 'security',
    title: 'Zero-Trust Cybersecurity',
    shortDesc: 'End-to-end threat modeling, automated compliance guardrails, and hardened cloud perimeters.',
    icon: 'ShieldCheck',
    accent: 'from-emerald-500/20 to-teal-500/20',
    borderGlow: 'group-hover:border-emerald-400/40',
    deliverables: [
      'SOC 2 / ISO 27001 Readiness',
      'IAM & Zero-Trust Network Policies',
      'Automated DevSecOps SAST/DAST',
      'Penetration Testing & Audits',
    ],
    stack: ['Vault', 'OPA', 'Cloudflare', 'CrowdStrike'],
  },
  {
    id: 'data',
    title: 'Data Platforms & Streaming',
    shortDesc: 'Event-driven lakehouses and sub-second analytics pipelines turning raw telemetry into decisions.',
    icon: 'Database',
    accent: 'from-sky-500/20 to-cyan-500/20',
    borderGlow: 'group-hover:border-sky-400/40',
    deliverables: [
      'Kafka & Flink Real-Time Pipelines',
      'Snowflake / Databricks Lakehouses',
      'Automated Data Governance',
      'Executive BI & Telemetry Portals',
    ],
    stack: ['Kafka', 'dbt', 'Snowflake', 'ClickHouse'],
  },
  {
    id: 'modernization',
    title: 'Legacy System Modernization',
    shortDesc: 'Strangler-fig migrations that transform brittle monoliths into modular, cloud-native platforms.',
    icon: 'Workflow',
    accent: 'from-amber-500/20 to-orange-500/20',
    borderGlow: 'group-hover:border-amber-400/40',
    deliverables: [
      'Monolith-to-Modular Decomposition',
      'Zero-Data-Loss DB Migrations',
      'API Gateway & BFF Modernization',
      'Automated Regression Suites',
    ],
    stack: ['GraphQL', 'gRPC', 'Docker', 'PostgreSQL'],
  },
];

export const CASE_STUDIES = [
  {
    id: 'kinetic-pay',
    title: 'Global Real-Time Payment Clearing Fabric',
    client: 'Kinetic Pay',
    category: 'Cloud & FinTech',
    year: '2026',
    image: '/images/case-fintech.jpg',
    summary:
      'Re-architected a legacy settlement engine into an active-active multi-region clearing fabric processing 48,000+ transactions per second.',
    challenge:
      'Regional latency spikes during peak retail settlement windows caused 400ms+ delays and manual reconciliation bottlenecks across 14 currencies.',
    solution:
      'Engineered an event-sourced Go + Kafka core deployed on multi-region EKS clusters with deterministic idempotency and real-time OpenTelemetry anomaly alerts.',
    metrics: [
      { label: 'P99 Latency', value: '18 ms' },
      { label: 'Throughput', value: '48K TPS' },
      { label: 'Infra Savings', value: '41%' },
    ],
    stack: ['Go', 'Apache Kafka', 'AWS EKS', 'PostgreSQL', 'Terraform'],
  },
  {
    id: 'aether-copilot',
    title: 'Autonomous Enterprise Knowledge & Support Core',
    client: 'Aether HealthTech',
    category: 'AI & Data',
    year: '2026',
    image: '/images/case-ai.jpg',
    summary:
      'Deployed a HIPAA-compliant multi-agent RAG system synthesizing 12M+ clinical and engineering documents in under 900 milliseconds.',
    challenge:
      'Support specialists spent 22 minutes per escalation searching fragmented SharePoint, Jira, and Confluence silos with zero semantic citation.',
    solution:
      'Built hybrid dense-sparse retrieval with custom re-ranking, strict PII redaction guardrails, and an inline React verification workspace.',
    metrics: [
      { label: 'Resolution Speed', value: '6.4x' },
      { label: 'Citation Accuracy', value: '98.7%' },
      { label: 'Ticket Deflection', value: '62%' },
    ],
    stack: ['Python', 'LangGraph', 'React', 'pgvector', 'FastAPI'],
  },
  {
    id: 'monolith-vault',
    title: 'Zero-Trust Identity & Threat Telemetry Mesh',
    client: 'Monolith Bank',
    category: 'Cybersecurity',
    year: '2025',
    image: '/images/case-security.jpg',
    summary:
      'Unified 180+ microservices under hardware-backed mTLS, automated policy-as-code, and continuous anomaly containment.',
    challenge:
      'Rapid cloud expansion created inconsistent IAM boundaries and slowed compliance audits ahead of European open-banking certification.',
    solution:
      'Rolled out SPIFFE/SPIRE workload identity, HashiCorp Vault dynamic secrets, and an executive compliance posture command center.',
    metrics: [
      { label: 'Audit Prep Time', value: '-78%' },
      { label: 'Mean Time to Detect', value: '4.2 sec' },
      { label: 'Policy Coverage', value: '100%' },
    ],
    stack: ['SPIFFE', 'Vault', 'OPA', 'Kubernetes', 'ClickHouse'],
  },
  {
    id: 'stratos-edge',
    title: 'Global Edge-Compute Logistics & Fleet OS',
    client: 'Stratos Logistics',
    category: 'Enterprise SaaS',
    year: '2025',
    image: '/images/case-cloud.jpg',
    summary:
      'Designed and built a real-time supply chain digital twin tracking 320,000+ IoT cold-chain sensors across 28 countries.',
    challenge:
      'Disconnected regional dashboards led to delayed spoilage alerts and blind spots during maritime and rail handoffs.',
    solution:
      'Created an edge-filtered MQTT ingestion layer paired with a high-FPS WebGL and React operator console for predictive rerouting.',
    metrics: [
      { label: 'Spoilage Reduced', value: '54%' },
      { label: 'Active Sensors', value: '320K+' },
      { label: 'Dashboard FPS', value: '60 fps' },
    ],
    stack: ['React', 'TypeScript', 'Rust', 'TimescaleDB', 'GCP'],
  },
];

export const TECH_STACK = [
  'TypeScript',
  'React 19',
  'Next.js',
  'Go',
  'Rust',
  'Python',
  'Kubernetes',
  'Terraform',
  'AWS',
  'Google Cloud',
  'Apache Kafka',
  'PostgreSQL',
  'GraphQL',
  'PyTorch',
  'Docker',
  'OpenTelemetry',
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Architecture & Discovery',
    duration: 'Weeks 1–2',
    description:
      'Deep technical audit, domain modeling, threat surface mapping, and an unambiguous system blueprint before writing production code.',
    artifacts: ['RFC & System Blueprint', 'Cloud Cost Forecast', 'Delivery Roadmap'],
  },
  {
    step: '02',
    title: 'Sprint Engineering & Design',
    duration: 'Weeks 3–8',
    description:
      'Senior full-stack pods ship weekly vertical slices into live staging environments with automated visual regression and API contract tests.',
    artifacts: ['Interactive Design System', 'CI/CD Staging', 'Weekly Demo Builds'],
  },
  {
    step: '03',
    title: 'Hardening, Load & Security',
    duration: 'Weeks 9–10',
    description:
      'Chaos testing, 10x peak load simulation, automated penetration checks, and sub-second observability instrumentation across every service.',
    artifacts: ['Load Test Benchmarks', 'Security Posture Report', 'Runbooks & Alerts'],
  },
  {
    step: '04',
    title: 'Launch & Continuous Evolution',
    duration: 'Ongoing',
    description:
      'Blue-green zero-downtime rollout, team enablement workshops, or dedicated SRE & feature velocity pods that scale alongside your growth.',
    artifacts: ['Zero-Downtime Cutover', '99.99% SLA Monitoring', 'Knowledge Transfer'],
  },
];

export const ENGAGEMENT_MODELS = [
  {
    id: 'squad',
    name: 'Dedicated Engineering Pod',
    badge: 'Most Popular',
    monthlyPrice: '$18,500',
    projectPrice: '$52,000',
    unitMonthly: '/ month',
    unitProject: '/ quarter',
    summary: 'An autonomous cross-functional squad embedded directly into your Slack, Jira, and GitHub.',
    features: [
      '4 Senior Engineers (Staff Arch + Full-Stack + DevOps)',
      'Dedicated Product Designer & QA Automation',
      'Weekly production releases & architecture reviews',
      'Full IP ownership & zero lock-in',
    ],
    highlighted: true,
  },
  {
    id: 'mvp',
    name: 'Fixed-Scope Flagship Build',
    badge: 'Turnkey',
    monthlyPrice: '$14,000',
    projectPrice: '$38,000',
    unitMonthly: '/ milestone',
    unitProject: '/ full build',
    summary: 'End-to-end delivery for new AI products, SaaS platforms, or high-stakes customer portals.',
    features: [
      'Fixed timeline, budget, and architectural specification',
      'Bespoke UI/UX + animated React frontend',
      'Cloud infra provisioning via Terraform IaC',
      '30-day post-launch hypercare warranty',
    ],
    highlighted: false,
  },
  {
    id: 'advisory',
    name: 'Cloud, AI & Security Modernization',
    badge: 'Enterprise',
    monthlyPrice: '$26,000',
    projectPrice: '$74,000',
    unitMonthly: '/ month',
    unitProject: '/ engagement',
    summary: 'High-leverage transformation for regulated enterprises scaling AI, Kubernetes, or zero-trust compliance.',
    features: [
      'Principal Cloud & Security Architects on call',
      'SOC 2 / ISO 27001 & FinOps transformation',
      'Custom LLM/RAG evaluation & guardrails',
      '24/7 SRE escalation & incident response',
    ],
    highlighted: false,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Axiom replaced three fragmented vendors and cut our payment settlement latency from 420ms to 18ms in ten weeks. Their engineering discipline feels like having an elite internal core team.',
    author: 'Rohan Deshmukh',
    role: 'CTO, Kinetic Pay',
    metric: '18ms P99 Latency',
  },
  {
    quote:
      'Most agencies hand over pretty mockups that collapse under real enterprise load. Axiom delivered a HIPAA-ready AI copilot with 98.7% citation accuracy and flawless Terraform automation.',
    author: 'Elena Vance',
    role: 'VP of Engineering, Aether HealthTech',
    metric: '6.4x Faster Resolution',
  },
  {
    quote:
      'Our open-banking audit passed on the first inspection. Axiom built our entire zero-trust workload identity fabric without interrupting a single production deployment.',
    author: 'Marcus Lindqvist',
    role: 'CISO, Monolith Bank',
    metric: '100% Policy Coverage',
  },
];

export const FAQS = [
  {
    q: 'How fast can an Axiom engineering pod kick off?',
    a: 'We complete initial architecture discovery within 5 business days and deploy a dedicated senior engineering pod within 10–14 days of kickoff.',
  },
  {
    q: 'Do we retain 100% intellectual property and source code ownership?',
    a: 'Yes, unconditionally. All repositories, Terraform modules, Figma design systems, and AI prompt/eval harnesses are authored directly inside your organization’s GitHub and cloud accounts.',
  },
  {
    q: 'Can you integrate with our existing internal engineering teams?',
    a: 'Yes. Over 70% of our engagements operate side-by-side with internal CTOs, VPs of Engineering, and product managers using your Slack, Linear/Jira, and CI/CD standards.',
  },
  {
    q: 'What security and compliance standards do you engineer for?',
    a: 'Our architectures routinely pass SOC 2 Type II, ISO 27001, HIPAA, PCI-DSS, and GDPR assessments with automated policy-as-code enforcement.',
  },
];
