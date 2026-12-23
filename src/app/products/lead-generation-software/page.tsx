import type { Metadata } from "next";
import LeadGenerationSoftwareClient from "../../../components/LeadGenerationSoftwareClient";

export const metadata: Metadata = {
  title: "Lead Generation Software | BlackZero Technologies",
  description:
    "Build qualified B2B prospect lists by industry, geography, and company size, then export structured lead pipelines directly into your sales workflow with BlackZero Lead Generation Software.",
  keywords: [
    "Lead Generation Software",
    "BlackZero Lead Generation",
    "BZ-LGS-04",
    "B2B prospect discovery",
    "Sales lead pipeline tool",
    "Automated lead deduplication",
    "Marketing software BlackZero",
  ],
  openGraph: {
    title: "Lead Generation Software (BZ-LGS-04) | BlackZero Technologies",
    description:
      "Targeted B2B prospect discovery with filtered searches, CRM-ready CSV exports, and automated deduplication.",
    url: "https://products.blackzero.org/lead-generation-software",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://products.blackzero.org/lead-generation-software",
  },
};

export interface LeadGenFeature {
  id: string;
  code: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface LeadGenMetric {
  label: string;
  value: string;
  detail: string;
}

const LEAD_GEN_METRICS: LeadGenMetric[] = [
  {
    label: "PROSPECTING SPEED",
    value: "6x",
    detail: "Faster B2B list building compared to manual directory searches",
  },
  {
    label: "FILTER DEPTH",
    value: "25+",
    detail: "Targeting filters by industry, location, and company size",
  },
  {
    label: "LIST HYGIENE",
    value: "Auto",
    detail: "Built-in deduplication removes repeat records before export",
  },
  {
    label: "CRM EXPORTS",
    value: "1-Click",
    detail: "Clean CSV pipelines formatted for BlackZero CRM and outreach tools",
  },
];

const LEAD_GEN_FEATURES: LeadGenFeature[] = [
  {
    id: "feat-discovery",
    code: "MOD // 01",
    title: "Filtered B2B Discovery",
    description:
      "Pinpoint high-fit decision-makers and target accounts by industry vertical, geographic market, headcount range, and business profile in seconds.",
    highlights: [
      "Industry, city & region targeting",
      "Company size & revenue brackets",
      "Saved search presets for repeat campaigns",
    ],
  },
  {
    id: "feat-exports",
    code: "MOD // 02",
    title: "CRM-Ready CSV Exports",
    description:
      "Export clean, consistently mapped prospect lists with structured columns ready for immediate import into BlackZero CRM or any outbound sales workflow.",
    highlights: [
      "Standardized contact & company fields",
      "One-click bulk CSV downloads",
      "Direct handoff to BlackZero CRM pipelines",
    ],
  },
  {
    id: "feat-deduplication",
    code: "MOD // 03",
    title: "Automated Deduplication",
    description:
      "Prevent overlapping outreach and wasted sales calls by automatically merging duplicate domains, contacts, and previously exported records.",
    highlights: [
      "Domain & email uniqueness checks",
      "Suppression lists for existing clients",
      "Clean, outreach-ready prospect tables",
    ],
  },
  {
    id: "feat-segmentation",
    code: "MOD // 04",
    title: "Campaign Segmentation & Lists",
    description:
      "Organize prospects into dedicated campaign lists by region, offer, or sales rep so outbound teams stay focused and track conversion cleanly.",
    highlights: [
      "Role-based list assignments",
      "Tagging by priority & campaign stage",
      "Centralized workspace history",
    ],
  },
];

export default function LeadGenerationSoftwarePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BlackZero Lead Generation Software",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Cloud, Dedicated Hosting",
    url: "https://products.blackzero.org/lead-generation-software",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
    },
    description:
      "Targeted B2B prospect discovery software with filtered searches, CRM-ready CSV exports, automated deduplication, and campaign list segmentation.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LeadGenerationSoftwareClient
        metrics={LEAD_GEN_METRICS}
        features={LEAD_GEN_FEATURES}
      />
    </>
  );
}