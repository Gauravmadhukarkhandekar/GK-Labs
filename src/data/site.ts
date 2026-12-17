export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface CaseStudyImage {
  src: string;
  label: string;
  caption: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  liveUrl?: string;
  accentGradient: string;
  previewType: "bow" | "pos" | "verdelle" | "oncall" | "badge";
  featured?: boolean;
  gallery?: CaseStudyImage[];
  metrics: { label: string; value: string }[];
  challenge: string;
  solution: string;
  highlights: string[];
  stack: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE = {
  brand: "GKLABS.",
  monogram: "GK",
  tagline: "INDEPENDENT SOFTWARE & AI STUDIO",
  founder: "Gaurav Khandekar",
  role: "Founder & Software Engineer",
  location: "Seattle, WA",
  availability: "Available for Q1/Q2 2027 projects",
  email: "gauravkhandekar700@gmail.com",
  phoneDisplay: "+1 (206) 290-6582",
  phoneRaw: "+12062906582",
  whatsappNumber: "12062906582",
  websiteUrl: "https://gklabs.dev",
  linkedinUrl: "https://www.linkedin.com/in/gaurav-khandekar-943743169/",
  // Get a free access key in 30 seconds at https://web3forms.com (enter gauravkhandekar700@gmail.com)
  web3FormsAccessKey: "",
};

export const PROOF_METRICS = [
  {
    value: "50,000+",
    label: "Active community users served in production",
  },
  {
    value: "45,000+",
    label: "Event photos indexed with AI face search",
  },
  {
    value: "< $1/mo",
    label: "Production AWS Bedrock AI Co-Pilot cost",
  },
  {
    value: "100%",
    label: "Client ownership of code, cloud & data",
  },
];

export const HERO_PILLARS = [
  { title: "B2B Software & POS", subtitle: "Ops, inventory & SaaS" },
  { title: "D2C E-Commerce", subtitle: "Storefronts & checkout" },
  { title: "Artificial Intelligence", subtitle: "AI agents & copilots" },
  { title: "Cloud Engineering", subtitle: "AWS & enterprise APIs" },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "B2B custom software & SaaS platforms",
    summary:
      "Replace tangled spreadsheets and rigid off-the-shelf tools with a custom B2B web application engineered around your exact business logic, permissions, and growth plan.",
    deliverables: [
      "Full-stack React, Next.js & Node.js platforms",
      "Role-based admin portals & multi-tenant workflows",
      "Production database modeling (DynamoDB, PostgreSQL)",
    ],
  },
  {
    number: "02",
    title: "AI agents & business co-pilots",
    summary:
      "Embed practical, cost-efficient AI directly into your operations—tool-calling copilots, natural-language analytics, automated incident triage, and visual search with human-in-the-loop safety.",
    deliverables: [
      "AWS Bedrock, Claude & OpenAI tool-calling agents",
      "Human-in-the-loop approval & audit guardrails",
      "RAG pipelines, face/image search & workflow automation",
    ],
  },
  {
    number: "03",
    title: "POS, payments & inventory systems",
    summary:
      "High-reliability point-of-sale, checkout, and inventory platforms built for hospitality and retail—with QR/barcode tracking, automated stock reconciliation, and duplicate-safe payment recovery.",
    deliverables: [
      "Stripe & Square payments, refunds & tax engines",
      "QR/barcode stock tracking, transfers & shift audits",
      "Idempotent transactions & interrupted-payment recovery",
    ],
  },
  {
    number: "04",
    title: "D2C e-commerce, storefronts & event platforms",
    summary:
      "Fast, conversion-focused D2C storefronts and consumer platforms with custom cart/checkout flows, live ticketing, auctions, and structured SEO metadata built to scale through traffic spikes.",
    deliverables: [
      "Custom storefronts, ticketing & live auctions",
      "Open Graph, JSON-LD & Core Web Vitals optimization",
      "CloudFront / Vercel global edge delivery",
    ],
  },
  {
    number: "05",
    title: "Enterprise dashboards & analytics",
    summary:
      "Turn raw operational data into clear, real-time decision workspaces—interactive Recharts visualizations, volunteer/staff tracking, reimbursement approvals, and live notifications.",
    deliverables: [
      "Real-time KPI dashboards & exportable reports",
      "In-chat interactive chart generation",
      "Automated alerts, approvals & audit trails",
    ],
  },
  {
    number: "06",
    title: "AWS cloud architecture & API integrations",
    summary:
      "Serverless cloud backends, third-party API integrations, Okta/Cognito SSO security, and production performance tuning that eliminate 502s, cut cloud bills, and simplify deployments.",
    deliverables: [
      "AWS Lambda, API Gateway, S3, DynamoDB & CloudWatch",
      "Okta SSO, OAuth 2.0 / OIDC & Cognito RBAC",
      "Dockerized Spring Boot / Node.js CI/CD pipelines",
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "beats-of-washington",
    title: "Beats of Washington",
    category: "Community Platform · AI Co-Pilot · AWS Serverless",
    shortDescription:
      "Production community platform serving 50,000+ members with live event ticketing, an agentic AI Admin Co-Pilot, and 45,000-photo selfie search.",
    liveUrl: "https://beatsofwa.org",
    accentGradient: "from-[#231D15] via-[#151310] to-[#0D0D0F]",
    previewType: "bow",
    featured: true,
    gallery: [
      {
        src: "/projects/bow-crm-tracker.jpg",
        label: "Event CRM & Tracker",
        caption:
          "Multi-phase event planning CRM with volunteer effort & capacity analytics, reimbursements, and reusable event templates.",
      },
      {
        src: "/projects/bow-find-my-photos.jpg",
        label: "Find My Photos AI",
        caption:
          "Upload a selfie and discover your photos across 45,000+ indexed event images in seconds using AWS Rekognition & DynamoDB.",
      },
      {
        src: "/projects/bow-ai-copilot-v2.jpg",
        label: "AI Admin Co-Pilot",
        caption:
          "Agentic AWS Bedrock (Amazon Nova Lite) assistant across 13 backend tools—query live data, generate charts, and run guarded CRUD in natural language for < $1/mo.",
      },
      {
        src: "/projects/bow-platform-overview.jpg",
        label: "Command Center",
        caption:
          "Unified admin workspace tracking 50,000+ community members, 499 active volunteers, 41,366 logged hours, and live event milestones.",
      },
    ],
    metrics: [
      { value: "50,000+", label: "Community Members" },
      { value: "45,000+", label: "AI-Indexed Photos" },
      { value: "< $1/mo", label: "Bedrock AI Cost" },
      { value: "281 ms", label: "3 MB Upload Latency" },
    ],
    challenge:
      "A fast-growing cultural organization needed a unified platform for event registrations, payments, volunteer analytics, and photo distribution—without manual spreadsheets or runaway cloud bills.",
    solution:
      "Engineered a full AWS serverless platform (React, Node.js/Express, Lambda, DynamoDB, S3, CloudFront) paired with an AWS Bedrock (Amazon Nova Lite) Admin Co-Pilot across 13 live backend tools and AWS Rekognition selfie-based photo discovery.",
    highlights: [
      "Agentic Admin Co-Pilot executes natural-language CRUD and renders live Recharts analytics right inside chat with editable previews & batch confirmation.",
      "Selfie-based face search across 45,000 event photos with automated HEIC-to-JPEG conversion, compression, and S3 batch re-indexing.",
      "Reusable event templates, deep cloning, S3 claim-check pattern, optimistic locking, and Lambda/API Gateway tuning that eliminated 502/OOM failures.",
      "Secured with least-privilege IAM, Cognito RBAC, rate limiting, and Open Graph / JSON-LD SEO indexing.",
    ],
    stack: [
      "React",
      "Node.js",
      "AWS Lambda",
      "DynamoDB",
      "Amazon Bedrock",
      "AWS Rekognition",
      "S3 & CloudFront",
      "Stripe / Square",
    ],
  },
  {
    id: "cloud-pos-inventory",
    title: "Sam's Tavern — POS & Inventory",
    category: "Hospitality POS · Real-Time Inventory · AWS",
    shortDescription:
      "Custom bar & restaurant POS terminal and real-time QR/barcode inventory platform built for Sam's Tavern—automated sales-to-stock reconciliation, duplicate-safe payments, and shift-linked RBAC.",
    accentGradient: "from-[#221214] via-[#151011] to-[#0D0D0F]",
    previewType: "pos",
    featured: true,
    gallery: [
      {
        src: "/projects/sams-tavern-pos.jpg",
        label: "Bar & Table POS",
        caption:
          "Fast-service hospitality POS supporting Drinks, Food, Dine-In, Takeout, Tabs, Split Checks, automated tax calculation, and idempotent payment recovery.",
      },
      {
        src: "/projects/sams-tavern-inventory.jpg",
        label: "Inventory Management",
        caption:
          "Real-time stock, COGS usage trends, QR/barcode receiving, multi-location transfers, cycle counts, and low-stock reorder alerts.",
      },
    ],
    metrics: [
      { value: "-30%", label: "Inventory Errors" },
      { value: "-40%", label: "Release Effort" },
      { value: "0", label: "Duplicate Charges" },
      { value: "RBAC", label: "Cashier / Manager" },
    ],
    challenge:
      "Hospitality venues struggled with disconnected checkout terminals, manual stock counts, and interrupted payment flows that caused duplicate charges or missing inventory updates.",
    solution:
      "Built a React + Node.js/Express POS and DynamoDB-backed inventory engine with QR/barcode scanning, automated sales-to-stock reconciliation, transactional idempotency keys, and Cognito JWT role enforcement.",
    highlights: [
      "Automated sales-to-stock reconciliation with returns and multi-location transfers, cutting inventory discrepancies by 30%.",
      "Idempotency keys, conditional writes, and DynamoDB transactions prevent duplicate charges and recover interrupted payment workflows.",
      "Cognito JWT validation with strict cashier/manager RBAC, shift-linked records, and immutable audit trails.",
      "CloudWatch latency metrics, error alarms, and automated deployment pipelines reducing release overhead by 40%.",
    ],
    stack: [
      "React",
      "Node.js / Express",
      "DynamoDB Transactions",
      "AWS Cognito",
      "API Gateway",
      "CloudWatch",
      "QR / Barcode",
    ],
  },
  {
    id: "verdelle-skincare-ecommerce",
    title: "Verdelle — Organic Skincare Store",
    category: "Luxury E-Commerce · React + Node.js · Mobile-First",
    shortDescription:
      "Bespoke botanical wellness and organic skincare storefront featuring an interactive Ritual Quiz, smart category & concern filters, slide-out cart with free-shipping progress, promo codes, and streamlined checkout.",
    accentGradient: "from-[#121F19] via-[#0E1512] to-[#0D0D0F]",
    previewType: "verdelle",
    featured: true,
    gallery: [
      {
        src: "/projects/verdelle-storefront.jpg",
        label: "Storefront & Ritual Bag",
        caption:
          "Editorial desktop and mobile storefront with seasonal campaign banners, interactive Ritual Quiz entry, and a live slide-out cart drawer tracking complimentary shipping thresholds.",
      },
      {
        src: "/projects/verdelle-catalog.jpg",
        label: "Responsive Catalog",
        caption:
          "Tablet and mobile shopping experience with multi-facet category and skin-concern filters, scent selectors, wishlist actions, and curated Holiday Edit collections.",
      },
      {
        src: "/projects/verdelle-checkout.jpg",
        label: "Checkout Experience",
        caption:
          "Frictionless 2-step checkout flow with promo code validation (VERDE15), dynamic shipping calculation, and synchronized mobile-to-desktop order summaries.",
      },
    ],
    metrics: [
      { value: "18+", label: "Curated Botanical SKUs" },
      { value: "2-Step", label: "Frictionless Checkout" },
      { value: "4.9 / 5", label: "Storefront UX Rating" },
      { value: "100%", label: "Responsive Mobile-First" },
    ],
    challenge:
      "Boutique skincare and wellness brands often get stuck with generic, slow e-commerce templates that dilute brand storytelling and create clunky mobile checkout drop-offs.",
    solution:
      "Engineered a custom React + Node.js luxury e-commerce storefront tailored around Verdelle's botanical aesthetic—combining fast client-side filtering, a personalized Ritual Quiz, live cart threshold incentives, and a clean 2-step checkout flow.",
    highlights: [
      "Conversion-focused slide-out Ritual Bag with live free-shipping progress bar ($75+ threshold) and instant promo code validation.",
      "Multi-facet product discovery combining product categories (Body Butters, Sugar Polishes, Gift Sets) with skin-concern Ritual Focus filters and scent variants.",
      "Seamless responsive design crafted across desktop, tablet, and mobile viewports with zero layout shift and fast asset loading.",
      "Modular React & Node.js architecture ready for Stripe/Shopify checkout webhooks, inventory sync, and seasonal campaign drops.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Tailwind CSS",
      "Custom Cart Engine",
      "Responsive UI",
      "Promo & Tax Logic",
    ],
  },
  {
    id: "ai-oncall-engineer",
    title: "AI On-Call Incident Triage",
    category: "Generative AI · Observability · DevOps",
    shortDescription:
      "Full-stack LLM incident triage assistant that fuses production logs, stack traces, and metrics into root-cause hypotheses and remediation steps.",
    accentGradient: "from-[#1E1826] via-[#14111A] to-[#0D0D0F]",
    previewType: "oncall",
    gallery: [
      {
        src: "/projects/ai-oncall-triage.jpg",
        label: "Incident Triage Console",
        caption:
          "Fuses CloudWatch logs, stack traces, and latency metrics through the Claude API to generate root-cause hypotheses and remediation steps with -40% MTTR.",
      },
    ],
    metrics: [
      { value: "-40%", label: "Time to Diagnosis" },
      { value: "Multi-Source", label: "Logs + Traces + Metrics" },
      { value: "Feedback", label: "Human-in-the-Loop" },
    ],
    challenge:
      "During production outages, engineers lose critical minutes jumping between raw log streams, stack traces, and metric dashboards before identifying the underlying fault.",
    solution:
      "Architected a React + Node.js/Express triage workspace backed by the Claude API that correlates multi-source observability signals into ranked root-cause hypotheses and actionable fix steps.",
    highlights: [
      "Structured prompt templates fuse logs, stack traces, and latency/error metrics into concise incident briefs.",
      "Interactive engineer feedback loop refines hypotheses and captures validated remediations for recurring failures.",
      "Reduced simulated incident time-to-diagnosis by 40% compared to manual log inspection.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js / Express",
      "Claude API",
      "Prompt Engineering",
      "Observability",
    ],
  },
  {
    id: "enterprise-badge-access",
    title: "Enterprise Badge & Access Control",
    category: "Enterprise Backend · Okta SSO · Spring Boot",
    shortDescription:
      "Relational enterprise platform for employee onboarding, badge lifecycle management, and real-time swipe-event access auditing.",
    accentGradient: "from-[#141C26] via-[#10141B] to-[#0D0D0F]",
    previewType: "badge",
    gallery: [
      {
        src: "/projects/enterprise-badge-access.jpg",
        label: "Access & SSO Console",
        caption:
          "Java/Spring Boot & PostgreSQL enterprise platform managing employee badge lifecycles, Okta OIDC SSO, Spring Security RBAC, and live swipe-event audit trails.",
      },
    ],
    metrics: [
      { value: "Okta SSO", label: "OpenID Connect" },
      { value: "ACID", label: "PostgreSQL & MySQL" },
      { value: "Docker", label: "Automated CI/CD" },
    ],
    challenge:
      "Enterprise teams needed a secure, auditable backend to manage employee badge provisioning, permission changes, and real-time physical access swipe history.",
    solution:
      "Engineered layered Java/Spring Boot REST APIs backed by PostgreSQL and MySQL with Spring Data JPA/Hibernate, Okta OpenID Connect SSO, Spring Security RBAC, and Dockerized CI/CD.",
    highlights: [
      "Transactional badge assignment, status validation, and access-history reporting with clean controller/service/repository architecture.",
      "Integrated Okta SSO (OIDC) and enforced granular Spring Security RBAC in collaboration with enterprise security teams.",
      "Containerized microservices with Docker and automated Maven builds plus JUnit/Mockito verification in CI/CD.",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "MySQL",
      "Okta SSO / OIDC",
      "Spring Security",
      "Docker",
    ],
  },
];

export const PARTNER_BENEFITS = [
  {
    title: "Milestone-based delivery",
    description:
      "Clear fixed milestones or sprint-scoped releases aligned directly to your launch timeline—no vague retainers.",
  },
  {
    title: "Direct or white-label builds",
    description:
      "Partner directly with founders or embed seamlessly behind your agency with zero competing branding.",
  },
  {
    title: "End-to-end production craft",
    description:
      "From UI prototypes and React/Next.js frontends to AWS serverless backends, AI agents, and clean handover.",
  },
  {
    title: "Custom API & SSO integrations",
    description:
      "Reliably connect Stripe, Square, Okta SSO, CRMs, webhooks, and legacy databases into one cohesive workflow.",
  },
  {
    title: "Ongoing support & scaling",
    description:
      "Structured post-launch monitoring, performance tuning, and feature iterations after your product goes live.",
  },
  {
    title: "NDA-ready & 100% IP ownership",
    description:
      "Confidential collaboration by agreement—you retain complete ownership of all source code, cloud accounts, and data.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Map your business workflow, technical bottlenecks, and target outcomes into a crisp scope and architecture spec.",
  },
  {
    number: "02",
    title: "Prototype",
    description:
      "Validate the user experience early with a clickable, realistic interactive prototype before writing heavy infrastructure.",
  },
  {
    number: "03",
    title: "Build & verify",
    description:
      "Engineer the full-stack application, AI workflows, and cloud integrations with transparent weekly demos and testing.",
  },
  {
    number: "04",
    title: "Launch & support",
    description:
      "Deploy to production with monitoring, zero-downtime handover, 100% code ownership, and optional ongoing support.",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "Who owns the source code, cloud accounts, and data?",
    answer:
      "You do—100%. Every repository, AWS/Vercel environment, database, and domain is provisioned under your ownership with clean documentation at handover.",
  },
  {
    question: "Can you integrate with our existing software, POS, or database?",
    answer:
      "Yes. I regularly integrate custom web apps and AI workflows with existing Stripe/Square setups, PostgreSQL/MySQL/DynamoDB databases, Okta SSO, CRMs, and third-party REST APIs.",
  },
  {
    question: "Do you work with both US and international clients?",
    answer:
      "Yes. I am based in Seattle, WA (Pacific Time) and collaborate seamlessly with founders, local businesses, and agencies across the US and globally with clear async updates and overlapping call windows.",
  },
  {
    question: "Can we start with a working prototype or MVP first?",
    answer:
      "Absolutely. Most engagements start with a focused 2–4 week MVP or interactive prototype so you can validate the product with real users or stakeholders before investing in Phase 2.",
  },
  {
    question: "How are projects priced?",
    answer:
      "Projects are typically scoped as fixed-milestone builds based on clear deliverables, or dedicated weekly/monthly sprints for evolving roadmaps. You always get a transparent estimate upfront.",
  },
  {
    question: "Do you offer ongoing maintenance after launch?",
    answer:
      "Yes. After launch, you can either take the keys with your internal team or keep GKLABS. on a lightweight support plan for updates, cloud monitoring, and new features.",
  },
];
