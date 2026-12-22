import type { Metadata } from "next";
import ReturnPolicyClient from "../../components/ReturnPolicyClient";

export const metadata: Metadata = {
  title: "Return & Refund Policy | BlackZero Technologies",
  description:
    "Review the Return, Refund, and Subscription Cancellation Policy of BlackZero Technologies covering cloud SaaS subscriptions (ERP, CRM, AI Auditor, ClearSight, AI Content Detector) and custom software development agreements.",
  keywords: [
    "BlackZero Technologies Return Policy",
    "SaaS refund and cancellation policy",
    "Custom software milestone billing terms",
    "Enterprise ERP subscription terms",
  ],
  openGraph: {
    title: "Return & Refund Policy | BlackZero Technologies",
    description:
      "Clear refund eligibility, subscription cancellation rules, and milestone delivery terms for BlackZero Technologies products and custom engineering services.",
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
      "Applies to all cloud SaaS product subscriptions and bespoke software engineering engagements provided by BlackZero Technologies.",
    paragraphs: [
      "BlackZero Technologies delivers both cloud-hosted enterprise software products—including ERP, CRM, AI Auditor, ClearSight Diagnostics, and AI Content Detector—and custom software, AI automation, and web engineering services.",
      "Because digital software licenses and bespoke engineering hours differ in how they are provisioned and delivered, this policy outlines the exact cancellation, refund, and revision rules governing each engagement model.",
    ],
  },
  {
    id: "saas-subscription-cancellations",
    number: "02",
    title: "Cloud SaaS Subscriptions and Cancellation Window",
    summary:
      "Monthly and annual SaaS plans may be canceled at any time prior to the next billing cycle, with a 14-day initial evaluation refund window for new subscriptions.",
    paragraphs: [
      "Clients subscribing to BlackZero cloud applications may cancel their subscription at any time from their workspace billing settings or by notifying our billing team at info@blackzero.org at least 48 hours before the next scheduled renewal date.",
      "Upon cancellation, your workspace remains active with full access and data export capabilities until the end of your current paid billing period, after which no further recurring charges are billed.",
    ],
    bullets: [
      "14-Day New Subscription Guarantee: First-time subscribers who determine that a standard SaaS plan does not fit their workflow may request a full refund within 14 calendar days of initial activation, provided usage remains within standard trial thresholds.",
      "Renewal Cycles: Once a monthly or annual renewal has been processed, fees for the active cycle are non-refundable, though future renewals can be canceled immediately.",
      "Workspace Data Export: Prior to account closure, administrators may export structured CSV, JSON, or PDF records across all active modules.",
    ],
  },
  {
    id: "custom-software-and-milestone-builds",
    number: "03",
    title: "Custom Software, CRM, and ERP Development Projects",
    summary:
      "Bespoke engineering engagements are billed across verified project milestones, with deposits and completed milestone approvals governed by the signed Statement of Work.",
    paragraphs: [
      "Custom CRM, ERP, AI workflow, and web platform builds are engineered specifically around your organization's operational requirements and are delivered under transparent one-time project agreements.",
      "Because engineering capacity and architectural resources are dedicated exclusively to your project upon kickoff, initial mobilization deposits and fees for milestones already delivered and approved are non-refundable.",
    ],
    bullets: [
      "Milestone Acceptance: Each project phase includes a defined User Acceptance Testing (UAT) window during which your team reviews deliverables against the agreed Statement of Work.",
      "Unstarted Milestones: If a client elects to pause or terminate a custom engagement prior to completion, any advance payment collected for unstarted future milestones is refunded in full within 10 business days.",
      "Source Code Handover: Upon settlement of completed milestones, 100% of the paid repository code and documentation is transferred to your designated corporate GitHub or cloud account.",
    ],
  },
  {
    id: "duplicate-charges-and-billing-errors",
    number: "04",
    title: "Duplicate Charges and Billing Discrepancies",
    summary:
      "Verified duplicate transactions or erroneous overcharges are refunded 100% within 5 to 7 business days.",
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
      "Third-party cloud hosting fees, domain registrations, external API usage credits, and completed consulting hours are non-refundable.",
    paragraphs: [
      "Certain pass-through infrastructure and third-party expenses incurred on a client's behalf cannot be reversed once provisioned.",
    ],
    bullets: [
      "Dedicated cloud server instances, third-party LLM API token consumption, and SMS/WhatsApp Business carrier charges.",
      "Custom domain name registrations, SSL certificates, and third-party software licenses procured for your deployment.",
      "Completed technical architecture audits, on-site training sessions, and emergency support hours already rendered.",
    ],
  },
  {
    id: "how-to-request-a-refund",
    number: "06",
    title: "How to Submit a Refund or Cancellation Request",
    summary:
      "Send your workspace details and invoice number to info@blackzero.org for prompt review within 2 business days.",
    paragraphs: [
      "To request a subscription cancellation, milestone review, or eligible refund, email info@blackzero.org from your registered administrative email address with your company name, invoice ID, and reason for the request.",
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
      "Return, refund, and subscription cancellation terms for BlackZero Technologies.",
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