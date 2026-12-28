import type { Metadata } from "next";
import AiSoftwareHubClient from "../../../components/AiSoftwareHubClient";

export const metadata: Metadata = {
  title:
    "AI and Software Hub | BlackZero Technologies - Custom Software & Enterprise AI",
  description:
    "Custom Software Development, Artificial Intelligence Solutions, Enterprise System & ERP Integration, Individual Module Integration, Intelligent System Architecture, Explainable AI (XAI), Machine Learning Models, and AI Content & Automated Knowledge Engines.",
  keywords: [
    "AI and Software Hub",
    "Custom Software Development",
    "Artificial Intelligence Solutions",
    "Enterprise System & ERP Integration",
    "Individual Module Integration",
    "Intelligent System Architecture",
    "Explainable Artificial Intelligence",
    "XAI",
    "Machine Learning Models",
    "AI Content & Automated Knowledge Engines",
    "BlackZero Technologies",
  ],
  openGraph: {
    title: "AI and Software Hub | BlackZero Technologies",
    description:
      "Deploy private LLM pipelines, custom enterprise software, ERP integrations, XAI, and automated knowledge engines with full IP ownership.",
    url: "https://www.blackzero.org/services/ai-software-hub",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/services/ai-software-hub",
  },
};

export interface HubServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  capabilities: string[];
  theme: "dark" | "light";
  imageSrc: string;
  imageAlt: string;
}

const HUB_SERVICES: HubServiceItem[] = [
  {
    id: "custom-software-development",
    index: "01",
    title: "Custom Software Development",
    description:
      "End-to-end engineering of bespoke web, desktop, and backend systems built in Python, FastAPI, Node.js, and TypeScript. Designed around your exact operational workflows with full IP ownership and maintainable architecture.",
    capabilities: [
      "Full-Stack Applications",
      "Python & FastAPI",
      "Node.js APIs",
      "Full IP Ownership",
    ],
    theme: "dark",
    imageSrc: "/services/ai-software-hub/custom-software.webp",
    imageAlt: "Custom Software Development architecture and code interface",
  },
  {
    id: "artificial-intelligence-solutions",
    index: "02",
    title: "Artificial Intelligence Solutions",
    description:
      "Private LLM pipelines, Retrieval-Augmented Generation (RAG) systems, and domain-specific AI agents tailored to automate high-volume decision workflows while keeping enterprise data strictly within your controlled environment.",
    capabilities: [
      "Private LLMs",
      "RAG Pipelines",
      "AI Agents",
      "Workflow Automation",
    ],
    theme: "light",
    imageSrc: "/services/ai-software-hub/ai-solutions.webp",
    imageAlt: "Artificial Intelligence Solutions and private LLM pipeline",
  },
  {
    id: "enterprise-system-erp-integration",
    index: "03",
    title: "Enterprise System & ERP Integration",
    description:
      "Seamless bi-directional integration connecting legacy ERPs, accounting ledgers, CRMs, and warehouse platforms through resilient REST/GraphQL APIs, webhooks, and event-driven middleware.",
    capabilities: [
      "ERP Sync",
      "API Middleware",
      "Real-Time Webhooks",
      "Data Reconciliation",
    ],
    theme: "dark",
    imageSrc: "/services/ai-software-hub/erp-integration.webp",
    imageAlt: "Enterprise System and ERP Integration data flow",
  },
  {
    id: "individual-module-integration",
    index: "04",
    title: "Individual Module Integration",
    description:
      "Targeted plug-and-play modules for billing, inventory tracking, HR attendance, RBAC access control, or reporting—embedded directly into your existing stack without disrupting live production systems.",
    capabilities: [
      "Drop-In Modules",
      "Inventory & Billing",
      "RBAC & Auth",
      "Zero-Downtime Rollout",
    ],
    theme: "light",
    imageSrc: "/services/ai-software-hub/module-integration.webp",
    imageAlt: "Individual Module Integration into existing software stack",
  },
  {
    id: "intelligent-system-architecture",
    index: "05",
    title: "Intelligent System Architecture",
    description:
      "High-concurrency cloud and hybrid infrastructure blueprints designed for fault tolerance, observability, horizontal scaling, and sub-second response times across distributed enterprise teams.",
    capabilities: [
      "Cloud & Hybrid Blueprints",
      "Microservices",
      "High Availability",
      "Security & Observability",
    ],
    theme: "dark",
    imageSrc: "/services/ai-software-hub/system-architecture.webp",
    imageAlt: "Intelligent System Architecture cloud diagram",
  },
  {
    id: "explainable-ai",
    index: "06",
    title: "Explainable Artificial Intelligence (XAI)",
    description:
      "Transparent, auditable AI decision layers featuring feature-attribution scoring, confidence breakdowns, and traceable reasoning logs built for compliance-heavy finance, healthcare, and enterprise operations.",
    capabilities: [
      "Feature Attribution",
      "Audit Trail Logs",
      "Confidence Scoring",
      "Compliance Readiness",
    ],
    theme: "light",
    imageSrc: "/services/ai-software-hub/xai.webp",
    imageAlt: "Explainable Artificial Intelligence XAI transparency dashboard",
  },
  {
    id: "machine-learning-models",
    index: "07",
    title: "Machine Learning Models",
    description:
      "Custom supervised, unsupervised, and time-series models for demand forecasting, anomaly detection, churn prediction, and automated classification—trained, evaluated, and deployed with continuous drift monitoring.",
    capabilities: [
      "Demand Forecasting",
      "Anomaly Detection",
      "Predictive Analytics",
      "MLOps Monitoring",
    ],
    theme: "dark",
    imageSrc: "/services/ai-software-hub/ml-models.webp",
    imageAlt: "Machine Learning Models training and forecasting interface",
  },
  {
    id: "ai-content-knowledge-engines",
    index: "08",
    title: "AI Content & Automated Knowledge Engines",
    description:
      "Structured internal knowledge bases, semantic search indexes, and automated document ingestion pipelines that turn PDFs, SOPs, and enterprise wikis into instant, citation-backed answers.",
    capabilities: [
      "Semantic Search",
      "Document Ingestion",
      "Internal Knowledge Base",
      "Citation-Backed Answers",
    ],
    theme: "light",
    imageSrc: "/services/ai-software-hub/knowledge-engines.webp",
    imageAlt: "AI Content and Automated Knowledge Engines workspace",
  },
];

export default function AiSoftwareHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI and Software Hub",
    serviceType: "Custom Software Development & Enterprise AI Engineering",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
      logo: "https://www.blackzero.org/logo.png",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI and Software Hub Services",
      itemListElement: HUB_SERVICES.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description: item.description,
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AiSoftwareHubClient services={HUB_SERVICES} />
    </>
  );
}