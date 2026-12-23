import type { Metadata } from "next";
import SeoAuditorClient from "../../../components/SeoAuditorClient";

export const metadata: Metadata = {
  title: "SEO Auditor | BlackZero Technologies",
  description:
    "Crawl websites to uncover indexing issues, broken links, metadata gaps, redirect chains, and Core Web Vitals bottlenecks with actionable fix lists using BlackZero SEO Auditor.",
  keywords: [
    "SEO Auditor",
    "BlackZero SEO Auditor",
    "BZ-SEO-03",
    "Technical SEO audit tool",
    "Website crawl diagnostics",
    "Core Web Vitals checker",
    "Marketing software BlackZero",
  ],
  openGraph: {
    title: "SEO Auditor (BZ-SEO-03) | BlackZero Technologies",
    description:
      "Technical SEO diagnostics, crawlability checks, metadata scoring, and exportable client audit reports in one platform.",
    url: "https://products.blackzero.org/seo-auditor",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://products.blackzero.org/seo-auditor",
  },
};

export interface SeoFeature {
  id: string;
  code: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface SeoMetric {
  label: string;
  value: string;
  detail: string;
}

const SEO_METRICS: SeoMetric[] = [
  {
    label: "AUDIT SPEED",
    value: "5x",
    detail: "Faster technical crawl diagnostics across full site trees",
  },
  {
    label: "CHECK COVERAGE",
    value: "120+",
    detail: "Crawlability, metadata, canonical, and Core Web Vitals rules",
  },
  {
    label: "ISSUE PRIORITY",
    value: "3-Tier",
    detail: "Issues grouped cleanly by critical, warning, and opportunity",
  },
  {
    label: "CLIENT REPORTS",
    value: "1-Click",
    detail: "Exportable PDF & CSV audit reports ready for delivery",
  },
];

const SEO_FEATURES: SeoFeature[] = [
  {
    id: "feat-crawlability",
    code: "MOD // 01",
    title: "Crawlability & Canonical Checks",
    description:
      "Scan every URL to detect indexing blocks, broken internal/external links, redirect chains, missing canonical tags, and sitemap or robots.txt mismatches.",
    highlights: [
      "301/302/307 redirect chain mapping",
      "Broken link & 404 status detection",
      "Canonical & robots directive verification",
    ],
  },
  {
    id: "feat-metadata",
    code: "MOD // 02",
    title: "On-Page Metadata Scoring",
    description:
      "Evaluate title tags, meta descriptions, H1–H6 heading hierarchy, image alt attributes, and Open Graph tags with clear character-length guidance.",
    highlights: [
      "Duplicate title & description alerts",
      "Heading structure validation",
      "Open Graph & structured data checks",
    ],
  },
  {
    id: "feat-vitals",
    code: "MOD // 03",
    title: "Core Web Vitals & Speed Diagnostics",
    description:
      "Identify heavy assets, layout shifts, render-blocking scripts, and slow server response times so engineering teams know exactly what to optimize first.",
    highlights: [
      "LCP, CLS & INP bottleneck flags",
      "Oversized image & asset audits",
      "Mobile & desktop performance scoring",
    ],
  },
  {
    id: "feat-reports",
    code: "MOD // 04",
    title: "Exportable Client Audit Reports",
    description:
      "Turn raw crawl findings into structured, prioritized fix lists that agencies and in-house SEO leads can share directly with stakeholders or developers.",
    highlights: [
      "Clean executive summary scores",
      "Developer-ready issue CSV exports",
      "Branded PDF report generation",
    ],
  },
];

export default function SeoAuditorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BlackZero SEO Auditor",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Cloud, Dedicated Hosting",
    url: "https://products.blackzero.org/seo-auditor",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
    },
    description:
      "Technical SEO diagnostics software for crawlability and canonical checks, on-page metadata scoring, Core Web Vitals analysis, and exportable client audit reports.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SeoAuditorClient metrics={SEO_METRICS} features={SEO_FEATURES} />
    </>
  );
}