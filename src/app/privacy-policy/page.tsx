import type { Metadata } from "next";
import PrivacyPolicyClient from "../../components/PrivacyPolicyClient";

export const metadata: Metadata = {
  title: "Privacy Policy | BlackZero Technologies",
  description:
    "Read the Privacy Policy of BlackZero Technologies detailing how we collect, process, encrypt, and protect enterprise and user data across our 12 software products and 6 engineering and digital services.",
  keywords: [
    "BlackZero Technologies Privacy Policy",
    "Enterprise data protection",
    "SaaS privacy compliance",
    "AI data security",
    "ERP and CRM data privacy",
    "GDPR and CCPA data governance",
  ],
  openGraph: {
    title: "Privacy Policy | BlackZero Technologies",
    description:
      "Learn how BlackZero Technologies safeguards personal and enterprise operational data across all 12 software products and 6 professional services.",
    url: "https://www.blackzero.org/privacy-policy",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/privacy-policy",
  },
};

export interface PolicyClause {
  id: string;
  number: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
}

const PRIVACY_SECTIONS: PolicyClause[] = [
  {
    id: "information-we-collect",
    number: "01",
    title: "Information We Collect",
    summary:
      "Account credentials, business contact details, operational workspace records, and technical telemetry collected across our 12 software products and 6 service practices.",
    paragraphs: [
      "BlackZero Technologies collects information that you provide directly when requesting a product demonstration, creating an enterprise workspace, signing a service agreement, or communicating with our engineering, design, and support teams.",
      "Depending on which of our 12 products you deploy—Enterprise Resource Planning (ERP), Customer Relationship Management (CRM), AI Auditor, AI Content Detector, Application Tracking System (ATS), Company Invoicer, SEO Auditor, Lead Generation Software, Laplace Mathematics Equation Solver, Future Stocks Prediction, Email Finder, and Phone Number Finder—or which of our 6 services you engage—AI and Software Hub, Data Analytics, Advanced Website and Portal Systems, Hybrid SEO Services (Traditional + AI), Marketing, and Creative Design Studio—we process the authorized data necessary to deliver each module and engagement reliably.",
    ],
    bullets: [
      "Account and Contact Information: Full name, work email address, phone number, company name, job title, billing details, and communication preferences.",
      "Enterprise and Workflow Records: Financial ledgers, inventory and BOM records (ERP), sales pipelines and omnichannel conversations (CRM), applicant resumes and hiring stages (ATS), invoices and tax details (Company Invoicer), and audit logs (AI Auditor).",
      "Analytical, Content, and Research Inputs: Documents submitted for authenticity checks (AI Content Detector), target domains and crawl diagnostics (SEO Auditor), mathematical equations (Laplace Mathematics Equation Solver), and market query parameters (Future Stocks Prediction).",
      "Prospecting and Outreach Data: Authorized B2B search filters and contact discovery queries processed through Lead Generation Software, Email Finder, and Phone Number Finder.",
      "Service Engagement Assets: Codebases, datasets, brand guidelines, creative briefs, analytics credentials, and portal specifications shared under our 6 service engagements.",
      "Technical and Security Logs: IP address, browser type, device characteristics, authentication timestamps, and API request telemetry used to maintain uptime and prevent unauthorized access.",
    ],
  },
  {
    id: "how-we-use-information",
    number: "02",
    title: "How We Use Collected Information",
    summary:
      "Delivering real-time platform functionality, executing custom engineering and marketing engagements, maintaining security SLAs, and fulfilling support requests.",
    paragraphs: [
      "We process personal and enterprise data strictly to operate, maintain, and improve our 12 software platforms, deliver our 6 professional services, and fulfill contractual commitments with our clients.",
    ],
    bullets: [
      "Provisioning and authenticating user accounts, role-based access controls (RBAC), dedicated hosting environments, and multi-warehouse or multi-team workspaces.",
      "Powering automated workflows including omnichannel inbox routing (CRM), invoice generation and tracking (Company Invoicer), anomaly detection (AI Auditor), candidate pipeline management (ATS), and technical diagnostics (SEO Auditor).",
      "Delivering B2B discovery, analytical modeling, and computational outputs across Lead Generation Software, Email Finder, Phone Number Finder, Future Stocks Prediction, and Laplace Mathematics Equation Solver.",
      "Executing custom builds, dashboards, portals, search optimization, campaigns, and visual assets under AI and Software Hub, Data Analytics, Advanced Website and Portal Systems, Hybrid SEO Services (Traditional + AI), Marketing, and Creative Design Studio.",
      "Monitoring system health, diagnosing latency or defects, and maintaining our cloud availability standards.",
      "Responding to commercial inquiries, demo bookings, quotations, and technical support tickets.",
    ],
  },
  {
    id: "ai-and-document-processing",
    number: "03",
    title: "AI Models, Document Scanning, and Data Isolation",
    summary:
      "No public model training on client records, isolated tenant environments, and ephemeral memory processing for text and document verification.",
    paragraphs: [
      "Enterprise trust depends on strict boundaries around proprietary records. BlackZero Technologies does not sell client data and does not use your confidential ERP, CRM, ATS, invoicing, financial, or custom service records to train public third-party foundation models.",
      "When you use AI Auditor, AI Content Detector, SEO Auditor, Future Stocks Prediction, or custom AI workflows built through our AI and Software Hub, submitted documents, transaction logs, and prompts are processed inside isolated execution pipelines governed by strict retention controls.",
    ],
    bullets: [
      "Tenant Isolation: Each organization operates within logically isolated database schemas and encrypted storage buckets, with client-owned dedicated hosting options available.",
      "Ephemeral Verification: Text submitted to the AI Content Detector is analyzed in isolated memory pipelines and is not added to public or shared external repositories.",
      "Confidential Service Work: Source code, datasets, and creative assets provided under AI and Software Hub, Data Analytics, Advanced Website and Portal Systems, Hybrid SEO Services (Traditional + AI), Marketing, and Creative Design Studio remain restricted to authorized project teams.",
    ],
  },
  {
    id: "data-security-and-encryption",
    number: "04",
    title: "Data Security and Encryption Standards",
    summary:
      "TLS encryption in transit, AES-256 encryption at rest, role-based permissions, and immutable audit trails across all products and portals.",
    paragraphs: [
      "We implement layered technical and organizational safeguards designed to protect enterprise data against unauthorized access, alteration, disclosure, or destruction across all 12 products and client portals.",
    ],
    bullets: [
      "Encryption in Transit and at Rest: Network traffic is secured using HTTPS/TLS, and stored databases and backups are encrypted using AES-256.",
      "Role-Based Access Control (RBAC): Administrators control granular module permissions, approval workflows, and session policies for every team member.",
      "Continuous Audit Logging: Sensitive configuration changes, data exports, and financial approvals are logged with timestamped audit trails.",
    ],
  },
  {
    id: "data-sharing-and-subprocessors",
    number: "05",
    title: "Data Sharing and Infrastructure Subprocessors",
    summary:
      "We do not sell personal information and share data only with vetted infrastructure providers, authorized integrations, or when required by law.",
    paragraphs: [
      "BlackZero Technologies does not rent, trade, or sell personal or corporate information to data brokers or advertising networks.",
      "We share information only with vetted cloud hosting, database, email delivery, and payment infrastructure providers bound by confidentiality and data processing agreements, with third-party integrations you explicitly authorize (such as messaging, analytics, or accounting tools), or when compelled by valid legal process.",
    ],
  },
  {
    id: "data-retention-and-your-rights",
    number: "06",
    title: "Data Retention and Your Privacy Rights",
    summary:
      "You retain ownership of your workspace data and service deliverables, and may request access, correction, export, or deletion at any time.",
    paragraphs: [
      "We retain personal and workspace data only for as long as your account remains active or as needed to fulfill contractual, accounting, and legal obligations. Upon contract termination, clients may export their structured records prior to scheduled deletion.",
      "Depending on your jurisdiction, you may have the right to request access to, correction of, portability of, or deletion of your personal information, as well as the right to opt out of non-essential communications.",
    ],
    bullets: [
      "Access and Export: Request a machine-readable copy of the personal data we hold about you.",
      "Correction and Deletion: Update inaccurate profile information or request permanent erasure of eligible records.",
      "Communication Preferences: Unsubscribe from product updates at any time or contact our privacy team directly.",
    ],
  },
  {
    id: "cookies-and-analytics",
    number: "07",
    title: "Cookies and Session Telemetry",
    summary:
      "Essential authentication cookies and privacy-conscious performance diagnostics used to keep sessions secure.",
    paragraphs: [
      "Our web applications and client portals use strictly necessary cookies and local storage tokens to maintain authenticated sessions, remember interface preferences, and protect against cross-site request forgery.",
      "You can configure your browser to block or clear cookies; however, disabling essential session cookies may prevent sign-in to protected workspace dashboards.",
    ],
  },
  {
    id: "contact-and-updates",
    number: "08",
    title: "Policy Updates and Privacy Contact",
    summary:
      "How we notify users of material policy revisions and how to reach our data protection team in Lahore, Pakistan.",
    paragraphs: [
      "We may update this Privacy Policy periodically to reflect new platform capabilities, security enhancements, or regulatory requirements. Material revisions will be posted on this page with an updated effective date.",
      "If you have questions regarding this Privacy Policy, data processing agreements, or security documentation, contact BlackZero Technologies at info@blackzero.org or visit our head office at Hotel MayFair 4th Floor, 50-52, E-III, Commercial Zone, Gulberg III, 54660, Lahore, Punjab, Pakistan.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy | BlackZero Technologies",
    description:
      "Privacy Policy and enterprise data protection standards for BlackZero Technologies across all 12 products and 6 services.",
    url: "https://www.blackzero.org/privacy-policy",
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
      <PrivacyPolicyClient
        sections={PRIVACY_SECTIONS}
        lastUpdated="November 25, 2026"
      />
    </>
  );
}