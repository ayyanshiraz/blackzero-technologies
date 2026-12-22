import type { Metadata } from "next";
import PrivacyPolicyClient from "../../components/PrivacyPolicyClient";

export const metadata: Metadata = {
  title: "Privacy Policy | BlackZero Technologies",
  description:
    "Read the Privacy Policy of BlackZero Technologies detailing how we collect, process, encrypt, and protect enterprise and user data across our ERP, CRM, AI Auditor, ClearSight Diagnostics, and AI Content Detector platforms.",
  keywords: [
    "BlackZero Technologies Privacy Policy",
    "Enterprise data protection",
    "SaaS privacy compliance",
    "AI data security",
    "GDPR and CCPA data governance",
  ],
  openGraph: {
    title: "Privacy Policy | BlackZero Technologies",
    description:
      "Learn how BlackZero Technologies safeguards personal and enterprise operational data across all cloud products and custom software services.",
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
      "Account credentials, business contact details, operational workspace records, and technical telemetry collected to deliver and secure our services.",
    paragraphs: [
      "BlackZero Technologies collects information that you provide directly when requesting a product demonstration, creating an enterprise workspace, signing a custom software agreement, or communicating with our engineering and support teams.",
      "Depending on which products you deploy—including BlackZero ERP, CRM, AI Auditor, ClearSight Diagnostics, or AI Content Detector—we also process authorized workspace records and diagnostic logs necessary to operate each module reliably.",
    ],
    bullets: [
      "Account and Contact Information: Full name, work email address, phone number, company name, job title, and billing details.",
      "Workspace and Operational Data: Customer records, inventory logs, financial ledger entries, uploaded verification documents, and clinical screening calibration outputs submitted by authorized users.",
      "Technical and Security Logs: IP address, browser type, device screen metrics, authentication timestamps, and API request telemetry used to maintain uptime and prevent unauthorized access.",
    ],
  },
  {
    id: "how-we-use-information",
    number: "02",
    title: "How We Use Collected Information",
    summary:
      "Delivering real-time platform functionality, maintaining security SLAs, fulfilling support requests, and communicating product updates.",
    paragraphs: [
      "We process personal and enterprise data strictly to operate, maintain, and improve our software platforms and fulfill contractual commitments with our clients.",
    ],
    bullets: [
      "Provisioning and authenticating user accounts, role-based access controls, and multi-warehouse or multi-clinic environments.",
      "Executing automated workflows such as omnichannel inbox routing, invoice anomaly checks, and calibrated optical screening reports.",
      "Monitoring system health, diagnosing latency or software defects, and enforcing our 99.9% cloud uptime SLA.",
      "Responding to commercial inquiries, demo requests, and technical support tickets.",
    ],
  },
  {
    id: "ai-and-document-processing",
    number: "03",
    title: "AI Models, Document Scanning, and Data Isolation",
    summary:
      "Zero public training on client records, isolated tenant environments, and ephemeral memory processing for text verification.",
    paragraphs: [
      "Enterprise trust depends on strict boundaries around proprietary records. BlackZero Technologies never sells client data and never uses your confidential ERP, CRM, financial, or clinical records to train public third-party foundation models.",
      "When you use AI Auditor or AI Content Detector, submitted documents and transaction logs are processed inside isolated execution pipelines governed by strict retention controls.",
    ],
    bullets: [
      "Tenant Isolation: Each organization operates within logically isolated database schemas and encrypted storage buckets.",
      "Zero-Retention Verification: Text submitted to the AI Content Detector is analyzed in memory and is not added to public or shared external repositories.",
      "On-Device Calibration: ClearSight optical display calibration computes screen geometry locally within your browser session.",
    ],
  },
  {
    id: "data-security-and-encryption",
    number: "04",
    title: "Data Security and Encryption Standards",
    summary:
      "TLS 1.3 encryption in transit, AES-256 encryption at rest, role-based permissions, and immutable audit trails.",
    paragraphs: [
      "We implement layered technical and organizational safeguards designed to protect enterprise data against unauthorized access, alteration, disclosure, or destruction.",
    ],
    bullets: [
      "Encryption in Transit and at Rest: All network traffic is secured using HTTPS/TLS, and stored databases and backups are encrypted using AES-256.",
      "Role-Based Access Control (RBAC): Administrators control granular module permissions, approval workflows, and session policies for every team member.",
      "Continuous Audit Logging: Sensitive configuration changes, data exports, and financial approvals are logged with immutable timestamps.",
    ],
  },
  {
    id: "data-sharing-and-subprocessors",
    number: "05",
    title: "Data Sharing and Infrastructure Subprocessors",
    summary:
      "We never sell personal information and share data only with vetted cloud infrastructure providers or when required by law.",
    paragraphs: [
      "BlackZero Technologies does not rent, trade, or sell personal or corporate information to data brokers or advertising networks.",
      "We share information only with vetted cloud hosting, database, email delivery, and payment infrastructure providers bound by strict confidentiality and data processing agreements, or when compelled by valid legal process.",
    ],
  },
  {
    id: "data-retention-and-your-rights",
    number: "06",
    title: "Data Retention and Your Privacy Rights",
    summary:
      "You retain full ownership of your workspace data and may request access, correction, export, or deletion at any time.",
    paragraphs: [
      "We retain personal and workspace data only for as long as your account remains active or as needed to fulfill contractual, accounting, and legal obligations. Upon contract termination, clients may export their structured records prior to scheduled deletion.",
      "Depending on your jurisdiction, you have the right to request access to, correction of, portability of, or deletion of your personal information, as well as the right to opt out of non-essential communications.",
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
      "Our web applications use strictly necessary cookies and local storage tokens to maintain authenticated sessions, remember interface preferences, and protect against cross-site request forgery.",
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
      "Privacy Policy and enterprise data protection standards for BlackZero Technologies.",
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