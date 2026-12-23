import type { Metadata } from "next";
import ProductsClient from "../../components/ProductsClient";

export const metadata: Metadata = {
  title: "Products | BlackZero Technologies Software & AI Suite",
  description:
    "Explore BlackZero Technologies flagship enterprise platforms—ERP, CRM, AI Auditor, AI Content Detector—alongside ATS, Company Invoicer, SEO Auditor, Lead Generation, and more.",
  keywords: [
    "BlackZero Technologies products",
    "BlackZero ERP",
    "BlackZero CRM",
    "AI Auditor",
    "AI Content Detector",
    "Application Tracking System",
    "Company Invoicer",
    "SEO Auditor",
    "Lead Generation Software",
    "Email Finder",
    "Phone Number Finder",
  ],
  openGraph: {
    title: "Our Products | BlackZero Technologies",
    description:
      "Unified enterprise SaaS platforms and specialized AI software tools built for modern businesses.",
    url: "https://products.blackzero.org",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://products.blackzero.org",
  },
};

export type ProductCategory =
  | "Enterprise Platforms"
  | "HR Tech"
  | "Finance"
  | "Marketing"
  | "Sales Tools"
  | "Education";

export interface ProductItem {
  id: string;
  code: string;
  name: string;
  category: ProductCategory;
  status: "AVAILABLE";
  featured?: boolean;
  tagline: string;
  description: string;
  detailsHref: string;
  quoteHref: string;
  highlights: string[];
}

