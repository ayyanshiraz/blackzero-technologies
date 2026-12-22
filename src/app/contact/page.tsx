import type { Metadata } from "next";
import ContactClient from "../../components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us | BlackZero Technologies",
  description:
    "Connect with BlackZero Technologies in Lahore for enterprise ERP, custom CRM solutions, AI Auditor, ClearSight Diagnostics, and custom software engineering.",
  keywords: [
    "Contact BlackZero Technologies",
    "BlackZero Lahore",
    "Enterprise ERP Consultation",
    "Custom CRM Demo",
    "AI Software Development Pakistan",
  ],
  openGraph: {
    title: "Contact Us | BlackZero Technologies",
    description:
      "Reach out to BlackZero Technologies for tailored ERP, CRM, AI Auditor, and custom software consultations.",
    url: "https://www.blackzero.org/contact",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/contact",
  },
};

export interface DirectContactCard {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  type: "calendar" | "support";
}

const DIRECT_CONTACTS: DirectContactCard[] = [
  {
    id: "meet-expert",
    title: "Meet an expert",
    subtitle: "To assess your project and get a tailored demo",
    href: "/try-free",
    type: "calendar",
  },
  {
    id: "become-partner",
    title: "Become a partner",
    subtitle: "Appointment with a partner manager",
    href: "/try-free",
    type: "calendar",
  },
  {
    id: "custom-dev",
    title: "Request Custom Developments",
    subtitle: "Need to get in touch with developers?",
    href: "#contact-form",
    type: "calendar",
  },
  {
    id: "support-requests",
    title: "Support Requests",
    subtitle: "Need help? A question?",
    href: "mailto:info@blackzero.org",
    type: "support",
  },
];

const SUBJECT_OPTIONS: string[] = [
  "Use it in my company",
  "Schedule an ERP or CRM demo",
  "Request custom AI or software development",
  "Partnership and reseller inquiry",
  "Technical support and existing deployment",
];

const COMPANY_SIZES: string[] = [
  "1 - 10 employees",
  "11 - 50 employees",
  "51 - 200 employees",
  "201 - 1,000 employees",
  "1,000+ employees",
];

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact BlackZero Technologies",
    url: "https://www.blackzero.org/contact",
    mainEntity: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
      email: "info@blackzero.org",
      address: {
        "@type": "PostalAddress",
        streetAddress: "50-52, E - III, Commercial Zone, Gulberg III",
        addressLocality: "Lahore",
        addressRegion: "Punjab",
        postalCode: "54660",
        addressCountry: "PK",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactClient
        directContacts={DIRECT_CONTACTS}
        subjectOptions={SUBJECT_OPTIONS}
        companySizes={COMPANY_SIZES}
      />
    </>
  );
}