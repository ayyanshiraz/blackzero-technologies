import type { Metadata } from "next";
import TermsAndConditionsClient from "../../components/TermsAndConditionsClient";

export const metadata: Metadata = {
  title: "Terms and Conditions | BlackZero Technologies",
  description:
    "Read the Terms and Conditions governing access to BlackZero Technologies software platforms (ERP, CRM, AI Auditor, ClearSight Diagnostics, AI Content Detector) and bespoke enterprise software development services.",
  keywords: [
    "BlackZero Technologies Terms and Conditions",
    "Enterprise SaaS Terms of Service",
    "Custom software IP ownership terms",
    "Cloud platform service agreement",
  ],
  openGraph: {
    title: "Terms and Conditions | BlackZero Technologies",
    description:
      "Service usage rules, intellectual property rights, uptime commitments, and commercial terms for BlackZero Technologies.",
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
      "By accessing blackzero.org or deploying any BlackZero Technologies software module, you agree to these Terms and Conditions.",
    paragraphs: [
      "These Terms and Conditions constitute a binding legal agreement between you (or the corporate entity you represent) and BlackZero Technologies governing your access to our website, cloud software applications, APIs, and custom engineering services.",
      "If you enter into a separate signed Master Services Agreement (MSA) or Statement of Work (SOW) with BlackZero Technologies for custom ERP, CRM, or AI development, the terms of that executed agreement take precedence where any conflict arises.",
    ],
  },
  {
    id: "workspace-accounts-and-security",
    number: "02",
    title: "Enterprise Workspaces and Account Security",
    summary:
      "Organizations are responsible for managing role-based user permissions, safeguarding credentials, and maintaining accurate workspace records.",
    paragraphs: [
      "To access protected cloud modules—including BlackZero ERP, CRM, AI Auditor, ClearSight Diagnostics, and AI Content Detector—authorized administrators must register an enterprise workspace with accurate company and contact information.",
    ],
    bullets: [
      "Credential Protection: Users must maintain strict confidentiality of login passwords, API keys, and single sign-on tokens.",
      "Role-Based Governance: Workspace administrators are responsible for assigning appropriate access levels across departments, warehouses, and clinical branches.",
      "Unauthorized Activity: You agree to notify BlackZero Technologies immediately at info@blackzero.org if you suspect any unauthorized access to your workspace.",
    ],
  },
  {
    id: "acceptable-use-policy",
    number: "03",
    title: "Acceptable Use and Platform Restrictions",
    summary:
      "Services must be used strictly for lawful business operations without attempting to reverse-engineer, disrupt, or bypass security controls.",
    paragraphs: [
      "You agree to use BlackZero Technologies platforms solely for legitimate internal business or clinical workflows in compliance with all applicable local and international laws.",
    ],
    bullets: [
      "No Reverse Engineering: You may not decompile, disassemble, copy, or attempt to extract the proprietary source code or model weights of our SaaS platforms.",
      "No Infrastructure Abuse: Automated scraping, load-stress testing without written authorization, or distribution of malicious payloads through our APIs is strictly prohibited.",
      "Lawful Content: You represent that all documents, invoices, customer contacts, and screening records uploaded into your workspace are lawfully obtained and authorized for processing.",
    ],
  },
  {
    id: "intellectual-property-and-code-ownership",
    number: "04",
    title: "Intellectual Property and Custom Software Ownership",
    summary:
      "BlackZero retains IP rights to its pre-built SaaS platforms, while clients receive 100% source code ownership for fully paid custom software builds.",
    paragraphs: [
      "All software architectures, user interfaces, brand assets, trademarks, and underlying engines powering BlackZero ERP, CRM, AI Auditor, ClearSight Diagnostics, and AI Content Detector remain the exclusive intellectual property of BlackZero Technologies.",
      "Conversely, for bespoke software, custom CRM, or custom ERP projects commissioned under a one-time development contract, 100% of the custom application source code and database schemas transfer to the client upon full milestone settlement.",
    ],
    bullets: [
      "Client Data Ownership: You retain 100% ownership and control of all business records, financial ledgers, and documents you input into our cloud platforms.",
      "SaaS License Grant: Active subscribers receive a non-exclusive, non-transferable license to access and operate the subscribed modules during the paid subscription term.",
    ],
  },
  {
    id: "clinical-and-ai-advisory-disclaimers",
    number: "05",
    title: "Clinical Screening and AI Output Disclaimers",
    summary:
      "ClearSight supports calibrated vision screening intake, and AI Auditor and AI Content Detector provide analytical decision support requiring professional human review.",
    paragraphs: [
      "ClearSight Diagnostics provides browser-calibrated visual acuity and contrast sensitivity screening tools designed to assist clinics and practitioners during patient intake. Screening outputs are informational and do not replace a comprehensive in-person medical examination by a licensed optometrist or ophthalmologist.",
      "Similarly, anomaly scores from AI Auditor and probability scores from AI Content Detector are analytical indicators intended to support—not replace—qualified human financial, legal, or editorial judgment.",
    ],
  },
  {
    id: "service-availability-and-sla",
    number: "06",
    title: "Cloud Availability, Maintenance, and Support",
    summary:
      "We target 99.9% cloud uptime with scheduled maintenance windows communicated in advance.",
    paragraphs: [
      "BlackZero Technologies engineers its cloud infrastructure for high availability across multi-warehouse and multi-branch deployments, targeting a 99.9% monthly uptime commitment excluding scheduled maintenance and force majeure events.",
      "Planned infrastructure upgrades are scheduled during off-peak hours whenever practical, with advance notice provided to workspace administrators.",
    ],
  },
  {
    id: "billing-taxes-and-suspension",
    number: "07",
    title: "Fees, Billing Terms, and Account Suspension",
    summary:
      "Subscription fees are billed in advance per selected cycle, and overdue accounts may be temporarily suspended following written notice.",
    paragraphs: [
      "Clients agree to pay all applicable subscription fees or custom development milestone invoices in accordance with the pricing schedule selected at checkout or specified in their signed commercial proposal.",
      "All stated fees exclude applicable regional taxes, levies, or duties unless explicitly noted. If an account becomes overdue, BlackZero Technologies will issue written notice before temporarily suspending workspace write access until the balance is resolved.",
    ],
  },
  {
    id: "limitation-of-liability-and-governing-law",
    number: "08",
    title: "Limitation of Liability and Governing Law",
    summary:
      "Liability is capped at fees paid over the preceding twelve months, governed under applicable commercial laws with direct dispute resolution.",
    paragraphs: [
      "To the maximum extent permitted by applicable law, BlackZero Technologies shall not be liable for indirect, incidental, consequential, or punitive damages, including lost profits or business interruption arising from your use of the services.",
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
      "Terms and Conditions governing BlackZero Technologies software platforms and enterprise services.",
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