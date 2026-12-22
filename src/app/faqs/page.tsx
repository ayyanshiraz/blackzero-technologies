import type { Metadata } from "next";
import FaqsClient from "../../components/FaqsClient";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQs) | BlackZero Technologies",
  description:
    "Find answers to common questions about BlackZero Technologies ERP, CRM, AI Auditor, ClearSight Diagnostics, AI Content Detector, custom software development, security, and pricing.",
  keywords: [
    "BlackZero Technologies FAQs",
    "Enterprise ERP questions",
    "Custom CRM FAQ",
    "AI Auditor compliance FAQ",
    "ClearSight optical diagnostics FAQ",
    "Custom software development pricing",
  ],
  openGraph: {
    title: "Frequently Asked Questions | BlackZero Technologies",
    description:
      "Clear answers on deployment models, pricing, data security, ERP/CRM modules, and custom software ownership.",
    url: "https://www.blackzero.org/faqs",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/faqs",
  },
};

export interface FaqItem {
  id: string;
  category:
    | "General & Pricing"
    | "ERP"
    | "CRM"
    | "AI Auditor"
    | "ClearSight"
    | "AI Content Detector"
    | "Security & Deployment";
  question: string;
  answer: string;
  relatedLink?: {
    label: string;
    href: string;
  };
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-01",
    category: "General & Pricing",
    question: "What is BlackZero Technologies?",
    answer:
      "BlackZero Technologies is a full-service software, AI, and digital engineering company based in Lahore, Pakistan. We are a team of engineers, creators, and strategists dedicated to helping businesses grow by building enterprise SaaS platforms, custom IT systems, and effective digital solutions.",
    relatedLink: {
      label: "Learn more about BlackZero",
      href: "/about",
    },
  },
  {
    id: "faq-02",
    category: "General & Pricing",
    question: "When did BlackZero Technologies form?",
    answer:
      "BlackZero Technologies was founded in Lahore with a mission to unify enterprise software engineering, applied artificial intelligence, and digital growth under one roof for global businesses.",
    relatedLink: {
      label: "Read our story",
      href: "/about",
    },
  },
  {
    id: "faq-03",
    category: "General & Pricing",
    question: "Who is the owner of BlackZero Technologies?",
    answer:
      "BlackZero Technologies is led by Chief Executive Officer Mian Hashim Haroon alongside Chief Technology Officer Ayyan Shiraz and a multidisciplinary team of software architects, AI engineers, and product designers.",
    relatedLink: {
      label: "Meet our leadership",
      href: "/about",
    },
  },
  {
    id: "faq-04",
    category: "General & Pricing",
    question: "Why should I choose BlackZero Technologies?",
    answer:
      "We combine production-ready SaaS products with senior bespoke engineering, transparent pricing, direct access to our technical leads, and 100% intellectual property ownership on custom software builds.",
    relatedLink: {
      label: "Explore our services",
      href: "/services",
    },
  },
  {
    id: "faq-05",
    category: "General & Pricing",
    question: "What are your services?",
    answer:
      "Alongside our five flagship platforms—CRM, ERP, AI Auditor, ClearSight Diagnostics, and AI Content Detector—we deliver Custom ERP and CRM Development, Full-Stack Web Applications, AI Agents and Workflow Automation, and Technical and AI SEO services.",
    relatedLink: {
      label: "View all services",
      href: "/services",
    },
  },
  {
    id: "faq-06",
    category: "General & Pricing",
    question: "What products and services does BlackZero Technologies offer?",
    answer:
      "BlackZero Technologies builds five core software platforms—CRM, ERP, AI Auditor, ClearSight Diagnostics, and AI Content Detector—alongside bespoke custom software, AI automation pipelines, and enterprise web engineering services.",
    relatedLink: {
      label: "Explore all services",
      href: "/services",
    },
  },
  {
    id: "faq-07",
    category: "General & Pricing",
    question: "How can I get a quotation for my business?",
    answer:
      "You can request a customized project quotation by submitting your scope through our contact page or scheduling a 1-on-1 consultation with our solutions architects, who will provide a detailed milestone and cost breakdown.",
    relatedLink: {
      label: "Request a quotation",
      href: "/contact",
    },
  },
  {
    id: "faq-08",
    category: "General & Pricing",
    question: "What are the costs?",
    answer:
      "Our established multi-module SaaS platforms are available on predictable monthly or annual subscription tiers, while custom software, website, and AI automation projects are quoted on transparent one-time milestone pricing tailored to your requirements.",
    relatedLink: {
      label: "View pricing plans",
      href: "/pricing",
    },
  },
  {
    id: "faq-09",
    category: "General & Pricing",
    question: "How does pricing work for SaaS products versus custom software?",
    answer:
      "Our established multi-module SaaS products are offered on predictable subscription plans with zero hidden per-seat penalties, while custom ERP, CRM, and AI software builds are delivered under transparent one-time project pricing with full source code ownership.",
    relatedLink: {
      label: "View pricing plans",
      href: "/pricing",
    },
  },
  {
    id: "faq-10",
    category: "General & Pricing",
    question: "How to contact BlackZero Technologies?",
    answer:
      "You can reach BlackZero Technologies directly via email at info@blackzero.org, submit an inquiry on our Contact page, or schedule a live demo call with our engineering and sales team.",
    relatedLink: {
      label: "Go to Contact page",
      href: "/contact",
    },
  },
  {
    id: "faq-11",
    category: "General & Pricing",
    question: "How do I contact the BlackZero Technologies team?",
    answer:
      "To speak directly with our project managers or solutions architects, send your project details to info@blackzero.org or book a dedicated meeting slot through our demo scheduling portal.",
    relatedLink: {
      label: "Schedule a demo",
      href: "/try-free",
    },
  },
  {
    id: "faq-12",
    category: "General & Pricing",
    question: "In which countries do you operate?",
    answer:
      "We serve clients globally across the United States, the United Kingdom, the Middle East (including the UAE and Saudi Arabia), and Pakistan. Our engineering leads overlap US Eastern, Central, and Pacific business hours, and you keep 100% of the IP under a US-enforceable NDA.",
    relatedLink: {
      label: "Connect with our global team",
      href: "/contact",
    },
  },
  {
    id: "faq-13",
    category: "General & Pricing",
    question: "Can we schedule a live walkthrough before committing?",
    answer:
      "Yes. You can book a tailored 1-on-1 product demonstration where our solutions architects walk through live workflows, sample datasets, and integration options mapped to your industry.",
    relatedLink: {
      label: "Schedule a demo",
      href: "/try-free",
    },
  },
  {
    id: "faq-14",
    category: "ERP",
    question: "Which operational modules are included in BlackZero ERP?",
    answer:
      "BlackZero ERP unifies Demand Planning, Inventory and Goods Receipt Notes (GRN), multi-stage Bill of Materials (BOM) Production, Chart of Accounts and General Ledgers, and HR, Payroll, and Gate Pass workflows in one synchronized database.",
    relatedLink: {
      label: "Explore BlackZero ERP",
      href: "/erp",
    },
  },
  {
    id: "faq-15",
    category: "ERP",
    question: "Does BlackZero ERP support multi-warehouse inventory tracking?",
    answer:
      "Yes. Stock transfers, barcode scans, reorder thresholds, and batch valuations update in real time across multiple warehouses and production floors while posting journal entries automatically to your Chart of Accounts.",
    relatedLink: {
      label: "See ERP inventory modules",
      href: "/erp#inventory",
    },
  },
  {
    id: "faq-16",
    category: "CRM",
    question: "Which channels connect to the BlackZero CRM Omnichannel Inbox?",
    answer:
      "The unified inbox consolidates WhatsApp Business, corporate email, Instagram Direct, Facebook Messenger, and web inquiry forms into a single chronological deal thread so sales reps never switch tabs.",
    relatedLink: {
      label: "Explore BlackZero CRM",
      href: "/crm",
    },
  },
  {
    id: "faq-17",
    category: "CRM",
    question: "Can BlackZero CRM automate follow-ups and lead routing?",
    answer:
      "Yes. Incoming inquiries are automatically scored, assigned to the right account executive based on territory or capacity, and enrolled in automated follow-up sequences with SLA escalation alerts.",
    relatedLink: {
      label: "View CRM automation",
      href: "/crm#automation",
    },
  },
  {
    id: "faq-18",
    category: "AI Auditor",
    question: "How does AI Auditor detect financial anomalies and compliance risks?",
    answer:
      "AI Auditor continuously cross-matches purchase orders, goods receipts, and vendor invoices in real time, flagging duplicate payouts, tax rate discrepancies, and policy violations before funds leave your accounts.",
    relatedLink: {
      label: "Explore AI Auditor",
      href: "/ai-auditor",
    },
  },
  {
    id: "faq-19",
    category: "AI Auditor",
    question: "Can we export audit trails for external financial reviews?",
    answer:
      "Yes. Every transaction check, risk score, and reviewer approval is recorded in an immutable, timestamped audit log that can be exported instantly for internal governance or external regulatory audits.",
    relatedLink: {
      label: "See audit trail capabilities",
      href: "/ai-auditor#audit-trail",
    },
  },
  {
    id: "faq-20",
    category: "ClearSight",
    question: "Does ClearSight Diagnostics require specialized optical hardware?",
    answer:
      "No. ClearSight runs directly in standard desktop and tablet browsers using a 0.2 mm physical display calibration engine, enabling calibrated visual acuity and contrast sensitivity screening in 90 seconds.",
    relatedLink: {
      label: "Explore ClearSight",
      href: "/clearsight",
    },
  },
  {
    id: "faq-21",
    category: "ClearSight",
    question: "Can eye clinics manage multiple branches from one ClearSight account?",
    answer:
      "Yes. The Multi-Clinic Clinical Dashboard centralizes patient intake history, calibrated acuity reports, and practitioner analytics across all clinic locations under role-based access controls.",
    relatedLink: {
      label: "View clinical dashboard",
      href: "/clearsight#dashboard",
    },
  },
  {
    id: "faq-22",
    category: "AI Content Detector",
    question: "How does the AI Content Detector verify text authenticity?",
    answer:
      "Our detection engine analyzes structural syntax patterns, token predictability, and linguistic burstiness across long-form articles and documents to deliver a granular probability breakdown between human and AI authorship.",
    relatedLink: {
      label: "Explore AI Content Detector",
      href: "/ai-content-detector",
    },
  },
  {
    id: "faq-23",
    category: "AI Content Detector",
    question: "Are submitted documents stored or shared after scanning?",
    answer:
      "No. Texts and batch documents are processed in isolated memory pipelines with zero retention in public repositories, ensuring your unpublished research and proprietary drafts remain completely private.",
    relatedLink: {
      label: "Learn about batch scanning",
      href: "/ai-content-detector#batch-scan",
    },
  },
  {
    id: "faq-24",
    category: "Security & Deployment",
    question: "How is enterprise data protected across BlackZero platforms?",
    answer:
      "All platforms enforce end-to-end TLS encryption in transit, AES-256 encryption at rest, strict multi-tenant database isolation, role-based access control (RBAC), and comprehensive audit logging.",
    relatedLink: {
      label: "Read our Privacy Policy",
      href: "/privacy-policy",
    },
  },
  {
    id: "faq-25",
    category: "Security & Deployment",
    question: "Can BlackZero integrate with our existing accounting or payment tools?",
    answer:
      "Yes. Our REST and webhook APIs connect smoothly with existing accounting software, payment gateways, barcode hardware, and legacy databases using phased, zero-downtime migration workflows.",
    relatedLink: {
      label: "Contact our engineering team",
      href: "/contact",
    },
  },
];

export default function FaqsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FaqsClient initialFaqs={FAQ_ITEMS} />
    </>
  );
}