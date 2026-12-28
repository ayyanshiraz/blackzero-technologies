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
                className="inline-flex items-center rounded-full bg-[#E7A16D] px-3.5 py-1.5 text-[12.5px] font-semibold text-white shadow-[0_6px_16px_rgba(231,161,109,0.28)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#A75D20]"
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
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="6" cy="6" r="2.2" />
        <circle cx="18" cy="6" r="2.2" />
        <circle cx="6" cy="18" r="2.2" />
        <circle cx="18" cy="18" r="2.2" />
        <path d="M8 7.5L16 16.5M16 7.5L8 16.5" />
      </svg>
    ),
  },
  erp: {
    displayTitle: "ERP",
    metricHeadline: "99.8% Accuracy",
    metricSub: "Inventory & Ledgers",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M8.5 9.5h4M8.5 14.5h4M15 8v8M8.5 9.5v5" />
      </svg>
    ),
  },
  auditor: {
    displayTitle: "AI AUDITOR",
    metricHeadline: "12x Audit Speed",
    metricSub: "Continuous Risk Shield",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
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
        width="18"
        height="18"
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
        width="18"
        height="18"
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

        .animate-tag-orbit {
          animation: tagOrbit 4.5s linear infinite;
        }

        .animate-tag-scan {
          animation: tagScan 3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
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
          <div className="mt-8 sm:mt-10">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
              {products
                .filter((product) => product.id !== "clearsight")
                .map((product, idx) => {
                  const meta = HERO_CARD_META[product.id];
                  return (
                    <Link
                      key={product.id}
                      href={product.href}
                      className="group flex flex-col justify-between rounded-[14px] border border-[#F0D4BB] bg-[#FFFFFF] p-5 shadow-[0_4px_16px_rgba(11,10,8,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-[#E7A16D] hover:shadow-[0_10px_28px_rgba(167,93,32,0.14)]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#A75D20] text-white shadow-sm transition-colors duration-200 group-hover:bg-[#E7A16D]">
                            {meta.icon}
                          </span>
                          <span className="rounded-[6px] bg-[#F0D4BB]/50 px-2 py-0.5 font-mono text-[10px] font-bold text-[#A75D20]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <h3 className="mt-4 text-[15px] font-bold uppercase tracking-[0.02em] text-[#0B0A08]">
                          {meta.displayTitle}
                        </h3>
                      </div>

                      <div className="mt-7 border-t border-[#F0D4BB]/70 pt-3">
                        <p className="text-[14px] font-bold leading-snug text-[#0B0A08]">
                          {meta.metricHeadline}
                        </p>
                        <p className="mt-0.5 text-[11.5px] font-medium text-[#0B0A08]/65">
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