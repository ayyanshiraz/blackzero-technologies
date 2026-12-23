import type { Metadata } from "next";
import CompanyInvoicerClient from "../../../components/CompanyInvoicerClient";

export const metadata: Metadata = {
  title: "Company Invoicer | BlackZero Technologies",
  description:
    "Create branded invoices, manage recurring billing, apply tax rules, track overdue balances, and export clean financial summaries with BlackZero Company Invoicer.",
  keywords: [
    "Company Invoicer",
    "BlackZero Company Invoicer",
    "BZ-INV-02",
    "Invoicing software",
    "Business billing software",
    "Automated tax invoicing",
    "Finance software BlackZero",
  ],
  openGraph: {
    title: "Company Invoicer (BZ-INV-02) | BlackZero Technologies",
    description:
      "Fast billing, branded PDF invoices, automated tax calculations, and payment status tracking in one platform.",
    url: "https://products.blackzero.org/company-invoicer",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://products.blackzero.org/company-invoicer",
  },
};

export interface InvoicerFeature {
  id: string;
  code: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface InvoicerMetric {
  label: string;
  value: string;
  detail: string;
}

const INVOICER_METRICS: InvoicerMetric[] = [
  {
    label: "BILLING SPEED",
    value: "4x",
    detail: "Faster invoice generation from draft to client delivery",
  },
  {
    label: "TAX ACCURACY",
    value: "99.9%",
    detail: "Consistent line-item tax, discount, and subtotal calculations",
  },
  {
    label: "COLLECTION CYCLE",
    value: "-38%",
    detail: "Shorter payment turnaround with automated due-date tracking",
  },
  {
    label: "PDF EXPORTS",
    value: "1-Click",
    detail: "Print-ready branded invoices formatted for client delivery",
  },
];

const INVOICER_FEATURES: InvoicerFeature[] = [
  {
    id: "feat-branded-pdf",
    code: "MOD // 01",
    title: "Custom Branded PDF Invoices",
    description:
      "Generate crisp, client-ready invoices with your company logo, custom numbering sequences, payment terms, and itemized service breakdowns in seconds.",
    highlights: [
      "Custom letterhead, colors & footer notes",
      "Sequential invoice IDs (INV-2026-001)",
      "Instant PDF download and print layout",
    ],
  },
  {
    id: "feat-tax-discount",
    code: "MOD // 02",
    title: "Tax & Discount Automation",
    description:
      "Apply percentage or fixed discounts, regional sales tax templates, and multi-currency pricing automatically without manual spreadsheet formulas.",
    highlights: [
      "Configurable tax & withholding rules",
      "Line-item and invoice-level discounts",
      "Automatic subtotal & grand total checks",
    ],
  },
  {
    id: "feat-ledger",
    code: "MOD // 03",
    title: "Payment Status Ledger",
    description:
      "Track every invoice across Draft, Sent, Partially Paid, Paid, and Overdue states with clear client balance summaries and payment history logs.",
    highlights: [
      "Overdue aging and reminder visibility",
      "Partial & milestone payment recording",
      "Client-wise receivable statements",
    ],
  },
  {
    id: "feat-reports",
    code: "MOD // 04",
    title: "Financial Summaries & Exports",
    description:
      "Export structured billing registers, tax summaries, and monthly revenue snapshots directly to CSV or PDF for accounting and reconciliation.",
    highlights: [
      "Monthly & quarterly revenue breakdowns",
      "Tax-ready exportable billing logs",
      "Smooth sync with BlackZero ERP & AI Auditor",
    ],
  },
];

export default function CompanyInvoicerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BlackZero Company Invoicer",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Cloud, Dedicated Hosting",
    url: "https://products.blackzero.org/company-invoicer",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
    },
    description:
      "Fast business billing and payment tracking software with branded PDF invoices, automated tax rules, and a real-time payment status ledger.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CompanyInvoicerClient
        metrics={INVOICER_METRICS}
        features={INVOICER_FEATURES}
      />
    </>
  );
}