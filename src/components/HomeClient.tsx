"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type {
  ProductLink,
  ProductShowcaseItem,
  IndustrySuite,
  PlatformPillar,
} from "../app/page";

interface HomeClientProps {
  products: ProductLink[];
  productShowcases: ProductShowcaseItem[];
  industrySuites: IndustrySuite[];
  industryListLeft: string[][];
  industryListRight: string[][];
  platformPillarsLeft: PlatformPillar[];
  platformPillarsRight: PlatformPillar[];
}

interface HomeServiceCard {
  id: string;
  title: string;
  href: string;
  tags: { label: string; href: string }[];
  graphic: "diamond" | "ring" | "grid" | "ribbon" | "orbit" | "prism";
}

const HOME_SERVICES: HomeServiceCard[] = [
  {
    id: "ai-software-hub",
    title: "AI and Software Hub",
    href: "/services/ai-software-hub",
    graphic: "diamond",
    tags: [
      { label: "Custom Software Development", href: "/services/ai-software-hub" },
      { label: "Artificial Intelligence Solutions", href: "/services/ai-software-hub" },
      { label: "ERP Integration", href: "/services/ai-software-hub" },
      { label: "Module Integration", href: "/services/ai-software-hub" },
      { label: "Intelligent System Architecture", href: "/services/ai-software-hub" },
      { label: "Explainable AI (XAI)", href: "/services/ai-software-hub" },
      { label: "Machine Learning Models", href: "/services/ai-software-hub" },
      { label: "AI Knowledge Engines", href: "/services/ai-software-hub" },
    ],
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    href: "/services/data-analytics",
    graphic: "ring",
    tags: [
      { label: "Dashboard Building", href: "/services/data-analytics" },
      { label: "Automations", href: "/services/data-analytics" },
      { label: "Excel / Sheetbots", href: "/services/data-analytics" },
      { label: "Big Data Handling", href: "/services/data-analytics" },
      { label: "SDLC", href: "/services/data-analytics" },
      { label: "Database Systems", href: "/services/data-analytics" },
      { label: "Python Programming", href: "/services/data-analytics" },
      { label: "Research Analysis", href: "/services/data-analytics" },
      { label: "Econometrics", href: "/services/data-analytics" },
      { label: "Advanced Data Analysis", href: "/services/data-analytics" },
      { label: "Business Decision Making", href: "/services/data-analytics" },
      { label: "Business Consultancy", href: "/services/data-analytics" },
    ],
  },
  {
    id: "web-portal-systems",
    title: "Advanced Website and Portal Systems",
    href: "/services/advanced-website-portal-systems",
    graphic: "grid",
    tags: [
      { label: "Custom Websites & Portals", href: "/services/advanced-website-portal-systems" },
      { label: "UI/UX & 3D Platforms", href: "/services/advanced-website-portal-systems" },
      { label: "App Development", href: "/services/advanced-website-portal-systems" },
      { label: "WordPress / Shopify", href: "/services/advanced-website-portal-systems" },
    ],
  },
  {
    id: "hybrid-seo",
    title: "Hybrid SEO Services (Traditional + AI)",
    href: "/services/hybrid-seo-services",
    graphic: "orbit",
    tags: [
      { label: "Search Engine Optimization", href: "/services/hybrid-seo-services" },
      { label: "Traditional + AI SEO", href: "/services/hybrid-seo-services" },
      { label: "Smart SEO + AI", href: "/services/hybrid-seo-services" },
      { label: "Data-Driven SEO", href: "/services/hybrid-seo-services" },
      { label: "Smarter Rankings", href: "/services/hybrid-seo-services" },
    ],
  },
  {
    id: "marketing",
    title: "Marketing",
    href: "/services/marketing",
    graphic: "ribbon",
    tags: [
      { label: "Digital Marketing", href: "/services/marketing" },
      { label: "Design and Branding", href: "/services/marketing" },
      { label: "PR Campaigns", href: "/services/marketing" },
      { label: "Traditional Marketing", href: "/services/marketing" },
      { label: "Data-Driven Ads", href: "/services/marketing" },
    ],
  },
  {
    id: "creative-design-studio",
    title: "Creative Design Studio",
    href: "/services/creative-design-studio",
    graphic: "prism",
    tags: [
      { label: "2D Animation", href: "/services/creative-design-studio" },
      { label: "3D Animation", href: "/services/creative-design-studio" },
      { label: "Scroll Stoppers", href: "/services/creative-design-studio" },
      { label: "Explanatory Videos", href: "/services/creative-design-studio" },
      { label: "Animes", href: "/services/creative-design-studio" },
      { label: "Metaverse Characters", href: "/services/creative-design-studio" },
      { label: "Photography & Videography", href: "/services/creative-design-studio" },
    ],
  },
];

