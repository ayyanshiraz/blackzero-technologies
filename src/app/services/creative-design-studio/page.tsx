import type { Metadata } from "next";
import CreativeDesignStudioClient from "../../../components/CreativeDesignStudioClient";

export const metadata: Metadata = {
  title:
    "Creative Design Studio | BlackZero Technologies - 2D/3D Animation, Motion Graphics & Visual Production",
  description:
    "Bringing Ideas to Life in 2D and 3D, Creative Designs and Stunning Animations, From Graphics to Motion We Create It All, Visual Stories, Perfectly Animated, 2D Animation, 3D Animation, Scroll Stoppers, Explanatory Videos, Animes, Metaverse Characters, and Photography and Videography.",
  keywords: [
    "Creative Design Studio",
    "2D Animation",
    "3D Animation",
    "Scroll Stoppers",
    "Explanatory Videos",
    "Animes",
    "Metaverse Characters",
    "Photography and Videography",
    "Motion Graphics",
    "BlackZero Technologies",
  ],
  openGraph: {
    title: "Creative Design Studio | BlackZero Technologies",
    description:
      "Bringing ideas to life in 2D and 3D with creative designs, stunning animations, explanatory videos, scroll stoppers, and visual storytelling.",
    url: "https://www.blackzero.org/services/creative-design-studio",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/services/creative-design-studio",
  },
};

export interface CreativeDesignServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  capabilities: string[];
  imageSrc: string;
  imageAlt: string;
}

