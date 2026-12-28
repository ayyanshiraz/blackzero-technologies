import type { Metadata } from "next";
import WebPortalsClient from "../../../components/WebPortalsClient";

export const metadata: Metadata = {
  title:
    "Advanced Website and Portal Systems | BlackZero Technologies - Web, 3D UI/UX, Apps & E-Commerce",
  description:
    "Custom Websites and Advanced Portals, UI/UX and 3D Interactive Platforms, App Development, and WordPress / Shopify solutions built for speed, scalability, and conversion.",
  keywords: [
    "Custom Websites and Advanced Portals",
    "UI/UX and 3D Interactive Platforms",
    "App Development",
    "WordPress Development",
    "Shopify Development",
    "Next.js Web Applications",
    "B2B Client Portals",
    "BlackZero Technologies",
  ],
  openGraph: {
    title: "Advanced Website and Portal Systems | BlackZero Technologies",
    description:
      "Architect sub-second web applications, interactive 3D platforms, mobile apps, and WordPress / Shopify storefronts.",
    url: "https://www.blackzero.org/services/web-portals",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/services/web-portals",
  },
};

export interface WebPortalServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  capabilities: string[];
  imageSrc: string;
  imageAlt: string;
}

const WEB_PORTAL_SERVICES: WebPortalServiceItem[] = [
  {
    id: "custom-websites-and-advanced-portals",
    index: "01",
    title: "Custom Websites and Advanced Portals",
    description:
      "Sub-second, conversion-focused web applications and secure multi-tenant B2B client portals engineered with Next.js, React, and TypeScript. Built for Core Web Vitals performance, role-based access, and seamless API integrations.",
    capabilities: [
      "Next.js & React",
      "B2B Client Portals",
      "Role-Based Access",
      "API Extensibility",
    ],
    imageSrc: "/services/web-portals/custom-websites-portals.webp",
    imageAlt: "Custom Websites and Advanced Portals built with Next.js",
  },
  {
    id: "ui-ux-and-3d-interactive-platforms",
    index: "02",
    title: "UI/UX and 3D Interactive Platforms",
    description:
      "Research-backed interface design paired with fluid motion and real-time 3D web experiences using WebGL, Three.js, and modern prototyping workflows—turning complex SaaS and product stories into intuitive digital journeys.",
    capabilities: [
      "Design Systems",
      "3D WebGL / Three.js",
      "Interactive Prototypes",
      "Conversion UX",
    ],
    imageSrc: "/services/web-portals/ui-ux-3d-platforms.webp",
    imageAlt: "UI/UX design system and 3D interactive web platform",
  },
  {
    id: "app-development",
    index: "03",
    title: "App Development",
    description:
      "Cross-platform and native mobile applications engineered for reliability, offline resilience, push notifications, and real-time backend synchronization across iOS and Android devices.",
    capabilities: [
      "iOS & Android",
      "Cross-Platform Apps",
      "Real-Time Sync",
      "App Store Deployment",
    ],
    imageSrc: "/services/web-portals/app-development.webp",
    imageAlt: "Cross-platform mobile app development interface",
  },
  {
    id: "wordpress-shopify",
    index: "04",
    title: "WordPress / Shopify",
    description:
      "Custom themes, high-converting storefronts, checkout optimizations, and plugin/app integrations for WordPress and Shopify—built for easy team management, fast load times, and scalable e-commerce growth.",
    capabilities: [
      "Custom Shopify Themes",
      "WordPress Builds",
      "Checkout Optimization",
      "Plugin & App Integrations",
    ],
    imageSrc: "/services/web-portals/wordpress-shopify.webp",
    imageAlt: "WordPress and Shopify custom storefront development",
  },
];

export default function WebPortalsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Advanced Website and Portal Systems",
    serviceType: "Web Development, UI/UX, App Development & E-Commerce",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
      logo: "https://www.blackzero.org/logo.png",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Web & Portal Services",
      itemListElement: WEB_PORTAL_SERVICES.map((item) => ({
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
      <WebPortalsClient services={WEB_PORTAL_SERVICES} />
    </>
  );
}