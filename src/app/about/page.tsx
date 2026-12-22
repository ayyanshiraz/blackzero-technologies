import type { Metadata } from "next";
import AboutClient from "../../components/AboutClient";

export const metadata: Metadata = {
  title: "About BlackZero Technologies | Enterprise Software & AI Engineering",
  description:
    "Learn about BlackZero Technologies, our leadership team, our mission to build unified ERP, CRM, AI Auditor, ClearSight Diagnostics, and AI Content Detector platforms, and our global engineering standards.",
  keywords: [
    "About BlackZero Technologies",
    "Enterprise software engineering company",
    "Custom ERP and CRM developers",
    "AI automation company Lahore",
    "Mian Hashim Haroon",
    "Ayyan Shiraz",
  ],
  openGraph: {
    title: "About BlackZero Technologies | Enterprise Software & AI Engineering",
    description:
      "Architecting unified enterprise cloud systems, AI compliance engines, and bespoke software platforms from Lahore, Pakistan for global businesses.",
    url: "https://www.blackzero.org/about",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/about",
  },
};

export interface CoreValue {
  number: string;
  title: string;
  description: string;
}

export interface ProductPillar {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
}

export interface LeaderProfile {
  name: string;
  role: string;
  bio: string;
  focusAreas: string[];
}

export interface MilestoneItem {
  phase: string;
  title: string;
  detail: string;
}

const CORE_VALUES: CoreValue[] = [
  {
    number: "01",
    title: "Unified Architecture Over Silos",
    description:
      "Disconnected tools create blind spots. Every platform we engineer connects inventory, revenue pipelines, compliance logs, and analytics into a single synchronized operational backbone.",
  },
  {
    number: "02",
    title: "True Software Ownership",
    description:
      "Growing organizations should never be penalized for adding team members. Our custom ERP and CRM engagements deliver 100% proprietary source code with zero per-seat subscription taxes.",
  },
  {
    number: "03",
    title: "Auditable & Grounded AI",
    description:
      "Production AI must be verifiable, private, and explainable. We ground every automated insight in real-time enterprise records with strict tenant isolation and human-in-the-loop controls.",
  },
  {
    number: "04",
    title: "Precision Execution at Scale",
    description:
      "From 0.2 mm browser display calibration in ClearSight to sub-second invoice anomaly detection in AI Auditor, we engineer software built for measurable real-world reliability.",
  },
];

const PRODUCT_SUITE: ProductPillar[] = [
  {
    code: "01",
    title: "BlackZero CRM",
    subtitle: "Revenue Pipeline & Omnichannel Inbox",
    description:
      "Consolidates WhatsApp Business, email, social messaging, automated follow-ups, and revenue forecasting into one unified command console.",
    href: "/crm",
  },
  {
    code: "02",
    title: "BlackZero ERP",
    subtitle: "Inventory, BOM Production & Ledgers",
    description:
      "Synchronizes demand planning, multi-warehouse GRN tracking, multi-stage BOM production, Chart of Accounts, and HR gate pass workflows.",
    href: "/erp",
  },
  {
    code: "03",
    title: "AI Auditor",
    subtitle: "Continuous Compliance & Risk Shield",
    description:
      "Performs real-time anomaly detection, three-way invoice reconciliation, transaction risk scoring, and immutable audit trail exports.",
    href: "/ai-auditor",
  },
  {
    code: "04",
    title: "ClearSight Diagnostics",
    subtitle: "Calibrated Optical Diagnostics",
    description:
      "Delivers 0.2 mm browser-calibrated visual acuity and contrast sensitivity screening with guided 90-second patient intake flows.",
    href: "/clearsight",
  },
  {
    code: "05",
    title: "AI Content Detector",
    subtitle: "AI Text & Content Verification",
    description:
      "Analyzes structural syntax patterns and human authorship signals across bulk documents with granular confidence scoring.",
    href: "/ai-content-detector",
  },
];

const LEADERSHIP_TEAM: LeaderProfile[] = [
  {
    name: "Mian Hashim Haroon",
    role: "Chief Executive Officer",
    bio: "Leads corporate strategy, enterprise partnerships, and global product expansion at BlackZero Technologies, aligning intelligent software platforms with measurable commercial outcomes.",
    focusAreas: ["Enterprise Strategy", "Global Expansion", "Client Partnerships"],
  },
  {
    name: "Ayyan Shiraz",
    role: "Chief Technology Officer",
    bio: "Architects BlackZero Technologies core cloud infrastructure, full-stack ERP and CRM engines, multi-agent AI pipelines, and high-availability deployment systems.",
    focusAreas: ["System Architecture", "AI & LLM Pipelines", "Cloud Infrastructure"],
  },
];

const ENGINEERING_TIMELINE: MilestoneItem[] = [
  {
    phase: "FOUNDATION",
    title: "Custom Enterprise Systems & Full-Stack Web Engineering",
    detail:
      "Established in Lahore, Pakistan with a mission to replace fragmented manual workflows with fast, custom-engineered web applications and business management portals.",
  },
  {
    phase: "PLATFORM SUITE",
    title: "Launch of Unified ERP, CRM, and AI Auditor",
    detail:
      "Expanded from bespoke builds into a cohesive suite of enterprise cloud applications connecting supply chains, omnichannel sales teams, and automated financial compliance.",
  },
  {
    phase: "APPLIED AI & DIAGNOSTICS",
    title: "ClearSight Optical Screening & AI Content Verification",
    detail:
      "Introduced browser-calibrated vision screening and high-capacity AI text verification alongside hybrid SEO and AI-native automation solutions for global enterprises.",
  },
];

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About BlackZero Technologies",
    description:
      "Corporate overview, leadership, and software engineering mission of BlackZero Technologies.",
    url: "https://www.blackzero.org/about",
    mainEntity: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
      email: "info@blackzero.org",
      telephone: "+92-324-4333267",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Hotel MayFair 4th floor, 50-52, E - III, Commercial Zone, Gulberg III",
        addressLocality: "Lahore",
        addressRegion: "Punjab",
        postalCode: "54660",
        addressCountry: "PK",
      },
      founder: [
        {
          "@type": "Person",
          name: "Mian Hashim Haroon",
          jobTitle: "Chief Executive Officer",
        },
        {
          "@type": "Person",
          name: "Ayyan Shiraz",
          jobTitle: "Chief Technology Officer",
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutClient
        values={CORE_VALUES}
        products={PRODUCT_SUITE}
        leaders={LEADERSHIP_TEAM}
        timeline={ENGINEERING_TIMELINE}
      />
    </>
  );
}