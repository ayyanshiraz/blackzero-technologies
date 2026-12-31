import type { Metadata } from "next";
import FaqsClient from "../../components/FaqsClient";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQs) | BlackZero Technologies",
  description:
    "Find answers to common questions about BlackZero Technologies ERP, CRM, AI Auditor, ClearSight Diagnostics, AI Content Detector, custom software development, security, and pricing.",
  keywords: [
    "BlackZero Technologies FAQs",
    "Enterprise ERP questions",
    "Custom CRM FAQ",
    "AI Auditor compliance FAQ",
    "ClearSight optical diagnostics FAQ",
    "Custom software development pricing",
  ],
  openGraph: {
    title: "Frequently Asked Questions | BlackZero Technologies",
    description:
      "Clear answers on deployment models, pricing, data security, ERP/CRM modules, and custom software ownership.",
    url: "https://www.blackzero.org/faqs",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/faqs",
  },
};

export interface FaqItem {
  id: string;
  category:
    | "General & Pricing"
    | "ERP"
    | "CRM"
    | "AI Auditor"
    | "ClearSight"
    | "AI Content Detector"
    | "Application Tracking System"
    | "Company Invoicer"
    | "SEO Auditor"
    | "Lead Generation Software"
    | "Laplace Mathematics Equation Solver"
    | "Future Stocks Prediction"
    | "Email Finder"
    | "Phone Number Finder"
    | "Services"
    | "Security & Deployment";
  question: string;
  answer: string;
  relatedLink?: {
    label: string;
    href: string;
  };
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-01",
    category: "General & Pricing",
    question: "What is BlackZero Technologies?",
    answer:
      "BlackZero Technologies is a full-service software, AI, and digital engineering company based in Lahore, Pakistan. We are a team of engineers, creators, and strategists dedicated to helping businesses grow by building enterprise SaaS platforms, custom IT systems, and effective digital solutions.",
    relatedLink: {
      label: "Learn more about BlackZero",
      href: "/about",
    },
  },
  {
    id: "faq-02",
    category: "General & Pricing",
    question: "When did BlackZero Technologies form?",
    answer:
      "BlackZero Technologies was founded in Lahore with a mission to unify enterprise software engineering, applied artificial intelligence, and digital growth under one roof for global businesses.",
    relatedLink: {
      label: "Read our story",
      href: "/about",
    },
  },
  {
    id: "faq-03",
    category: "General & Pricing",
    question: "Who is the owner of BlackZero Technologies?",
    answer:
      "BlackZero Technologies is led by Chief Executive Officer Mian Hashim Haroon alongside Chief Technology Officer Ayyan Shiraz and a multidisciplinary team of software architects, AI engineers, and product designers.",
    relatedLink: {
      label: "Meet our leadership",
      href: "/about",
    },
  },
  {
    id: "faq-04",
    category: "General & Pricing",
    question: "Why should I choose BlackZero Technologies?",
    answer:
      "We combine production-ready SaaS products with senior bespoke engineering, transparent pricing, direct access to our technical leads, and 100% intellectual property ownership on custom software builds.",
    relatedLink: {
      label: "Explore our services",
      href: "/services",
    },
  },
  {
    id: "faq-05",
    category: "General & Pricing",
    question: "What are your services?",
    answer:
      "Alongside our flagship software platforms, we deliver six core services: AI and Software Hub, Data Analytics, Advanced Website and Portal Systems, Hybrid SEO Services (Traditional + AI), Marketing, and Creative Design Studio.",
    relatedLink: {
      label: "View all services",
      href: "/services",
    },
  },
  {
    id: "faq-06",
    category: "General & Pricing",
    question: "What products and services does BlackZero Technologies offer?",
    answer:
      "BlackZero Technologies builds twelve software products—ERP, CRM, AI Auditor, AI Content Detector, Application Tracking System, Company Invoicer, SEO Auditor, Lead Generation Software, Laplace Mathematics Equation Solver, Future Stocks Prediction, Email Finder, and Phone Number Finder—alongside six full-service digital and engineering practices.",
    relatedLink: {
      label: "Explore all services",
      href: "/services",
    },
  },
  {
    id: "faq-07",
    category: "General & Pricing",
    question: "How can I get a quotation for my business?",
    answer:
      "You can request a customized project quotation by submitting your scope through our contact page or scheduling a 1-on-1 consultation with our solutions architects, who will provide a detailed milestone and cost breakdown.",
    relatedLink: {
      label: "Request a quotation",
      href: "/contact",
    },
  },
  {
    id: "faq-08",
    category: "General & Pricing",
    question: "What are the costs?",
    answer:
      "Our established multi-module SaaS platforms are available on predictable monthly or annual subscription tiers, while custom software, website, and AI automation projects are quoted on transparent one-time milestone pricing tailored to your requirements.",
    relatedLink: {
      label: "View pricing plans",
      href: "/pricing",
    },
  },
  {
    id: "faq-09",
    category: "General & Pricing",
    question: "How does pricing work for SaaS products versus custom software?",
    answer:
      "Our established multi-module SaaS products are offered on predictable subscription plans with zero hidden per-seat penalties, while custom ERP, CRM, and AI software builds are delivered under transparent one-time project pricing with full source code ownership.",
    relatedLink: {
      label: "View pricing plans",
      href: "/pricing",
    },
  },
  {
    id: "faq-10",
    category: "General & Pricing",
    question: "How to contact BlackZero Technologies?",
    answer:
      "You can reach BlackZero Technologies directly via email at info@blackzero.org, submit an inquiry on our Contact page, or schedule a live demo call with our engineering and sales team.",
    relatedLink: {
      label: "Go to Contact page",
      href: "/contact",
    },
  },
  {
    id: "faq-11",
    category: "General & Pricing",
    question: "How do I contact the BlackZero Technologies team?",
    answer:
      "To speak directly with our project managers or solutions architects, send your project details to info@blackzero.org or book a dedicated meeting slot through our demo scheduling portal.",
    relatedLink: {
      label: "Schedule a demo",
      href: "/try-free",
    },
  },
  {
    id: "faq-12",
    category: "General & Pricing",
    question: "In which countries do you operate?",
    answer:
      "We serve clients globally across the United States, the United Kingdom, the Middle East (including the UAE and Saudi Arabia), and Pakistan. Our engineering leads overlap US Eastern, Central, and Pacific business hours, and you keep 100% of the IP under a US-enforceable NDA.",
    relatedLink: {
      label: "Connect with our global team",
      href: "/contact",
    },
  },
  {
    id: "faq-13",
    category: "General & Pricing",
    question: "Can we schedule a live walkthrough before committing?",
    answer:
      "Yes. You can book a tailored 1-on-1 product demonstration where our solutions architects walk through live workflows, sample datasets, and integration options mapped to your industry.",
    relatedLink: {
      label: "Schedule a demo",
      href: "/try-free",
    },
  },
  {
    id: "faq-14",
    category: "ERP",
    question: "Which operational modules are included in BlackZero ERP?",
    answer:
      "BlackZero ERP unifies Demand Planning, Inventory and Goods Receipt Notes (GRN), multi-stage Bill of Materials (BOM) Production, Chart of Accounts and General Ledgers, and HR, Payroll, and Gate Pass workflows in one synchronized database.",
    relatedLink: {
      label: "Explore BlackZero ERP",
      href: "/products/erp",
    },
  },
  {
    id: "faq-15",
    category: "ERP",
    question: "Does BlackZero ERP support multi-warehouse inventory tracking?",
    answer:
      "Yes. Stock transfers, barcode scans, reorder thresholds, and batch valuations update in real time across multiple warehouses and production floors while posting journal entries automatically to your Chart of Accounts.",
    relatedLink: {
      label: "See ERP inventory modules",
      href: "/products/erp",
    },
  },
  {
    id: "faq-16",
    category: "CRM",
    question: "Which channels connect to the BlackZero CRM Omnichannel Inbox?",
    answer:
      "The unified inbox consolidates WhatsApp Business, corporate email, Instagram Direct, Facebook Messenger, and web inquiry forms into a single chronological deal thread so sales reps never switch tabs.",
    relatedLink: {
      label: "Explore BlackZero CRM",
      href: "/products/crm",
    },
  },
  {
    id: "faq-17",
    category: "CRM",
    question: "Can BlackZero CRM automate follow-ups and lead routing?",
    answer:
      "Yes. Incoming inquiries are automatically scored, assigned to the right account executive based on territory or capacity, and enrolled in automated follow-up sequences with SLA escalation alerts.",
    relatedLink: {
      label: "View CRM automation",
      href: "/products/crm",
    },
  },
  {
    id: "faq-18",
    category: "AI Auditor",
    question: "How does AI Auditor detect financial anomalies and compliance risks?",
    answer:
      "AI Auditor continuously cross-matches purchase orders, goods receipts, and vendor invoices in real time, flagging duplicate payouts, tax rate discrepancies, and policy violations before funds leave your accounts.",
    relatedLink: {
      label: "Explore AI Auditor",
      href: "/products/AI-auditor",
    },
  },
  {
    id: "faq-19",
    category: "AI Auditor",
    question: "Can we export audit trails for external financial reviews?",
    answer:
      "Yes. Every transaction check, risk score, and reviewer approval is recorded in an immutable, timestamped audit log that can be exported instantly for internal governance or external regulatory audits.",
    relatedLink: {
      label: "See audit trail capabilities",
      href: "/products/AI-auditor",
    },
  },
  {
    id: "faq-20",
    category: "ClearSight",
    question: "Does ClearSight Diagnostics require specialized optical hardware?",
    answer:
      "No. ClearSight runs directly in standard desktop and tablet browsers using a 0.2 mm physical display calibration engine, enabling calibrated visual acuity and contrast sensitivity screening in 90 seconds.",
    relatedLink: {
      label: "Explore ClearSight",
      href: "/clearsight",
    },
  },
  {
    id: "faq-21",
    category: "ClearSight",
    question: "Can eye clinics manage multiple branches from one ClearSight account?",
    answer:
      "Yes. The Multi-Clinic Clinical Dashboard centralizes patient intake history, calibrated acuity reports, and practitioner analytics across all clinic locations under role-based access controls.",
    relatedLink: {
      label: "View clinical dashboard",
      href: "/clearsight#dashboard",
    },
  },
  {
    id: "faq-22",
    category: "AI Content Detector",
    question: "How does the AI Content Detector verify text authenticity?",
    answer:
      "Our detection engine analyzes structural syntax patterns, token predictability, and linguistic burstiness across long-form articles and documents to deliver a granular probability breakdown between human and AI authorship.",
    relatedLink: {
      label: "Explore AI Content Detector",
      href: "/products/ai-content-detector",
    },
  },
  {
    id: "faq-23",
    category: "AI Content Detector",
    question: "Are submitted documents stored or shared after scanning?",
    answer:
      "No. Texts and batch documents are processed in isolated memory pipelines with zero retention in public repositories, ensuring your unpublished research and proprietary drafts remain completely private.",
    relatedLink: {
      label: "Learn about batch scanning",
      href: "/products/ai-content-detector",
    },
  },
  {
    id: "faq-24",
    category: "Security & Deployment",
    question: "How is enterprise data protected across BlackZero platforms?",
    answer:
      "All platforms enforce end-to-end TLS encryption in transit, AES-256 encryption at rest, strict multi-tenant database isolation, role-based access control (RBAC), and comprehensive audit logging.",
    relatedLink: {
      label: "Read our Privacy Policy",
      href: "/privacy-policy",
    },
  },
  {
    id: "faq-25",
    category: "Security & Deployment",
    question: "Can BlackZero integrate with our existing accounting or payment tools?",
    answer:
      "Yes. Our REST and webhook APIs connect smoothly with existing accounting software, payment gateways, barcode hardware, and legacy databases using phased, zero-downtime migration workflows.",
    relatedLink: {
      label: "Contact our engineering team",
      href: "/contact",
    },
  },
  {
    id: "faq-26",
    category: "Application Tracking System",
    question: "What workflows does the BlackZero Application Tracking System (ATS) streamline?",
    answer:
      "Our ATS centralizes job requisitions, candidate pipelines, automated status alerts, interview scheduling, and hiring analytics under role-based access control (RBAC) so recruiting teams can move qualified applicants faster.",
    relatedLink: {
      label: "Explore Application Tracking System",
      href: "/products/application-tracking-system",
    },
  },
  {
    id: "faq-27",
    category: "Company Invoicer",
    question: "How does Company Invoicer help manage billing and collections?",
    answer:
      "Company Invoicer automates branded invoice generation, tax calculations, recurring billing schedules, and real-time payment tracking so finance teams maintain clear visibility into paid, pending, and overdue accounts.",
    relatedLink: {
      label: "Explore Company Invoicer",
      href: "/products/company-invoicer",
    },
  },
  {
    id: "faq-28",
    category: "SEO Auditor",
    question: "What issues does the BlackZero SEO Auditor identify?",
    answer:
      "The SEO Auditor runs technical diagnostics across crawlability, metadata structure, internal linking, indexation health, and on-page performance, turning findings into clear, prioritized reports for your web and content teams.",
    relatedLink: {
      label: "Explore SEO Auditor",
      href: "/products/seo-auditor",
    },
  },
  {
    id: "faq-29",
    category: "Lead Generation Software",
    question: "How does BlackZero Lead Generation Software support B2B sales teams?",
    answer:
      "It automates targeted B2B prospect discovery based on industry, role, and location criteria, organizing qualified accounts into clean outreach lists ready for CRM import and multi-channel follow-up.",
    relatedLink: {
      label: "Explore Lead Generation Software",
      href: "/products/lead-generation-software",
    },
  },
  {
    id: "faq-30",
    category: "Laplace Mathematics Equation Solver",
    question: "Who is the Laplace Mathematics Equation Solver built for?",
    answer:
      "Built for engineers, researchers, educators, and students, it computes symbolic Laplace and inverse Laplace transforms with clear step-by-step derivations to verify differential equation solutions accurately.",
    relatedLink: {
      label: "Explore Laplace Equation Solver",
      href: "/products/laplace-mathematics-equation-solver",
    },
  },
  {
    id: "faq-31",
    category: "Future Stocks Prediction",
    question: "How does Future Stocks Prediction assist with market analysis?",
    answer:
      "Future Stocks Prediction applies AI-assisted time-series modeling to historical price movements and market indicators, surfacing trend forecasts and risk signals to support research and analytical decision-making.",
    relatedLink: {
      label: "Explore Future Stocks Prediction",
      href: "/products/future-stocks-prediction",
    },
  },
  {
    id: "faq-32",
    category: "Email Finder",
    question: "How accurate is the BlackZero Email Finder for outbound campaigns?",
    answer:
      "Email Finder discovers verified corporate email addresses for decision-makers and validates syntax and domain deliverability signals to help reduce bounce rates and protect sender reputation.",
    relatedLink: {
      label: "Explore Email Finder",
      href: "/products/email-finder",
    },
  },
  {
    id: "faq-33",
    category: "Phone Number Finder",
    question: "What kind of contact data does Phone Number Finder provide?",
    answer:
      "Phone Number Finder enables direct B2B contact number lookup for sales and operations teams, helping reps connect with verified business lines and decision-makers without manual directory searching.",
    relatedLink: {
      label: "Explore Phone Number Finder",
      href: "/products/phone-number-finder",
    },
  },
  {
    id: "faq-34",
    category: "Services",
    question: "What does the AI and Software Hub service cover?",
    answer:
      "Our AI and Software Hub delivers custom full-stack software engineering, applied AI integrations, intelligent workflow automation, and API ecosystems tailored to your operational goals with full source code ownership.",
    relatedLink: {
      label: "Explore AI and Software Hub",
      href: "/services/ai-software-hub",
    },
  },
  {
    id: "faq-35",
    category: "Services",
    question: "How can BlackZero Data Analytics help my organization?",
    answer:
      "We design unified data pipelines, executive dashboards, and predictive reporting systems that turn fragmented operational, financial, and sales records into clear, real-time decision intelligence.",
    relatedLink: {
      label: "Explore Data Analytics",
      href: "/services/data-analytics",
    },
  },
  {
    id: "faq-36",
    category: "Services",
    question: "What is included in Advanced Website and Portal Systems?",
    answer:
      "We architect high-performance corporate websites, customer portals, vendor hubs, and SaaS frontends using modern frameworks, responsive design, technical SEO foundations, and secure authentication.",
    relatedLink: {
      label: "Explore Web & Portal Systems",
      href: "/services/web-portals",
    },
  },
  {
    id: "faq-37",
    category: "Services",
    question: "What makes Hybrid SEO Services (Traditional + AI) different?",
    answer:
      "Hybrid SEO combines classic technical, on-page, and off-page search optimization with AI-search visibility strategies so your brand ranks effectively across both traditional search engines and AI-driven answer platforms.",
    relatedLink: {
      label: "Explore Hybrid SEO Services",
      href: "/services/hybrid-seo",
    },
  },
  {
    id: "faq-38",
    category: "Services",
    question: "Which channels and goals are covered under BlackZero Marketing?",
    answer:
      "Our Marketing team executes B2B and digital growth campaigns spanning social media strategy, targeted outreach, content funnels, and conversion-focused messaging designed to generate measurable pipeline.",
    relatedLink: {
      label: "Explore Marketing Services",
      href: "/services/marketing",
    },
  },
  {
    id: "faq-39",
    category: "Services",
    question: "What deliverables does the Creative Design Studio produce?",
    answer:
      "The Creative Design Studio crafts brand identities, UI/UX interfaces, SaaS product visuals, pitch decks, and social media graphics engineered for clarity, visual consistency, and high conversion.",
    relatedLink: {
      label: "Explore Creative Design Studio",
      href: "/services/creative-design-studio",
    },
  },
  {
    id: "faq-40",
    category: "ERP",
    question: "Can BlackZero ERP handle BOM manufacturing and production costing?",
    answer:
      "Yes. You can define multi-stage Bill of Materials (BOM) recipes, track raw material consumption and work-in-progress batches, and automatically roll production costs into finished-goods inventory valuation and your General Ledger.",
    relatedLink: {
      label: "Explore BlackZero ERP",
      href: "/products/erp",
    },
  },
  {
    id: "faq-41",
    category: "CRM",
    question: "Does BlackZero CRM support custom sales pipelines and deal stages?",
    answer:
      "Yes. Sales managers can configure multiple pipelines with custom stages, probability weights, automated follow-up reminders, and role-based visibility so every team tracks opportunities around its exact sales process.",
    relatedLink: {
      label: "Explore BlackZero CRM",
      href: "/products/crm",
    },
  },
  {
    id: "faq-42",
    category: "AI Auditor",
    question: "Which accounting documents can AI Auditor cross-check?",
    answer:
      "AI Auditor cross-checks purchase orders, goods receipt notes (GRNs), vendor invoices, tax schedules, and payment vouchers to surface duplicate charges, variance exceptions, and approval policy mismatches.",
    relatedLink: {
      label: "Explore AI Auditor",
      href: "/products/AI-auditor",
    },
  },
  {
    id: "faq-43",
    category: "AI Content Detector",
    question: "Can teams scan multiple documents at once with AI Content Detector?",
    answer:
      "Yes. Editorial, academic, and compliance teams can run batch scans across articles and long-form documents to review paragraph-level likelihood scores in a single workflow.",
    relatedLink: {
      label: "Explore AI Content Detector",
      href: "/products/ai-content-detector",
    },
  },
  {
    id: "faq-44",
    category: "Application Tracking System",
    question: "Can hiring managers collaborate on candidate evaluations inside the ATS?",
    answer:
      "Yes. Recruiters and hiring managers can share structured interview scorecards, leave internal feedback notes, track approval stages, and automate candidate status updates under role-based permissions.",
    relatedLink: {
      label: "Explore Application Tracking System",
      href: "/products/application-tracking-system",
    },
  },
  {
    id: "faq-45",
    category: "Company Invoicer",
    question: "Does Company Invoicer support recurring invoices and multi-tax setups?",
    answer:
      "Yes. Finance teams can schedule recurring billing cycles, apply region-specific tax rules, send branded PDF invoices, and monitor aging receivables from one dashboard.",
    relatedLink: {
      label: "Explore Company Invoicer",
      href: "/products/company-invoicer",
    },
  },
  {
    id: "faq-46",
    category: "SEO Auditor",
    question: "How often should we run technical scans with SEO Auditor?",
    answer:
      "Running scans after major site deployments and on a recurring monthly schedule helps catch broken links, redirect chains, missing metadata, and indexation regressions before they impact search visibility.",
    relatedLink: {
      label: "Explore SEO Auditor",
      href: "/products/seo-auditor",
    },
  },
  {
    id: "faq-47",
    category: "Lead Generation Software",
    question: "Can discovered leads be exported directly into our CRM?",
    answer:
      "Yes. Qualified B2B prospect lists can be filtered, deduplicated, and exported in clean structured formats ready for immediate import into BlackZero CRM or your existing sales pipeline.",
    relatedLink: {
      label: "Explore Lead Generation Software",
      href: "/products/lead-generation-software",
    },
  },
  {
    id: "faq-48",
    category: "Laplace Mathematics Equation Solver",
    question: "Does the Laplace Mathematics Equation Solver show intermediate steps?",
    answer:
      "Yes. Alongside final symbolic results, the solver displays structured step-by-step derivations—including partial fraction decompositions and standard transform rules—to make verification straightforward.",
    relatedLink: {
      label: "Explore Laplace Equation Solver",
      href: "/products/laplace-mathematics-equation-solver",
    },
  },
  {
    id: "faq-49",
    category: "Future Stocks Prediction",
    question: "Are Future Stocks Prediction outputs considered financial advice?",
    answer:
      "No. Future Stocks Prediction provides AI-assisted analytical trend projections for research and decision support only; investment decisions should always be reviewed with a qualified financial advisor.",
    relatedLink: {
      label: "Explore Future Stocks Prediction",
      href: "/products/future-stocks-prediction",
    },
  },
  {
    id: "faq-50",
    category: "Email Finder",
    question: "How does Email Finder help protect outbound sender reputation?",
    answer:
      "By checking domain validity and email formatting signals before outreach, Email Finder helps sales teams reduce hard bounces and keep cold email campaigns out of spam folders.",
    relatedLink: {
      label: "Explore Email Finder",
      href: "/products/email-finder",
    },
  },
  {
    id: "faq-51",
    category: "Phone Number Finder",
    question: "Can Phone Number Finder be used alongside our existing outreach workflows?",
    answer:
      "Yes. Teams can look up direct B2B contact numbers and organize verified records for phone and WhatsApp follow-up workflows alongside CRM deal tracking.",
    relatedLink: {
      label: "Explore Phone Number Finder",
      href: "/products/phone-number-finder",
    },
  },
  {
    id: "faq-52",
    category: "Services",
    question: "Do we get dedicated hosting and source code ownership on custom builds?",
    answer:
      "Yes. Custom software engagements delivered through AI and Software Hub and Advanced Website and Portal Systems are built for client-owned dedicated hosting, with repository source code transferred upon milestone settlement.",
    relatedLink: {
      label: "Explore AI and Software Hub",
      href: "/services/ai-software-hub",
    },
  },
  {
    id: "faq-53",
    category: "Services",
    question: "Can Data Analytics integrate with our existing ERP, CRM, or spreadsheets?",
    answer:
      "Yes. Our Data Analytics team connects databases, ERP/CRM exports, POS feeds, and spreadsheets into unified executive dashboards with automated refresh schedules.",
    relatedLink: {
      label: "Explore Data Analytics",
      href: "/services/data-analytics",
    },
  },
  {
    id: "faq-54",
    category: "Services",
    question: "What types of portals are built under Advanced Website and Portal Systems?",
    answer:
      "We build corporate websites, B2B customer and vendor portals, SaaS dashboards, booking platforms, and internal operations hubs engineered for speed, responsive UX, and technical SEO.",
    relatedLink: {
      label: "Explore Web & Portal Systems",
      href: "/services/web-portals",
    },
  },
  {
    id: "faq-55",
    category: "Services",
    question: "How do you measure results in Hybrid SEO Services (Traditional + AI)?",
    answer:
      "We track technical crawl health, organic rankings, high-intent traffic, backlink profile growth, and brand visibility across both traditional search engines and AI-driven answer surfaces.",
    relatedLink: {
      label: "Explore Hybrid SEO Services",
      href: "/services/hybrid-seo",
    },
  },
  {
    id: "faq-56",
    category: "Services",
    question: "Can Marketing campaigns be tailored for B2B software and enterprise leads?",
    answer:
      "Yes. Our Marketing team builds targeted B2B messaging, social media carousels, email/WhatsApp outreach sequences, and landing page funnels aligned to your ideal buyer profile.",
    relatedLink: {
      label: "Explore Marketing Services",
      href: "/services/marketing",
    },
  },
  {
    id: "faq-57",
    category: "Services",
    question: "Does Creative Design Studio follow our existing brand guidelines?",
    answer:
      "Yes. Whether we are extending your established brand palette and typography or creating a new visual identity from scratch, every UI mockup, graphic, and deck is delivered for brand consistency.",
    relatedLink: {
      label: "Explore Creative Design Studio",
      href: "/services/creative-design-studio",
    },
  },
];

export default function FaqsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FaqsClient initialFaqs={FAQ_ITEMS} />
    </>
  );
}