import type { Metadata } from "next";
import AiAuditorClient from "../../../components/AiAuditorClient";

export const metadata: Metadata = {
  title:
    "Ledgerly AI Auditor | Smart Accounting, Bank Reconciliation & Audit Trail",
  description:
    "A smart accounting platform by BlackZero Technologies that keeps your books balanced, matches your bank statements, and shows you where every rupee went — automatically.",
  keywords: [
    "Ledgerly AI Auditor",
    "BlackZero AI Auditor",
    "AI Accounting Platform",
    "Double-Entry Bookkeeping",
    "AI Bank Reconciliation",
    "Automated Audit Trail",
  ],
  openGraph: {
    title: "Ledgerly AI Auditor | BlackZero Technologies",
    description:
      "Keeps your books balanced, matches your bank statements, and shows you where every rupee went — automatically.",
    url: "https://www.blackzero.org/products/ai-auditor",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/products/ai-auditor",
  },
};

export default function AiAuditorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Ledgerly AI Auditor",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Cloud",
    url: "https://www.blackzero.org/ai-auditor",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
    },
    description:
      "A smart accounting platform that keeps your books balanced, matches your bank statements, and shows you where every rupee went — automatically.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AiAuditorClient />
    </>
  );
}