const CREATIVE_DESIGN_SERVICES: CreativeDesignServiceItem[] = [
  {
    id: "bringing-ideas-to-life-2d-3d",
    index: "01",
    title: "Bringing Ideas to Life in 2D and 3D",
    description:
      "We turn rough concepts, scripts, and brand briefs into vivid 2D and 3D visual experiences designed to capture attention and communicate your message clearly across digital channels.",
    capabilities: [
      "Concept Development",
      "2D & 3D Pipelines",
      "Storyboarding",
      "Brand Storytelling",
    ],
    imageSrc: "/services/creative-design-studio/ideas-2d-3d.webp",
    imageAlt: "Bringing ideas to life in 2D and 3D visual production",
  },
  {
    id: "creative-designs-stunning-animations",
    index: "02",
    title: "Creative Designs and Stunning Animations",
    description:
      "High-craft visual design paired with fluid animation that elevates product launches, landing pages, and digital campaigns with memorable polish and cohesive brand aesthetics.",
    capabilities: [
      "Visual Direction",
      "Smooth Motion",
      "Campaign Assets",
      "Brand Consistency",
    ],
    imageSrc: "/services/creative-design-studio/creative-designs-animations.webp",
    imageAlt: "Creative designs and stunning animations showcase",
  },
  {
    id: "graphics-to-motion",
    index: "03",
    title: "From Graphics to Motion We Create It All",
    description:
      "End-to-end production spanning static brand graphics, illustrated assets, kinetic typography, and full motion-design packages built for web, social media, and presentations.",
    capabilities: [
      "Static Graphics",
      "Kinetic Typography",
      "Motion Systems",
      "Multi-Format Delivery",
    ],
    imageSrc: "/services/creative-design-studio/graphics-to-motion.webp",
    imageAlt: "From static graphics to motion design production",
  },
  {
    id: "visual-stories-perfectly-animated",
    index: "04",
    title: "Visual Stories, Perfectly Animated",
    description:
      "Narrative-driven visual storytelling crafted with crisp pacing, expressive transitions, and sound-synced choreography that keeps viewers engaged from the first frame to the call to action.",
    capabilities: [
      "Narrative Pacing",
      "Sound Sync",
      "Seamless Transitions",
      "Audience Engagement",
    ],
    imageSrc: "/services/creative-design-studio/visual-stories.webp",
    imageAlt: "Visual stories animated with crisp pacing",
  },
  {
    id: "2d-animation",
    index: "05",
    title: "2D Animation",
    description:
      "Custom vector and frame-by-frame 2D animations tailored for brand stories, UI/product demos, educational series, and social media reels with clean, expressive visual style.",
    capabilities: [
      "Vector Animation",
      "Character Rigging",
      "Frame-by-Frame",
      "Social Formats",
    ],
    imageSrc: "/services/creative-design-studio/2d-animation.webp",
    imageAlt: "Custom 2D animation production",
  },
  {
    id: "3d-animation",
    index: "06",
    title: "3D Animation",
    description:
      "Photorealistic and stylized 3D modeling, texturing, lighting, and animated product renders built to showcase hardware, software interfaces, and futuristic environments.",
    capabilities: [
      "3D Modeling",
      "Product Renders",
      "Lighting & Shading",
      "Camera Choreography",
    ],
    imageSrc: "/services/creative-design-studio/3d-animation.webp",
    imageAlt: "3D animation and photorealistic product render",
  },
  {
    id: "scroll-stoppers",
    index: "07",
    title: "Scroll Stoppers",
    description:
      "High-impact short-form visual hooks engineered specifically to interrupt the feed, boost thumb-stop rates, and drive immediate clicks across LinkedIn, Instagram, TikTok, and paid ads.",
    capabilities: [
      "Feed-Stopping Hooks",
      "Ad Creatives",
      "High Retention",
      "Multi-Aspect Ratios",
    ],
    imageSrc: "/services/creative-design-studio/scroll-stoppers.webp",
    imageAlt: "High-impact scroll stopper ad creative",
  },
  {
    id: "explanatory-videos",
    index: "08",
    title: "Explanatory Videos",
    description:
      "Clear, conversion-focused B2B SaaS and product explainer videos that distill complex technical workflows into concise, easy-to-follow visual narratives.",
    capabilities: [
      "Scriptwriting",
      "Voiceover Integration",
      "SaaS Product Demos",
      "Workflow Visualization",
    ],
    imageSrc: "/services/creative-design-studio/explanatory-videos.webp",
    imageAlt: "B2B product explanatory video production",
  },
  {
    id: "animes",
    index: "09",
    title: "Animes",
    description:
      "Dynamic anime-inspired character art, dramatic scene composition, and stylized animated sequences built for standout brand storytelling, music visuals, and entertainment projects.",
    capabilities: [
      "Character Design",
      "Dynamic Action Frames",
      "Stylized Environments",
      "Story Sequences",
    ],
    imageSrc: "/services/creative-design-studio/animes.webp",
    imageAlt: "Anime-inspired character art and animated sequence",
  },
  {
    id: "metaverse-characters",
    index: "10",
    title: "Metaverse Characters",
    description:
      "Custom 3D avatars, rigged digital personas, and virtual-world-ready character assets designed for interactive experiences, AR/VR environments, and next-gen brand identities.",
    capabilities: [
      "3D Avatars",
      "Rigged Personas",
      "AR/VR Ready",
      "Custom Styling",
    ],
    imageSrc: "/services/creative-design-studio/metaverse-characters.webp",
    imageAlt: "Custom 3D metaverse character design",
  },
  {
    id: "photography-and-videography",
    index: "11",
    title: "Photography and Videography",
    description:
      "Professional commercial shoots, product photography, corporate video production, and post-production color grading that deliver crisp, authentic visual assets for web and campaigns.",
    capabilities: [
      "Product Photography",
      "Commercial Video",
      "Lighting & Framing",
      "Color Grading",
    ],
    imageSrc: "/services/creative-design-studio/photography-videography.webp",
    imageAlt: "Commercial photography and videography production",
  },
];

export default function CreativeDesignStudioPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Creative Design Studio",
    serviceType: "Creative Design, 2D/3D Animation & Visual Storytelling",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
      logo: "https://www.blackzero.org/logo.png",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Creative Design Studio Services",
      itemListElement: CREATIVE_DESIGN_SERVICES.map((item) => ({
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
      <CreativeDesignStudioClient services={CREATIVE_DESIGN_SERVICES} />
    </>
  );
}