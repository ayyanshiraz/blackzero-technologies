import type { Metadata } from "next";
import DigitalMarketingClient from "../../../../components/DigitalMarketingClient";

export const metadata: Metadata = {
  title:
    "Digital Marketing | BlackZero Technologies - Social Media, Google Ads & Content Strategy",
  description:
    "Full-funnel Digital Marketing services including Social Media Marketing, Social Media Handling, Google Ads, Content Calendar, Pinterest Marketing, TikTok Marketing, and LinkedIn Marketing.",
  keywords: [
    "Digital Marketing",
    "Social Media Marketing",
    "Social Media Handling",
    "Google Ads",
    "Content Calendar",
    "Pinterest Marketing",
    "TikTok Marketing",
    "LinkedIn Marketing",
    "BlackZero Technologies",
  ],
  openGraph: {
    title: "Digital Marketing | BlackZero Technologies",
    description:
      "Social Media Marketing, Social Media Handling, Google Ads, Content Calendar, Pinterest Marketing, TikTok Marketing, and LinkedIn Marketing.",
    url: "https://www.blackzero.org/services/marketing/digital-marketing",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/services/marketing/digital-marketing",
  },
};

export interface DigitalMarketingServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  capabilities: string[];
  imageSrc: string;
  imageAlt: string;
}

const DIGITAL_MARKETING_SERVICES: DigitalMarketingServiceItem[] = [
  {
    id: "social-media-marketing",
    index: "01",
    title: "Social Media Marketing",
    description:
      "Targeted paid and organic campaigns built to grow reach, engagement, and conversions across major social platforms with measurable ROI.",
    capabilities: [
      "Paid Social Campaigns",
      "Audience Targeting",
      "Creative Testing",
      "Conversion Tracking",
    ],
    imageSrc: "/services/digital-marketing/social-media-marketing.webp",
    imageAlt: "Social Media Marketing campaigns and analytics",
  },
  {
    id: "social-media-handling",
    index: "02",
    title: "Social Media Handling",
    description:
      "End-to-end daily account management, community engagement, posting schedules, and performance monitoring to keep your brand active and responsive.",
    capabilities: [
      "Daily Management",
      "Community Engagement",
      "Posting Schedules",
      "Performance Reports",
    ],
    imageSrc: "/services/digital-marketing/social-media-handling.webp",
    imageAlt: "Social Media Handling and daily account management",
  },
  {
    id: "google-ads",
    index: "03",
    title: "Google Ads",
    description:
      "High-intent Search, Display, and Shopping campaigns optimized for lower acquisition costs, stronger Quality Scores, and qualified sales pipeline.",
    capabilities: [
      "Search Campaigns",
      "Display & Shopping",
      "Bid Optimization",
      "GA4 Attribution",
    ],
    imageSrc: "/services/digital-marketing/google-ads.webp",
    imageAlt: "Google Ads campaign management and search performance",
  },
  {
    id: "content-calendar",
    index: "04",
    title: "Content Calendar",
    description:
      "Structured monthly publishing roadmaps aligning seasonal campaigns, educational posts, product launches, and promotional hooks across every channel.",
    capabilities: [
      "Monthly Roadmaps",
      "Campaign Alignment",
      "Multi-Channel Scheduling",
      "Copy & Hook Planning",
    ],
    imageSrc: "/services/digital-marketing/content-calendar.webp",
    imageAlt: "Structured monthly content calendar planning",
  },
  {
    id: "pinterest-marketing",
    index: "05",
    title: "Pinterest Marketing",
    description:
      "Visual discovery strategies, SEO-optimized pins, and catalog campaigns driving steady referral traffic, saves, and e-commerce sales.",
    capabilities: [
      "SEO-Optimized Pins",
      "Board Architecture",
      "Catalog Ads",
      "Referral Growth",
    ],
    imageSrc: "/services/digital-marketing/pinterest-marketing.webp",
    imageAlt: "Pinterest Marketing visual discovery strategy",
  },
  {
    id: "tiktok-marketing",
    index: "06",
    title: "TikTok Marketing",
    description:
      "Short-form vertical video strategy, trend-aligned creative testing, and Spark Ads built for high retention and rapid audience growth.",
    capabilities: [
      "Short-Form Video",
      "Spark Ads",
      "Trend Strategy",
      "Retention Hooks",
    ],
    imageSrc: "/services/digital-marketing/tiktok-marketing.webp",
    imageAlt: "TikTok Marketing short-form video strategy",
  },
  {
    id: "linkedin-marketing",
    index: "07",
    title: "LinkedIn Marketing",
    description:
      "B2B thought leadership, executive positioning, and precision-targeted Sponsored Content built to reach decision-makers and generate enterprise leads.",
    capabilities: [
      "B2B Lead Generation",
      "Executive Positioning",
      "Sponsored Content",
      "Account-Based Targeting",
    ],
    imageSrc: "/services/digital-marketing/linkedin-marketing.webp",
    imageAlt: "LinkedIn Marketing B2B strategy and sponsored content",
  },
];

export default function DigitalMarketingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Digital Marketing Services",
    serviceType: "Digital Marketing & Multi-Channel Growth",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
      logo: "https://www.blackzero.org/logo.png",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital Marketing Services",
      itemListElement: DIGITAL_MARKETING_SERVICES.map((item) => ({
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
      <DigitalMarketingClient services={DIGITAL_MARKETING_SERVICES} />
    </>
  );
}