import type { Metadata } from "next";
import HybridSeoClient from "../../../components/HybridSeoClient";

export const metadata: Metadata = {
  title:
    "Hybrid SEO Services | BlackZero Technologies - Traditional SEO Meets AI-Powered Growth",
  description:
    "Search Engine Optimization (SEO), Traditional SEO Meets AI-Powered Growth, Rank Higher with Smart SEO + AI, Data-Driven SEO for the Modern Web, and Smarter Rankings. Faster Results.",
  keywords: [
    "Hybrid SEO Services",
    "Search Engine Optimization",
    "Traditional SEO",
    "AI-Powered SEO",
    "Smart SEO + AI",
    "Data-Driven SEO",
    "Technical SEO",
    "BlackZero Technologies",
  ],
  openGraph: {
    title: "Hybrid SEO Services | BlackZero Technologies",
    description:
      "Capture high-intent buyers across Google Search, AI Overviews, ChatGPT Search, and Perplexity with data-driven hybrid SEO.",
    url: "https://www.blackzero.org/services/hybrid-seo",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/services/hybrid-seo",
  },
};

export interface HybridSeoServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  capabilities: string[];
  imageSrc: string;
  imageAlt: string;
}

const HYBRID_SEO_SERVICES: HybridSeoServiceItem[] = [
  {
    id: "search-engine-optimization",
    index: "01",
    title: "Search Engine Optimization (SEO)",
    description:
      "Comprehensive on-page, off-page, and technical SEO foundations engineered to improve crawlability, strengthen domain authority, and drive compounding organic traffic.",
    capabilities: [
      "Technical SEO Audits",
      "On-Page Optimization",
      "Off-Page Authority",
      "Keyword Strategy",
    ],
    imageSrc: "/services/hybrid-seo/seo.webp",
    imageAlt: "Search Engine Optimization technical audit and ranking strategy",
  },
  {
    id: "traditional-seo-meets-ai-growth",
    index: "02",
    title: "Traditional SEO Meets AI-Powered Growth",
    description:
      "Unite proven search fundamentals with AI-ready optimization for Google AI Overviews, ChatGPT Search, and Perplexity—ensuring your brand surfaces wherever buyers search.",
    capabilities: [
      "AI Overviews",
      "Entity Optimization",
      "JSON-LD Schema",
      "Answer Engine Visibility",
    ],
    imageSrc: "/services/hybrid-seo/traditional-ai-seo.webp",
    imageAlt: "Traditional SEO combined with AI-powered search visibility",
  },
  {
    id: "rank-higher-smart-seo-ai",
    index: "03",
    title: "Rank Higher with Smart SEO + AI",
    description:
      "Semantic content clusters, automated gap analysis, and intent-mapped landing pages built to outrank competitors on high-converting commercial search terms.",
    capabilities: [
      "Topic Clusters",
      "Search Intent Mapping",
      "Content Gap Analysis",
      "Competitor Benchmarking",
    ],
    imageSrc: "/services/hybrid-seo/smart-seo-ai.webp",
    imageAlt: "Smart SEO and AI keyword cluster strategy",
  },
  {
    id: "data-driven-seo-modern-web",
    index: "04",
    title: "Data-Driven SEO for the Modern Web",
    description:
      "Every optimization decision backed by real search console telemetry, Core Web Vitals diagnostics, server-side attribution, and conversion-focused landing page refinements.",
    capabilities: [
      "Core Web Vitals",
      "Search Console Analytics",
      "Attribution Tracking",
      "Conversion Optimization",
    ],
    imageSrc: "/services/hybrid-seo/data-driven-seo.webp",
    imageAlt: "Data-driven SEO performance analytics and Core Web Vitals",
  },
  {
    id: "smarter-rankings-faster-results",
    index: "05",
    title: "Smarter Rankings. Faster Results.",
    description:
      "Prioritized technical fixes, rapid indexing workflows, and iterative content refreshes designed to shorten time-to-rank and turn organic impressions into qualified pipeline.",
    capabilities: [
      "Rapid Indexing",
      "Priority Fixes",
      "Content Refreshes",
      "Pipeline Growth",
    ],
    imageSrc: "/services/hybrid-seo/smarter-rankings.webp",
    imageAlt: "Smarter search rankings and faster organic growth results",
  },
];

export default function HybridSeoPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Hybrid SEO Services",
    serviceType: "Traditional & AI-Powered Search Engine Optimization",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
      logo: "https://www.blackzero.org/logo.png",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Hybrid SEO Services",
      itemListElement: HYBRID_SEO_SERVICES.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description: item.description,
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HybridSeoClient services={HYBRID_SEO_SERVICES} />
    </>
  );
}