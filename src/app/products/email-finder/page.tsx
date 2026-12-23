import type { Metadata } from "next";
import EmailFinderClient from "../../../components/EmailFinderClient";

export const metadata: Metadata = {
  title: "Email Finder | BlackZero Technologies",
  description:
    "Locate and verify professional email addresses by domain or company name to support outbound B2B sales campaigns with lower bounce rates using BlackZero Email Finder.",
  keywords: [
    "Email Finder",
    "BlackZero Email Finder",
    "BZ-EML-07",
    "B2B email lookup",
    "Verified business email discovery",
    "MX email verification",
    "Sales tools BlackZero",
  ],
  openGraph: {
    title: "Email Finder (BZ-EML-07) | BlackZero Technologies",
    description:
      "Verified business email discovery by domain or role with syntax checks, MX verification, and bulk CSV exports.",
    url: "https://products.blackzero.org/email-finder",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://products.blackzero.org/email-finder",
  },
};

export interface EmailFinderFeature {
  id: string;
  code: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface EmailFinderMetric {
  label: string;
  value: string;
  detail: string;
}

const EMAIL_FINDER_METRICS: EmailFinderMetric[] = [
  {
    label: "DELIVERABILITY",
    value: "95%+",
    detail: "Syntax and MX checks designed to keep bounce rates low",
  },
  {
    label: "LOOKUP SPEED",
    value: "Instant",
    detail: "Resolve domain and role-based addresses in seconds",
  },
  {
    label: "BATCH MODE",
    value: "Bulk CSV",
    detail: "Upload company lists and enrich contacts in one pass",
  },
  {
    label: "CRM HANDOFF",
    value: "1-Click",
    detail: "Export verified contacts ready for BlackZero CRM outreach",
  },
];

const EMAIL_FINDER_FEATURES: EmailFinderFeature[] = [
  {
    id: "feat-domain-lookup",
    code: "MOD // 01",
    title: "Domain & Role Lookup",
    description:
      "Search by company domain, brand name, or department role to uncover relevant decision-maker and generic business email addresses quickly.",
    highlights: [
      "Domain-wide contact discovery",
      "Role-based filtering (Sales, HR, Finance)",
      "Pattern recognition for corporate formats",
    ],
  },
  {
    id: "feat-mx-verification",
    code: "MOD // 02",
    title: "Syntax & MX Verification",
    description:
      "Validate discovered addresses against formatting rules, active mail exchange (MX) records, and disposable domain filters before launching campaigns.",
    highlights: [
      "Real-time format & typo checks",
      "Active domain & MX record validation",
      "Risky & catch-all status indicators",
    ],
  },
  {
    id: "feat-bulk-export",
    code: "MOD // 03",
    title: "Bulk List Export",
    description:
      "Process hundreds of target accounts at once and download clean, deduplicated CSV files formatted for immediate outbound email sequencing.",
    highlights: [
      "Batch CSV upload & enrichment",
      "Automatic duplicate removal",
      "Clean columns for CRM imports",
    ],
  },
  {
    id: "feat-outreach-ready",
    code: "MOD // 04",
    title: "Campaign Hygiene & History",
    description:
      "Maintain a searchable history of previous lookups, tag verified leads by campaign, and keep suppression lists organized across your sales team.",
    highlights: [
      "Saved lookup history per workspace",
      "Priority & verification confidence tags",
      "Smooth pairing with Lead Generation & CRM",
    ],
  },
];

export default function EmailFinderPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BlackZero Email Finder",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Cloud, Dedicated Hosting",
    url: "https://products.blackzero.org/email-finder",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
    },
    description:
      "Verified business email discovery software with domain and role lookup, syntax and MX verification, and bulk CSV list export.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EmailFinderClient
        metrics={EMAIL_FINDER_METRICS}
        features={EMAIL_FINDER_FEATURES}
      />
    </>
  );
}