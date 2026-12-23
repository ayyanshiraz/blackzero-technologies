import type { Metadata } from "next";
import PhoneNumberFinderClient from "../../../components/PhoneNumberFinderClient";

export const metadata: Metadata = {
  title: "Phone Number Finder | BlackZero Technologies",
  description:
    "Enrich prospect profiles with business phone numbers to help sales teams reach decision-makers faster and keep contact databases current with BlackZero Phone Number Finder.",
  keywords: [
    "Phone Number Finder",
    "BlackZero Phone Number Finder",
    "BZ-PHN-08",
    "B2B phone number lookup",
    "Direct business contact enrichment",
    "International phone formatting",
    "Sales tools BlackZero",
  ],
  openGraph: {
    title: "Phone Number Finder (BZ-PHN-08) | BlackZero Technologies",
    description:
      "Direct B2B contact number lookup with company enrichment, formatted international numbers, and outreach-ready CSV exports.",
    url: "https://products.blackzero.org/phone-number-finder",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://products.blackzero.org/phone-number-finder",
  },
};

export interface PhoneFinderFeature {
  id: string;
  code: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface PhoneFinderMetric {
  label: string;
  value: string;
  detail: string;
}

const PHONE_FINDER_METRICS: PhoneFinderMetric[] = [
  {
    label: "CONTACT REACH",
    value: "Direct",
    detail: "Company and department phone numbers ready for outbound teams",
  },
  {
    label: "NUMBER FORMAT",
    value: "E.164",
    detail: "Cleanly standardized international country codes and formatting",
  },
  {
    label: "ENRICHMENT",
    value: "Bulk CSV",
    detail: "Upload target company lists to append verified phone lines",
  },
  {
    label: "CRM HANDOFF",
    value: "1-Click",
    detail: "Outreach-ready exports built for BlackZero CRM dialers",
  },
];

const PHONE_FINDER_FEATURES: PhoneFinderFeature[] = [
  {
    id: "feat-enrichment",
    code: "MOD // 01",
    title: "Company Contact Enrichment",
    description:
      "Look up direct business lines, office switchboards, and regional sales numbers by company name or domain to keep your prospect records current.",
    highlights: [
      "Domain & company-name batch lookup",
      "Department & branch line mapping",
      "Clean pairing with existing CRM records",
    ],
  },
  {
    id: "feat-formatting",
    code: "MOD // 02",
    title: "Formatted International Numbers",
    description:
      "Automatically normalize raw phone strings into consistent international dialing formats with country codes so calling teams never hit formatting errors.",
    highlights: [
      "Automatic country code standardization",
      "E.164 & local display formatting",
      "Invalid length & prefix filtering",
    ],
  },
  {
    id: "feat-exports",
    code: "MOD // 03",
    title: "Outreach-Ready Exports",
    description:
      "Download deduplicated, call-ready CSV lists structured for immediate import into BlackZero CRM, WhatsApp Business workflows, or outbound dialers.",
    highlights: [
      "One-click bulk CSV exports",
      "Automatic duplicate number removal",
      "Mapped columns for immediate dialing",
    ],
  },
  {
    id: "feat-workspace",
    code: "MOD // 04",
    title: "Lookup History & Team Hygiene",
    description:
      "Keep a searchable workspace log of enriched accounts, suppress existing customer lines, and coordinate outbound calling lists across sales reps.",
    highlights: [
      "Saved lookup history per campaign",
      "Role-based team access controls",
      "Pairs smoothly with Email Finder & Lead Gen",
    ],
  },
];

export default function PhoneNumberFinderPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BlackZero Phone Number Finder",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Cloud, Dedicated Hosting",
    url: "https://products.blackzero.org/phone-number-finder",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
    },
    description:
      "Direct B2B contact number lookup software with company contact enrichment, formatted international numbers, and outreach-ready CSV exports.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PhoneNumberFinderClient
        metrics={PHONE_FINDER_METRICS}
        features={PHONE_FINDER_FEATURES}
      />
    </>
  );
}