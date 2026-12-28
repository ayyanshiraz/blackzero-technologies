import type { Metadata } from "next";
import MarketingClient from "../../../components/MarketingClient";

export const metadata: Metadata = {
  title:
    "Marketing | BlackZero Technologies - Digital Marketing, Branding, PR & Data-Driven Ads",
  description:
    "Full-funnel Marketing services: Digital Marketing (Social Media Marketing, Social Media Handling, Google Ads, Content Calendar, Pinterest Marketing, TikTok Marketing, LinkedIn Marketing), Design and Branding, PR Campaigns, Traditional Marketing, and Data-Driven Ads.",
  keywords: [
    "Digital Marketing",
    "Social Media Marketing",
    "Social Media Handling",
    "Google Ads",
    "Content Calendar",
    "Pinterest Marketing",
    "TikTok Marketing",
    "LinkedIn Marketing",
    "Design and Branding",
    "PR Campaigns",
    "Traditional Marketing",
    "Data-Driven Ads",
    "BlackZero Technologies",
  ],
  openGraph: {
    title: "Marketing | BlackZero Technologies",
    description:
      "Execute data-driven paid acquisition, full-funnel digital marketing, branding, PR campaigns, and traditional marketing.",
    url: "https://www.blackzero.org/services/marketing",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/services/marketing",
  },
};

export interface MarketingSubService {
  title: string;
  description: string;
}

export interface MarketingServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  capabilities: string[];
  imageSrc: string;
  imageAlt: string;
  subServices?: MarketingSubService[];
}

const MARKETING_SERVICES: MarketingServiceItem[] = [
  {
    id: "digital-marketing",
    index: "01",
    title: "Digital Marketing",
    description:
      "Full-funnel online growth strategies engineered to build brand authority, capture high-intent demand, and turn audiences into qualified leads across every major digital platform.",
    capabilities: [
      "Social Media Marketing",
      "Social Media Handling",
      "Google Ads",
      "Content Calendar",
      "Pinterest Marketing",
      "TikTok Marketing",
      "LinkedIn Marketing",
    ],
    imageSrc: "/services/marketing/digital-marketing.webp",
    imageAlt: "Digital Marketing campaigns and multi-channel growth",
    subServices: [
      {
        title: "Social Media Marketing",
        description:
          "Targeted paid and organic campaigns built to grow reach, engagement, and conversions across major social platforms.",
      },
      {
        title: "Social Media Handling",
        description:
          "End-to-end daily account management, community engagement, posting schedules, and performance monitoring.",
      },
      {
        title: "Google Ads",
        description:
          "High-intent Search, Display, and Shopping campaigns optimized for lower acquisition costs and qualified pipeline.",
      },
      {
        title: "Content Calendar",
        description:
          "Structured monthly publishing roadmaps aligning seasonal campaigns, educational posts, and promotional hooks.",
      },
      {
        title: "Pinterest Marketing",
        description:
          "Visual discovery strategies, SEO-optimized pins, and catalog campaigns driving steady referral traffic and sales.",
      },
      {
        title: "TikTok Marketing",
        description:
          "Short-form vertical video strategy, trend-aligned creative testing, and spark ads built for high retention.",
      },
      {
        title: "LinkedIn Marketing",
        description:
          "B2B thought leadership, executive positioning, and precision-targeted Sponsored Content for enterprise buyers.",
      },
    ],
  },
  {
    id: "design-and-branding",
    index: "02",
    title: "Design and Branding",
    description:
      "Cohesive visual identities, brand guidelines, logos, typography systems, and campaign collateral designed to make your business instantly recognizable across digital and print touchpoints.",
    capabilities: [
      "Brand Identity",
      "Logo Systems",
      "Visual Guidelines",
      "Campaign Collateral",
    ],
    imageSrc: "/services/marketing/design-and-branding.webp",
    imageAlt: "Design and Branding visual identity system",
  },
  {
    id: "pr-campaigns",
    index: "03",
    title: "PR Campaigns",
    description:
      "Strategic media outreach, press releases, founder positioning, and launch communications crafted to earn credible industry coverage and strengthen public trust.",
    capabilities: [
      "Media Outreach",
      "Press Releases",
      "Launch Communications",
      "Reputation Management",
    ],
    imageSrc: "/services/marketing/pr-campaigns.webp",
    imageAlt: "PR Campaigns and strategic media outreach",
  },
  {
    id: "traditional-marketing",
    index: "04",
    title: "Traditional Marketing",
    description:
      "High-impact offline brand presence spanning print media, billboards, event collateral, brochures, and direct-response campaigns integrated seamlessly with your digital funnel.",
    capabilities: [
      "Print & Outdoor",
      "Event Collateral",
      "Brochures & Flyers",
      "Offline Campaigns",
    ],
    imageSrc: "/services/marketing/traditional-marketing.webp",
    imageAlt: "Traditional Marketing print and outdoor campaigns",
  },
  {
    id: "data-driven-ads",
    index: "05",
    title: "Data-Driven Ads",
    description:
      "Performance advertising powered by server-side GA4 attribution, structured A/B creative testing, audience segmentation, and landing page CRO to maximize return on ad spend.",
    capabilities: [
      "GA4 Attribution",
      "A/B Creative Testing",
      "Audience Segmentation",
      "Landing Page CRO",
    ],
    imageSrc: "/services/marketing/data-driven-ads.webp",
    imageAlt: "Data-Driven Ads analytics and conversion optimization",
  },
];

export default function MarketingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Marketing Services",
    serviceType: "Digital Marketing, Branding, PR & Paid Acquisition",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
      logo: "https://www.blackzero.org/logo.png",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "BlackZero Marketing Services",
      itemListElement: MARKETING_SERVICES.map((item) => ({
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
      <MarketingClient services={MARKETING_SERVICES} />
    </>
  );
}