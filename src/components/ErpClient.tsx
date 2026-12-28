"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type {
  ErpAppTile,
  ErpModuleItem,
  ErpWorkflowStep,
  ErpComparisonRow,
  ErpFaqItem,
} from "../app/products/erp/page";

interface ErpClientProps {
  appTiles?: ErpAppTile[];
  modules?: ErpModuleItem[];
  workflowSteps?: ErpWorkflowStep[];
  comparisonRows?: ErpComparisonRow[];
  faqs?: ErpFaqItem[];
}

type FeatureMatrixCell = "check" | "cross" | "ask" | string;

interface FeatureMatrixRow {
  feature: string;
  infoTooltip?: string;
  basic: FeatureMatrixCell;
  growth: FeatureMatrixCell;
  scale: FeatureMatrixCell;
  customisedEnterprise: FeatureMatrixCell;
  enterprise: FeatureMatrixCell;
}

const ERP_FEATURE_MATRIX: FeatureMatrixRow[] = [
  {
    feature: "User Licenses Included",
    infoTooltip: "Capped user seats across Basic (3), Standard Growth (15), and Standard Scale (50); Unlimited in Enterprise tiers",
    basic: "3 users",
    growth: "15 users",
    scale: "50 users",
    customisedEnterprise: "80 users",
    enterprise: "Unlimited users",
  },
  {
    feature: "AI Element Integration",
    basic: "cross",
    growth: "check",
    scale: "check",
    customisedEnterprise: "check",
    enterprise: "check",
  },
  {
    feature: "AI Auditor Integration",
    basic: "cross",
    growth: "cross",
    scale: "check",
    customisedEnterprise: "check",
    enterprise: "check",
  },
  {
    feature: "CRM Integration",
    basic: "cross",
    growth: "check",
    scale: "check",
    customisedEnterprise: "check",
    enterprise: "check",
  },
  {
    feature: "Attendance, Leave, Expenses & Barcode Scanning (Free Logins)",
    basic: "check",
    growth: "check",
    scale: "check",
    customisedEnterprise: "check",
    enterprise: "check",
  },
  {
    feature: "Data Migration",
    basic: "cross",
    growth: "check",
    scale: "check",
    customisedEnterprise: "check",
    enterprise: "check",
  },
  {
    feature: "REST APIs & Integrations",
    infoTooltip: "REST APIs for connecting external apps and automating operational workflows",
    basic: "cross",
    growth: "cross",
    scale: "check",
    customisedEnterprise: "check",
    enterprise: "check",
  },
  {
    feature: "Real-Time Webhooks",
    infoTooltip: "Instant event alerts when invoices are paid, stock hits reorder point, or POs are approved (e-commerce, courier, Slack/WhatsApp, billing)",
    basic: "cross",
    growth: "cross",
    scale: "check",
    customisedEnterprise: "check",
    enterprise: "check",
  },
  {
    feature: "Multi-Company & Multi-Branch Support",
    basic: "cross",
    growth: "cross",
    scale: "check",
    customisedEnterprise: "check",
    enterprise: "check",
  },
  {
    feature: "Priority Support",
    basic: "cross",
    growth: "cross",
    scale: "check",
    customisedEnterprise: "check",
    enterprise: "check",
  },
  {
    feature: "Dedicated Hosting (Isolated PostgreSQL)",
    infoTooltip: "Data sovereignty, isolated PostgreSQL performance, predictable scaling, and no shared-tenant interference",
    basic: "Dedicated hosting",
    growth: "Dedicated hosting",
    scale: "Dedicated hosting",
    customisedEnterprise: "Dedicated hosting",
    enterprise: "Dedicated hosting",
  },
  {
    feature: "Managed DevOps, Off-Site Backups & Security Patches",
    infoTooltip: "Clear ownership of installation, off-site backups, security patches, and upgrades without breaking customizations",
    basic: "ask",
    growth: "ask",
    scale: "check",
    customisedEnterprise: "check",
    enterprise: "check",
  },
  {
    feature: "Custom APIs, ERP/WMS/E-Commerce/Legacy Connectors & Staging Pipelines",
    basic: "cross",
    growth: "cross",
    scale: "cross",
    customisedEnterprise: "check",
    enterprise: "check",
  },
  {
    feature: "Bespoke Reporting & Custom Dashboards",
    infoTooltip: "Custom-built reports, dashboards, or exports designed around your unique business rules and layout needs",
    basic: "cross",
    growth: "cross",
    scale: "cross",
    customisedEnterprise: "check",
    enterprise: "check",
  },
  {
    feature: "Server Care, Deployment, Migration & Onboarding (Optional)",
    basic: "ask",
    growth: "ask",
    scale: "ask",
    customisedEnterprise: "ask",
    enterprise: "ask",
  },
];

function MatrixCellContent({
  value,
  isPopularCol,
}: {
  value: FeatureMatrixCell;
  isPopularCol?: boolean;
}) {
  if (value === "check") {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#16A34A]/12 text-[#16A34A]">
        <svg
          aria-label="Included"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
    );
  }

  if (value === "cross") {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#EF4444]/10 text-[#EF4444]">
        <svg
          aria-label="Not included"
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </span>
    );
  }

  if (value === "ask") {
    return (
      <Link
        href="/try-free?inquiry=custom-module"
        className="inline-flex items-center gap-1 rounded-full border border-[#ff4f00]/30 bg-[#ff4f00]/[0.06] px-3 py-1 text-[12px] font-semibold text-[#ff4f00] transition-colors hover:bg-[#ff4f00] hover:text-white"
      >
        <span>Request details</span>
      </Link>
    );
  }

  return (
    <span
      className={`inline-block max-w-[175px] text-center text-[12.5px] leading-[1.45] font-semibold ${
        isPopularCol ? "text-[#ff4f00]" : "text-[#001845]"
      }`}
    >
      {value}
    </span>
  );
}