const PRODUCTS: ProductItem[] = [
  // FLAGSHIP ENTERPRISE PLATFORMS
  {
    id: "prod-erp",
    code: "BZ-ERP-01",
    name: "BlackZero ERP",
    category: "Enterprise Platforms",
    status: "AVAILABLE",
    featured: true,
    tagline: "Unified Enterprise Resource Planning",
    description:
      "Synchronize Accounts, Selling, Buying, Stock, Manufacturing, Projects, Assets, Quality, and HR/Payroll inside one real-time database with isolated PostgreSQL hosting.",
    detailsHref: "/products/erp",
    quoteHref: "/try-free?product=erp",
    highlights: [
      "9 Core ERP + 7 HR Suites",
      "Multi-Warehouse & BOM Control",
      "Automated Double-Entry Ledgers",
    ],
  },
  {
    id: "prod-crm",
    code: "BZ-CRM-02",
    name: "BlackZero CRM",
    category: "Enterprise Platforms",
    status: "AVAILABLE",
    featured: true,
    tagline: "Omnichannel Sales & Pipeline Engine",
    description:
      "Consolidate WhatsApp Business, email, social DMs, and web leads into one unified inbox with automated lead routing, follow-up sequences, and SLA tracking.",
    detailsHref: "/products/crm",
    quoteHref: "/try-free?product=crm",
    highlights: [
      "Omnichannel Deal Inbox",
      "Automated Follow-Ups & Routing",
      "Native ERP Order Sync",
    ],
  },
  {
    id: "prod-ai-auditor",
    code: "BZ-AUD-03",
    name: "AI Auditor",
    category: "Enterprise Platforms",
    status: "AVAILABLE",
    featured: true,
    tagline: "Continuous Financial & Compliance Audits",
    description:
      "Cross-match purchase orders, goods receipts, and vendor invoices in real time to flag duplicate payouts, tax discrepancies, and policy violations automatically.",
    detailsHref: "/products/ai-auditor",
    quoteHref: "/try-free?product=ai-auditor",
    highlights: [
      "Real-Time Anomaly Detection",
      "Immutable Audit Trails",
      "Automated Compliance Scoring",
    ],
  },
  {
    id: "prod-ai-detector",
    code: "BZ-ACD-04",
    name: "AI Content Detector",
    category: "Enterprise Platforms",
    status: "AVAILABLE",
    featured: true,
    tagline: "Syntax, Authenticity & Plagiarism Verification",
    description:
      "Analyze long-form documents for token predictability, syntax patterns, and linguistic burstiness with zero public retention of submitted drafts.",
    detailsHref: "/products/ai-content-detector",
    quoteHref: "/try-free?product=ai-content-detector",
    highlights: [
      "Sentence-Level Probability Breakdown",
      "Batch Document Scanning",
      "Private Isolated Processing",
    ],
  },

  // CATALOG PRODUCTS
  {
    id: "prod-ats",
    code: "BZ-ATS-01",
    name: "Application Tracking System",
    category: "HR Tech",
    status: "AVAILABLE",
    tagline: "End-to-End Hiring & Candidate Pipelines",
    description:
      "Streamline job postings, resume screening, interview scheduling, and hiring approvals across HR and department leads from one centralized dashboard.",
    detailsHref: "/products/application-tracking-system",
    quoteHref: "/try-free?product=ats",
    highlights: [
      "Structured Interview Pipelines",
      "Automated Candidate Status Alerts",
      "Role-Based Reviewer Access",
    ],
  },
  {
    id: "prod-invoicer",
    code: "BZ-INV-02",
    name: "Company Invoicer",
    category: "Finance",
    status: "AVAILABLE",
    tagline: "Fast Billing & Payment Tracking",
    description:
      "Create branded invoices, manage recurring billing, apply tax rules, track overdue balances, and export clean financial summaries in seconds.",
    detailsHref: "/products/company-invoicer",
    quoteHref: "/try-free?product=company-invoicer",
    highlights: [
      "Custom Branded PDF Invoices",
      "Tax & Discount Automation",
      "Payment Status Ledger",
    ],
  },
  {
    id: "prod-seo-auditor",
    code: "BZ-SEO-03",
    name: "SEO Auditor",
    category: "Marketing",
    status: "AVAILABLE",
    tagline: "Technical SEO Diagnostics & Reporting",
    description:
      "Crawl websites to uncover indexing issues, broken links, metadata gaps, redirect chains, and Core Web Vitals bottlenecks with actionable fix lists.",
    detailsHref: "/products/seo-auditor",
    quoteHref: "/try-free?product=seo-auditor",
    highlights: [
      "Crawlability & Canonical Checks",
      "On-Page Metadata Scoring",
      "Exportable Client Audit Reports",
    ],
  },
  {
    id: "prod-lead-gen",
    code: "BZ-LGS-04",
    name: "Lead Generation Software",
    category: "Marketing",
    status: "AVAILABLE",
    tagline: "Targeted B2B Prospect Discovery",
    description:
      "Build qualified prospect lists by industry, geography, and company size, then export structured lead pipelines directly into your sales workflow.",
    detailsHref: "/products/lead-generation-software",
    quoteHref: "/try-free?product=lead-generation-software",
    highlights: [
      "Filtered B2B Discovery",
      "CRM-Ready CSV Exports",
      "Automated Deduplication",
    ],
  },
  {
    id: "prod-laplace",
    code: "BZ-MTH-05",
    name: "Laplace Mathematics Equation Solver",
    category: "Education",
    status: "AVAILABLE",
    tagline: "Symbolic Transforms & Step-by-Step Solutions",
    description:
      "Compute forward and inverse Laplace transforms and solve differential equations with clear intermediate steps designed for students and engineers.",
    detailsHref: "/products/laplace-mathematics-equation-solver",
    quoteHref: "/try-free?product=laplace-solver",
    highlights: [
      "Forward & Inverse Transforms",
      "Step-by-Step Derivations",
      "Engineering ODE Support",
    ],
  },
  {
    id: "prod-stocks",
    code: "BZ-STK-06",
    name: "Future Stocks Prediction",
    category: "Finance",
    status: "AVAILABLE",
    tagline: "AI-Assisted Market Trend Analytics",
    description:
      "Analyze historical equity series, volatility patterns, and momentum indicators with interactive forecasting dashboards for research workflows.",
    detailsHref: "/products/future-stocks-prediction",
    quoteHref: "/try-free?product=future-stocks-prediction",
    highlights: [
      "Historical Trend Modeling",
      "Interactive Chart Forecasts",
      "Volatility & Signal Indicators",
    ],
  },
  {
    id: "prod-email-finder",
    code: "BZ-EML-07",
    name: "Email Finder",
    category: "Sales Tools",
    status: "AVAILABLE",
    tagline: "Verified Business Email Discovery",
    description:
      "Locate and verify professional email addresses by domain or company name to support outbound B2B sales campaigns with lower bounce rates.",
    detailsHref: "/products/email-finder",
    quoteHref: "/try-free?product=email-finder",
    highlights: [
      "Domain & Role Lookup",
      "Syntax & MX Verification",
      "Bulk List Export",
    ],
  },
  {
    id: "prod-phone-finder",
    code: "BZ-PHN-08",
    name: "Phone Number Finder",
    category: "Sales Tools",
    status: "AVAILABLE",
    tagline: "Direct B2B Contact Number Lookup",
    description:
      "Enrich prospect profiles with business phone numbers to help sales teams reach decision-makers faster and keep contact databases current.",
    detailsHref: "/products/phone-number-finder",
    quoteHref: "/try-free?product=phone-number-finder",
    highlights: [
      "Company Contact Enrichment",
      "Formatted International Numbers",
      "Outreach-Ready Exports",
    ],
  },
];

export default function ProductsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "BlackZero Technologies Products",
    url: "https://products.blackzero.org",
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name: product.name,
        applicationCategory: product.category,
        description: product.description,
        url: `https://products.blackzero.org${product.detailsHref.replace("/products", "")}`,
        provider: {
          "@type": "Organization",
          name: "BlackZero Technologies",
          url: "https://www.blackzero.org",
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductsClient initialProducts={PRODUCTS} />
    </>
  );
}