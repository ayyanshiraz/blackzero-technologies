import type { Metadata } from "next";
import CrmClient from "../../../components/CrmClient";

export const metadata: Metadata = {
  title:
    "BlackZero CRM | Revenue Growth & Intelligent Customer Pipeline",
  description:
    "Intelligent CRM built by BlackZero Technologies to capture leads, predict revenue accurately, and win more deals.",
  keywords: [
    "BlackZero CRM",
    "AI-powered CRM",
    "Lead Management",
    "Revenue Forecasting",
    "Sales Pipeline Software",
  ],
  openGraph: {
    title: "BlackZero CRM | BlackZero Technologies",
    description:
      "Intelligent CRM built to capture leads, predict revenue accurately, and win more deals.",
    url: "https://www.blackzero.org/products/crm",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/products/crm",
  },
};

export default function CrmPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BlackZero CRM",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Cloud",
    url: "https://www.blackzero.org/crm",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
    },
    description:
      "Intelligent CRM built to capture leads, predict revenue accurately, and win more deals.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CrmClient />
    </>
  );
}