export default function ErpClient({}: ErpClientProps) {
  const [suitesVisible, setSuitesVisible] = useState<boolean>(false);
  const [activePipelineTab, setActivePipelineTab] = useState<number>(0);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const [selectedPlanId, setSelectedPlanId] = useState<string>("customised-enterprise");
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(true);
  const [isVideoSectionVisible, setIsVideoSectionVisible] = useState<boolean>(false);
  const [ctaPointer, setCtaPointer] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [ctaHovering, setCtaHovering] = useState<boolean>(false);
  const suitesSectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoSectionRef = useRef<HTMLElement | null>(null);
  const growthStageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = suitesSectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSuitesVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isVideoPlaying) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isVideoPlaying]);

  useEffect(() => {
    const el = videoSectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVideoSectionVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.14 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function handleGrowthPointerMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = growthStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setCtaPointer({ x: nx, y: ny });
  }

  const pipelineItems = [
    {
      tab: "Procurement",
      title: "Procurement",
      description:
        "Order-entry, warehouse stock, RFQs, and automated purchase orders.",
    },
    {
      tab: "BOM Manufacturing",
      title: "BOM Manufacturing",
      description:
        "Logistics, material movement, work orders, and live shop-floor production.",
    },
    {
      tab: "POS Sales",
      title: "POS Sales",
      description:
        "Customize price lists for POS sales, quotations, and omnichannel pipeline.",
    },
    {
      tab: "Double-Entry Ledgers",
      title: "Double-Entry Ledgers",
      description:
        "Real-time ledger postings, vendor balances, and instant financial statements.",
    },
  ];

  const pricingTiers = [
    {
      id: "basic",
      code: "TIER // 01",
      name: "BASIC",
      monthlyPrice: 49,
      annualPrice: 41,
      ctaLabel: "SUBSCRIBE",
      href: "/try-free?plan=basic",
      popular: false,
      features: [
        { text: "3 Users included", bold: true },
        { text: "Attendance, Leave, Expenses & Barcode Scanning (Free logins)", bold: false },
        { text: "Dedicated Hosting (Isolated PostgreSQL, data sovereignty & predictable scaling)", bold: false },
      ],
      optionalServices: [
        "Server care, deployment, migration & onboarding",
        "Managed DevOps (installs, off-site backups, security patches & safe upgrades)",
      ],
    },
    {
      id: "standard-growth",
      code: "TIER // 02",
      name: "STANDARD GROWTH",
      monthlyPrice: 64,
      annualPrice: 53,
      ctaLabel: "SUBSCRIBE",
      href: "/try-free?plan=standard-growth",
      popular: false,
      features: [
        { text: "15 Users included", bold: true },
        { text: "CRM Integration", bold: false },
        { text: "AI Element Integration", bold: false },
        { text: "Attendance, Leave, Expenses & Barcode Scanning (Free logins)", bold: false },
        { text: "Data Migration", bold: false },
        { text: "Dedicated Hosting (Isolated PostgreSQL, data sovereignty & predictable scaling)", bold: false },
      ],
      optionalServices: [
        "Server care, deployment & onboarding",
        "Managed DevOps (installs, off-site backups, security patches & safe upgrades)",
      ],
    },
    {
      id: "standard-scale",
      code: "TIER // 03",
      name: "STANDARD SCALE",
      monthlyPrice: 129,
      annualPrice: 107,
      ctaLabel: "SUBSCRIBE",
      href: "/try-free?plan=standard-scale",
      popular: false,
      features: [
        { text: "50 Users included", bold: true },
        { text: "Multi-Company & Multi-Branch Support", bold: false },
        { text: "Priority Support", bold: false },
        { text: "AI Auditor Integration", bold: false },
        { text: "CRM & AI Element Integration", bold: false },
        { text: "REST APIs & Real-Time Webhooks", bold: false },
        { text: "Attendance, Leave, Expenses & Barcode Scanning (Free logins)", bold: false },
        { text: "Data Migration", bold: false },
        { text: "Dedicated Hosting (Isolated PostgreSQL)", bold: false },
        { text: "Managed DevOps (Backups, patches & upgrades)", bold: false },
      ],
      optionalServices: [
        "Server care, deployment & onboarding",
        "Bespoke Reporting & Custom Dashboards",
      ],
    },
    {
      id: "customised-enterprise",
      code: "TIER // 04",
      name: "ENTERPRISE",
      monthlyPrice: 194,
      annualPrice: 162,
      ctaLabel: "SUBSCRIBE",
      href: "/try-free?plan=customised-enterprise",
      popular: true,
      features: [
        { text: "80 Users included", bold: true },
        { text: "Custom APIs, ERP/WMS/E-Commerce & Legacy Connectors", bold: false },
        { text: "Release & Staging Pipelines", bold: false },
        { text: "Bespoke Reporting & Custom Dashboards", bold: false },
        { text: "Dedicated Isolated PostgreSQL Hosting", bold: false },
        { text: "Managed DevOps, Backups, Patches & Safe Upgrades", bold: false },
        { text: "AI Auditor, AI Element & CRM Integration", bold: false },
        { text: "Multi-Company, Multi-Branch & Priority Support", bold: false },
        { text: "Real-Time Webhooks & Event Alerts", bold: false },
        { text: "Data Migration & Free Attendance/Barcode Logins", bold: false },
      ],
      optionalServices: [
        "Optional server care, deployment & guided onboarding",
      ],
    },
    {
      id: "enterprise",
      code: "TIER // 05",
      name: "CUSTOM ENTERPRISE",
      monthlyPrice: null,
      annualPrice: null,
      ctaLabel: "CONTACT",
      href: "/try-free?plan=enterprise",
      popular: false,
      features: [
        { text: "Unlimited Users", bold: true },
        { text: "Custom APIs, ERP/WMS/E-Commerce & Legacy Connectors", bold: false },
        { text: "Release & Staging Pipelines", bold: false },
        { text: "Bespoke Reporting & Custom Dashboards", bold: false },
        { text: "Dedicated Isolated PostgreSQL Hosting", bold: false },
        { text: "Managed DevOps, Backups, Patches & Safe Upgrades", bold: false },
        { text: "AI Auditor, AI Element & CRM Integration", bold: false },
        { text: "Multi-Company, Multi-Branch & Priority Support", bold: false },
        { text: "Real-Time Webhooks & Event Alerts", bold: false },
        { text: "Data Migration & Free Attendance/Barcode Logins", bold: false },
      ],
      optionalServices: [
        "Optional server care, deployment & guided onboarding",
      ],
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-[#0F172A] antialiased selection:bg-[#ff4f00] selection:text-white">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Inter:wght@300;400;500;600;700&family=Merriweather:wght@400;700;900&display=swap");

        .erp-hero-marker {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          text-shadow: 3px 3px 0px rgba(0, 24, 69, 0.16);
        }

        .erp-handwriting {
          font-family: "Caveat", cursive;
        }

        .erp-editorial-copy {
          font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        @keyframes signalRippleExpand {
          0% {
            transform: scale(0.65);
            opacity: 0.7;
          }
          100% {
            transform: scale(1.95);
            opacity: 0;
          }
        }

        .signal-ripple-expand {
          animation: signalRippleExpand 2.6s cubic-bezier(0.12, 0.8, 0.25, 1) infinite;
          transform-origin: center center;
        }

        @keyframes barcodeLaserSweep {
          0%, 100% {
            transform: translateY(-14px);
          }
          50% {
            transform: translateY(14px);
          }
        }

        @keyframes assetCycleSpin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes conveyorCrateFloat {
          0%, 100% {
            transform: translate(0px, 0px);
          }
          50% {
            transform: translate(4px, -2px);
          }
        }

        @keyframes clockSweep {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes shieldSoftPulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.07);
          }
        }

        .anim-barcode-laser {
          animation: barcodeLaserSweep 2.6s ease-in-out infinite;
        }

        .anim-asset-cycle {
          animation: assetCycleSpin 12s linear infinite;
          transform-origin: 34px 34px;
        }

        .anim-crate-float {
          animation: conveyorCrateFloat 3.2s ease-in-out infinite;
        }

        .anim-clock-hand {
          animation: clockSweep 16s linear infinite;
          transform-origin: 31px 31px;
        }

        .anim-shield-pulse {
          animation: shieldSoftPulse 2.8s ease-in-out infinite;
          transform-origin: 58px 48px;
        }
      `}</style>

      <section className="relative flex min-h-screen flex-col items-center justify-start overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-white pt-4 pb-24 sm:pt-6 sm:pb-32">
        {/* Left Architectural Grid Overlay */}
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0, 24, 69, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 24, 69, 0.06) 1px, transparent 1px)",
            backgroundSize: "58px 58px",
          }}
          className="pointer-events-none absolute top-16 left-0 h-[560px] w-[48%] [mask-image:radial-gradient(ellipse_at_left_center,black_25%,transparent_78%)]"
        />

        {/* Ambient Cyan/Teal & Subtle Warm Backlight Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[38%] left-1/2 h-[440px] w-[880px] -translate-x-1/2 rounded-full bg-[#0EA5E9]/[0.08] blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 left-1/2 h-[220px] w-[520px] -translate-x-1/2 rounded-full bg-[#ff4f00]/[0.06] blur-[110px]"
        />

        {/* Hero Copy & CTA Header */}
        <div className="relative z-10 mx-auto max-w-[1120px] px-6 text-center">
          <div className="text-[11px] font-bold tracking-[0.16em] text-[#ff4f00] uppercase sm:text-[12px]">
            BLACKZERO ERP PLATFORM — THE ALL-IN-ONE ENTERPRISE ENGINE
          </div>

          <h1 className="erp-hero-marker mx-auto mt-3.5 max-w-[1040px] text-[34px] leading-[1.13] tracking-[0.02em] text-[#0F172A] sm:text-[50px] lg:text-[56px]">
            <span className="sm:whitespace-nowrap">Run Every Enterprise Operation</span>
            <br />
            On One Synchronized Core.
          </h1>

          <p className="mx-auto mt-4 max-w-[580px] text-[14.5px] leading-[1.6] text-[#475569] sm:text-[16px]">
            Unified, fast, and completely predictable.
            <br />
            No per-seat traps, no data silos engineered for precision.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/try-free"
              className="rounded-[7px] bg-[#ff4f00] px-6 py-3 text-[13.5px] font-semibold text-white shadow-[0_8px_24px_rgba(255,79,0,0.3)] transition-all hover:bg-[#e64700]"
            >
              Book a Live Demo
            </Link>
            <Link
              href="/erp/modules"
              className="rounded-[7px] border border-[#CBD5E1] bg-white px-6 py-3 text-[13.5px] font-semibold text-[#0F172A] shadow-sm transition-all hover:border-[#94A3B8] hover:bg-[#F8FAFC]"
            >
              Explore All 15 Suites
            </Link>
          </div>
        </div>

        {/* 3D Tilted Isometric Enterprise Dashboard Stage (Static Fixed Position, No Hover Animation) */}
        <div className="relative z-10 mx-auto mt-14 w-full max-w-[1280px] px-4 sm:mt-16 sm:px-8">
          {/* Ambient Coral & Blue Glow Spots Behind Dashboard Image */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-8 left-[6%] z-0 h-[320px] w-[420px] rounded-full bg-[#0EA5E9]/[0.24] blur-[95px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 right-[8%] z-0 h-[300px] w-[400px] rounded-full bg-[#ff4f00]/[0.22] blur-[95px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 left-[14%] z-0 h-[280px] w-[380px] rounded-full bg-[#ff4f00]/[0.18] blur-[95px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 right-[12%] z-0 h-[300px] w-[420px] rounded-full bg-[#0EA5E9]/[0.22] blur-[95px]"
          />

          {/* Left & Right Glowing Circuit Board Trace Lines Centered Vertically on Dashboard */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 520"
            fill="none"
            className="pointer-events-none absolute top-1/2 left-1/2 z-0 w-screen max-w-none -translate-x-1/2 -translate-y-1/2 opacity-90"
          >
            {/* Left Circuit Traces (Angled Upward Right Into Dashboard Edge) */}
            <path
              d="M0 190 H 115 L 160 155 H 275"
              stroke="#94A3B8"
              strokeWidth="1.6"
            />
            <circle cx="115" cy="190" r="3" fill="#0EA5E9" />
            <circle cx="275" cy="155" r="4" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="1.8" />

            <path
              d="M0 245 H 130 L 180 205 H 295"
              stroke="#94A3B8"
              strokeWidth="1.6"
            />
            <circle cx="130" cy="245" r="3" fill="#0EA5E9" />
            <circle cx="295" cy="205" r="4" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="1.8" />

            <path
              d="M0 305 H 95 L 145 265 H 265"
              stroke="#94A3B8"
              strokeWidth="1.6"
            />
            <circle cx="265" cy="265" r="3.5" fill="#0EA5E9" />

            <path
              d="M0 355 H 120 L 165 320 H 250"
              stroke="#94A3B8"
              strokeWidth="1.6"
            />
            <circle cx="120" cy="355" r="3" fill="#0EA5E9" />

            {/* Right Circuit Traces (Angled Downward Left Into Dashboard Edge) */}
            <path
              d="M1440 165 H 1320 L 1275 200 H 1155"
              stroke="#94A3B8"
              strokeWidth="1.6"
            />
            <circle cx="1320" cy="165" r="3" fill="#0EA5E9" />
            <circle cx="1155" cy="200" r="4" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="1.8" />

            <path
              d="M1440 220 H 1300 L 1250 260 H 1135"
              stroke="#94A3B8"
              strokeWidth="1.6"
            />
            <circle cx="1300" cy="220" r="3" fill="#0EA5E9" />
            <circle cx="1135" cy="260" r="4" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="1.8" />

            <path
              d="M1440 280 H 1335 L 1285 320 H 1175"
              stroke="#94A3B8"
              strokeWidth="1.6"
            />
            <circle cx="1175" cy="320" r="3.5" fill="#0EA5E9" />

            <path
              d="M1440 330 H 1315 L 1270 365 H 1190"
              stroke="#94A3B8"
              strokeWidth="1.6"
            />
            <circle cx="1315" cy="330" r="3" fill="#0EA5E9" />
          </svg>

          <div className="relative z-10 mx-auto">
            <img
              src="/ERP page/erppage.webp"
              alt="BlackZero Analytics Platform Dashboard"
              className="mx-auto block h-auto w-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: 15 CONNECTED ENTERPRISE & HR SUITES BENTO GRID
         ===================================================================== */}
      <section
        id="erp-suites"
        ref={suitesSectionRef}
        className="relative -mt-12 overflow-hidden bg-white pt-0 pb-16 text-[#0F172A] sm:-mt-16 sm:pt-0 sm:pb-24"
      >
        <div className="mx-auto max-w-[1320px] px-3 sm:px-5">
          {/* Section Heading */}
          <div
            className={`mb-10 text-center transition-all duration-700 ease-out ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <div className="text-[11px] font-bold tracking-[0.16em] text-[#ff4f00] uppercase sm:text-[12px]">
              MODULAR ARCHITECTURE
            </div>
            <h2 className="erp-hero-marker mx-auto mt-2.5 max-w-[1040px] text-[30px] leading-[1.15] tracking-[0.02em] text-[#0F172A] sm:whitespace-nowrap sm:text-[42px] lg:text-[48px]">
              15 Integrated Enterprise &amp; HR Suites
            </h2>
            <p className="mx-auto mt-3 max-w-[580px] text-[14.5px] leading-[1.6] text-[#475569] sm:text-[16px]">
              Every module connected natively on one real-time database zero data silos or fragile third-party connectors.
            </p>
          </div>

          {/* ROW 1: Accounts, Selling, Buying (3 Columns) */}
          <div
            className={`grid grid-cols-1 gap-4 transition-all delay-100 duration-700 ease-out md:grid-cols-3 ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* 1. Accounts */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 pb-0 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="19" y1="5" x2="5" y2="19" />
                    <circle cx="6.5" cy="6.5" r="2.5" />
                    <circle cx="17.5" cy="17.5" r="2.5" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div className="pb-5">
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Accounts</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Double-Entry Ledger
                    <br />
                    Balance Sheets
                  </p>
                </div>
                {/* Exact Mini Ledger Table UI Flush Bottom */}
                <svg width="132" height="92" viewBox="0 0 132 92" fill="none" className="shrink-0 transition-transform duration-300 group-hover:translate-y-[-2px]">
                  <path
                    d="M4 92V10C4 6.68629 6.68629 4 10 4H122C125.314 4 128 6.68629 128 10V92"
                    fill="#002366"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1.2"
                  />
                  {/* Top Header Bar & Column Headers */}
                  <rect x="13" y="13" width="38" height="3.5" rx="1.75" fill="#64748B" />
                  <rect x="82" y="13" width="12" height="2.5" rx="1.25" fill="#475569" />
                  <rect x="102" y="13" width="14" height="2.5" rx="1.25" fill="#475569" />
                  <line x1="4" y1="23" x2="128" y2="23" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                  {/* Row 1 */}
                  <rect x="13" y="31" width="34" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.65" />
                  <rect x="82" y="31" width="12" height="3.5" rx="1.75" fill="#10B981" />
                  <rect x="102" y="31" width="14" height="3.5" rx="1.75" fill="#38BDF8" />
                  {/* Row 2 */}
                  <rect x="13" y="44" width="44" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.55" />
                  <rect x="82" y="44" width="12" height="3.5" rx="1.75" fill="#10B981" />
                  <rect x="102" y="44" width="14" height="3.5" rx="1.75" fill="#38BDF8" />
                  {/* Row 3 */}
                  <rect x="13" y="57" width="30" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.55" />
                  <rect x="82" y="57" width="12" height="3.5" rx="1.75" fill="#ff4f00" />
                  <rect x="102" y="57" width="14" height="3.5" rx="1.75" fill="#38BDF8" />
                  {/* Row 4 */}
                  <rect x="13" y="70" width="38" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.5" />
                  <rect x="82" y="70" width="12" height="3.5" rx="1.75" fill="#10B981" />
                  <rect x="102" y="70" width="14" height="3.5" rx="1.75" fill="#38BDF8" />
                  {/* Row 5 */}
                  <rect x="13" y="83" width="28" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.4" />
                  <rect x="82" y="83" width="12" height="3.5" rx="1.75" fill="#ff4f00" />
                  <rect x="102" y="83" width="14" height="3.5" rx="1.75" fill="#38BDF8" />
                </svg>
              </div>
            </div>

            {/* 2. Selling */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 pb-0 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#ff4f00] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div className="pb-5">
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Selling</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    CRM, Pipeline
                    <br />
                    Quotations
                  </p>
                </div>
                {/* Exact Pipeline UI With Left Filter Sidebar & Colored Stage Pills */}
                <svg width="132" height="92" viewBox="0 0 132 92" fill="none" className="shrink-0 transition-transform duration-300 group-hover:translate-y-[-2px]">
                  <path
                    d="M4 92V10C4 6.68629 6.68629 4 10 4H122C125.314 4 128 6.68629 128 10V92"
                    fill="#002366"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1.2"
                  />
                  {/* Top Search Bar */}
                  <rect x="12" y="11" width="66" height="4" rx="2" fill="#475569" />
                  <line x1="4" y1="21" x2="128" y2="21" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                  {/* Left Mini Filter Icons */}
                  <line x1="30" y1="21" x2="30" y2="92" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                  <circle cx="17" cy="31" r="2.2" stroke="#64748B" strokeWidth="1.2" />
                  <path d="M14 45H20L18 48V51L16 50V48L14 45Z" stroke="#64748B" strokeWidth="1.1" />
                  <rect x="14.5" y="60" width="5" height="6" rx="1" stroke="#64748B" strokeWidth="1.1" />
                  {/* Stage Row 1: Green Pill */}
                  <rect x="38" y="30" width="32" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.65" />
                  <rect x="92" y="28" width="26" height="7" rx="3.5" fill="#10B981" />
                  {/* Stage Row 2: Blue Pill */}
                  <rect x="38" y="46" width="26" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.55" />
                  <rect x="92" y="44" width="26" height="7" rx="3.5" fill="#38BDF8" />
                  {/* Stage Row 3: Coral Pill */}
                  <rect x="38" y="62" width="34" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.55" />
                  <rect x="92" y="60" width="26" height="7" rx="3.5" fill="#ff4f00" />
                  {/* Stage Row 4: Slate Pill */}
                  <rect x="38" y="78" width="24" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.45" />
                  <rect x="92" y="76" width="26" height="7" rx="3.5" fill="#475569" />
                </svg>
              </div>
            </div>

            {/* 3. Buying */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 pb-0 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div className="pb-5">
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Buying</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Procurement
                    <br />
                    Purchase Orders
                  </p>
                </div>
                {/* Exact Purchase Order Card UI With Coral Square & Right Summary Lines */}
                <svg width="132" height="92" viewBox="0 0 132 92" fill="none" className="shrink-0 transition-transform duration-300 group-hover:translate-y-[-2px]">
                  <path
                    d="M4 92V10C4 6.68629 6.68629 4 10 4H122C125.314 4 128 6.68629 128 10V92"
                    fill="#002366"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1.2"
                  />
                  {/* Coral PO Icon Box + Title Line */}
                  <rect x="14" y="16" width="11" height="10" rx="2" fill="#ff4f00" />
                  <rect x="14" y="14" width="7" height="3" rx="1" fill="#FB923C" />
                  <rect x="92" y="19" width="24" height="4" rx="2" fill="#475569" />
                  {/* Left PO Line Items */}
                  <rect x="14" y="38" width="46" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.6" />
                  <rect x="14" y="50" width="58" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.5" />
                  <rect x="14" y="62" width="42" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.45" />
                  {/* Right PO Totals */}
                  <rect x="96" y="42" width="20" height="3.5" rx="1.75" fill="#64748B" />
                  <rect x="102" y="53" width="14" height="3.5" rx="1.75" fill="#64748B" />
                  <rect x="90" y="64" width="26" height="3.5" rx="1.75" fill="#94A3B8" />
                </svg>
              </div>
            </div>
          </div>

          {/* ROW 2: Stock (1 Col) + Manufacturing (Wide 2 Cols) */}
          <div
            className={`mt-4 grid grid-cols-1 gap-4 transition-all delay-200 duration-700 ease-out md:grid-cols-3 ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* 4. Stock */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                    <line x1="12" y1="22.08" x2="12" y2="12" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Stock</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Multi-Warehouse Inventory
                    <br />
                    Barcode Tracking
                  </p>
                </div>
                {/* Exact Barcode Viewfinder With Animated Sweeping Laser Line */}
                <svg width="108" height="68" viewBox="0 0 108 68" fill="none" className="shrink-0">
                  {/* Viewfinder Brackets */}
                  <path d="M18 6H10C7.79086 6 6 7.79086 6 10V18" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M90 6H98C100.209 6 102 7.79086 102 10V18" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M18 62H10C7.79086 62 6 60.2091 6 58V50" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M90 62H98C100.209 62 102 60.2091 102 58V50" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
                  {/* Barcode Bars */}
                  <rect x="20" y="14" width="3" height="40" fill="#94A3B8" opacity="0.65" />
                  <rect x="26" y="14" width="1.5" height="40" fill="#94A3B8" opacity="0.5" />
                  <rect x="30" y="14" width="4" height="40" fill="#CBD5E1" opacity="0.7" />
                  <rect x="37" y="14" width="2" height="40" fill="#94A3B8" opacity="0.5" />
                  <rect x="42" y="14" width="3.5" height="40" fill="#CBD5E1" opacity="0.75" />
                  <rect x="48" y="14" width="1.5" height="40" fill="#94A3B8" opacity="0.5" />
                  <rect x="52" y="14" width="4.5" height="40" fill="#E2E8F0" opacity="0.8" />
                  <rect x="59" y="14" width="2" height="40" fill="#94A3B8" opacity="0.5" />
                  <rect x="64" y="14" width="3" height="40" fill="#CBD5E1" opacity="0.7" />
                  <rect x="70" y="14" width="1.5" height="40" fill="#94A3B8" opacity="0.5" />
                  <rect x="74" y="14" width="4" height="40" fill="#CBD5E1" opacity="0.75" />
                  <rect x="81" y="14" width="2" height="40" fill="#94A3B8" opacity="0.5" />
                  <rect x="85" y="14" width="3" height="40" fill="#94A3B8" opacity="0.65" />
                  {/* Animated Laser Scan Line & Glow */}
                  <g className="anim-barcode-laser">
                    <rect x="10" y="31" width="88" height="6" fill="#ff4f00" opacity="0.28" />
                    <line x1="8" y1="34" x2="100" y2="34" stroke="#ff4f00" strokeWidth="2.2" strokeLinecap="round" />
                  </g>
                </svg>
              </div>
            </div>

            {/* 5. Manufacturing (Wide 2-Column Featured Bento Card) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)] md:col-span-2">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                  </svg>
                </div>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="shrink-0">
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Manufacturing</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    BOM, Work Orders
                    <br />
                    Shop Floor
                  </p>
                </div>

                {/* Exact Isometric Factory Conveyor + Connected Shop Floor Gantt Panel */}
                <div className="flex flex-1 items-center justify-end gap-3">
                  {/* Detailed Isometric 3D Factory & Conveyor */}
                  <svg
                    width="220"
                    height="118"
                    viewBox="0 0 220 118"
                    fill="none"
                    className="hidden shrink-0 sm:block"
                  >
                    {/* Main Diagonal Conveyor Track */}
                    <polygon points="48,108 214,24 214,42 78,112" fill="#0B1938" stroke="#1E3A8A" strokeWidth="1" />
                    <line x1="60" y1="106" x2="212" y2="28" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.65" />
                    <line x1="72" y1="110" x2="214" y2="38" stroke="#64748B" strokeWidth="1" strokeDasharray="4 3" />

                    {/* Left Factory Machinery Block */}
                    <polygon points="28,62 64,44 92,58 56,76" fill="#1E293B" stroke="#334155" strokeWidth="1" />
                    <polygon points="28,62 56,76 56,98 28,84" fill="#0F172A" stroke="#334155" strokeWidth="1" />
                    <polygon points="56,76 92,58 92,80 56,98" fill="#1E293B" stroke="#334155" strokeWidth="1" />
                    {/* Machine Cylinders */}
                    <ellipse cx="48" cy="54" rx="10" ry="6" fill="#334155" />
                    <ellipse cx="66" cy="46" rx="8" ry="5" fill="#475569" />

                    {/* Front-Left Modular Station */}
                    <polygon points="64,92 114,67 132,76 82,101" fill="#1E293B" stroke="#334155" strokeWidth="1" />
                    <polygon points="64,92 82,101 82,114 64,105" fill="#0F172A" />
                    <polygon points="82,101 132,76 132,89 82,114" fill="#1E293B" />

                    {/* Animated Crates on Conveyor */}
                    <g className="anim-crate-float">
                      {/* Upper Left Coral Crate */}
                      <polygon points="104,16 122,25 104,34 86,25" fill="#FB923C" />
                      <polygon points="86,25 104,34 104,50 86,41" fill="#C2410C" />
                      <polygon points="122,25 104,34 104,50 122,41" fill="#EA580C" />

                      {/* Center Highlighted Glowing Coral Crate on Conveyor */}
                      <polygon points="142,36 164,47 142,58 120,47" fill="#FDBA74" />
                      <polygon points="120,47 142,58 142,78 120,67" fill="#EA580C" />
                      <polygon points="164,47 142,58 142,78 164,67" fill="#ff4f00" />

                      {/* Top Right Coral Crate */}
                      <polygon points="184,4 198,11 184,18 170,11" fill="#FB923C" />
                      <polygon points="170,11 184,18 184,30 170,23" fill="#C2410C" />
                      <polygon points="198,11 184,18 184,30 198,23" fill="#EA580C" />

                      {/* Right Side Crate */}
                      <polygon points="204,46 218,53 204,60 190,53" fill="#FB923C" />
                      <polygon points="190,53 204,60 204,72 190,65" fill="#C2410C" />
                      <polygon points="218,53 204,60 204,72 218,65" fill="#EA580C" />
                    </g>
                  </svg>

                  {/* Shop Floor Connected Stepped Gantt Card */}
                  <div className="w-full max-w-[220px] rounded-lg border border-white/[0.12] bg-[#002366] p-3">
                    <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5 text-[10.5px] font-semibold text-white/90">
                      <span>Shop Floor</span>
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#38BDF8]" />
                    </div>
                    <svg width="192" height="68" viewBox="0 0 192 68" fill="none" className="w-full">
                      {/* Vertical Grid Guides */}
                      <line x1="46" y1="0" x2="46" y2="68" stroke="rgba(255,255,255,0.06)" />
                      <line x1="96" y1="0" x2="96" y2="68" stroke="rgba(255,255,255,0.06)" />
                      <line x1="146" y1="0" x2="146" y2="68" stroke="rgba(255,255,255,0.06)" />
                      {/* Connector Curves Between Bars */}
                      <path d="M54 11 H 62 V 27 H 68" stroke="#94A3B8" strokeWidth="1.2" fill="none" />
                      <path d="M108 27 H 114 V 43 H 118" stroke="#94A3B8" strokeWidth="1.2" fill="none" />
                      <path d="M156 43 H 160 V 59 H 142" stroke="#94A3B8" strokeWidth="1.2" fill="none" />
                      {/* Bar 1: Cyan */}
                      <rect x="6" y="6" width="48" height="9" rx="4.5" fill="#38BDF8" />
                      {/* Bar 2: Slate */}
                      <rect x="68" y="22" width="40" height="9" rx="4.5" fill="#64748B" />
                      {/* Bar 3: Coral */}
                      <rect x="116" y="38" width="42" height="9" rx="4.5" fill="#ff4f00" />
                      {/* Bar 4: Slate */}
                      <rect x="142" y="54" width="44" height="9" rx="4.5" fill="#475569" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 3: Projects, Assets, Quality (3 Columns) */}
          <div
            className={`mt-4 grid grid-cols-1 gap-4 transition-all delay-300 duration-700 ease-out md:grid-cols-3 ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* 6. Projects */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Projects</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Gantt Charts
                    <br />
                    Timesheets
                  </p>
                </div>
                {/* Exact Vertical Timeline Axis + 3 Gantt Pills Graphic */}
                <svg width="108" height="68" viewBox="0 0 108 68" fill="none" className="shrink-0">
                  <line x1="16" y1="6" x2="16" y2="62" stroke="#64748B" strokeWidth="1.5" />
                  <rect x="16" y="10" width="48" height="10" rx="5" fill="#38BDF8" className="transition-transform duration-300 group-hover:translate-x-1" />
                  <rect x="30" y="29" width="56" height="10" rx="5" fill="#ff4f00" className="transition-transform duration-300 group-hover:translate-x-1.5" />
                  <rect x="48" y="48" width="46" height="10" rx="5" fill="#64748B" className="transition-transform duration-300 group-hover:translate-x-1" />
                </svg>
              </div>
            </div>

            {/* 7. Assets */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Assets</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Depreciation
                    <br />
                    Lifecycles
                  </p>
                </div>
                {/* Exact Dual Coral & Cyan Curved Lifecycle Arrows With Smooth Rotation */}
                <svg width="68" height="68" viewBox="0 0 68 68" fill="none" className="shrink-0">
                  <defs>
                    <linearGradient id="assetCoralGrad" x1="12" y1="34" x2="54" y2="18" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#EA580C" />
                      <stop offset="100%" stopColor="#FB923C" />
                    </linearGradient>
                    <linearGradient id="assetCyanGrad" x1="56" y1="34" x2="14" y2="50" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#0284C7" />
                    </linearGradient>
                  </defs>
                  <g className="anim-asset-cycle">
                    {/* Top Coral Arc */}
                    <path
                      d="M14 31C15 19 25 11 37 12C43 12.5 48 15 51 19"
                      stroke="url(#assetCoralGrad)"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <polygon points="55,24 53,12 45,19" fill="#FB923C" />
                    {/* Bottom Cyan Arc */}
                    <path
                      d="M54 37C53 49 43 57 31 56C25 55.5 20 53 17 49"
                      stroke="url(#assetCyanGrad)"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <polygon points="13,44 15,56 23,49" fill="#38BDF8" />
                  </g>
                </svg>
              </div>
            </div>

            {/* 8. Quality */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Quality</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    QA Inspections
                    <br />
                    Certifications
                  </p>
                </div>
                {/* Exact Certificate Document With Inner Border & Coral Rosette Ribbon Seal */}
                <svg width="96" height="68" viewBox="0 0 96 68" fill="none" className="shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <rect x="6" y="8" width="76" height="48" rx="5" fill="#002366" stroke="#64748B" strokeWidth="1.5" />
                  <rect x="11" y="13" width="66" height="38" rx="2.5" stroke="#475569" strokeWidth="1" />
                  <rect x="28" y="21" width="32" height="3" rx="1.5" fill="#94A3B8" />
                  <rect x="22" y="28" width="44" height="2.5" rx="1.25" fill="#64748B" />
                  <rect x="25" y="34" width="38" height="2.5" rx="1.25" fill="#64748B" />
                  <rect x="20" y="42" width="18" height="2.5" rx="1.25" fill="#475569" />
                  {/* Ribbon Tails */}
                  <polygon points="65,48 62,64 69,60 72,64 72,48" fill="#C2410C" />
                  <polygon points="73,48 73,64 76,60 83,64 79,48" fill="#EA580C" />
                  {/* Scalloped Coral Rosette Seal */}
                  <circle cx="72" cy="44" r="10.5" fill="#ff4f00" stroke="#FDBA74" strokeWidth="1.5" />
                  <circle cx="72" cy="44" r="6" fill="#001845" />
                </svg>
              </div>
            </div>
          </div>

          {/* ROW 4: HR, PayRoll, Performance, Tenure (4 Columns) */}
          <div
            className={`mt-4 grid grid-cols-1 gap-4 transition-all delay-[400ms] duration-700 ease-out sm:grid-cols-2 lg:grid-cols-4 ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* 9. HR */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#FB923C]">HR</h3>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-white/75">
                    Employee Directory
                    <br />
                    Attendance
                  </p>
                </div>
                {/* Exact Calendar With Top Rings & Highlighted Coral Dates */}
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <rect x="8" y="12" width="48" height="44" rx="7" fill="#002366" stroke="#64748B" strokeWidth="1.4" />
                  <path d="M8 19C8 15.134 11.134 12 15 12H49C52.866 12 56 15.134 56 19V25H8V19Z" fill="#334155" />
                  <rect x="19" y="7" width="4" height="9" rx="2" fill="#94A3B8" />
                  <rect x="41" y="7" width="4" height="9" rx="2" fill="#94A3B8" />
                  {/* Calendar Grid Cells */}
                  <rect x="15" y="31" width="8" height="7" rx="1.5" fill="#475569" />
                  <rect x="28" y="31" width="8" height="7" rx="1.5" fill="#ff4f00" />
                  <rect x="41" y="31" width="8" height="7" rx="1.5" fill="#475569" />
                  <rect x="15" y="42" width="8" height="7" rx="1.5" fill="#ff4f00" />
                  <rect x="28" y="42" width="8" height="7" rx="1.5" fill="#ff4f00" />
                  <rect x="41" y="42" width="8" height="7" rx="1.5" fill="#475569" />
                </svg>
              </div>
            </div>

            {/* 10. PayRoll */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="6" width="20" height="12" rx="2" />
                    <circle cx="12" cy="12" r="2" />
                    <path d="M6 12h.01M18 12h.01" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#FB923C]">PayRoll</h3>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-white/75">
                    Salary Slips
                    <br />
                    Tax Deductions
                  </p>
                </div>
                {/* Exact Stacked Dual Salary Cards Graphic */}
                <svg width="86" height="58" viewBox="0 0 86 58" fill="none" className="shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <g transform="rotate(-10 44 26)">
                    <rect x="18" y="6" width="60" height="36" rx="6" fill="#002B7A" stroke="#64748B" strokeWidth="1.2" />
                    <rect x="18" y="14" width="60" height="6" fill="#1E3A8A" />
                  </g>
                  <rect x="6" y="18" width="62" height="36" rx="6" fill="#002366" stroke="#94A3B8" strokeWidth="1.2" />
                  <rect x="13" y="26" width="16" height="3" rx="1.5" fill="#94A3B8" />
                  <rect x="13" y="42" width="28" height="3" rx="1.5" fill="#64748B" />
                  <circle cx="54" cy="43" r="4" fill="#EA580C" />
                  <circle cx="59" cy="43" r="4" fill="#FB923C" fillOpacity="0.85" />
                </svg>
              </div>
            </div>

            {/* 11. Performance */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                    <polyline points="16 7 22 7 22 13" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Performance</h3>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-white/75">
                    Appraisals
                    <br />
                    OKRs
                  </p>
                </div>
                {/* Exact Rising Bars & Coral Trend Arrow Graphic */}
                <svg width="74" height="58" viewBox="0 0 74 58" fill="none" className="shrink-0">
                  <rect x="8" y="38" width="8" height="15" rx="2" fill="#334155" />
                  <rect x="21" y="31" width="8" height="22" rx="2" fill="#475569" />
                  <rect x="34" y="24" width="8" height="29" rx="2" fill="#64748B" />
                  <rect x="47" y="18" width="8" height="35" rx="2" fill="#475569" />
                  <g className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <path
                      d="M8 38 L 26 24 L 38 28 L 62 10"
                      stroke="#ff4f00"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <polyline
                      points="52 9 63 9 63 20"
                      stroke="#ff4f00"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </svg>
              </div>
            </div>

            {/* 12. Tenure */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Tenure</h3>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-white/75">
                    Seniority
                    <br />
                    Retention
                  </p>
                </div>
                {/* Exact Circular Tenure Clock With Animated Hand */}
                <svg width="62" height="62" viewBox="0 0 62 62" fill="none" className="shrink-0">
                  <circle cx="31" cy="31" r="22" fill="#002366" stroke="#334155" strokeWidth="5.5" />
                  <path
                    d="M31 9A22 22 0 1 1 11 41"
                    stroke="#ff4f00"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="31"
                    y1="31"
                    x2="31"
                    y2="18"
                    stroke="#94A3B8"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    className="anim-clock-hand"
                  />
                  <line
                    x1="31"
                    y1="31"
                    x2="40"
                    y2="36"
                    stroke="#94A3B8"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* ROW 5: Recruitment, Tax & Benefits, Expenses (3 Columns) */}
          <div
            className={`mt-4 grid grid-cols-1 gap-4 transition-all delay-500 duration-700 ease-out md:grid-cols-3 ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* 13. Recruitment */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Recruitment</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    ATS
                    <br />
                    Interview Pipelines
                  </p>
                </div>
                {/* Exact 3 Candidate Silhouettes (Cyan Left, Coral Center, Slate Right) */}
                <svg width="106" height="60" viewBox="0 0 106 60" fill="none" className="shrink-0">
                  <defs>
                    <linearGradient id="recCoralBody" x1="53" y1="34" x2="53" y2="54" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FB923C" />
                      <stop offset="100%" stopColor="#C2410C" />
                    </linearGradient>
                  </defs>
                  {/* Left Cyan-Rimmed Candidate */}
                  <circle cx="24" cy="24" r="6.5" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.4" />
                  <path d="M10 49C10 40.5 16 36 24 36C32 36 38 40.5 38 49" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.2" />
                  {/* Right Slate Candidate */}
                  <circle cx="82" cy="24" r="6.5" fill="#1E293B" stroke="#64748B" strokeWidth="1.4" />
                  <path d="M68 49C68 40.5 74 36 82 36C90 36 96 40.5 96 49" fill="#1E293B" stroke="#64748B" strokeWidth="1.2" />
                  {/* Center Highlighted Coral Candidate */}
                  <g className="transition-transform duration-300 group-hover:-translate-y-0.5">
                    <circle cx="53" cy="21" r="8" fill="#EA580C" stroke="#FDBA74" strokeWidth="1.5" />
                    <path d="M35 52C35 42 42.5 36.5 53 36.5C63.5 36.5 71 42 71 52" fill="url(#recCoralBody)" stroke="#FDBA74" strokeWidth="1.2" />
                  </g>
                </svg>
              </div>
            </div>

            {/* 14. Tax & Benefits */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="19" y1="5" x2="5" y2="19" />
                    <circle cx="6.5" cy="6.5" r="2.5" />
                    <circle cx="17.5" cy="17.5" r="2.5" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Tax &amp; Benefits</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Compliance
                    <br />
                    Deductions
                  </p>
                </div>
                {/* Exact Tax Document With $ Sign & Animated Coral Check Shield */}
                <svg width="82" height="66" viewBox="0 0 82 66" fill="none" className="shrink-0">
                  <path
                    d="M14 12C14 8.68629 16.6863 6 20 6H48L58 16V52C58 55.3137 55.3137 58 52 58H20C16.6863 58 14 55.3137 14 52V12Z"
                    fill="#334155"
                    stroke="#64748B"
                    strokeWidth="1.3"
                  />
                  <text x="24" y="29" fill="#94A3B8" fontSize="15" fontWeight="800" fontFamily="sans-serif">
                    $
                  </text>
                  <rect x="22" y="37" width="22" height="3" rx="1.5" fill="#64748B" />
                  <rect x="22" y="44" width="18" height="3" rx="1.5" fill="#64748B" />
                  {/* Coral Shield Badge */}
                  <g className="anim-shield-pulse">
                    <path
                      d="M58 34L70 39V47C70 54.5 64.8 60.2 58 62.5C51.2 60.2 46 54.5 46 47V39L58 34Z"
                      fill="#ff4f00"
                      stroke="#FDBA74"
                      strokeWidth="1.3"
                    />
                    <polyline
                      points="53 48 56.5 51.5 63.5 44.5"
                      stroke="#001845"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </svg>
              </div>
            </div>

            {/* 15. Expenses */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Expenses</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Claims
                    <br />
                    Reimbursements
                  </p>
                </div>
                {/* Exact Dual Corporate Expense Cards With 4-Square Coral EMV Chip */}
                <svg width="96" height="62" viewBox="0 0 96 62" fill="none" className="shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <g transform="rotate(-11 52 28)">
                    <rect x="22" y="6" width="66" height="38" rx="6" fill="#002B7A" stroke="#64748B" strokeWidth="1.2" />
                    <rect x="22" y="15" width="66" height="7" fill="#1E3A8A" />
                  </g>
                  <rect x="6" y="20" width="68" height="38" rx="6" fill="#002366" stroke="#94A3B8" strokeWidth="1.2" />
                  {/* 4-Square Coral Chip */}
                  <rect x="14" y="28" width="4.5" height="4.5" rx="1" fill="#FB923C" />
                  <rect x="20" y="28" width="4.5" height="4.5" rx="1" fill="#ff4f00" />
                  <rect x="14" y="34" width="4.5" height="4.5" rx="1" fill="#ff4f00" />
                  <rect x="20" y="34" width="4.5" height="4.5" rx="1" fill="#FB923C" />
                  {/* Card Lines */}
                  <rect x="44" y="31" width="20" height="3.5" rx="1.75" fill="#64748B" />
                  <rect x="14" y="46" width="38" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: PREDICTABLE PRICING FOR EVERY SCALE & CAPABILITY MATRIX
         ===================================================================== */}
      <section
        id="pricing"
        className="erp-editorial-copy relative overflow-hidden border-t border-[#E2E8F0] bg-[#F5F7FA] py-16 text-[#0F172A] sm:py-24"
      >
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(rgba(0, 24, 69, 0.1) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
          className="pointer-events-none absolute inset-x-0 top-24 bottom-12 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_80%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-3 sm:px-5">
          {/* Header & Annual Billing Switch */}
          <div className="text-center">
            <h2 className="erp-hero-marker mx-auto text-[36px] leading-[1.14] tracking-[0.02em] text-[#151828] sm:whitespace-nowrap sm:text-[50px] lg:text-[60px]">
              Predictable{" "}
              <span className="relative inline-block px-2">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 64"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -inset-x-2 top-1/2 -z-10 h-[82%] w-[calc(100%+16px)] -translate-y-1/2"
                >
                  <path
                    d="M6 20 C 80 11, 185 10, 254 17 L 249 49 C 175 55, 75 53, 10 47 Z"
                    fill="#ff4f00"
                  />
                </svg>
                <span>Pricing</span>
              </span>{" "}
              For Every{" "}
              <span className="relative inline-block">
                <span>Scale</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 22"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-2 left-0 h-3.5 w-full"
                >
                  <path
                    d="M3 13 C 58 8, 126 8, 177 10"
                    fill="none"
                    stroke="#001845"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="text-[#ff4f00]">.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-[660px] text-[15.5px] leading-[1.68] text-[#4B5563] sm:text-[16.5px]">
              Start lean with all 15 ERP &amp; HR suites connected from day one, or scale into dedicated enterprise source ownership.
            </p>
          </div>

          {/* Interactive Billing Switch & Launch Offer */}
          <div className="mx-auto mt-12 max-w-[720px]">
            <div className="flex flex-col items-center justify-center">
              <div className="relative flex flex-col items-center">
                <div className="mb-2 flex items-center gap-1.5 text-[#001845]">
                  <span className="erp-handwriting -rotate-3 text-[23px] font-bold leading-none text-[#ff4f00]">
                    2 months free on annual
                  </span>
                  <svg
                    aria-hidden="true"
                    width="22"
                    height="20"
                    viewBox="0 0 24 22"
                    fill="none"
                    className="text-[#ff4f00]"
                  >
                    <path
                      d="M3 4 C 12 5, 17 10, 16 18"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M11 14 L 16 19 L 21 14"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div className="relative inline-grid grid-cols-2 rounded-full border border-[#001845]/15 bg-[#F4EDE0]/70 p-1">
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-[#001845] shadow-[0_6px_16px_rgba(0,24,69,0.28)] transition-all duration-300 ease-out ${
                      billingCycle === "monthly" ? "left-1" : "left-[calc(50%+2px)]"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setBillingCycle("monthly")}
                    className={`relative z-10 cursor-pointer rounded-full px-5 py-2 text-[13.5px] font-semibold transition-colors duration-200 ${
                      billingCycle === "monthly" ? "text-white" : "text-[#001845]"
                    }`}
                  >
                    Monthly Billing
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillingCycle("annual")}
                    className={`relative z-10 cursor-pointer rounded-full px-5 py-2 text-[13.5px] font-semibold transition-colors duration-200 ${
                      billingCycle === "annual" ? "text-white" : "text-[#001845]"
                    }`}
                  >
                    Annual Billing
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 5-Column Architectural Tier Cards */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-5">
            {pricingTiers.map((tier) => {
              const activeBase =
                billingCycle === "monthly" ? tier.monthlyPrice : tier.annualPrice;

              const isSelected = selectedPlanId === tier.id;
              const isHeroDark = tier.popular;

              return (
                <div
                  key={tier.id}
                  onClick={() => setSelectedPlanId(tier.id)}
                  className={`relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[18px] p-5 pt-9 pb-7 ${
                    isHeroDark
                      ? "border-2 border-[#ff4f00] bg-[#001845] text-white shadow-[0_24px_56px_rgba(0,24,69,0.28)]"
                      : isSelected
                        ? "border-2 border-[#001845] bg-white text-[#151828] shadow-[0_20px_46px_rgba(0,24,69,0.14)]"
                        : "border border-[#E5E7EB] bg-white text-[#151828] shadow-[0_12px_32px_rgba(15,23,42,0.06)] hover:border-[#ff4f00]/65"
                  }`}
                >
                  {isHeroDark && (
                    <div className="absolute top-0 right-0 left-0 flex items-center justify-center gap-1.5 bg-[#ff4f00] py-1.5 text-[11px] font-bold tracking-[0.08em] text-white uppercase">
                      <span className="text-[#FACC15]">★★★★★</span>
                      <span>MOST POPULAR</span>
                    </div>
                  )}

                  <div className="relative z-10">
                    <div
                      className={`flex items-center justify-between font-mono text-[11px] font-semibold tracking-wider ${
                        isHeroDark ? "mt-2 text-white/65" : "text-[#6B7280]"
                      }`}
                    >
                      <span>{tier.code}</span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isSelected || isHeroDark
                            ? "bg-[#ff4f00]"
                            : "bg-[#D1D5DB]"
                        }`}
                      />
                    </div>

                    <div className="mt-3 text-center">
                      <h3
                        className={`text-[18px] font-bold tracking-[0.05em] uppercase ${
                          isHeroDark ? "text-white" : "text-[#001845]"
                        }`}
                      >
                        {tier.name}
                      </h3>

                      {activeBase !== null ? (
                        <>
                          <div
                            className={`mt-3 text-[32px] leading-[1.1] font-extrabold ${
                              isHeroDark ? "text-white" : "text-[#111827]"
                            }`}
                          >
                            ${activeBase} USD /
                            <br />
                            <span className="text-[20px] font-bold">month</span>
                          </div>
                        </>
                      ) : (
                        <div className="mt-4 text-[22px] leading-[1.25] font-extrabold text-[#001845]">
                          Consult with
                          <br />
                          sales
                        </div>
                      )}

                      <div className="mt-5 flex justify-center">
                        <Link
                          href={tier.href}
                          className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[12px] font-bold tracking-[0.05em] uppercase ${
                            isHeroDark
                              ? "bg-[#ff4f00] text-white shadow-[0_8px_20px_rgba(255,79,0,0.38)] hover:bg-white hover:text-[#001845]"
                              : "bg-[#ff4f00] text-white shadow-[0_6px_16px_rgba(255,79,0,0.28)] hover:bg-[#001845]"
                          }`}
                        >
                          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] font-extrabold text-[#ff4f00]">
                            ✓
                          </span>
                          <span>{tier.ctaLabel}</span>
                        </Link>
                      </div>
                    </div>

                    <div
                      className={`my-5 h-px w-full ${
                        isHeroDark ? "bg-white/15" : "bg-[#F1F3F5]"
                      }`}
                    />

                    <ul
                      className={`space-y-2.5 text-[13px] leading-[1.45] ${
                        isHeroDark ? "text-white/85" : "text-[#374151]"
                      }`}
                    >
                      {tier.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <span className="mt-0.5 shrink-0 font-bold text-[#ff4f00]">
                            ✓
                          </span>
                          <span
                            className={
                              feat.bold
                                ? isHeroDark
                                  ? "font-bold text-white"
                                  : "font-bold text-[#111827]"
                                : ""
                            }
                          >
                            {feat.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`relative z-10 mt-6 border-t pt-4 ${
                      isHeroDark ? "border-white/15" : "border-[#F1F3F5]"
                    }`}
                  >
                    <div
                      className={`text-[12.5px] font-bold ${
                        isHeroDark ? "text-white" : "text-[#001845]"
                      }`}
                    >
                      Optional services:
                    </div>
                    <ul
                      className={`mt-2 space-y-1.5 text-[12.5px] leading-[1.42] ${
                        isHeroDark ? "text-white/75" : "text-[#4B5563]"
                      }`}
                    >
                      {tier.optionalServices.map((srv, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2">
                          <span className="font-bold text-[#ff4f00]">›</span>
                          <span>{srv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BLACKZERO ERP FEATURE & SUITE COMPARISON MATRIX */}
        <div className="erp-editorial-copy relative z-10 mx-auto mt-20 max-w-[1320px] px-3 sm:px-5">
          <div className="text-center">
            <h2 className="erp-hero-marker mx-auto text-[34px] leading-[1.15] tracking-[0.02em] text-[#151828] sm:whitespace-nowrap sm:text-[48px] lg:text-[56px]">
              Compare{" "}
              <span className="relative inline-block px-2">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 64"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -inset-x-2 top-1/2 -z-10 h-[82%] w-[calc(100%+16px)] -translate-y-1/2"
                >
                  <path
                    d="M6 20 C 86 11, 198 10, 274 17 L 269 49 C 190 55, 80 53, 10 47 Z"
                    fill="#ff4f00"
                  />
                </svg>
                <span>BlackZero ERP</span>
              </span>{" "}
              Plans &amp;{" "}
              <span className="relative inline-block">
                <span>Suites</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 22"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-2 left-0 h-3.5 w-full"
                >
                  <path
                    d="M3 13 C 58 8, 126 8, 177 10"
                    fill="none"
                    stroke="#001845"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="text-[#ff4f00]">.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-[660px] text-[15.5px] leading-[1.68] text-[#4B5563] sm:text-[16.5px]">
              Compare every module, workflow capability, and deployment option across our BlackZero ERP tiers.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-[18px] border border-[#001845]/14 bg-white shadow-[0_20px_54px_rgba(0,24,69,0.09)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-[#ff4f00] bg-[#001845] text-white">
                    <th className="w-[26%] py-4 pr-4 pl-6 text-[13px] font-bold tracking-[0.06em] text-white/80 uppercase">
                      ERP Capabilities &amp; Modules
                    </th>
                    <th className="w-[14.8%] px-3 py-4 text-center text-[14px] font-bold tracking-[0.04em] uppercase">
                      Basic
                    </th>
                    <th className="w-[14.8%] px-3 py-4 text-center text-[14px] font-bold tracking-[0.04em] uppercase">
                      Standard Growth
                    </th>
                    <th className="w-[14.8%] px-3 py-4 text-center text-[14px] font-bold tracking-[0.04em] uppercase">
                      Standard Scale
                    </th>
                    <th className="w-[14.8%] bg-[#ff4f00] px-3 py-4 text-center text-[14px] font-extrabold tracking-[0.05em] text-white uppercase">
                      <div>Customised Enterprise</div>
                      <div className="mt-0.5 text-[10px] font-bold tracking-[0.08em] text-white/95">
                        ★ MOST POPULAR
                      </div>
                    </th>
                    <th className="w-[14.8%] px-3 py-4 text-center text-[14px] font-bold tracking-[0.04em] uppercase">
                      Enterprise
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#001845]/[0.06]">
                  {ERP_FEATURE_MATRIX.map((row, idx) => (
                    <tr
                      key={row.feature}
                      className={`transition-colors hover:bg-[#ff4f00]/[0.03] ${
                        idx % 2 === 0 ? "bg-[#F8FAFC]" : "bg-white"
                      }`}
                    >
                      <td className="py-3.5 pr-4 pl-6 text-[13.5px] leading-[1.45] font-medium text-[#001845]">
                        <div className="inline-flex items-center gap-2">
                          <span>{row.feature}</span>
                          {row.infoTooltip && (
                            <span
                              title={row.infoTooltip}
                              className="group/tip relative inline-flex h-4 w-4 shrink-0 cursor-help items-center justify-center rounded-full bg-[#ff4f00] text-[10px] font-bold text-white"
                            >
                              ?
                              <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 hidden w-56 -translate-x-1/2 rounded-[8px] bg-[#001845] px-3 py-2 text-center text-[11.5px] leading-[1.4] font-normal text-white shadow-[0_8px_20px_rgba(0,24,69,0.28)] group-hover/tip:block">
                                {row.infoTooltip}
                              </span>
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-3 py-3.5 text-center align-middle">
                        <MatrixCellContent value={row.basic} />
                      </td>
                      <td className="px-3 py-3.5 text-center align-middle">
                        <MatrixCellContent value={row.growth} />
                      </td>
                      <td className="px-3 py-3.5 text-center align-middle">
                        <MatrixCellContent value={row.scale} />
                      </td>
                      <td className="bg-[#ff4f00]/[0.04] px-3 py-3.5 text-center align-middle">
                        <MatrixCellContent value={row.customisedEnterprise} isPopularCol />
                      </td>
                      <td className="px-3 py-3.5 text-center align-middle">
                        <MatrixCellContent value={row.enterprise} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO SHOWCASE SECTION - CENTERED HEADER & OVERLAPPING BANNER STAGE */}
      <section
        ref={videoSectionRef}
        className={`relative -mt-6 overflow-hidden bg-white pt-4 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] sm:-mt-10 sm:pt-6 ${
          isVideoSectionVisible
            ? "translate-x-0 opacity-100"
            : "translate-x-24 opacity-0"
        }`}
      >
        {/* Bottom Full-Width Solid Accent Band Behind Lower Half of Video */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[210px] bg-[#001845] sm:h-[290px] lg:h-[340px]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-3 pb-14 sm:px-5 sm:pb-20">
          {/* Top Centered Header Stack */}
          <div className="mx-auto flex max-w-[1040px] flex-col items-center text-center">
            <h2 className="erp-hero-marker text-[32px] leading-[1.14] tracking-[0.02em] text-[#0F172A] sm:whitespace-nowrap sm:text-[42px] lg:text-[48px]">
              Elevate{" "}
              <span className="text-[#ff4f00]">How Your Teams</span>{" "}
              Operate.
            </h2>

            <p className="mx-auto mt-4 max-w-[660px] text-[15.5px] leading-[1.7] text-[#6B7280] sm:text-[16.5px]">
              Streamline your enterprise operations with unified ERP workflows and real-time visibility. We empower every department to execute faster and make data-backed decisions across your entire business.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
              <Link
                href="/try-free"
                className="inline-flex items-center justify-center rounded-full bg-[#ff4f00] px-7 py-3 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(255,79,0,0.28)] transition-colors hover:bg-[#001845]"
              >
                Connect us
              </Link>

              <Link
                href="/erp/modules"
                className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111827] transition-colors hover:text-[#ff4f00]"
              >
                <span>View more</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Wide Rounded Video Container Straddling White Top & Navy Bottom Band */}
          <div className="mt-10 sm:mt-14">
            <div
              onClick={() => setIsVideoPlaying((prev) => !prev)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsVideoPlaying((prev) => !prev);
                }
              }}
              aria-label={isVideoPlaying ? "Pause video" : "Play video"}
              className="group relative cursor-pointer overflow-hidden rounded-[22px] bg-[#111827] shadow-[0_24px_60px_rgba(0,24,69,0.25)]"
            >
              <video
                ref={videoRef}
                src="/video1.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="aspect-[16/9] w-full object-cover"
              >
                <source src="/video1.mp4" type="video/mp4" />
              </video>

              {/* Centered Translucent Play / Pause Circle Overlay */}
              <div
                className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                  isVideoPlaying
                    ? "opacity-85 group-hover:opacity-100"
                    : "opacity-100"
                }`}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/60 bg-black/35 text-white shadow-[0_8px_28px_rgba(0,0,0,0.3)] backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
                  {isVideoPlaying ? (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <rect x="6" y="5" width="4" height="14" rx="1" />
                      <rect x="14" y="5" width="4" height="14" rx="1" />
                    </svg>
                  ) : (
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="ml-0.5"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: AN UNBROKEN OPERATIONAL PIPELINE (AFTER VIDEO SECTION)
         ===================================================================== */}
      <section className="relative overflow-hidden bg-white pt-4 pb-16 text-[#0F172A] sm:pt-6 sm:pb-24">
        <div className="mx-auto max-w-[1320px] px-3 sm:px-5">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Column: Heading, Horizontal Tabs & Stage Cards */}
            <div className="lg:col-span-5">
              <h2 className="erp-hero-marker text-[32px] leading-[1.14] tracking-[0.02em] text-[#0F172A] sm:text-[40px]">
                An Unbroken
                <br />
                Operational Pipeline
              </h2>
              <p className="mt-3.5 max-w-[420px] text-[14.5px] leading-[1.6] text-[#475569]">
                Fulfill operational ERP workflows from setup to continuous ledger posting.
              </p>

              {/* Horizontal Tab Strip */}
              <div className="mt-7 flex flex-wrap items-center gap-5 border-b border-[#E2E8F0] text-[12px] font-semibold">
                {pipelineItems.map((item, idx) => (
                  <button
                    key={item.tab}
                    type="button"
                    onClick={() => setActivePipelineTab(idx)}
                    className={`cursor-pointer border-b-2 pb-2.5 transition-colors ${
                      activePipelineTab === idx
                        ? "border-[#0F172A] text-[#0F172A]"
                        : "border-transparent text-[#64748B] hover:text-[#0F172A]"
                    }`}
                  >
                    {item.tab}
                  </button>
                ))}
              </div>

              {/* Vertical Pipeline Stage List */}
              <div className="mt-5 space-y-3">
                {pipelineItems.map((item, idx) => {
                  const isActive = activePipelineTab === idx;
                  return (
                    <div
                      key={item.title}
                      onClick={() => setActivePipelineTab(idx)}
                      className={`cursor-pointer rounded-[10px] border px-4 py-3.5 transition-all ${
                        isActive
                          ? "border-[#ff4f00]/40 bg-[#ff4f00]/[0.06] shadow-[0_2px_8px_rgba(255,79,0,0.08)]"
                          : "border-transparent bg-transparent hover:bg-[#ff4f00]/[0.04]"
                      }`}
                    >
                      <div className="text-[13.5px] font-bold text-[#0F172A]">
                        {item.title}
                      </div>
                      <p className="mt-0.5 text-[12.5px] leading-[1.5] text-[#64748B]">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Grid Canvas With Connected Workflow Cards */}
            <div
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(15, 23, 42, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.045) 1px, transparent 1px)",
                backgroundSize: "34px 34px",
              }}
              className="relative overflow-hidden rounded-[20px] border border-[#E2E8F0] bg-[#FAFBFD] p-6 sm:p-8 lg:col-span-7"
            >
              {/* Subtle Edge Fade */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(255,255,255,0.85)_100%)]"
              />

              {/* Desktop Connected SVG Orthographic Paths & Truck Badges */}
              <svg
                aria-hidden="true"
                viewBox="0 0 640 520"
                fill="none"
                className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
              >
                {/* Path 1: Procurement (Right) -> Truck Badge -> BOM Manufacturing (Top) */}
                <path
                  d="M275 82 H 395"
                  stroke="#ff4f00"
                  strokeWidth="1.6"
                />
                <path
                  d="M425 82 H 460 Q 472 82 472 94 V 162"
                  stroke="#94A3B8"
                  strokeWidth="1.6"
                />
                <circle cx="275" cy="82" r="4" fill="#ff4f00" />
                <circle cx="472" cy="162" r="4" fill="#94A3B8" />
                {/* Top Coral Truck Circle Badge */}
                <circle
                  cx="410"
                  cy="82"
                  r="14"
                  fill="#FFF7ED"
                  stroke="#FDBA74"
                  strokeWidth="1.2"
                />
                <g transform="translate(402, 75)" stroke="#ff4f00" strokeWidth="1.5" fill="none">
                  <rect x="1" y="3" width="9" height="7" rx="1" />
                  <path d="M10 5H13L15 7.5V10H10V5Z" />
                  <circle cx="4" cy="11" r="1.3" fill="#ff4f00" />
                  <circle cx="12.5" cy="11" r="1.3" fill="#ff4f00" />
                </g>

                {/* Path 2: BOM Manufacturing (Left) -> Truck Badge -> POS Sales (Top) */}
                <path
                  d="M365 245 H 280"
                  stroke="#ff4f00"
                  strokeWidth="1.6"
                />
                <path
                  d="M250 245 H 165 Q 153 245 153 257 V 302"
                  stroke="#ff4f00"
                  strokeWidth="1.6"
                />
                <circle cx="365" cy="245" r="4" fill="#ff4f00" />
                <circle cx="153" cy="302" r="4" fill="#ff4f00" />
                {/* Middle Coral Truck Circle Badge */}
                <circle
                  cx="265"
                  cy="245"
                  r="14"
                  fill="#FFF7ED"
                  stroke="#FDBA74"
                  strokeWidth="1.2"
                />
                <g transform="translate(257, 238)" stroke="#ff4f00" strokeWidth="1.5" fill="none">
                  <rect x="1" y="3" width="9" height="7" rx="1" />
                  <path d="M10 5H13L15 7.5V10H10V5Z" />
                  <circle cx="4" cy="11" r="1.3" fill="#ff4f00" />
                  <circle cx="12.5" cy="11" r="1.3" fill="#ff4f00" />
                </g>

                {/* Path 3: BOM Manufacturing (Bottom) -> Cyan Line -> POS Sales (Right) */}
                <path
                  d="M472 288 V 332 Q 472 344 460 344 H 275"
                  stroke="#38BDF8"
                  strokeWidth="1.6"
                />
                <circle cx="472" cy="288" r="4" fill="#38BDF8" />
                <circle cx="275" cy="344" r="4" fill="#38BDF8" />

                {/* Path 4: POS Sales (Bottom) -> Double-Entry Ledgers (Left) */}
                <path
                  d="M153 414 V 448 Q 153 460 165 460 H 365"
                  stroke="#94A3B8"
                  strokeWidth="1.6"
                />
                <path
                  d="M275 344 H 312 Q 324 344 324 356 V 426 Q 324 438 336 438 H 365"
                  stroke="#38BDF8"
                  strokeWidth="1.6"
                />
                <circle cx="153" cy="414" r="4" fill="#94A3B8" />
                <circle cx="365" cy="438" r="4" fill="#38BDF8" />
                <circle cx="365" cy="460" r="4" fill="#94A3B8" />
              </svg>

              {/* 4 Connected Node Cards */}
              <div className="relative z-10 grid grid-cols-1 gap-5 md:h-[465px] md:block">
                {/* Node 1: Procurement (Top-Left) */}
                <div
                  onClick={() => setActivePipelineTab(0)}
                  className={`cursor-pointer rounded-[12px] border bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all md:absolute md:top-2 md:left-3 md:w-[245px] ${
                    activePipelineTab === 0
                      ? "border-[#ff4f00] ring-2 ring-[#ff4f00]/15"
                      : "border-[#E2E8F0]"
                  }`}
                >
                  <div className="flex items-center gap-2 text-[12px] font-bold text-[#0F172A]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff4f00" strokeWidth="2">
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    <span>Procurement</span>
                  </div>
                  <div className="mt-2.5 text-[10.5px] text-[#64748B]">Budget</div>
                  <div className="mt-0.5 text-[15px] font-extrabold text-[#0F172A]">
                    $2,974.00
                  </div>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-[10.5px] text-[#64748B]">Replenishment</span>
                    <span className="rounded-full bg-[#10B981]/15 px-2 py-0.5 text-[10px] font-bold text-[#059669]">
                      ↑ 158%
                    </span>
                  </div>
                </div>

                {/* Node 2: BOM Manufacturing (Middle-Right) */}
                <div
                  onClick={() => setActivePipelineTab(1)}
                  className={`cursor-pointer rounded-[12px] border bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all md:absolute md:top-[132px] md:right-3 md:w-[255px] ${
                    activePipelineTab === 1
                      ? "border-[#ff4f00] ring-2 ring-[#ff4f00]/15"
                      : "border-[#E2E8F0]"
                  }`}
                >
                  <div className="flex items-center gap-2 text-[12px] font-bold text-[#0F172A]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff4f00" strokeWidth="2">
                      <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                    </svg>
                    <span>BOM Manufacturing</span>
                  </div>

                  {/* Mini Connected Routing Boxes */}
                  <div className="mt-2.5 flex items-center justify-between gap-1.5 rounded-lg bg-[#F8FAFC] p-2">
                    <span className="h-4 w-12 rounded border border-[#93C5FD] bg-[#DBEAFE]" />
                    <span className="text-[10px] text-[#94A3B8]">→</span>
                    <span className="flex h-6 w-7 items-center justify-center rounded border border-[#CBD5E1] bg-white">
                      <span className="h-3 w-3 rounded-xs border border-[#64748B]" />
                    </span>
                    <span className="text-[10px] text-[#94A3B8]">→</span>
                    <span className="h-4 w-12 rounded border border-[#93C5FD] bg-[#DBEAFE]" />
                  </div>

                  <div className="mt-2.5 flex items-end justify-between">
                    <div className="text-[10.5px] leading-tight text-[#64748B]">
                      Production
                      <br />
                      Quantity
                    </div>
                    <span className="rounded-full bg-[#10B981]/15 px-2 py-0.5 text-[10px] font-bold text-[#059669]">
                      ↑ 83%
                    </span>
                  </div>
                </div>

                {/* Node 3: POS Sales (Bottom-Left) */}
                <div
                  onClick={() => setActivePipelineTab(2)}
                  className={`cursor-pointer rounded-[12px] border bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all md:absolute md:top-[272px] md:left-3 md:w-[245px] ${
                    activePipelineTab === 2
                      ? "border-[#ff4f00] ring-2 ring-[#ff4f00]/15"
                      : "border-[#E2E8F0]"
                  }`}
                >
                  <div className="flex items-center gap-2 text-[12px] font-bold text-[#0F172A]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff4f00" strokeWidth="2">
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    <span>POS Sales</span>
                  </div>
                  <div className="mt-2.5 text-[10.5px] text-[#64748B]">Subtotal</div>
                  <div className="mt-0.5 text-[15px] font-extrabold text-[#0F172A]">
                    $563.00
                  </div>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-[10.5px] text-[#64748B]">Order Flow</span>
                    <span className="rounded-full bg-[#EF4444]/12 px-2 py-0.5 text-[10px] font-bold text-[#DC2626]">
                      ↓ 0.58%
                    </span>
                  </div>
                </div>

                {/* Node 4: Double-Entry Ledgers (Bottom-Right) */}
                <div
                  onClick={() => setActivePipelineTab(3)}
                  className={`cursor-pointer rounded-[12px] border bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all md:absolute md:right-3 md:bottom-2 md:w-[255px] ${
                    activePipelineTab === 3
                      ? "border-[#ff4f00] ring-2 ring-[#ff4f00]/15"
                      : "border-[#E2E8F0]"
                  }`}
                >
                  <div className="flex items-center gap-2 text-[12px] font-bold text-[#0F172A]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff4f00" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                    <span>Double-Entry Ledgers</span>
                  </div>

                  <div className="mt-2.5 divide-y divide-[#F1F5F9] text-[10.5px]">
                    <div className="flex items-center justify-between py-1">
                      <span className="text-[#64748B]">Cash Flow</span>
                      <span className="font-mono font-bold text-[#0F172A]">$763.00</span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-[#64748B]">Vendor Ledger</span>
                      <span className="font-mono font-bold text-[#0F172A]">$283.07</span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[#64748B]">Balance Sheet</span>
                      <span className="font-mono font-bold text-[#0F172A]">$260.00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLACKZERO TECHNOLOGIES - KINETIC VECTOR GROWTH STAGE */}
      <section
        ref={growthStageRef}
        onMouseMove={handleGrowthPointerMove}
        onMouseEnter={() => setCtaHovering(true)}
        onMouseLeave={() => {
          setCtaHovering(false);
          setCtaPointer({ x: 0, y: 0 });
        }}
        className="relative -mt-6 overflow-hidden bg-white pt-0 pb-24 text-center sm:-mt-10 sm:pt-0 sm:pb-32"
      >
        {/* Kinetic Coordinate Crosshairs & Signal Ripples (Zero Static Cards/Boxes) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            style={{
              transform: `translate3d(${(ctaPointer.x * 22).toFixed(1)}px, ${(ctaPointer.y * 16).toFixed(1)}px, 0)`,
            }}
            className="relative flex h-[360px] w-[360px] items-center justify-center transition-transform duration-300 ease-out sm:h-[460px] sm:w-[460px]"
          >
            <span className="signal-ripple-expand absolute h-44 w-44 rounded-full border border-[#ff4f00]/35" />
            <span
              style={{ animationDelay: "1.3s" }}
              className="signal-ripple-expand absolute h-44 w-44 rounded-full border border-[#001845]/25"
            />
            <span className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#001845]/12 to-transparent" />
            <span className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-[#001845]/12 to-transparent" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-3 sm:px-5">
          {/* Headline for BlackZero Technologies */}
          <div className="relative mx-auto inline-flex flex-col items-center">
            <h3
              style={{
                transform: `translate3d(${(ctaPointer.x * 12).toFixed(1)}px, ${(ctaPointer.y * 8).toFixed(1)}px, 0)`,
              }}
              className="erp-hero-marker mb-7 text-[36px] leading-[1.15] tracking-[0.02em] text-[#111827] transition-transform duration-200 ease-out sm:text-[50px] lg:text-[60px]"
            >
              <span>Scale Your</span>{" "}
              <span className="relative inline-block">
                <span className="text-[#ff4f00]">Operations</span>
                <span
                  aria-hidden="true"
                  className={`mx-auto mt-1 block h-[4px] rounded-full bg-gradient-to-r from-[#ff4f00] via-[#001845] to-[#ff4f00] transition-all duration-300 ${
                    ctaHovering ? "w-full opacity-100" : "w-14 opacity-70"
                  }`}
                />
              </span>{" "}
              <br />
              <span>With BlackZero Technologies</span>
            </h3>
          </div>

          <div className="mt-2 flex flex-col items-center">
            <Link
              href="/try-free"
              style={{
                transform: `translate3d(${(ctaPointer.x * -8).toFixed(1)}px, ${(ctaPointer.y * -5).toFixed(1)}px, 0)`,
              }}
              className="mb-4 inline-flex items-center gap-2.5 rounded-[8px] bg-[#001845] px-9 py-4 text-[18px] font-semibold text-white shadow-[0_10px_26px_rgba(0,24,69,0.22)] transition-all duration-200 hover:bg-[#ff4f00]"
            >
              <span>Start with BlackZero</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <svg
              width="15"
              height="29"
              viewBox="0 0 15 29"
              fill="none"
              className="mx-auto mb-2 block text-[#ff4f00]"
            >
              <path
                d="M4.58212 13.8119C3.01608 13.7248 1.50804 13.6668 0 13.5798C0.261007 12.0131 0.145013 10.2434 0.870031 8.96687C2.34907 6.3558 4.14711 3.88978 6.03216 1.56882C7.88821 -0.694108 9.42526 -0.491024 10.8463 2.06203C12.2673 4.58607 13.7464 7.11011 14.7614 9.80822C15.2834 11.1718 14.7904 12.9125 14.7614 14.4791C13.1954 14.3341 11.6003 14.16 10.0923 14.015C10.0923 17.1192 10.0343 21.0068 10.0923 24.8654C10.1503 26.9253 9.88929 28.8981 7.51123 28.9851C4.90116 29.0722 4.49511 27.0703 4.52411 24.8654C4.58211 21.0358 4.52411 17.2063 4.52411 13.8409L4.58212 13.8119Z"
                fill="currentColor"
              />
            </svg>

            <small className="erp-editorial-copy block text-[14px] leading-[1.55] text-[#495057]">
              Custom software, ERP, CRM &amp; AI workflows · Built for precision
              <br />
              BlackZero Technologies — Engineering connected enterprise platforms
            </small>
          </div>
        </div>
      </section>
    </main>
  );
}