function ServiceCardGraphic({ type }: { type: HomeServiceCard["graphic"] }) {
  if (type === "diamond") {
    return (
      <svg
        viewBox="0 0 180 180"
        className="h-40 w-40 overflow-visible sm:h-44 sm:w-44"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bzAiChipGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E7A16D" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#A75D20" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#2A1A10" stopOpacity="0.88" />
          </linearGradient>
        </defs>
        <g>
          <rect
            x="44"
            y="44"
            width="92"
            height="92"
            rx="22"
            fill="url(#bzAiChipGrad)"
            opacity="0.88"
          />
          <rect
            x="66"
            y="66"
            width="48"
            height="48"
            rx="10"
            fill="#F5F2ED"
            opacity="0.65"
          />
          <path
            d="M90 72 L95 85 L108 90 L95 95 L90 108 L85 95 L72 90 L85 85 Z"
            fill="#A75D20"
          />
          <path
            d="M68 22v22M90 22v22M112 22v22M68 136v22M90 136v22M112 136v22M22 68h22M22 90h22M22 112h22M136 68h22M136 90h22M136 112h22"
            stroke="#A75D20"
            strokeWidth="10"
            strokeLinecap="round"
            opacity="0.85"
          />
        </g>
      </svg>
    );
  }

  if (type === "ring") {
    return (
      <svg
        viewBox="0 0 180 180"
        className="h-40 w-40 overflow-visible sm:h-44 sm:w-44"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bzBarG1" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#E7A16D" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#E7A16D" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="bzBarG2" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#A75D20" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#A75D20" stopOpacity="0.96" />
          </linearGradient>
          <linearGradient id="bzBarG3" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#2A1A10" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#2A1A10" stopOpacity="0.96" />
          </linearGradient>
        </defs>
        <g>
          <rect x="28" y="96" width="32" height="58" rx="12" fill="url(#bzBarG1)" />
          <rect x="74" y="68" width="32" height="86" rx="12" fill="url(#bzBarG2)" />
          <rect x="120" y="38" width="32" height="116" rx="12" fill="url(#bzBarG3)" />
          <path
            d="M36 74 L84 44 L118 52 L150 24"
            stroke="#2A1A10"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.82"
          />
        </g>
      </svg>
    );
  }

  if (type === "grid") {
    return (
      <svg
        viewBox="0 0 180 180"
        className="h-40 w-40 overflow-visible sm:h-44 sm:w-44"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bzPortalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E7A16D" stopOpacity="0.95" />
            <stop offset="58%" stopColor="#A75D20" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#2A1A10" stopOpacity="0.86" />
          </linearGradient>
        </defs>
        <g>
          <rect x="22" y="34" width="136" height="112" rx="20" fill="url(#bzPortalGrad)" opacity="0.88" />
          <rect x="38" y="72" width="36" height="58" rx="8" fill="#F5F2ED" opacity="0.7" />
          <rect x="86" y="72" width="56" height="24" rx="8" fill="#F5F2ED" opacity="0.6" />
          <rect x="86" y="106" width="56" height="24" rx="8" fill="#F5F2ED" opacity="0.45" />
          <circle cx="44" cy="52" r="5" fill="#F5F2ED" opacity="0.9" />
          <circle cx="62" cy="52" r="5" fill="#F5F2ED" opacity="0.7" />
          <circle cx="80" cy="52" r="5" fill="#F5F2ED" opacity="0.5" />
        </g>
      </svg>
    );
  }

  if (type === "orbit") {
    return (
      <svg
        viewBox="0 0 180 180"
        className="h-40 w-40 overflow-visible sm:h-44 sm:w-44"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bzSeoSoftGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E7A16D" stopOpacity="0.95" />
            <stop offset="52%" stopColor="#A75D20" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#2A1A10" stopOpacity="0.88" />
          </linearGradient>
        </defs>
        <g>
          <circle cx="76" cy="76" r="44" stroke="url(#bzSeoSoftGrad)" strokeWidth="18" />
          <line
            x1="108"
            y1="108"
            x2="152"
            y2="152"
            stroke="url(#bzSeoSoftGrad)"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M76 54 L82 70 L98 76 L82 82 L76 98 L70 82 L54 76 L70 70 Z"
            fill="#A75D20"
            opacity="0.9"
          />
        </g>
      </svg>
    );
  }

  if (type === "prism") {
    return (
      <svg
        viewBox="0 0 180 180"
        className="h-40 w-40 overflow-visible sm:h-44 sm:w-44"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bzPenSoftGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E7A16D" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#A75D20" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#2A1A10" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <g>
          <path
            d="M90 22 L140 94 L114 136 H66 L40 94 Z"
            fill="url(#bzPenSoftGrad)"
          />
          <circle cx="90" cy="90" r="14" fill="#F5F2ED" opacity="0.82" />
          <line x1="90" y1="22" x2="90" y2="76" stroke="#F5F2ED" strokeWidth="8" strokeLinecap="round" opacity="0.7" />
          <rect x="62" y="138" width="56" height="20" rx="8" fill="#2A1A10" opacity="0.88" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 180"
      className="h-40 w-40 overflow-visible sm:h-44 sm:w-44"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bzMktSoftGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E7A16D" stopOpacity="0.95" />
          <stop offset="52%" stopColor="#A75D20" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#2A1A10" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <g>
        <path
          d="M28 74 H58 L122 36 V144 L58 106 H28 A12 12 0 0 1 16 94 V86 A12 12 0 0 1 28 74 Z"
          fill="url(#bzMktSoftGrad)"
        />
        <path
          d="M54 106 L64 148 H84 L74 114"
          fill="#2A1A10"
          opacity="0.86"
        />
        <path
          d="M140 64 C152 74 156 82 156 90 C156 98 152 106 140 116"
          stroke="#E7A16D"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M156 46 C172 60 176 75 176 90 C176 105 172 120 156 134"
          stroke="#A75D20"
          strokeWidth="10"
          strokeLinecap="round"
          opacity="0.72"
        />
      </g>
    </svg>
  );
}

function ServicesShowcaseSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [visibleCount, setVisibleCount] = useState<number>(4);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(4);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const slideStep = visibleCount === 1 ? 1 : 2;
  const maxOffset = Math.max(0, HOME_SERVICES.length - visibleCount);
  const offsets = Array.from(
    { length: Math.floor(maxOffset / slideStep) + 1 },
    (_, i) => Math.min(i * slideStep, maxOffset)
  );
  const safeSlideIndex = Math.min(slideIndex, offsets.length - 1);
  const currentOffset = offsets[safeSlideIndex] ?? 0;

  const handlePrev = () => {
    setSlideIndex((prev) => (prev <= 0 ? offsets.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev >= offsets.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="our-services"
      className="mx-auto max-w-[1440px] px-4 pt-6 pb-20 sm:px-6 sm:pb-24 lg:px-8"
    >
      {/* Header Row */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h2 className="erp-hero-marker text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B0A08] sm:text-[42px]">
          Our Services
        </h2>

        <Link
          href="/services"
          className="group/btn relative inline-flex items-center justify-center overflow-hidden rounded-[6px] bg-[#A75D20] px-6 py-2.5 text-[14px] font-semibold text-white shadow-[0_10px_24px_rgba(167,93,32,0.24)] transition-transform duration-200 ease-out hover:-translate-y-0.5 active:-translate-y-0.5"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 -translate-x-full bg-[#E7A16D] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0 group-active/btn:translate-x-0"
          />
          <span className="relative z-10">View all services</span>
        </Link>
      </div>

      {/* Connected 4-Card Flush Horizontal Slideshow Strip */}
      <div className="relative border border-[#F0D4BB] bg-[#FFFFFF]">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous services"
          className="absolute top-1/2 left-2 z-30 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-[10px] border border-[#F0D4BB] bg-[#FFFFFF] text-[#0B0A08] shadow-sm transition-colors duration-200 hover:border-[#A75D20] hover:bg-[#A75D20] hover:text-white active:border-[#A75D20] active:bg-[#A75D20] active:text-white sm:-left-5"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next services"
          className="absolute top-1/2 right-2 z-30 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-[10px] border border-[#F0D4BB] bg-[#FFFFFF] text-[#0B0A08] shadow-sm transition-colors duration-200 hover:border-[#A75D20] hover:bg-[#A75D20] hover:text-white active:border-[#A75D20] active:bg-[#A75D20] active:text-white sm:-right-5"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(-${currentOffset * (100 / visibleCount)}%)`,
            }}
          >
            {HOME_SERVICES.map((service, index) => {
              const isActive = activeId === service.id;

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveId(service.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onClick={() =>
                    setActiveId((prev) =>
                      prev === service.id ? null : service.id
                    )
                  }
                  className={`group relative flex min-h-[340px] w-full shrink-0 cursor-pointer flex-col overflow-hidden bg-[#FFFFFF] opacity-100 transition-all duration-300 ease-out sm:w-1/2 sm:min-h-[360px] lg:w-1/4 ${
                    index !== 0 ? "sm:border-l sm:border-[#F0D4BB]" : ""
                  } ${
                    isActive
                      ? "z-20 bg-[#FFFFFF] shadow-[0_18px_48px_rgba(42,26,16,0.16)]"
                      : "z-10"
                  }`}
                >
                  {/* Centered Service Icon (Crisp at rest, softly blurred behind text on hover) */}
                  <div
                    className={`pointer-events-none absolute inset-x-0 flex items-center justify-center transition-all duration-300 ease-out ${
                      isActive
                        ? "top-4 scale-105 opacity-55 blur-[7px]"
                        : "top-14 opacity-95 blur-0 group-hover:scale-105"
                    }`}
                  >
                    <ServiceCardGraphic type={service.graphic} />
                  </div>

                  {/* Content Area */}
                  <div
                    className={`relative z-10 flex flex-col px-6 ${
                      isActive
                        ? "mt-auto mb-auto pt-24 pb-7"
                        : "mt-auto pt-2 pb-7"
                    }`}
                  >
                    <h3 className="erp-hero-marker text-[20px] font-bold leading-[1.2] tracking-[-0.015em] text-[#0B0A08] sm:text-[21px]">
                      {service.title}
                    </h3>

                    {isActive && (
                      <div className="relative z-20 mt-3.5 flex flex-wrap items-center gap-1.5">
                        {service.tags.map((tag) => (
                          <Link
                            key={tag.label}
                            href={tag.href}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center rounded-full bg-[#A75D20] px-2.5 py-1 text-[11.5px] font-semibold text-white shadow-[0_4px_12px_rgba(167,93,32,0.22)] transition-colors duration-200 hover:bg-[#E7A16D] active:bg-[#E7A16D]"
                          >
                            {tag.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Slide Dots */}
      <div className="mt-5 flex items-center justify-center gap-2">
        {offsets.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setSlideIndex(idx)}
            aria-label={`Go to services slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all duration-200 ${
              safeSlideIndex === idx
                ? "w-7 bg-[#A75D20]"
                : "w-2.5 bg-[#F0D4BB] hover:bg-[#E7A16D] active:bg-[#E7A16D]"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

function ProductShowcaseRow({
  item,
  index,
}: {
  item: ProductShowcaseItem;
  index: number;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  const isImageLeft = index % 2 === 1;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={`showcase-${item.id}`}
      ref={sectionRef}
      className="relative grid scroll-mt-28 grid-cols-1 items-center gap-8 overflow-hidden rounded-[24px] border border-[#F0D4BB] bg-[#FFFFFF] px-6 py-7 shadow-[0_16px_48px_rgba(11,10,8,0.06)] sm:px-10 sm:py-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-9"
    >
      <div
        className={`flex flex-col justify-center lg:col-span-5 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isImageLeft ? "lg:order-2" : "lg:order-1"
        } ${inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold tracking-widest text-[#E7A16D]">
            {item.index}
          </span>
        </div>

        <h2 className="erp-hero-marker mt-2 text-[32px] font-bold leading-[1.14] tracking-[-0.02em] text-[#0B0A08] sm:text-[38px]">
          {item.title}
        </h2>

        <p className="mt-3 max-w-[520px] text-[15px] leading-[1.58] text-[#0B0A08]/75">
          {item.leadText}
        </p>

        <div className="mt-4">
          <h3 className="text-[14px] font-bold text-[#0B0A08]">
            {item.subHeading}
          </h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {item.capabilities.map((cap) => (
              <Link
                key={cap}
                href={item.href}
                className="inline-flex items-center rounded-full bg-[#A75D20] px-3.5 py-1.5 text-[12.5px] font-semibold text-white shadow-[0_6px_16px_rgba(167,93,32,0.28)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#E7A16D] active:-translate-y-0.5 active:bg-[#E7A16D]"
              >
                {cap}
              </Link>
            ))}
          </div>
        </div>

        <p className="mt-3.5 max-w-[520px] text-[14.5px] leading-[1.58] text-[#0B0A08]/75">
          {item.closingText}
        </p>

        <div className="mt-5">
          <Link
            href={item.href}
            className="group/btn relative inline-flex items-center gap-2.5 overflow-hidden rounded-[6px] bg-[#A75D20] px-6 py-2.5 text-[14px] font-semibold text-white shadow-[0_10px_24px_rgba(167,93,32,0.24)] transition-transform duration-200 ease-out hover:-translate-y-0.5 active:-translate-y-0.5"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-[#E7A16D] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0 group-active/btn:translate-x-0"
            />
            <span className="relative z-10">Learn more</span>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              className="relative z-10 transition-transform duration-300 group-hover/btn:translate-x-1 group-active/btn:translate-x-1"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>

      <div
        className={`relative lg:col-span-7 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isImageLeft ? "lg:order-1" : "lg:order-2"
        } ${inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
      >
        <div className="relative overflow-hidden rounded-[18px] border border-[#0B0A08]/20 bg-[#0B0A08] shadow-[0_24px_60px_rgba(11,10,8,0.18)]">
          <img
            src={item.imageSrc}
            alt={item.imageAlt}
            className="block aspect-[16/9] max-h-[380px] w-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}

function HeroCardVisual({ id }: { id: ProductLink["id"] }) {
  if (id === "erp") {
    return (
      <svg
        viewBox="0 0 260 64"
        className="h-[64px] w-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="erpAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E7A16D" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#E7A16D" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M4 54 C 24 44, 34 36, 54 39 C 76 42, 86 48, 108 44 C 132 39, 148 22, 174 24 C 194 27, 206 30, 222 28 C 236 25, 246 15, 256 9 L 256 62 L 4 62 Z"
          fill="url(#erpAreaGrad)"
          className="animate-erp-area"
        />
        <path
          d="M4 54 C 24 44, 34 36, 54 39 C 76 42, 86 48, 108 44 C 132 39, 148 22, 174 24 C 194 27, 206 30, 222 28 C 236 25, 246 15, 256 9"
          stroke="#A75D20"
          strokeWidth="2.4"
          strokeLinecap="round"
          pathLength="100"
          className="animate-erp-line"
        />
        <circle cx="4" cy="54" r="3.8" fill="#A75D20" className="animate-node-pulse" style={{ animationDelay: "0s" }} />
        <circle cx="54" cy="39" r="3.8" fill="#A75D20" className="animate-node-pulse" style={{ animationDelay: "0.35s" }} />
        <circle cx="108" cy="44" r="3.8" fill="#A75D20" className="animate-node-pulse" style={{ animationDelay: "0.7s" }} />
        <circle cx="174" cy="24" r="3.8" fill="#A75D20" className="animate-node-pulse" style={{ animationDelay: "1.05s" }} />
        <circle cx="222" cy="28" r="3.8" fill="#A75D20" className="animate-node-pulse" style={{ animationDelay: "1.4s" }} />
        <circle cx="256" cy="9" r="3.8" fill="#A75D20" className="animate-node-pulse" style={{ animationDelay: "1.75s" }} />
      </svg>
    );
  }

  if (id === "crm") {
    return (
      <div className="flex h-[64px] flex-col justify-center gap-3" aria-hidden="true">
        <div className="relative flex h-[14px] w-full items-center gap-1.5 overflow-hidden rounded-full border border-[#E7A16D]/55 bg-[#FFFFFF] p-[2.5px]">
          <div className="h-full w-[32%] rounded-full bg-[#E7A16D]/85 animate-crm-bar-1" />
          <div className="h-full w-[32%] rounded-full bg-[#E7A16D]/85 animate-crm-bar-2" />
          <div className="h-full w-[18%] rounded-full bg-[#A75D20] animate-crm-bar-3" />
          <div className="pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-bar-sheen" />
        </div>
        <div className="relative flex h-[14px] w-full items-center gap-1.5 overflow-hidden rounded-full border border-[#E7A16D]/55 bg-[#FFFFFF] p-[2.5px]">
          <div className="h-full w-[44%] rounded-full bg-[#E7A16D]/85 animate-crm-bar-2" />
          <div className="h-full w-[18%] rounded-full bg-[#E7A16D]/85 animate-crm-bar-3" />
          <div className="h-full w-[14%] rounded-full bg-[#A75D20] animate-crm-bar-1" />
          <div
            className="pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-bar-sheen"
            style={{ animationDelay: "1.1s" }}
          />
        </div>
      </div>
    );
  }

  if (id === "auditor") {
    return (
      <svg
        viewBox="0 0 260 64"
        className="h-[64px] w-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="auditAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E7A16D" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#E7A16D" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M2 40 L22 40 C30 40, 34 30, 42 30 C50 30, 54 52, 62 52 C70 52, 74 32, 82 32 C90 32, 94 46, 102 46 C112 46, 114 14, 124 14 C134 14, 136 54, 146 54 C156 54, 162 32, 172 22 C180 14, 186 8, 194 14 C202 22, 206 44, 214 44 C222 44, 226 34, 234 34 C242 34, 246 40, 258 40 L258 62 L2 62 Z"
          fill="url(#auditAreaGrad)"
          className="animate-erp-area"
        />
        <path
          d="M2 40 L22 40 C30 40, 34 30, 42 30 C50 30, 54 52, 62 52 C70 52, 74 32, 82 32 C90 32, 94 46, 102 46 C112 46, 114 14, 124 14 C134 14, 136 54, 146 54 C156 54, 162 32, 172 22 C180 14, 186 8, 194 14 C202 22, 206 44, 214 44 C222 44, 226 34, 234 34 C242 34, 246 40, 258 40"
          stroke="#A75D20"
          strokeWidth="2.2"
          strokeLinecap="round"
          pathLength="100"
          className="animate-audit-wave"
        />
        <circle cx="42" cy="30" r="7" fill="#E7A16D" fillOpacity="0.32" className="animate-radar-ring" />
        <circle cx="42" cy="30" r="3.6" fill="#A75D20" />
        <circle
          cx="190"
          cy="11"
          r="8"
          fill="#E7A16D"
          fillOpacity="0.38"
          className="animate-radar-ring"
          style={{ animationDelay: "0.9s" }}
        />
        <circle cx="190" cy="11" r="4" fill="#A75D20" />
      </svg>
    );
  }

  const totalSegments = 38;
  const filledSegments = 19;
  return (
    <div className="flex h-[64px] items-center" aria-hidden="true">
      <div className="flex h-[18px] w-full items-center gap-[2.5px] rounded-full border border-[#E7A16D]/55 bg-[#FFFFFF] px-[5px] py-[3px]">
        {Array.from({ length: totalSegments }).map((_, i) => (
          <span
            key={i}
            style={{ animationDelay: `${i * 0.05}s` }}
            className={`h-full flex-1 rounded-[1.5px] ${
              i < filledSegments
                ? "bg-[#A75D20] animate-detector-seg"
                : "bg-[#F0D4BB]/45 animate-detector-seg-dim"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

const HERO_CARD_META: Record<
  ProductLink["id"],
  {
    displayTitle: string;
    metricHeadline: string;
    metricSub: string;
    icon: React.ReactNode;
  }
> = {
  crm: {
    displayTitle: "CRM",
    metricHeadline: "+38% Conversion",
    metricSub: "Revenue Pipeline",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 3h6v6" />
        <path d="M9 21H3v-6" />
        <path d="M21 3l-7 7" />
        <path d="M3 21l7-7" />
        <path d="M9 3H3v6" />
        <path d="M15 21h6v-6" />
        <path d="M3 3l7 7" />
        <path d="M21 21l-7-7" />
      </svg>
    ),
  },
  erp: {
    displayTitle: "ERP",
    metricHeadline: "99.8% Accuracy",
    metricSub: "Inventory & Ledgers",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="12" cy="5.5" rx="7" ry="2.8" />
        <path d="M5 5.5v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" />
        <path d="M5 11.5v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" />
      </svg>
    ),
  },
  auditor: {
    displayTitle: "AI AUDITOR",
    metricHeadline: "12x Audit Speed",
    metricSub: "Continuous Risk Shield",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="6.5" />
        <path d="M20 20l-4.35-4.35" />
      </svg>
    ),
  },
  clearsight: {
    displayTitle: "CLEARSIGHT",
    metricHeadline: "90s Intake",
    metricSub: "Browser Optical Diagnostics",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" />
        <circle cx="12" cy="12" r="2.6" />
      </svg>
    ),
  },
  detector: {
    displayTitle: "AI DETECTOR",
    metricHeadline: "99.2% Precision",
    metricSub: "Text Authenticity",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 8V6a2 2 0 0 1 2-2h2" />
        <path d="M20 8V6a2 2 0 0 0-2-2h-2" />
        <path d="M4 16v2a2 2 0 0 0 2 2h2" />
        <path d="M20 16v2a2 2 0 0 1-2 2h-2" />
        <path d="M8.5 15l1.8-6 1.8 6M9 13h2.6M15.2 9v6" />
      </svg>
    ),
  },
};

export default function HomeClient({
  products,
  productShowcases,
}: HomeClientProps) {
  return (
    <main className="hero-font relative min-h-screen bg-[#F5F2ED] text-[#0B0A08]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Source+Sans+3:wght@200;300;400;600;700&display=swap");

        .hero-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .erp-hero-marker {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          text-shadow: 3px 3px 0px rgba(167, 93, 32, 0.14);
        }

        .hero-grid-surface {
          background-color: #2A1A10;
          background-image:
            radial-gradient(circle at 92% 78%, rgba(231, 161, 109, 0.22) 0%, rgba(167, 93, 32, 0.14) 28%, rgba(42, 26, 16, 0) 58%),
            linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 100% 100%, 72px 72px, 72px 72px;
        }

        @keyframes tagOrbit {
          0% {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          100% {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes tagScan {
          0% {
            left: -30%;
          }
          100% {
            left: 120%;
          }
        }

        @keyframes erpLineDraw {
          0% {
            stroke-dasharray: 100;
            stroke-dashoffset: 100;
          }
          45%, 85% {
            stroke-dasharray: 100;
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dasharray: 100;
            stroke-dashoffset: -100;
          }
        }

        @keyframes erpAreaPulse {
          0%, 100% {
            opacity: 0.65;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes nodePulse {
          0%, 100% {
            opacity: 0.75;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.35);
          }
        }

        @keyframes crmPulse1 {
          0%, 100% { transform: scaleX(1); opacity: 0.9; }
          50% { transform: scaleX(1.06); opacity: 1; }
        }

        @keyframes crmPulse2 {
          0%, 100% { transform: scaleX(1); opacity: 0.85; }
          50% { transform: scaleX(0.92); opacity: 1; }
        }

        @keyframes crmPulse3 {
          0%, 100% { transform: scaleX(1); opacity: 0.95; }
          50% { transform: scaleX(1.12); opacity: 1; }
        }

        @keyframes barSheen {
          0% { left: -40%; }
          100% { left: 130%; }
        }

        @keyframes auditWaveScan {
          0% {
            stroke-dasharray: 100;
            stroke-dashoffset: 100;
          }
          50%, 88% {
            stroke-dasharray: 100;
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dasharray: 100;
            stroke-dashoffset: -100;
          }
        }

        @keyframes radarRing {
          0% {
            transform: scale(0.7);
            opacity: 0.9;
          }
          70% {
            transform: scale(1.9);
            opacity: 0;
          }
          100% {
            transform: scale(1.9);
            opacity: 0;
          }
        }

        @keyframes detectorWave {
          0%, 100% {
            opacity: 0.6;
            transform: scaleY(0.82);
          }
          50% {
            opacity: 1;
            transform: scaleY(1);
          }
        }

        @keyframes detectorWaveDim {
          0%, 100% {
            opacity: 0.45;
          }
          50% {
            opacity: 0.85;
          }
        }

        .animate-tag-orbit {
          animation: tagOrbit 4.5s linear infinite;
        }

        .animate-tag-scan {
          animation: tagScan 3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .animate-erp-line {
          animation: erpLineDraw 4.2s ease-in-out infinite;
        }

        .animate-erp-area {
          animation: erpAreaPulse 3.2s ease-in-out infinite;
        }

        .animate-node-pulse {
          transform-box: fill-box;
          transform-origin: center;
          animation: nodePulse 2.4s ease-in-out infinite;
        }

        .animate-crm-bar-1 {
          transform-origin: left center;
          animation: crmPulse1 2.8s ease-in-out infinite;
        }

        .animate-crm-bar-2 {
          transform-origin: left center;
          animation: crmPulse2 3.2s ease-in-out infinite;
        }

        .animate-crm-bar-3 {
          transform-origin: left center;
          animation: crmPulse3 2.5s ease-in-out infinite;
        }

        .animate-bar-sheen {
          animation: barSheen 2.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .animate-audit-wave {
          animation: auditWaveScan 3.8s ease-in-out infinite;
        }

        .animate-radar-ring {
          transform-box: fill-box;
          transform-origin: center;
          animation: radarRing 2.1s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }

        .animate-detector-seg {
          transform-origin: center;
          animation: detectorWave 1.9s ease-in-out infinite;
        }

        .animate-detector-seg-dim {
          animation: detectorWaveDim 2.4s ease-in-out infinite;
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="hero-grid-surface relative -mt-32 overflow-hidden border-b border-[#F0D4BB] px-6 pt-32 pb-12 sm:-mt-32 sm:pt-32 sm:pb-14 lg:px-12">
        <div className="relative z-10 mx-auto max-w-[1240px]">
          <div className="mx-auto mt-2 flex max-w-[880px] flex-col items-center text-center sm:mt-3">
            <h1 className="erp-hero-marker text-[40px] font-bold leading-[1.12] tracking-[-0.028em] text-[#FFFFFF] sm:text-[54px] lg:text-[62px]">
              Building{" "}
              <span className="text-[#E7A16D]">Intelligent Systems</span>
              <br />
              for Global Enterprise Scale.
            </h1>

            <p className="mt-5 max-w-[630px] text-[16px] leading-[1.6] text-[#F5F2ED]/85 sm:text-[18px]">
              Architecting secure custom enterprise ERP, CRM solutions, AI
              Auditor, and automated workflows synchronized in real time.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#showcase-erp"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#A75D20] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(167,93,32,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E7A16D] active:-translate-y-0.5 active:bg-[#E7A16D]"
              >
                <span>Explore Enterprise Suite</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>

              <a
                href="#showcase-crm"
                className="inline-flex items-center gap-2 rounded-[8px] border border-[#F0D4BB] bg-[#FFFFFF] px-6 py-3 text-[15px] font-semibold text-[#0B0A08] shadow-[0_4px_14px_rgba(11,10,8,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A75D20] active:-translate-y-0.5 active:border-[#A75D20]"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
                <span>Watch Architecture Overview</span>
              </a>
            </div>
          </div>

          <div className="mt-7 sm:mt-8">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
              {products
                .filter((product) => product.id !== "clearsight")
                .map((product) => {
                  const meta = HERO_CARD_META[product.id];
                  return (
                    <Link
                      key={product.id}
                      href={product.href}
                      className="group relative flex flex-col justify-between overflow-hidden rounded-[12px] border border-[#F0D4BB] border-t-[3px] border-t-[#E7A16D] bg-[#FFFFFF] p-4 shadow-[0_6px_20px_rgba(11,10,8,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-[#E7A16D] hover:shadow-[0_12px_28px_rgba(167,93,32,0.2)] active:-translate-y-1 active:border-[#E7A16D] active:shadow-[0_12px_28px_rgba(167,93,32,0.2)]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#A75D20] text-white shadow-sm transition-colors duration-200 group-hover:bg-[#E7A16D] group-active:bg-[#E7A16D]">
                            {meta.icon}
                          </span>
                          <span className="inline-flex items-center font-mono text-[10.5px] font-bold text-[#A75D20]">
                            <svg
                              width="11"
                              height="11"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-active:translate-x-0.5 group-active:-translate-y-0.5"
                            >
                              <path d="M7 17L17 7M9 7h8v8" />
                            </svg>
                          </span>
                        </div>

                        <h3 className="mt-3 text-[13.5px] font-bold uppercase tracking-[0.03em] text-[#0B0A08]">
                          {meta.displayTitle}
                        </h3>
                      </div>

                      <div className="my-1.5">
                        <HeroCardVisual id={product.id} />
                      </div>

                      <div className="pt-0.5">
                        <p className="text-[15.5px] font-bold leading-snug tracking-[-0.01em] text-[#0B0A08]">
                          {meta.metricHeadline}
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium text-[#0B0A08]/60">
                          {meta.metricSub}
                        </p>
                      </div>
                    </Link>
                  );
                })}
            </div>
          </div>
        </div>
      </section>

      {/* ALTERNATING SPLIT SHOWCASE SECTIONS WITH SIDE MARGINS & EXTRA BREATHING SPACE */}
      <div className="mx-auto max-w-[1440px] space-y-16 px-4 py-12 sm:space-y-24 sm:px-6 sm:py-16 lg:px-8">
        {productShowcases.map((item, idx) => (
          <ProductShowcaseRow key={item.id} item={item} index={idx} />
        ))}
      </div>

      {/* OUR SERVICES SECTION */}
      <ServicesShowcaseSection />
    </main>
  );
}