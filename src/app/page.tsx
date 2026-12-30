import type { Metadata } from "next";
import HomeClient from "../components/HomeClient";

export const metadata: Metadata = {
  title:
    "BlackZero Technologies | Enterprise ERP, CRM, AI Auditor & Intelligent Software",
  description:
    "BlackZero Technologies architects secure custom enterprise ERP, CRM solutions, AI Auditor, ClearSight Diagnostics, AI Content Detector, and AI automation workflows.",
  keywords: [
    "BlackZero Technologies",
    "Enterprise ERP",
    "Custom CRM",
    "AI Auditor",
    "ClearSight Diagnostics",
    "AI Content Detector",
    "Custom Software Development",
    "AI Automation Workflows",
  ],
  openGraph: {
    title: "BlackZero Technologies | Building Intelligent Systems",
    description:
      "Architecting secure custom enterprise ERP, CRM solutions, AI Auditor, ClearSight Diagnostics, AI Content Detector, and AI automation workflows.",
    url: "https://www.blackzero.org",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org",
  },
};

export type ProductId = "erp" | "crm" | "auditor" | "clearsight" | "detector";

export interface ProductLink {
  id: ProductId;
  index: string;
  shortTitle: string;
  tagline: string;
  metricBadge: string;
  href: string;
}

export interface ProductShowcaseItem {
  id: ProductId;
  index: string;
  code: string;
  title: string;
  leadText: string;
  subHeading: string;
  capabilities: string[];
  closingText: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  imageTagEyebrow: string;
  imageTagTitle: string;
  imageTagDetail: string;
  imageTagMetric: string;
}

export interface IndustrySuite {
  title: string;
  description: string;
}

export interface PlatformPillar {
  title: string;
  description: string;
}

const PRODUCTS: ProductLink[] = [
  {
    id: "erp",
    index: "01",
    shortTitle: "ERP",
    tagline: "Inventory, BOM Production & Ledgers",
    metricBadge: "99.8% ACCURACY",
    href: "/products/erp",
  },
  {
    id: "crm",
    index: "02",
    shortTitle: "CRM",
    tagline: "Revenue Pipeline & Omnichannel Inbox",
    metricBadge: "+38% CONVERSION",
    href: "/products/crm",
  },
  {
    id: "auditor",
    index: "03",
    shortTitle: "AI AUDITOR",
    tagline: "Continuous Compliance & Risk Shield",
    metricBadge: "12X AUDIT SPEED",
    href: "/products/AI-auditor",
  },
  {
    id: "clearsight",
    index: "04",
    shortTitle: "CLEARSIGHT",
    tagline: "Calibrated Optical Diagnostics",
    metricBadge: "90 SEC INTAKE",
    href: "/products/clearsight",
  },
  {
    id: "detector",
    index: "05",
    shortTitle: "AI CONTENT DETECTOR",
    tagline: "AI Text & Content Verification",
    metricBadge: "99.2% PRECISION",
    href: "/products/ai-content-detector",
  },
];

const PRODUCT_SHOWCASES: ProductShowcaseItem[] = [
  {
    id: "erp",
    index: "01",
    code: "SYS // ERP-CORE",
    title: "Enterprise Resource Planning",
    leadText:
      "BlackZero ERP unifies procurement, inventory, production, and accounting in one real-time platform built for operational speed.",
    subHeading: "Core ERP Modules",
    capabilities: [
      "Demand Planning",
      "Inventory & GRN",
      "BOM Production",
      "Chart of Accounts",
      "HR & Gate Pass",
    ],
    closingText:
      "Growing manufacturers and distributors need instant visibility across every warehouse and ledger. BlackZero ERP eliminates manual bottlenecks and synchronizes every department.",
    href: "/products/erp",
    imageSrc: "/erpdash.webp",
    imageAlt: "Industrial operations and unified ERP infrastructure",
    imageTagEyebrow: "NODE-01 // LIVE FABRIC",
    imageTagTitle: "Multi-Warehouse Ledger Sync",
    imageTagDetail:
      "Automated GRN, BOM batch tracking, and real-time general ledger reconciliation across 14 active facilities.",
    imageTagMetric: "99.8% PRECISION",
  },
  {
    id: "crm",
    index: "02",
    code: "SYS // CRM-FLOW",
    title: "Customer Relationship Management",
    leadText:
      "BlackZero CRM turns every inbound inquiry into a structured revenue pipeline with automated follow-ups and live team visibility.",
    subHeading: "Core CRM Capabilities",
    capabilities: [
      "Lead Capture",
      "Deal Pipeline",
      "Omnichannel Inbox",
      "Automated Follow-Ups",
      "Revenue Forecasting",
    ],
    closingText:
      "Fast response times determine which teams win enterprise contracts. BlackZero CRM centralizes every conversation from first touchpoint to signed agreement.",
    href: "/products/crm",
    imageSrc: "/crmdash.webp",
    imageAlt: "Sales pipeline intelligence and customer engagement workspace",
    imageTagEyebrow: "NODE-02 // DEAL STREAM",
    imageTagTitle: "Autonomous Lead Routing",
    imageTagDetail:
      "Instant omnichannel capture, weighted stage forecasting, and automated SLA escalation under two minutes.",
    imageTagMetric: "+38% VELOCITY",
  },
  {
    id: "auditor",
    index: "03",
    code: "SYS // AUDIT-AI",
    title: "AI Auditor Platform",
    leadText:
      "BlackZero AI Auditor delivers continuous compliance verification and automated anomaly detection across high-volume financial records.",
    subHeading: "Core Auditor Controls",
    capabilities: [
      "Anomaly Detection",
      "Invoice Reconciliation",
      "Policy Compliance",
      "Risk Scoring",
      "Audit Trail Export",
    ],
    closingText:
      "Waiting until quarter-end to spot ledger discrepancies exposes organizations to preventable risk. AI Auditor inspects every transaction in real time.",
    href: "/products/AI-auditor",
    imageSrc: "/auditordash.webp",
    imageAlt: "Automated financial compliance and risk verification",
    imageTagEyebrow: "NODE-03 // RISK SHIELD",
    imageTagTitle: "Continuous Anomaly Telemetry",
    imageTagDetail:
      "Sub-second invoice cross-matching, duplicate detection, and immutable audit trail export across 1.2M records.",
    imageTagMetric: "12X AUDIT SPEED",
  },
  
  {
    id: "detector",
    index: "05",
    code: "SYS // TEXT-VERIFY",
    title: "AI Content Detector",
    leadText:
      "BlackZero AI Content Detector verifies human authorship signals and detects synthetic text patterns across articles, academic submissions, and enterprise reports.",
    subHeading: "Core Detection Capabilities",
    capabilities: [
      "AI Text Detection",
      "Content Authenticity",
      "Batch Document Scan",
      "Confidence Scoring",
      "Compliance Report Export",
    ],
    closingText:
      "Editorial teams, institutions, and enterprises require transparent authorship verification without storing proprietary drafts. AI Content Detector delivers sentence-level probability scoring in seconds.",
    href: "/products/ai-content-detector",
    imageSrc: "/contentdash.webp",
    imageAlt: "AI text verification and content authenticity inspection",
    imageTagEyebrow: "NODE-05 // AUTH SHIELD",
    imageTagTitle: "Sentence-Level Authenticity Scan",
    imageTagDetail:
      "Multi-model burstiness and syntax telemetry with zero data retention and exportable verification logs.",
    imageTagMetric: "99.2% SIGNAL PRECISION",
  },
];

