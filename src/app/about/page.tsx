import type { Metadata } from "next";
import AboutClient from "../../components/AboutClient";

export const metadata: Metadata = {
  title: "About Us | BlackZero Technologies - Enterprise ERP, CRM & AI Engineering",
  description:
    "BlackZero Technologies is an enterprise technology partner headquartered in Lahore, building custom ERP, CRM, AI Auditor, AI Content Detector, ATS, and unified software platforms.",
  keywords: [
    "About BlackZero Technologies",
    "Enterprise Software Company Lahore",
    "BlackZero ERP",
    "BlackZero CRM",
    "Ledgerly AI Auditor",
    "AI Content Detector",
    "Application Tracking System",
    "Hybrid SEO Services",
  ],
  openGraph: {
    title: "About BlackZero Technologies | Modernizing Enterprise Operations",
    description:
      "We build unified ERP, CRM, AI auditing, and digital growth platforms tailored for real operational workflows.",
    url: "https://www.blackzero.org/about",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/about",
  },
};

export interface StatItem {
  value: string;
  label: string;
}

const STATS: StatItem[] = [
  {
    value: "12+",
    label: "proprietary products",
  },
  {
    value: "6",
    label: "integrated services",
  },
  {
    value: "99.8%",
    label: "system accuracy",
  },
];

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BlackZero Technologies",
    url: "https://www.blackzero.org",
    logo: "https://www.blackzero.org/logo.png",
    email: "info@blackzero.org",
    telephone: "+92 324 4333267",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Hotel MayFair 4th floor, 50-52, E - III, Commercial Zone, Gulberg III",
      addressLocality: "Lahore",
      addressRegion: "Punjab",
      postalCode: "54660",
      addressCountry: "PK",
    },
    description:
      "BlackZero Technologies is an enterprise technology partner headquartered in Lahore helping businesses modernize operations, integrate AI, and build unified software platforms that drive lasting business impact.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutClient stats={STATS} />
    </>
  );
}