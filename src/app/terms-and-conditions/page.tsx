import type { Metadata } from "next";
import TermsAndConditionsClient from "../../components/TermsAndConditionsClient";

export const metadata: Metadata = {
  title: "Terms and Conditions | BlackZero Technologies",
  description:
    "Read the Terms and Conditions governing access to all 12 BlackZero Technologies software products and 6 custom engineering, analytics, web, SEO, marketing, and design services.",
  keywords: [
    "BlackZero Technologies Terms and Conditions",
    "Enterprise SaaS Terms of Service",
    "Custom software IP ownership terms",
    "ERP and CRM service agreement",
    "Digital services terms",
  ],
  openGraph: {
    title: "Terms and Conditions | BlackZero Technologies",
    description:
      "Service usage rules, intellectual property rights, uptime commitments, and commercial terms for all 12 BlackZero Technologies products and 6 professional services.",
    url: "https://www.blackzero.org/terms-and-conditions",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/terms-and-conditions",
  },
};

export interface TermsClause {
  id: string;
  number: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
}

const TERMS_SECTIONS: TermsClause[] = [
  {
    id: "acceptance-of-terms",
    number: "01",
    title: "Acceptance of Terms and Scope",
    summary:
      "By accessing blackzero.org or deploying any of our 12 software products or 6 professional services, you agree to these Terms and Conditions.",
    paragraphs: [
      "These Terms and Conditions constitute a binding legal agreement between you (or the corporate entity you represent) and BlackZero Technologies governing your access to our website, APIs, 12 software products—Enterprise Resource Planning (ERP), Customer Relationship Management (CRM), AI Auditor, AI Content Detector, Application Tracking System (ATS), Company Invoicer, SEO Auditor, Lead Generation Software, Laplace Mathematics Equation Solver, Future Stocks Prediction, Email Finder, and Phone Number Finder—and 6 service practices: AI and Software Hub, Data Analytics, Advanced Website and Portal Systems, Hybrid SEO Services (Traditional + AI), Marketing, and Creative Design Studio.",
      "If you enter into a separate signed Master Services Agreement (MSA) or Statement of Work (SOW) with BlackZero Technologies for custom software, analytics, web portals, SEO, marketing, or design engagements, the terms of that executed agreement take precedence where any conflict arises.",
    ],
  },
  {
    id: "workspace-accounts-and-security",
    number: "02",
    title: "Enterprise Workspaces and Account Security",
    summary:
      "Organizations are responsible for managing role-based user permissions, safeguarding credentials, and maintaining accurate workspace records.",
    paragraphs: [
      "To access protected cloud modules across our 12 products or client portals delivered under our 6 services, authorized administrators must register an enterprise workspace with accurate company and contact information.",
    ],
    bullets: [
      "Credential Protection: Users must maintain strict confidentiality of login passwords, API keys, dedicated hosting credentials, and single sign-on tokens.",
      "Role-Based Governance: Workspace administrators are responsible for assigning appropriate access levels across departments, warehouses, recruiting teams, and client branches.",
      "Unauthorized Activity: You agree to notify BlackZero Technologies immediately at info@blackzero.org if you suspect any unauthorized access to your workspace or portal.",
    ],
  },
  {
    id: "acceptable-use-policy",
    number: "03",
    title: "Acceptable Use and Platform Restrictions",
    summary:
      "Products and services must be used strictly for lawful business operations without attempting to reverse-engineer, disrupt, or bypass security controls.",
    paragraphs: [
      "You agree to use BlackZero Technologies platforms, outreach tools, and service deliverables solely for legitimate internal business, analytical, or commercial workflows in compliance with all applicable local and international laws.",
    ],
    bullets: [
      "No Reverse Engineering: You may not decompile, disassemble, copy, or attempt to extract the proprietary source code or model weights of our SaaS products.",
      "No Infrastructure Abuse: Automated scraping, load-stress testing without written authorization, or distribution of malicious payloads through our APIs or portals is strictly prohibited.",
      "Responsible Outreach & Lawful Content: You represent that all documents, invoices, candidate resumes, financial records, and prospect lists uploaded into ERP, CRM, ATS, Company Invoicer, AI Auditor, AI Content Detector, Lead Generation Software, Email Finder, or Phone Number Finder are lawfully obtained and used in compliance with applicable anti-spam and data protection regulations.",
    ],
  },
  {
    id: "intellectual-property-and-code-ownership",
    number: "04",
    title: "Intellectual Property and Custom Software Ownership",
    summary:
      "BlackZero retains IP rights to its 12 pre-built SaaS products, while clients receive full ownership of paid custom deliverables across our 6 services.",
    paragraphs: [
      "All software architectures, user interfaces, brand assets, trademarks, and underlying engines powering our 12 pre-built products—ERP, CRM, AI Auditor, AI Content Detector, Application Tracking System (ATS), Company Invoicer, SEO Auditor, Lead Generation Software, Laplace Mathematics Equation Solver, Future Stocks Prediction, Email Finder, and Phone Number Finder—remain the exclusive intellectual property of BlackZero Technologies.",
      "Conversely, for bespoke deliverables commissioned under AI and Software Hub, Data Analytics, Advanced Website and Portal Systems, Hybrid SEO Services (Traditional + AI), Marketing, and Creative Design Studio, full ownership of the paid custom application source code, database schemas, dashboards, and finalized creative assets transfers to the client upon full milestone settlement.",
    ],
    bullets: [
      "Client Data Ownership: You retain full ownership and control of all business records, financial ledgers, candidate pipelines, and documents you input into our cloud platforms.",
      "SaaS License Grant: Active subscribers receive a non-exclusive, non-transferable license to access and operate the subscribed product modules during the paid subscription term.",
    ],
  },
  {
    id: "ai-and-analytical-disclaimers",
    number: "05",
    title: "AI, Financial, and Analytical Output Disclaimers",
    summary:
      "Analytical, computational, and AI-assisted outputs across our platforms are informational decision-support tools requiring qualified human review.",
    paragraphs: [
      "Anomaly scores from AI Auditor, probability breakdowns from AI Content Detector, technical diagnostics from SEO Auditor, and trend projections from Future Stocks Prediction are analytical indicators intended to support—not replace—qualified human financial, legal, compliance, editorial, or investment judgment.",
      "Market trend forecasts generated by Future Stocks Prediction do not constitute licensed financial or investment advice. Similarly, symbolic outputs from Laplace Mathematics Equation Solver and recommendations produced under Hybrid SEO Services (Traditional + AI) or Marketing should be reviewed and validated before operational or commercial reliance.",
    ],
  },
  {
    id: "service-availability-and-sla",
    number: "06",
    title: "Cloud Availability, Maintenance, and Support",
    summary:
      "We target 99.9% cloud uptime with scheduled maintenance windows communicated in advance.",
    paragraphs: [
      "BlackZero Technologies engineers its cloud and dedicated-hosting infrastructure for high availability across multi-warehouse and multi-team deployments, targeting a 99.9% monthly uptime commitment excluding scheduled maintenance and force majeure events.",
      "Planned infrastructure upgrades are scheduled during off-peak hours whenever practical, with advance notice provided to workspace administrators.",
    ],
  },
  {
    id: "billing-taxes-and-suspension",
    number: "07",
    title: "Fees, Billing Terms, and Account Suspension",
    summary:
      "Subscription and retainer fees are billed in advance per selected cycle, and overdue accounts may be temporarily suspended following written notice.",
    paragraphs: [
      "Clients agree to pay all applicable subscription fees, usage credits, or milestone and retainer invoices for our 12 products and 6 services in accordance with the pricing schedule selected at checkout or specified in their signed commercial proposal.",
      "All stated fees exclude applicable regional taxes, levies, or duties unless explicitly noted. If an account becomes overdue, BlackZero Technologies will issue written notice before temporarily suspending workspace write access or active service delivery until the balance is resolved.",
    ],
  },
  {
    id: "limitation-of-liability-and-governing-law",
    number: "08",
    title: "Limitation of Liability and Governing Law",
    summary:
      "Liability is capped at fees paid over the preceding twelve months, governed under applicable commercial laws with direct dispute resolution.",
    paragraphs: [
      "To the maximum extent permitted by applicable law, BlackZero Technologies shall not be liable for indirect, incidental, consequential, or punitive damages, including lost profits or business interruption arising from your use of our products or services.",
      "In all events, the aggregate liability of BlackZero Technologies for any claim arising out of or relating to these Terms shall not exceed the total fees paid by you to BlackZero Technologies during the twelve (12) months preceding the claim.",
      "For formal legal notices or contract inquiries, contact BlackZero Technologies at info@blackzero.org or Hotel MayFair 4th Floor, 50-52, E-III, Commercial Zone, Gulberg III, 54660, Lahore, Punjab, Pakistan.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms and Conditions | BlackZero Technologies",
    description:
      "Terms and Conditions governing all 12 BlackZero Technologies software products and 6 enterprise services.",
    url: "https://www.blackzero.org/terms-and-conditions",
    publisher: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
      email: "info@blackzero.org",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TermsAndConditionsClient
        sections={TERMS_SECTIONS}
        lastUpdated="November 25, 2026"
      />
    </>
  );
}