const INDUSTRY_SUITES: IndustrySuite[] = [
  {
    title: "Industrial Manufacturing & Commerce Suite",
    description:
      "Includes demand planning, BOM production tracking, warehouse GRN control, omnichannel CRM deal pipelines, and real-time ledger integration.",
  },
  {
    title: "Healthcare & Optical Diagnostics Suite",
    description:
      "Includes browser-calibrated visual acuity screening, contrast testing, automated patient intake flows, and instant clinical reporting.",
  },
  {
    title: "Financial Audit & Content Verification Suite",
    description:
      "Includes continuous invoice reconciliation, automated anomaly detection, synthetic text detection, and exportable compliance audit logs.",
  },
];

const INDUSTRY_LIST_LEFT: string[][] = [
  [
    "Industrial Manufacturing",
    "Automotive & Parts",
    "Construction and Engineering",
    "Consumer Packaged Goods",
  ],
  [
    "Financial Services & Banking",
    "Accounting & Audit Firms",
    "Insurance & Risk Compliance",
    "Real Estate & Property",
  ],
  [
    "Healthcare & Eye Clinics",
    "Optical & Vision Centers",
    "Hospitality & Clinics",
    "Pharmaceuticals",
  ],
];

const INDUSTRY_LIST_RIGHT: string[][] = [
  [
    "Wholesale Distribution",
    "Retail & E-Commerce",
    "Supply Chain & Logistics",
    "Food & Beverage Processing",
  ],
  [
    "High Technology & SaaS",
    "B2B Sales Organizations",
    "Media, Publishing & Editorial",
    "Consulting & Agencies",
  ],
  [
    "Education & Research Institutions",
    "Telecommunications",
    "Textile & Apparel",
    "Energy & Utilities",
  ],
];

const PLATFORM_PILLARS_LEFT: PlatformPillar[] = [
  {
    title: "Finance and Accounting",
    description: "General Ledger, AP/AR, tax compliance, and real-time ledgers",
  },
  {
    title: "AI Compliance & Auditing",
    description: "Anomaly detection, invoice reconciliation, and risk scoring",
  },
  {
    title: "CRM",
    description: "Sales pipelines, omnichannel inbox, and automated follow-ups",
  },
  {
    title: "AI Content Verification",
    description:
      "Synthetic text detection, authorship scoring, and batch document scans",
  },
];

const PLATFORM_PILLARS_RIGHT: PlatformPillar[] = [
  {
    title: "Optical Diagnostics",
    description: "Browser-calibrated acuity and contrast vision screening",
  },
  {
    title: "Human Capital Management",
    description: "HR workflows, attendance tracking, and gate pass management",
  },
  {
    title: "Planning, Analytics and Reporting",
    description: "Demand forecasting, live executive dashboards, and KPIs",
  },
  {
    title: "Supply Chain and Manufacturing Resource Planning",
    description: "BOM production, warehouse GRN, and vendor procurement",
  },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BlackZero Technologies",
    url: "https://www.blackzero.org",
    logo: "https://www.blackzero.org/logo.png",
    description:
      "Architecting secure custom enterprise ERP, CRM solutions, AI Auditor, ClearSight Diagnostics, AI Content Detector, and AI automation workflows.",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "BlackZero Enterprise Platforms",
      itemListElement: PRODUCT_SHOWCASES.map((product) => ({
        "@type": "SoftwareApplication",
        name: product.title,
        description: product.leadText,
        url: `https://www.blackzero.org${product.href}`,
        applicationCategory: "BusinessApplication",
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient
        products={PRODUCTS}
        productShowcases={PRODUCT_SHOWCASES}
        industrySuites={INDUSTRY_SUITES}
        industryListLeft={INDUSTRY_LIST_LEFT}
        industryListRight={INDUSTRY_LIST_RIGHT}
        platformPillarsLeft={PLATFORM_PILLARS_LEFT}
        platformPillarsRight={PLATFORM_PILLARS_RIGHT}
      />
    </>
  );
}