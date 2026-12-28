import type { Metadata } from "next";
import ServicesClient from "../../components/ServicesClient";

export const metadata: Metadata = {
  title:
    "Services | BlackZero Technologies - Enterprise AI, Data, Web, SEO & Marketing",
  description:
    "A complete suite of creative and technical services to build, launch, and grow your brand: AI and Software Hub, Data Analytics, Advanced Website and Portal Systems, Hybrid SEO, Marketing, and Creative Design Studio.",
  keywords: [
    "BlackZero Technologies Services",
    "AI and Software Hub",
    "Data Analytics",
    "Advanced Website and Portal Systems",
    "Hybrid SEO Services",
    "B2B Digital Marketing",
    "Creative Design Studio",
  ],
  openGraph: {
    title: "BlackZero Technologies | Enterprise Services",
    description:
      "A complete suite of creative and technical services to build, launch, and grow your brand.",
    url: "https://www.blackzero.org/services",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/services",
  },
};

export type ServiceId =
  | "ai-software-hub"
  | "data-analytics"
  | "web-portals"
  | "hybrid-seo"
  | "marketing"
  | "creative-design-studio";

export interface ServiceItem {
  id: ServiceId;
  index: string;
  code: string;
  title: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  theme: "dark" | "light";
  capabilities: string[];
}

const SERVICES: ServiceItem[] = [
  {
    id: "ai-software-hub",
    index: "01",
    code: "SVC // AI-ENG",
    title: "AI and Software Hub",
    description:
      "Deploy private LLM pipelines, Retrieval-Augmented Generation (RAG) workflows, and bespoke enterprise software built in Python, FastAPI, and Node.js. We engineer secure, high-concurrency digital systems tailored to your operational logic with full IP ownership.",
    href: "/services/ai-software-hub",
    imageSrc: "/services/ai-software-hub.webp",
    imageAlt: "AI and Software Hub engineering interface",
    theme: "dark",
    capabilities: [
      "Custom Software Development",
      "Artificial Intelligence Solutions",
      "ERP Integration",
      "Module Integration",
      "Intelligent System Architecture",
      "Explainable AI (XAI)",
      "Machine Learning Models",
      "AI Knowledge Engines",
    ],
  },
  {
    id: "data-analytics",
    index: "02",
    code: "SVC // DATA-BI",
    title: "Data Analytics",
    description:
      "Transform fragmented operational databases into real-time executive decision engines. We build automated Python and SQL ETL pipelines, cloud data warehouses, and interactive BI dashboards that uncover revenue trends and eliminate reporting bottlenecks.",
    href: "/services/data-analytics",
    imageSrc: "/services/data-analytics.webp",
    imageAlt: "Data Analytics and executive BI dashboards",
    theme: "light",
    capabilities: [
      "Dashboard Building",
      "Automations",
      "Excel / Sheetbots",
      "Big Data Handling",
      "SDLC",
      "Database Systems",
      "Python Programming",
      "Research Analysis",
      "Econometrics",
      "Advanced Data Analysis",
      "Business Decision Making",
      "Business Consultancy",
    ],
  },
  {
    id: "web-portals",
    index: "03",
    code: "SVC // WEB-SYS",
    title: "Advanced Website and Portal Systems",
    description:
      "Architect sub-second, conversion-focused web applications, interactive 3D digital experiences, and secure B2B client portals using Next.js, React, and TypeScript. Built for Core Web Vitals performance, multi-tenant scalability, and API extensibility.",
    href: "/services/web-portals",
    imageSrc: "/services/web-portals.webp",
    imageAlt: "Advanced Website and Portal Systems built with Next.js and React",
    theme: "dark",
    capabilities: [
      "Custom Websites & Portals",
      "UI/UX & 3D Platforms",
      "App Development",
      "WordPress / Shopify",
    ],
  },
  {
    id: "hybrid-seo",
    index: "04",
    code: "SVC // SEO-GEO",
    title: "Hybrid SEO Services (Traditional + AI)",
    description:
      "Capture high-intent US commercial buyers across Google Search, AI Overviews, ChatGPT Search, and Perplexity. We combine deep technical SEO audits, JSON-LD entity schema, and authoritative B2B content to drive compounding organic pipeline.",
    href: "/services/hybrid-seo",
    imageSrc: "/services/hybrid-seo.webp",
    imageAlt: "Hybrid Traditional and AI SEO growth strategy",
    theme: "dark",
    capabilities: [
      "Search Engine Optimization",
      "Traditional + AI SEO",
      "Smart SEO + AI",
      "Data-Driven SEO",
      "Smarter Rankings",
    ],
  },
  {
    id: "marketing",
    index: "05",
    code: "SVC // GROWTH",
    title: "Marketing",
    description:
      "Execute data-driven paid acquisition and full-funnel demand generation across Google Search, LinkedIn B2B, and Meta. We align creative testing, server-side GA4 attribution, and landing page CRO to lower customer acquisition costs and scale qualified leads.",
    href: "/services/marketing",
    imageSrc: "/services/marketing.webp",
    imageAlt: "Full-funnel B2B digital marketing and demand generation",
    theme: "light",
    capabilities: [
      "Digital Marketing",
      "Design and Branding",
      "PR Campaigns",
      "Traditional Marketing",
      "Data-Driven Ads",
    ],
  },
  {
    id: "creative-design-studio",
    index: "06",
    code: "SVC // DESIGN",
    title: "Creative Design Studio",
    description:
      "Distill complex enterprise software and SaaS products into high-converting visual assets. Our studio produces photorealistic 3D renders, motion graphics, B2B product explainers, and scroll-stopping social video campaigns.",
    href: "/services/creative-design-studio",
    imageSrc: "/services/creative-design-studio.webp",
    imageAlt: "Creative Design Studio 3D renders and visual production",
    theme: "dark",
    capabilities: [
      "2D Animation",
      "3D Animation",
      "Scroll Stoppers",
      "Explanatory Videos",
      "Animes",
      "Metaverse Characters",
      "Photography & Videography",
    ],
  },
];

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Enterprise Technology & Digital Services",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
      logo: "https://www.blackzero.org/logo.png",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "BlackZero Services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          url: `https://www.blackzero.org${service.href}`,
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
      <ServicesClient services={SERVICES} />
    </>
  );
}