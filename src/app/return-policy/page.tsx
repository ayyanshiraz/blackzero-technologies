import type { Metadata } from "next";
import ReturnPolicyClient from "../../components/ReturnPolicyClient";

export const metadata: Metadata = {
  title: "Return & Refund Policy | BlackZero Technologies",
  description:
    "Review the Return, Refund, and Subscription Cancellation Policy of BlackZero Technologies covering all 12 cloud SaaS products and 6 custom engineering, analytics, SEO, marketing, and design services.",
  keywords: [
    "BlackZero Technologies Return Policy",
    "SaaS refund and cancellation policy",
    "Custom software milestone billing terms",
    "Enterprise ERP and CRM subscription terms",
    "Digital services refund policy",
  ],
  openGraph: {
    title: "Return & Refund Policy | BlackZero Technologies",
    description:
      "Clear refund eligibility, subscription cancellation rules, and milestone delivery terms for all 12 BlackZero Technologies products and 6 professional services.",
    url: "https://www.blackzero.org/return-policy",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/return-policy",
  },
};

export interface ReturnPolicyClause {
  id: string;
  number: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
}

const RETURN_POLICY_SECTIONS: ReturnPolicyClause[] = [
  {
    id: "overview-and-scope",
    number: "01",
    title: "Policy Overview and Scope",
    summary:
      "Applies to all 12 cloud SaaS software products and 6 professional service practices provided by BlackZero Technologies.",
    paragraphs: [
      "BlackZero Technologies delivers 12 cloud-hosted software products—Enterprise Resource Planning (ERP), Customer Relationship Management (CRM), AI Auditor, AI Content Detector, Application Tracking System (ATS), Company Invoicer, SEO Auditor, Lead Generation Software, Laplace Mathematics Equation Solver, Future Stocks Prediction, Email Finder, and Phone Number Finder—alongside 6 service practices: AI and Software Hub, Data Analytics, Advanced Website and Portal Systems, Hybrid SEO Services (Traditional + AI), Marketing, and Creative Design Studio.",
      "Because digital software licenses, dedicated-hosting environments, and bespoke engineering or digital growth retainers differ in how they are provisioned and delivered, this policy outlines the cancellation, refund, and revision rules governing each engagement model.",
    ],
  },
  {
    id: "saas-subscription-cancellations",
    number: "02",
    title: "Cloud SaaS Subscriptions and Cancellation Window",
    summary:
      "Monthly and annual SaaS plans may be canceled prior to the next billing cycle, with a 14-day initial evaluation refund window for new subscriptions.",
    paragraphs: [
      "Clients subscribing to any of BlackZero's 12 cloud products—including ERP, CRM, AI Auditor, AI Content Detector, Application Tracking System (ATS), Company Invoicer, SEO Auditor, Lead Generation Software, Laplace Mathematics Equation Solver, Future Stocks Prediction, Email Finder, and Phone Number Finder—may cancel their subscription at any time from their workspace billing settings or by notifying our billing team at info@blackzero.org at least 48 hours before the next scheduled renewal date.",
      "Upon cancellation, your workspace remains active with full access and data export capabilities until the end of your current paid billing period, after which no further recurring charges are billed.",
    ],
    bullets: [
      "14-Day New Subscription Guarantee: First-time subscribers who determine that a standard SaaS plan does not fit their workflow may request a full refund within 14 calendar days of initial activation, provided usage remains within standard trial thresholds.",
      "Renewal Cycles: Once a monthly or annual renewal has been processed, fees for the active cycle are non-refundable, though future renewals can be canceled immediately.",
      "Workspace Data Export: Prior to account closure, administrators may export structured CSV, JSON, or PDF records across active modules (including ERP ledgers, CRM pipelines, ATS candidate records, Company Invoicer histories, and SEO or audit reports).",
    ],
  },
  {
    id: "custom-software-and-milestone-builds",
    number: "03",
    title: "Custom Software, Portals, and Service Engagements",
    summary:
      "Engagements across our 6 services are billed by verified project milestones or monthly retainers, governed by the signed Statement of Work.",
    paragraphs: [
      "Projects delivered through AI and Software Hub, Data Analytics, Advanced Website and Portal Systems, Hybrid SEO Services (Traditional + AI), Marketing, and Creative Design Studio are tailored around your organization's operational requirements and delivered under transparent milestone or retainer agreements.",
      "Because engineering, analytics, SEO, marketing, and design capacity is dedicated exclusively to your account upon kickoff, initial mobilization deposits, active retainer cycles, and fees for milestones already delivered and approved are non-refundable.",
    ],
    bullets: [
      "Milestone Acceptance: Custom builds under AI and Software Hub, Data Analytics, and Advanced Website and Portal Systems include a defined User Acceptance Testing (UAT) window during which your team reviews deliverables against the agreed Statement of Work.",
      "Creative & Marketing Revisions: Deliverables produced by Marketing and Creative Design Studio follow the revision rounds specified in your proposal; once approved or deployed, associated production fees are non-refundable.",
      "Unstarted Milestones: If a client elects to pause or terminate a project engagement prior to completion, any advance payment collected for unstarted future milestones is refunded in full within 10 business days.",
      "Source Code & Asset Handover: Upon settlement of completed milestones, 100% of the paid repository code, dashboards, documentation, and finalized design assets are transferred to your designated corporate GitHub or cloud account.",
    ],
  },
  {
    id: "duplicate-charges-and-billing-errors",
    number: "04",
    title: "Duplicate Charges and Billing Discrepancies",
    summary:
      "Verified duplicate transactions or erroneous overcharges are refunded in full within 5 to 7 business days.",
    paragraphs: [
      "If you notice a duplicate invoice charge, an incorrect tax calculation, or an unauthorized billing discrepancy on your account, notify our finance team immediately with your invoice reference number.",
      "Once verified, BlackZero Technologies will issue a full credit or direct refund to your original payment method within 5 to 7 business days.",
    ],
  },
  {
    id: "non-refundable-items",
    number: "05",
    title: "Non-Refundable Services and Third-Party Costs",
    summary:
      "Third-party cloud hosting fees, domain registrations, external API and data lookup credits, and completed service hours are non-refundable.",
    paragraphs: [
      "Certain pass-through infrastructure, data-enrichment credits, and third-party expenses incurred on a client's behalf cannot be reversed once provisioned or consumed.",
    ],
    bullets: [
      "Client-owned dedicated cloud server instances, third-party LLM API token consumption, and SMS/WhatsApp Business carrier charges.",
      "Consumed prospect discovery, verification, or lookup credits used in Lead Generation Software, Email Finder, and Phone Number Finder.",
      "Custom domain name registrations, SSL certificates, stock assets, paid ad spend, and third-party software licenses procured for Marketing, Hybrid SEO Services (Traditional + AI), or Advanced Website and Portal Systems.",
      "Completed technical architecture audits, analytics setups, on-site training sessions, and consulting hours already rendered.",
    ],
  },
  {
    id: "how-to-request-a-refund",
    number: "06",
    title: "How to Submit a Refund or Cancellation Request",
    summary:
      "Send your workspace details and invoice number to info@blackzero.org for prompt review within 2 business days.",
    paragraphs: [
      "To request a subscription cancellation, milestone review, or eligible refund, email info@blackzero.org from your registered administrative email address with your company name, product or service name, invoice ID, and reason for the request.",
      "Our billing and client success team reviews every request within 2 business days and confirms approved refund timelines in writing.",
    ],
  },
];

export default function ReturnPolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Return & Refund Policy | BlackZero Technologies",
    description:
      "Return, refund, and subscription cancellation terms for BlackZero Technologies across all 12 products and 6 services.",
    url: "https://www.blackzero.org/return-policy",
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
      <ReturnPolicyClient
        sections={RETURN_POLICY_SECTIONS}
        lastUpdated="November 25, 2026"
      />
    </>
  );
}