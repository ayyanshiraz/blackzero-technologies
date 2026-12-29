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

function ProductShowcaseRow({
  item,
  index,
}: {
  item: ProductShowcaseItem;
  index: number;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  // Index 0 (ERP), 2 (AI Auditor), and 4 (AI Content Detector): Text Left, Image Right
  // Index 1 (CRM) and 3 (ClearSight): Image Left, Text Right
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
      {/* Text Column */}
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

        {/* Original Subheading + All Capability Capsules */}
        <div className="mt-4">
          <h3 className="text-[14px] font-bold text-[#0B0A08]">
            {item.subHeading}
          </h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {item.capabilities.map((cap) => (
              <Link
                key={cap}
                href={item.href}
                className="inline-flex items-center rounded-full bg-[#A75D20] px-3.5 py-1.5 text-[12.5px] font-semibold text-white shadow-[0_6px_16px_rgba(167,93,32,0.28)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#E7A16D]"
              >
                {cap}
              </Link>
            ))}
          </div>
        </div>

        {/* Original Closing Paragraph */}
        <p className="mt-3.5 max-w-[520px] text-[14.5px] leading-[1.58] text-[#0B0A08]/75">
          {item.closingText}
        </p>

        {/* Original Learn More Button */}
        <div className="mt-5">
          <Link
            href={item.href}
            className="group/btn relative inline-flex items-center gap-2.5 overflow-hidden rounded-[6px] bg-[#A75D20] px-6 py-2.5 text-[14px] font-semibold text-white shadow-[0_10px_24px_rgba(167,93,32,0.24)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-[#E7A16D] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0"
            />
            <span className="relative z-10">Learn more</span>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              className="relative z-10 transition-transform duration-300 group-hover/btn:translate-x-1"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Image Column: Floating Dark Frame */}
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

  // detector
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
          {/* Centered Hero Copy & CTAs */}
          <div className="mx-auto mt-2 flex max-w-[880px] flex-col items-center text-center sm:mt-3">
            {/* Release Eyebrow Pill */}
            <div className="inline-flex items-center rounded-full border border-[#F0D4BB] bg-[#E7A16D] px-4 py-1.5 shadow-[0_2px_8px_rgba(231,161,109,0.22)] backdrop-blur-sm">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white sm:text-[12px]">
                ENTERPRISE AI + SOFTWARE PLATFORM
              </span>
            </div>

            {/* Two-Line Headline */}
            <h1 className="erp-hero-marker mt-7 text-[40px] font-bold leading-[1.12] tracking-[-0.028em] text-[#FFFFFF] sm:text-[54px] lg:text-[62px]">
              Building{" "}
              <span className="text-[#E7A16D]">Intelligent Systems</span>
              <br />
              for Global Enterprise Scale.
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-[630px] text-[16px] leading-[1.6] text-[#F5F2ED]/85 sm:text-[18px]">
              Architecting secure custom enterprise ERP, CRM solutions, AI
              Auditor, and automated workflows synchronized in real time.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#showcase-erp"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#A75D20] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(167,93,32,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E7A16D]"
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
                className="inline-flex items-center gap-2 rounded-[8px] border border-[#F0D4BB] bg-[#FFFFFF] px-6 py-3 text-[15px] font-semibold text-[#0B0A08] shadow-[0_4px_14px_rgba(11,10,8,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A75D20]"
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

          {/* Bottom 4-Card Enterprise Suite Dock */}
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
                      className="group relative flex flex-col justify-between overflow-hidden rounded-[12px] border border-[#F0D4BB] border-t-[3px] border-t-[#E7A16D] bg-[#FFFFFF] p-4 shadow-[0_6px_20px_rgba(11,10,8,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-[#E7A16D] hover:shadow-[0_12px_28px_rgba(167,93,32,0.2)]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#A75D20] text-white shadow-sm transition-colors duration-200 group-hover:bg-[#E7A16D]">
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
                              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            >
                              <path d="M7 17L17 7M9 7h8v8" />
                            </svg>
                          </span>
                        </div>

                        <h3 className="mt-3 text-[13.5px] font-bold uppercase tracking-[0.03em] text-[#0B0A08]">
                          {meta.displayTitle}
                        </h3>
                      </div>

                      {/* Custom Inline Visual Matching Screenshot */}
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
    </main>
  );
}