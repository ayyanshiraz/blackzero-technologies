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
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#A75D20]/15 text-[#A75D20]">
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
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0B0A08]/10 text-[#0B0A08]/45">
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
        className="inline-flex items-center gap-1 rounded-full border border-[#E7A16D]/45 bg-[#E7A16D]/12 px-3 py-1 text-[12px] font-semibold text-[#A75D20] transition-colors hover:bg-[#A75D20] hover:text-white active:bg-[#A75D20] active:text-white"
      >
        <span>Request details</span>
      </Link>
    );
  }

  return (
    <span
      className={`inline-block max-w-[175px] text-center text-[12.5px] leading-[1.45] font-semibold ${
        isPopularCol ? "text-[#A75D20]" : "text-[#0B0A08]"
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
      { threshold: 0.05 }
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
          if (entry.isIntersecting) {
            setIsVideoSectionVisible(true);
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function updateGrowthPointer(clientX: number, clientY: number) {
    const el = growthStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((clientY - rect.top) / rect.height - 0.5) * 2;
    setCtaPointer({ x: nx, y: ny });
  }

  function handleGrowthPointerMove(e: React.MouseEvent<HTMLDivElement>) {
    updateGrowthPointer(e.clientX, e.clientY);
  }

  function handleGrowthTouchMove(e: React.TouchEvent<HTMLDivElement>) {
    if (e.touches.length > 0) {
      updateGrowthPointer(e.touches[0].clientX, e.touches[0].clientY);
    }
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
    <main className="relative min-h-screen overflow-hidden bg-[#F5F2ED] text-[#0B0A08] antialiased selection:bg-[#A75D20] selection:text-white">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Inter:wght@300;400;500;600;700&family=Merriweather:wght@400;700;900&display=swap");

        .erp-hero-marker {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          text-shadow: 3px 3px 0px rgba(167, 93, 32, 0.14);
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

      <section className="relative flex flex-col items-center justify-start overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F5F2ED] to-[#FFFFFF] pt-4 pb-12 sm:min-h-screen sm:pt-6 sm:pb-32">
        {/* Left Architectural Grid Overlay */}
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(167, 93, 32, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(167, 93, 32, 0.07) 1px, transparent 1px)",
            backgroundSize: "58px 58px",
          }}
          className="pointer-events-none absolute top-16 left-0 h-[560px] w-[48%] [mask-image:radial-gradient(ellipse_at_left_center,black_25%,transparent_78%)]"
        />

        {/* Ambient Warm Peach & Burnt Orange Backlight Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[38%] left-1/2 h-[440px] w-[880px] -translate-x-1/2 rounded-full bg-[#E7A16D]/[0.14] blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 left-1/2 h-[220px] w-[520px] -translate-x-1/2 rounded-full bg-[#A75D20]/[0.08] blur-[110px]"
        />

        {/* Hero Copy & CTA Header */}
        <div className="relative z-10 mx-auto max-w-[1120px] px-6 text-center">
          <div className="text-[11px] font-bold tracking-[0.16em] text-[#A75D20] uppercase sm:text-[12px]">
            BLACKZERO ERP PLATFORM — THE ALL-IN-ONE ENTERPRISE ENGINE
          </div>

          <h1 className="erp-hero-marker mx-auto mt-3.5 max-w-[1040px] text-[34px] leading-[1.13] tracking-[0.02em] text-[#0B0A08] sm:text-[50px] lg:text-[56px]">
            <span className="sm:whitespace-nowrap">Run Every Enterprise Operation</span>
            <br />
            On One Synchronized Core.
          </h1>

          <p className="mx-auto mt-4 max-w-[580px] text-[14.5px] leading-[1.6] text-[#0B0A08]/75 sm:text-[16px]">
            Unified, fast, and completely predictable.
            <br />
            No per-seat traps, no data silos engineered for precision.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/schedule-a-demo"
              className="rounded-[7px] bg-[#A75D20] px-6 py-3 text-[13.5px] font-semibold text-white shadow-[0_8px_24px_rgba(167,93,32,0.3)] transition-all hover:bg-[#E7A16D] active:bg-[#E7A16D]"
            >
              Book a Live Demo
            </Link>
            <Link
              href="/erp/modules"
              className="rounded-[7px] border border-[#F0D4BB] bg-[#FFFFFF] px-6 py-3 text-[13.5px] font-semibold text-[#0B0A08] shadow-sm transition-all hover:border-[#A75D20] hover:bg-[#F5F2ED] active:border-[#A75D20] active:bg-[#F5F2ED]"
            >
              Explore All 15 Suites
            </Link>
          </div>
        </div>

        {/* 3D Tilted Isometric Enterprise Dashboard Stage (Static Fixed Position, No Hover Animation) */}
       {/* 3D Tilted Isometric Enterprise Dashboard Stage (Static Fixed Position, No Hover Animation) */}
        <div className="relative z-10 mx-auto mt-14 w-full max-w-[1280px] px-10 sm:mt-16 sm:px-8">
          {/* Ambient Peach & Burnt Orange Glow Spots Behind Dashboard Image */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-8 left-[6%] z-0 h-[320px] w-[420px] rounded-full bg-[#E7A16D]/[0.24] blur-[95px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 right-[8%] z-0 h-[300px] w-[400px] rounded-full bg-[#A75D20]/[0.22] blur-[95px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 left-[14%] z-0 h-[280px] w-[380px] rounded-full bg-[#A75D20]/[0.18] blur-[95px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 right-[12%] z-0 h-[300px] w-[420px] rounded-full bg-[#E7A16D]/[0.22] blur-[95px]"
          />

          {/* Left & Right Glowing Circuit Board Trace Lines Centered Vertically on Dashboard (Desktop & Mobile) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 520"
            preserveAspectRatio="none"
            fill="none"
            className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[110%] w-screen max-w-none -translate-x-1/2 -translate-y-1/2 opacity-90 sm:h-auto"
          >
            {/* Left Circuit Traces */}
            <path
              d="M0 190 H 115 L 160 155 H 275"
              stroke="#D6B69C"
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="115" cy="190" r="3" fill="#E7A16D" />
            <circle cx="275" cy="155" r="4" fill="#FFFFFF" stroke="#E7A16D" strokeWidth="1.8" />

            <path
              d="M0 245 H 130 L 180 205 H 295"
              stroke="#D6B69C"
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="130" cy="245" r="3" fill="#E7A16D" />
            <circle cx="295" cy="205" r="4" fill="#FFFFFF" stroke="#E7A16D" strokeWidth="1.8" />

            <path
              d="M0 305 H 95 L 145 265 H 265"
              stroke="#D6B69C"
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="265" cy="265" r="3.5" fill="#A75D20" />

            <path
              d="M0 355 H 120 L 165 320 H 250"
              stroke="#D6B69C"
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="120" cy="355" r="3" fill="#A75D20" />

            {/* Right Circuit Traces */}
            <path
              d="M1440 165 H 1320 L 1275 200 H 1155"
              stroke="#D6B69C"
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="1320" cy="165" r="3" fill="#E7A16D" />
            <circle cx="1155" cy="200" r="4" fill="#FFFFFF" stroke="#E7A16D" strokeWidth="1.8" />

            <path
              d="M1440 220 H 1300 L 1250 260 H 1135"
              stroke="#D6B69C"
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="1300" cy="220" r="3" fill="#E7A16D" />
            <circle cx="1135" cy="260" r="4" fill="#FFFFFF" stroke="#E7A16D" strokeWidth="1.8" />

            <path
              d="M1440 280 H 1335 L 1285 320 H 1175"
              stroke="#D6B69C"
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="1175" cy="320" r="3.5" fill="#A75D20" />

            <path
              d="M1440 330 H 1315 L 1270 365 H 1190"
              stroke="#D6B69C"
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="1315" cy="330" r="3" fill="#A75D20" />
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
        className="relative mt-0 overflow-hidden bg-[#FFFFFF] pt-10 pb-16 text-[#0B0A08] sm:-mt-16 sm:pt-0 sm:pb-24"
      >
        <div className="mx-auto max-w-[1320px] px-3 sm:px-5">
          {/* Section Heading */}
          <div
            className={`mb-10 text-center transition-all duration-700 ease-out ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <div className="text-[11px] font-bold tracking-[0.16em] text-[#A75D20] uppercase sm:text-[12px]">
              MODULAR ARCHITECTURE
            </div>
            <h2 className="erp-hero-marker mx-auto mt-2.5 max-w-[1040px] text-[30px] leading-[1.15] tracking-[0.02em] text-[#0B0A08] sm:whitespace-nowrap sm:text-[42px] lg:text-[48px]">
              15 Integrated Enterprise &amp; HR Suites
            </h2>
            <p className="mx-auto mt-3 max-w-[580px] text-[14.5px] leading-[1.6] text-[#0B0A08]/75 sm:text-[16px]">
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
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#F0D4BB]/25 bg-[#2A1A10] p-5 pb-0 text-white shadow-[0_14px_32px_rgba(42,26,16,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#E7A16D]/75 hover:shadow-[0_22px_44px_rgba(42,26,16,0.28)] active:-translate-y-1.5 active:border-[#E7A16D]/75 active:shadow-[0_22px_44px_rgba(42,26,16,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#3a2417] text-[#E7A16D] transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="19" y1="5" x2="5" y2="19" />
                    <circle cx="6.5" cy="6.5" r="2.5" />
                    <circle cx="17.5" cy="17.5" r="2.5" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div className="pb-5">
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#E7A16D] group-active:text-[#E7A16D]">Accounts</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[#F5F2ED]/75">
                    Double-Entry Ledger
                    <br />
                    Balance Sheets
                  </p>
                </div>
                <svg width="132" height="92" viewBox="0 0 132 92" fill="none" className="shrink-0 transition-transform duration-300 group-hover:translate-y-[-2px] group-active:translate-y-[-2px]">
                  <path
                    d="M4 92V10C4 6.68629 6.68629 4 10 4H122C125.314 4 128 6.68629 128 10V92"
                    fill="#3a2417"
                    stroke="rgba(240,212,187,0.2)"
                    strokeWidth="1.2"
                  />
                  <rect x="13" y="13" width="38" height="3.5" rx="1.75" fill="#D6B69C" />
                  <rect x="82" y="13" width="12" height="2.5" rx="1.25" fill="#8E6C56" />
                  <rect x="102" y="13" width="14" height="2.5" rx="1.25" fill="#8E6C56" />
                  <line x1="4" y1="23" x2="128" y2="23" stroke="rgba(240,212,187,0.12)" strokeWidth="1" />
                  <rect x="13" y="31" width="34" height="3.5" rx="1.75" fill="#F0D4BB" opacity="0.65" />
                  <rect x="82" y="31" width="12" height="3.5" rx="1.75" fill="#E7A16D" />
                  <rect x="102" y="31" width="14" height="3.5" rx="1.75" fill="#F0D4BB" />
                  <rect x="13" y="44" width="44" height="3.5" rx="1.75" fill="#F0D4BB" opacity="0.55" />
                  <rect x="82" y="44" width="12" height="3.5" rx="1.75" fill="#E7A16D" />
                  <rect x="102" y="44" width="14" height="3.5" rx="1.75" fill="#F0D4BB" />
                  <rect x="13" y="57" width="30" height="3.5" rx="1.75" fill="#F0D4BB" opacity="0.55" />
                  <rect x="82" y="57" width="12" height="3.5" rx="1.75" fill="#A75D20" />
                  <rect x="102" y="57" width="14" height="3.5" rx="1.75" fill="#F0D4BB" />
                  <rect x="13" y="70" width="38" height="3.5" rx="1.75" fill="#F0D4BB" opacity="0.5" />
                  <rect x="82" y="70" width="12" height="3.5" rx="1.75" fill="#E7A16D" />
                  <rect x="102" y="70" width="14" height="3.5" rx="1.75" fill="#F0D4BB" />
                  <rect x="13" y="83" width="28" height="3.5" rx="1.75" fill="#F0D4BB" opacity="0.4" />
                  <rect x="82" y="83" width="12" height="3.5" rx="1.75" fill="#A75D20" />
                  <rect x="102" y="83" width="14" height="3.5" rx="1.75" fill="#F0D4BB" />
                </svg>
              </div>
            </div>

            {/* 2. Selling */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#F0D4BB]/25 bg-[#2A1A10] p-5 pb-0 text-white shadow-[0_14px_32px_rgba(42,26,16,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#E7A16D]/75 hover:shadow-[0_22px_44px_rgba(42,26,16,0.28)] active:-translate-y-1.5 active:border-[#E7A16D]/75 active:shadow-[0_22px_44px_rgba(42,26,16,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#3a2417] text-[#E7A16D] transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div className="pb-5">
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#E7A16D] group-active:text-[#E7A16D]">Selling</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[#F5F2ED]/75">
                    CRM, Pipeline
                    <br />
                    Quotations
                  </p>
                </div>
                <svg width="132" height="92" viewBox="0 0 132 92" fill="none" className="shrink-0 transition-transform duration-300 group-hover:translate-y-[-2px] group-active:translate-y-[-2px]">
                  <path
                    d="M4 92V10C4 6.68629 6.68629 4 10 4H122C125.314 4 128 6.68629 128 10V92"
                    fill="#3a2417"
                    stroke="rgba(240,212,187,0.2)"
                    strokeWidth="1.2"
                  />
                  <rect x="12" y="11" width="66" height="4" rx="2" fill="#8E6C56" />
                  <line x1="4" y1="21" x2="128" y2="21" stroke="rgba(240,212,187,0.12)" strokeWidth="1" />
                  <line x1="30" y1="21" x2="30" y2="92" stroke="rgba(240,212,187,0.12)" strokeWidth="1" />
                  <circle cx="17" cy="31" r="2.2" stroke="#D6B69C" strokeWidth="1.2" />
                  <path d="M14 45H20L18 48V51L16 50V48L14 45Z" stroke="#D6B69C" strokeWidth="1.1" />
                  <rect x="14.5" y="60" width="5" height="6" rx="1" stroke="#D6B69C" strokeWidth="1.1" />
                  <rect x="38" y="30" width="32" height="3.5" rx="1.75" fill="#F0D4BB" opacity="0.65" />
                  <rect x="92" y="28" width="26" height="7" rx="3.5" fill="#E7A16D" />
                  <rect x="38" y="46" width="26" height="3.5" rx="1.75" fill="#F0D4BB" opacity="0.55" />
                  <rect x="92" y="44" width="26" height="7" rx="3.5" fill="#F0D4BB" />
                  <rect x="38" y="62" width="34" height="3.5" rx="1.75" fill="#F0D4BB" opacity="0.55" />
                  <rect x="92" y="60" width="26" height="7" rx="3.5" fill="#A75D20" />
                  <rect x="38" y="78" width="24" height="3.5" rx="1.75" fill="#F0D4BB" opacity="0.45" />
                  <rect x="92" y="76" width="26" height="7" rx="3.5" fill="#8E6C56" />
                </svg>
              </div>
            </div>

            {/* 3. Buying */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#F0D4BB]/25 bg-[#2A1A10] p-5 pb-0 text-white shadow-[0_14px_32px_rgba(42,26,16,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#E7A16D]/75 hover:shadow-[0_22px_44px_rgba(42,26,16,0.28)] active:-translate-y-1.5 active:border-[#E7A16D]/75 active:shadow-[0_22px_44px_rgba(42,26,16,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#3a2417] text-[#E7A16D] transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div className="pb-5">
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#E7A16D] group-active:text-[#E7A16D]">Buying</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[#F5F2ED]/75">
                    Procurement
                    <br />
                    Purchase Orders
                  </p>
                </div>
                <svg width="132" height="92" viewBox="0 0 132 92" fill="none" className="shrink-0 transition-transform duration-300 group-hover:translate-y-[-2px] group-active:translate-y-[-2px]">
                  <path
                    d="M4 92V10C4 6.68629 6.68629 4 10 4H122C125.314 4 128 6.68629 128 10V92"
                    fill="#3a2417"
                    stroke="rgba(240,212,187,0.2)"
                    strokeWidth="1.2"
                  />
                  <rect x="14" y="16" width="11" height="10" rx="2" fill="#A75D20" />
                  <rect x="14" y="14" width="7" height="3" rx="1" fill="#E7A16D" />
                  <rect x="92" y="19" width="24" height="4" rx="2" fill="#8E6C56" />
                  <rect x="14" y="38" width="46" height="3.5" rx="1.75" fill="#F0D4BB" opacity="0.6" />
                  <rect x="14" y="50" width="58" height="3.5" rx="1.75" fill="#F0D4BB" opacity="0.5" />
                  <rect x="14" y="62" width="42" height="3.5" rx="1.75" fill="#F0D4BB" opacity="0.45" />
                  <rect x="96" y="42" width="20" height="3.5" rx="1.75" fill="#D6B69C" />
                  <rect x="102" y="53" width="14" height="3.5" rx="1.75" fill="#D6B69C" />
                  <rect x="90" y="64" width="26" height="3.5" rx="1.75" fill="#F0D4BB" />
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
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#F0D4BB]/25 bg-[#2A1A10] p-5 text-white shadow-[0_14px_32px_rgba(42,26,16,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#E7A16D]/75 hover:shadow-[0_22px_44px_rgba(42,26,16,0.28)] active:-translate-y-1.5 active:border-[#E7A16D]/75 active:shadow-[0_22px_44px_rgba(42,26,16,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#3a2417] text-[#E7A16D] transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                    <line x1="12" y1="22.08" x2="12" y2="12" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#E7A16D] group-active:text-[#E7A16D]">Stock</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[#F5F2ED]/75">
                    Multi-Warehouse Inventory
                    <br />
                    Barcode Tracking
                  </p>
                </div>
                <svg width="108" height="68" viewBox="0 0 108 68" fill="none" className="shrink-0">
                  <path d="M18 6H10C7.79086 6 6 7.79086 6 10V18" stroke="#E7A16D" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M90 6H98C100.209 6 102 7.79086 102 10V18" stroke="#E7A16D" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M18 62H10C7.79086 62 6 60.2091 6 58V50" stroke="#E7A16D" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M90 62H98C100.209 62 102 60.2091 102 58V50" stroke="#E7A16D" strokeWidth="2.2" strokeLinecap="round" />
                  <rect x="20" y="14" width="3" height="40" fill="#F0D4BB" opacity="0.65" />
                  <rect x="26" y="14" width="1.5" height="40" fill="#D6B69C" opacity="0.5" />
                  <rect x="30" y="14" width="4" height="40" fill="#F5F2ED" opacity="0.7" />
                  <rect x="37" y="14" width="2" height="40" fill="#D6B69C" opacity="0.5" />
                  <rect x="42" y="14" width="3.5" height="40" fill="#F5F2ED" opacity="0.75" />
                  <rect x="48" y="14" width="1.5" height="40" fill="#D6B69C" opacity="0.5" />
                  <rect x="52" y="14" width="4.5" height="40" fill="#FFFFFF" opacity="0.8" />
                  <rect x="59" y="14" width="2" height="40" fill="#D6B69C" opacity="0.5" />
                  <rect x="64" y="14" width="3" height="40" fill="#F5F2ED" opacity="0.7" />
                  <rect x="70" y="14" width="1.5" height="40" fill="#D6B69C" opacity="0.5" />
                  <rect x="74" y="14" width="4" height="40" fill="#F5F2ED" opacity="0.75" />
                  <rect x="81" y="14" width="2" height="40" fill="#D6B69C" opacity="0.5" />
                  <rect x="85" y="14" width="3" height="40" fill="#F0D4BB" opacity="0.65" />
                  <g className="anim-barcode-laser">
                    <rect x="10" y="31" width="88" height="6" fill="#E7A16D" opacity="0.28" />
                    <line x1="8" y1="34" x2="100" y2="34" stroke="#E7A16D" strokeWidth="2.2" strokeLinecap="round" />
                  </g>
                </svg>
              </div>
            </div>

            {/* 5. Manufacturing (Wide 2-Column Featured Bento Card) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#F0D4BB]/25 bg-[#2A1A10] p-5 text-white shadow-[0_14px_32px_rgba(42,26,16,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#E7A16D]/75 hover:shadow-[0_22px_44px_rgba(42,26,16,0.28)] active:-translate-y-1.5 active:border-[#E7A16D]/75 active:shadow-[0_22px_44px_rgba(42,26,16,0.28)] md:col-span-2">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#3a2417] text-[#E7A16D] transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                  </svg>
                </div>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="shrink-0">
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#E7A16D] group-active:text-[#E7A16D]">Manufacturing</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[#F5F2ED]/75">
                    BOM, Work Orders
                    <br />
                    Shop Floor
                  </p>
                </div>

                <div className="flex flex-1 items-center justify-end gap-3">
                  <svg
                    width="220"
                    height="118"
                    viewBox="0 0 220 118"
                    fill="none"
                    className="hidden shrink-0 sm:block"
                  >
                    <polygon points="48,108 214,24 214,42 78,112" fill="#1F130B" stroke="#6E4730" strokeWidth="1" />
                    <line x1="60" y1="106" x2="212" y2="28" stroke="#E7A16D" strokeWidth="1.5" strokeOpacity="0.65" />
                    <line x1="72" y1="110" x2="214" y2="38" stroke="#D6B69C" strokeWidth="1" strokeDasharray="4 3" />

                    <polygon points="28,62 64,44 92,58 56,76" fill="#4A2F1F" stroke="#6E4730" strokeWidth="1" />
                    <polygon points="28,62 56,76 56,98 28,84" fill="#2A1A10" stroke="#6E4730" strokeWidth="1" />
                    <polygon points="56,76 92,58 92,80 56,98" fill="#3a2417" stroke="#6E4730" strokeWidth="1" />
                    <ellipse cx="48" cy="54" rx="10" ry="6" fill="#6E4730" />
                    <ellipse cx="66" cy="46" rx="8" ry="5" fill="#8E6C56" />

                    <polygon points="64,92 114,67 132,76 82,101" fill="#4A2F1F" stroke="#6E4730" strokeWidth="1" />
                    <polygon points="64,92 82,101 82,114 64,105" fill="#2A1A10" />
                    <polygon points="82,101 132,76 132,89 82,114" fill="#3a2417" />

                    <g className="anim-crate-float">
                      <polygon points="104,16 122,25 104,34 86,25" fill="#F0D4BB" />
                      <polygon points="86,25 104,34 104,50 86,41" fill="#A75D20" />
                      <polygon points="122,25 104,34 104,50 122,41" fill="#E7A16D" />

                      <polygon points="142,36 164,47 142,58 120,47" fill="#F5E1CE" />
                      <polygon points="120,47 142,58 142,78 120,67" fill="#A75D20" />
                      <polygon points="164,47 142,58 142,78 164,67" fill="#E7A16D" />

                      <polygon points="184,4 198,11 184,18 170,11" fill="#F0D4BB" />
                      <polygon points="170,11 184,18 184,30 170,23" fill="#A75D20" />
                      <polygon points="198,11 184,18 184,30 198,23" fill="#E7A16D" />

                      <polygon points="204,46 218,53 204,60 190,53" fill="#F0D4BB" />
                      <polygon points="190,53 204,60 204,72 190,65" fill="#A75D20" />
                      <polygon points="218,53 204,60 204,72 218,65" fill="#E7A16D" />
                    </g>
                  </svg>

                  <div className="w-full max-w-[220px] rounded-lg border border-white/[0.12] bg-[#3a2417] p-3">
                    <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5 text-[10.5px] font-semibold text-white/90">
                      <span>Shop Floor</span>
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E7A16D]" />
                    </div>
                    <svg width="192" height="68" viewBox="0 0 192 68" fill="none" className="w-full">
                      <line x1="46" y1="0" x2="46" y2="68" stroke="rgba(240,212,187,0.1)" />
                      <line x1="96" y1="0" x2="96" y2="68" stroke="rgba(240,212,187,0.1)" />
                      <line x1="146" y1="0" x2="146" y2="68" stroke="rgba(240,212,187,0.1)" />
                      <path d="M54 11 H 62 V 27 H 68" stroke="#D6B69C" strokeWidth="1.2" fill="none" />
                      <path d="M108 27 H 114 V 43 H 118" stroke="#D6B69C" strokeWidth="1.2" fill="none" />
                      <path d="M156 43 H 160 V 59 H 142" stroke="#D6B69C" strokeWidth="1.2" fill="none" />
                      <rect x="6" y="6" width="48" height="9" rx="4.5" fill="#F0D4BB" />
                      <rect x="68" y="22" width="40" height="9" rx="4.5" fill="#8E6C56" />
                      <rect x="116" y="38" width="42" height="9" rx="4.5" fill="#E7A16D" />
                      <rect x="142" y="54" width="44" height="9" rx="4.5" fill="#A75D20" />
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
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#F0D4BB]/25 bg-[#2A1A10] p-5 text-white shadow-[0_14px_32px_rgba(42,26,16,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#E7A16D]/75 hover:shadow-[0_22px_44px_rgba(42,26,16,0.28)] active:-translate-y-1.5 active:border-[#E7A16D]/75 active:shadow-[0_22px_44px_rgba(42,26,16,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#3a2417] text-[#E7A16D] transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#E7A16D] group-active:text-[#E7A16D]">Projects</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[#F5F2ED]/75">
                    Gantt Charts
                    <br />
                    Timesheets
                  </p>
                </div>
                <svg width="108" height="68" viewBox="0 0 108 68" fill="none" className="shrink-0">
                  <line x1="16" y1="6" x2="16" y2="62" stroke="#D6B69C" strokeWidth="1.5" />
                  <rect x="16" y="10" width="48" height="10" rx="5" fill="#F0D4BB" className="transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1" />
                  <rect x="30" y="29" width="56" height="10" rx="5" fill="#E7A16D" className="transition-transform duration-300 group-hover:translate-x-1.5 group-active:translate-x-1.5" />
                  <rect x="48" y="48" width="46" height="10" rx="5" fill="#A75D20" className="transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1" />
                </svg>
              </div>
            </div>

            {/* 7. Assets */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#F0D4BB]/25 bg-[#2A1A10] p-5 text-white shadow-[0_14px_32px_rgba(42,26,16,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#E7A16D]/75 hover:shadow-[0_22px_44px_rgba(42,26,16,0.28)] active:-translate-y-1.5 active:border-[#E7A16D]/75 active:shadow-[0_22px_44px_rgba(42,26,16,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#3a2417] text-[#E7A16D] transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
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
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#E7A16D] group-active:text-[#E7A16D]">Assets</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[#F5F2ED]/75">
                    Depreciation
                    <br />
                    Lifecycles
                  </p>
                </div>
                <svg width="68" height="68" viewBox="0 0 68 68" fill="none" className="shrink-0">
                  <defs>
                    <linearGradient id="assetCoralGrad" x1="12" y1="34" x2="54" y2="18" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#A75D20" />
                      <stop offset="100%" stopColor="#E7A16D" />
                    </linearGradient>
                    <linearGradient id="assetCyanGrad" x1="56" y1="34" x2="14" y2="50" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#F0D4BB" />
                      <stop offset="100%" stopColor="#D6B69C" />
                    </linearGradient>
                  </defs>
                  <g className="anim-asset-cycle">
                    <path
                      d="M14 31C15 19 25 11 37 12C43 12.5 48 15 51 19"
                      stroke="url(#assetCoralGrad)"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <polygon points="55,24 53,12 45,19" fill="#E7A16D" />
                    <path
                      d="M54 37C53 49 43 57 31 56C25 55.5 20 53 17 49"
                      stroke="url(#assetCyanGrad)"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <polygon points="13,44 15,56 23,49" fill="#F0D4BB" />
                  </g>
                </svg>
              </div>
            </div>

            {/* 8. Quality */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#F0D4BB]/25 bg-[#2A1A10] p-5 text-white shadow-[0_14px_32px_rgba(42,26,16,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#E7A16D]/75 hover:shadow-[0_22px_44px_rgba(42,26,16,0.28)] active:-translate-y-1.5 active:border-[#E7A16D]/75 active:shadow-[0_22px_44px_rgba(42,26,16,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#3a2417] text-[#E7A16D] transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#E7A16D] group-active:text-[#E7A16D]">Quality</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[#F5F2ED]/75">
                    QA Inspections
                    <br />
                    Certifications
                  </p>
                </div>
                <svg width="96" height="68" viewBox="0 0 96 68" fill="none" className="shrink-0 transition-transform duration-300 group-hover:scale-105 group-active:scale-105">
                  <rect x="6" y="8" width="76" height="48" rx="5" fill="#3a2417" stroke="#8E6C56" strokeWidth="1.5" />
                  <rect x="11" y="13" width="66" height="38" rx="2.5" stroke="#6E4730" strokeWidth="1" />
                  <rect x="28" y="21" width="32" height="3" rx="1.5" fill="#F0D4BB" />
                  <rect x="22" y="28" width="44" height="2.5" rx="1.25" fill="#8E6C56" />
                  <rect x="25" y="34" width="38" height="2.5" rx="1.25" fill="#8E6C56" />
                  <rect x="20" y="42" width="18" height="2.5" rx="1.25" fill="#6E4730" />
                  <polygon points="65,48 62,64 69,60 72,64 72,48" fill="#A75D20" />
                  <polygon points="73,48 73,64 76,60 83,64 79,48" fill="#E7A16D" />
                  <circle cx="72" cy="44" r="10.5" fill="#A75D20" stroke="#F0D4BB" strokeWidth="1.5" />
                  <circle cx="72" cy="44" r="6" fill="#2A1A10" />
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
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#F0D4BB]/25 bg-[#2A1A10] p-5 text-white shadow-[0_14px_32px_rgba(42,26,16,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#E7A16D]/75 hover:shadow-[0_22px_44px_rgba(42,26,16,0.28)] active:-translate-y-1.5 active:border-[#E7A16D]/75 active:shadow-[0_22px_44px_rgba(42,26,16,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#3a2417] text-[#E7A16D] transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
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
                  <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#E7A16D] group-active:text-[#E7A16D]">HR</h3>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-[#F5F2ED]/75">
                    Employee Directory
                    <br />
                    Attendance
                  </p>
                </div>
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="shrink-0 transition-transform duration-300 group-hover:scale-105 group-active:scale-105">
                  <rect x="8" y="12" width="48" height="44" rx="7" fill="#3a2417" stroke="#8E6C56" strokeWidth="1.4" />
                  <path d="M8 19C8 15.134 11.134 12 15 12H49C52.866 12 56 15.134 56 19V25H8V19Z" fill="#6E4730" />
                  <rect x="19" y="7" width="4" height="9" rx="2" fill="#F0D4BB" />
                  <rect x="41" y="7" width="4" height="9" rx="2" fill="#F0D4BB" />
                  <rect x="15" y="31" width="8" height="7" rx="1.5" fill="#6E4730" />
                  <rect x="28" y="31" width="8" height="7" rx="1.5" fill="#E7A16D" />
                  <rect x="41" y="31" width="8" height="7" rx="1.5" fill="#6E4730" />
                  <rect x="15" y="42" width="8" height="7" rx="1.5" fill="#A75D20" />
                  <rect x="28" y="42" width="8" height="7" rx="1.5" fill="#E7A16D" />
                  <rect x="41" y="42" width="8" height="7" rx="1.5" fill="#6E4730" />
                </svg>
              </div>
            </div>

            {/* 10. PayRoll */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#F0D4BB]/25 bg-[#2A1A10] p-5 text-white shadow-[0_14px_32px_rgba(42,26,16,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#E7A16D]/75 hover:shadow-[0_22px_44px_rgba(42,26,16,0.28)] active:-translate-y-1.5 active:border-[#E7A16D]/75 active:shadow-[0_22px_44px_rgba(42,26,16,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#3a2417] text-[#E7A16D] transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="6" width="20" height="12" rx="2" />
                    <circle cx="12" cy="12" r="2" />
                    <path d="M6 12h.01M18 12h.01" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#E7A16D] group-active:text-[#E7A16D]">PayRoll</h3>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-[#F5F2ED]/75">
                    Salary Slips
                    <br />
                    Tax Deductions
                  </p>
                </div>
                <svg width="86" height="58" viewBox="0 0 86 58" fill="none" className="shrink-0 transition-transform duration-300 group-hover:scale-105 group-active:scale-105">
                  <g transform="rotate(-10 44 26)">
                    <rect x="18" y="6" width="60" height="36" rx="6" fill="#4A2F1F" stroke="#8E6C56" strokeWidth="1.2" />
                    <rect x="18" y="14" width="60" height="6" fill="#6E4730" />
                  </g>
                  <rect x="6" y="18" width="62" height="36" rx="6" fill="#3a2417" stroke="#F0D4BB" strokeWidth="1.2" />
                  <rect x="13" y="26" width="16" height="3" rx="1.5" fill="#F0D4BB" />
                  <rect x="13" y="42" width="28" height="3" rx="1.5" fill="#8E6C56" />
                  <circle cx="54" cy="43" r="4" fill="#A75D20" />
                  <circle cx="59" cy="43" r="4" fill="#E7A16D" fillOpacity="0.85" />
                </svg>
              </div>
            </div>

            {/* 11. Performance */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#F0D4BB]/25 bg-[#2A1A10] p-5 text-white shadow-[0_14px_32px_rgba(42,26,16,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#E7A16D]/75 hover:shadow-[0_22px_44px_rgba(42,26,16,0.28)] active:-translate-y-1.5 active:border-[#E7A16D]/75 active:shadow-[0_22px_44px_rgba(42,26,16,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#3a2417] text-[#E7A16D] transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                    <polyline points="16 7 22 7 22 13" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#E7A16D] group-active:text-[#E7A16D]">Performance</h3>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-[#F5F2ED]/75">
                    Appraisals
                    <br />
                    OKRs
                  </p>
                </div>
                <svg width="74" height="58" viewBox="0 0 74 58" fill="none" className="shrink-0">
                  <rect x="8" y="38" width="8" height="15" rx="2" fill="#4A2F1F" />
                  <rect x="21" y="31" width="8" height="22" rx="2" fill="#6E4730" />
                  <rect x="34" y="24" width="8" height="29" rx="2" fill="#8E6C56" />
                  <rect x="47" y="18" width="8" height="35" rx="2" fill="#D6B69C" />
                  <g className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-active:translate-x-0.5 group-active:-translate-y-0.5">
                    <path
                      d="M8 38 L 26 24 L 38 28 L 62 10"
                      stroke="#E7A16D"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <polyline
                      points="52 9 63 9 63 20"
                      stroke="#E7A16D"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </svg>
              </div>
            </div>

            {/* 12. Tenure */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#F0D4BB]/25 bg-[#2A1A10] p-5 text-white shadow-[0_14px_32px_rgba(42,26,16,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#E7A16D]/75 hover:shadow-[0_22px_44px_rgba(42,26,16,0.28)] active:-translate-y-1.5 active:border-[#E7A16D]/75 active:shadow-[0_22px_44px_rgba(42,26,16,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#3a2417] text-[#E7A16D] transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#E7A16D] group-active:text-[#E7A16D]">Tenure</h3>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-[#F5F2ED]/75">
                    Seniority
                    <br />
                    Retention
                  </p>
                </div>
                <svg width="62" height="62" viewBox="0 0 62 62" fill="none" className="shrink-0">
                  <circle cx="31" cy="31" r="22" fill="#3a2417" stroke="#6E4730" strokeWidth="5.5" />
                  <path
                    d="M31 9A22 22 0 1 1 11 41"
                    stroke="#E7A16D"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="31"
                    y1="31"
                    x2="31"
                    y2="18"
                    stroke="#F0D4BB"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    className="anim-clock-hand"
                  />
                  <line
                    x1="31"
                    y1="31"
                    x2="40"
                    y2="36"
                    stroke="#F0D4BB"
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
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#F0D4BB]/25 bg-[#2A1A10] p-5 text-white shadow-[0_14px_32px_rgba(42,26,16,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#E7A16D]/75 hover:shadow-[0_22px_44px_rgba(42,26,16,0.28)] active:-translate-y-1.5 active:border-[#E7A16D]/75 active:shadow-[0_22px_44px_rgba(42,26,16,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#3a2417] text-[#E7A16D] transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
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
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#E7A16D] group-active:text-[#E7A16D]">Recruitment</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[#F5F2ED]/75">
                    ATS
                    <br />
                    Interview Pipelines
                  </p>
                </div>
                <svg width="106" height="60" viewBox="0 0 106 60" fill="none" className="shrink-0">
                  <defs>
                    <linearGradient id="recCoralBody" x1="53" y1="34" x2="53" y2="54" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#E7A16D" />
                      <stop offset="100%" stopColor="#A75D20" />
                    </linearGradient>
                  </defs>
                  <circle cx="24" cy="24" r="6.5" fill="#3a2417" stroke="#F0D4BB" strokeWidth="1.4" />
                  <path d="M10 49C10 40.5 16 36 24 36C32 36 38 40.5 38 49" fill="#3a2417" stroke="#F0D4BB" strokeWidth="1.2" />
                  <circle cx="82" cy="24" r="6.5" fill="#3a2417" stroke="#8E6C56" strokeWidth="1.4" />
                  <path d="M68 49C68 40.5 74 36 82 36C90 36 96 40.5 96 49" fill="#3a2417" stroke="#8E6C56" strokeWidth="1.2" />
                  <g className="transition-transform duration-300 group-hover:-translate-y-0.5 group-active:-translate-y-0.5">
                    <circle cx="53" cy="21" r="8" fill="#A75D20" stroke="#F0D4BB" strokeWidth="1.5" />
                    <path d="M35 52C35 42 42.5 36.5 53 36.5C63.5 36.5 71 42 71 52" fill="url(#recCoralBody)" stroke="#F0D4BB" strokeWidth="1.2" />
                  </g>
                </svg>
              </div>
            </div>

            {/* 14. Tax & Benefits */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#F0D4BB]/25 bg-[#2A1A10] p-5 text-white shadow-[0_14px_32px_rgba(42,26,16,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#E7A16D]/75 hover:shadow-[0_22px_44px_rgba(42,26,16,0.28)] active:-translate-y-1.5 active:border-[#E7A16D]/75 active:shadow-[0_22px_44px_rgba(42,26,16,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#3a2417] text-[#E7A16D] transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="19" y1="5" x2="5" y2="19" />
                    <circle cx="6.5" cy="6.5" r="2.5" />
                    <circle cx="17.5" cy="17.5" r="2.5" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#E7A16D] group-active:text-[#E7A16D]">Tax &amp; Benefits</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[#F5F2ED]/75">
                    Compliance
                    <br />
                    Deductions
                  </p>
                </div>
                <svg width="82" height="66" viewBox="0 0 82 66" fill="none" className="shrink-0">
                  <path
                    d="M14 12C14 8.68629 16.6863 6 20 6H48L58 16V52C58 55.3137 55.3137 58 52 58H20C16.6863 58 14 55.3137 14 52V12Z"
                    fill="#3a2417"
                    stroke="#8E6C56"
                    strokeWidth="1.3"
                  />
                  <text x="24" y="29" fill="#F0D4BB" fontSize="15" fontWeight="800" fontFamily="sans-serif">
                    $
                  </text>
                  <rect x="22" y="37" width="22" height="3" rx="1.5" fill="#8E6C56" />
                  <rect x="22" y="44" width="18" height="3" rx="1.5" fill="#8E6C56" />
                  <g className="anim-shield-pulse">
                    <path
                      d="M58 34L70 39V47C70 54.5 64.8 60.2 58 62.5C51.2 60.2 46 54.5 46 47V39L58 34Z"
                      fill="#A75D20"
                      stroke="#F0D4BB"
                      strokeWidth="1.3"
                    />
                    <polyline
                      points="53 48 56.5 51.5 63.5 44.5"
                      stroke="#2A1A10"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </svg>
              </div>
            </div>

            {/* 15. Expenses */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#F0D4BB]/25 bg-[#2A1A10] p-5 text-white shadow-[0_14px_32px_rgba(42,26,16,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#E7A16D]/75 hover:shadow-[0_22px_44px_rgba(42,26,16,0.28)] active:-translate-y-1.5 active:border-[#E7A16D]/75 active:shadow-[0_22px_44px_rgba(42,26,16,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#3a2417] text-[#E7A16D] transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#E7A16D] group-active:text-[#E7A16D]">Expenses</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[#F5F2ED]/75">
                    Claims
                    <br />
                    Reimbursements
                  </p>
                </div>
                <svg width="96" height="62" viewBox="0 0 96 62" fill="none" className="shrink-0 transition-transform duration-300 group-hover:scale-105 group-active:scale-105">
                  <g transform="rotate(-11 52 28)">
                    <rect x="22" y="6" width="66" height="38" rx="6" fill="#4A2F1F" stroke="#8E6C56" strokeWidth="1.2" />
                    <rect x="22" y="15" width="66" height="7" fill="#6E4730" />
                  </g>
                  <rect x="6" y="20" width="68" height="38" rx="6" fill="#3a2417" stroke="#F0D4BB" strokeWidth="1.2" />
                  <rect x="14" y="28" width="4.5" height="4.5" rx="1" fill="#E7A16D" />
                  <rect x="20" y="28" width="4.5" height="4.5" rx="1" fill="#A75D20" />
                  <rect x="14" y="34" width="4.5" height="4.5" rx="1" fill="#A75D20" />
                  <rect x="20" y="34" width="4.5" height="4.5" rx="1" fill="#E7A16D" />
                  <rect x="44" y="31" width="20" height="3.5" rx="1.75" fill="#8E6C56" />
                  <rect x="14" y="46" width="38" height="3.5" rx="1.75" fill="#F0D4BB" opacity="0.7" />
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
        className="erp-editorial-copy relative overflow-hidden border-t border-[#F0D4BB] bg-[#F5F2ED] py-16 text-[#0B0A08] sm:py-24"
      >
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(rgba(167, 93, 32, 0.14) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
          className="pointer-events-none absolute inset-x-0 top-24 bottom-12 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_80%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-3 sm:px-5">
          {/* Header & Annual Billing Switch */}
          <div className="text-center">
            <h2 className="erp-hero-marker mx-auto text-[36px] leading-[1.14] tracking-[0.02em] text-[#0B0A08] sm:whitespace-nowrap sm:text-[50px] lg:text-[60px]">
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
                    fill="#E7A16D"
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
                    stroke="#2A1A10"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="text-[#A75D20]">.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-[660px] text-[15.5px] leading-[1.68] text-[#0B0A08]/75 sm:text-[16.5px]">
              Start lean with all 15 ERP &amp; HR suites connected from day one, or scale into dedicated enterprise source ownership.
            </p>
          </div>

          {/* Interactive Billing Switch & Launch Offer */}
          <div className="mx-auto mt-12 max-w-[720px]">
            <div className="flex flex-col items-center justify-center">
              <div className="relative flex flex-col items-center">
                <div className="mb-2 flex items-center gap-1.5 text-[#0B0A08]">
                  <span className="erp-handwriting -rotate-3 text-[23px] font-bold leading-none text-[#A75D20]">
                    2 months free on annual
                  </span>
                  <svg
                    aria-hidden="true"
                    width="22"
                    height="20"
                    viewBox="0 0 24 22"
                    fill="none"
                    className="text-[#A75D20]"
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

                <div className="relative inline-grid grid-cols-2 rounded-full border border-[#F0D4BB] bg-[#FFFFFF] p-1">
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-[#2A1A10] shadow-[0_6px_16px_rgba(42,26,16,0.28)] transition-all duration-300 ease-out ${
                      billingCycle === "monthly" ? "left-1" : "left-[calc(50%+2px)]"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setBillingCycle("monthly")}
                    className={`relative z-10 cursor-pointer rounded-full px-5 py-2 text-[13.5px] font-semibold transition-colors duration-200 ${
                      billingCycle === "monthly" ? "text-white" : "text-[#0B0A08]"
                    }`}
                  >
                    Monthly Billing
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillingCycle("annual")}
                    className={`relative z-10 cursor-pointer rounded-full px-5 py-2 text-[13.5px] font-semibold transition-colors duration-200 ${
                      billingCycle === "annual" ? "text-white" : "text-[#0B0A08]"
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
                      ? "border-2 border-[#E7A16D] bg-[#2A1A10] text-white shadow-[0_24px_56px_rgba(42,26,16,0.28)]"
                      : isSelected
                        ? "border-2 border-[#2A1A10] bg-[#FFFFFF] text-[#0B0A08] shadow-[0_20px_46px_rgba(42,26,16,0.14)]"
                        : "border border-[#F0D4BB] bg-[#FFFFFF] text-[#0B0A08] shadow-[0_12px_32px_rgba(11,10,8,0.06)] hover:border-[#E7A16D] active:border-[#E7A16D]"
                  }`}
                >
                  {isHeroDark && (
                    <div className="absolute top-0 right-0 left-0 flex items-center justify-center gap-1.5 bg-[#A75D20] py-1.5 text-[11px] font-bold tracking-[0.08em] text-white uppercase">
                      <span className="text-[#F0D4BB]">★★★★★</span>
                      <span>MOST POPULAR</span>
                    </div>
                  )}

                  <div className="relative z-10">
                    <div
                      className={`flex items-center justify-between font-mono text-[11px] font-semibold tracking-wider ${
                        isHeroDark ? "mt-2 text-[#F0D4BB]/80" : "text-[#A75D20]/80"
                      }`}
                    >
                      <span>{tier.code}</span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isSelected || isHeroDark
                            ? "bg-[#E7A16D]"
                            : "bg-[#F0D4BB]"
                        }`}
                      />
                    </div>

                    <div className="mt-3 text-center">
                      <h3
                        className={`text-[18px] font-bold tracking-[0.05em] uppercase ${
                          isHeroDark ? "text-white" : "text-[#0B0A08]"
                        }`}
                      >
                        {tier.name}
                      </h3>

                      {activeBase !== null ? (
                        <>
                          <div
                            className={`mt-3 text-[32px] leading-[1.1] font-extrabold ${
                              isHeroDark ? "text-white" : "text-[#0B0A08]"
                            }`}
                          >
                            ${activeBase} USD /
                            <br />
                            <span className="text-[20px] font-bold">month</span>
                          </div>
                        </>
                      ) : (
                        <div className="mt-4 text-[22px] leading-[1.25] font-extrabold text-[#0B0A08]">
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
                              ? "bg-[#A75D20] text-white shadow-[0_8px_20px_rgba(167,93,32,0.38)] hover:bg-[#E7A16D] active:bg-[#E7A16D]"
                              : "bg-[#A75D20] text-white shadow-[0_6px_16px_rgba(167,93,32,0.28)] hover:bg-[#2A1A10] active:bg-[#2A1A10]"
                          }`}
                        >
                          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] font-extrabold text-[#A75D20]">
                            ✓
                          </span>
                          <span>{tier.ctaLabel}</span>
                        </Link>
                      </div>
                    </div>

                    <div
                      className={`my-5 h-px w-full ${
                        isHeroDark ? "bg-white/15" : "bg-[#F0D4BB]/70"
                      }`}
                    />

                    <ul
                      className={`space-y-2.5 text-[13px] leading-[1.45] ${
                        isHeroDark ? "text-[#F5F2ED]/85" : "text-[#0B0A08]/80"
                      }`}
                    >
                      {tier.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <span className="mt-0.5 shrink-0 font-bold text-[#E7A16D]">
                            ✓
                          </span>
                          <span
                            className={
                              feat.bold
                                ? isHeroDark
                                  ? "font-bold text-white"
                                  : "font-bold text-[#0B0A08]"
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
                      isHeroDark ? "border-white/15" : "border-[#F0D4BB]/70"
                    }`}
                  >
                    <div
                      className={`text-[12.5px] font-bold ${
                        isHeroDark ? "text-white" : "text-[#0B0A08]"
                      }`}
                    >
                      Optional services:
                    </div>
                    <ul
                      className={`mt-2 space-y-1.5 text-[12.5px] leading-[1.42] ${
                        isHeroDark ? "text-[#F5F2ED]/75" : "text-[#0B0A08]/70"
                      }`}
                    >
                      {tier.optionalServices.map((srv, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2">
                          <span className="font-bold text-[#E7A16D]">›</span>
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
            <h2 className="erp-hero-marker mx-auto text-[34px] leading-[1.15] tracking-[0.02em] text-[#0B0A08] sm:whitespace-nowrap sm:text-[48px] lg:text-[56px]">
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
                    fill="#E7A16D"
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
                    stroke="#2A1A10"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="text-[#A75D20]">.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-[660px] text-[15.5px] leading-[1.68] text-[#0B0A08]/75 sm:text-[16.5px]">
              Compare every module, workflow capability, and deployment option across our BlackZero ERP tiers.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-[18px] border border-[#F0D4BB] bg-[#FFFFFF] shadow-[0_20px_54px_rgba(42,26,16,0.09)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-[#E7A16D] bg-[#2A1A10] text-white">
                    <th className="w-[26%] py-4 pr-4 pl-6 text-[13px] font-bold tracking-[0.06em] text-[#F0D4BB] uppercase">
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
                    <th className="w-[14.8%] bg-[#A75D20] px-3 py-4 text-center text-[14px] font-extrabold tracking-[0.05em] text-white uppercase">
                      <div>Customised Enterprise</div>
                      <div className="mt-0.5 text-[10px] font-bold tracking-[0.08em] text-[#F0D4BB]">
                        ★ MOST POPULAR
                      </div>
                    </th>
                    <th className="w-[14.8%] px-3 py-4 text-center text-[14px] font-bold tracking-[0.04em] uppercase">
                      Enterprise
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0D4BB]/50">
                  {ERP_FEATURE_MATRIX.map((row, idx) => (
                    <tr
                      key={row.feature}
                      className={`transition-colors hover:bg-[#E7A16D]/[0.06] active:bg-[#E7A16D]/[0.06] ${
                        idx % 2 === 0 ? "bg-[#F5F2ED]/60" : "bg-[#FFFFFF]"
                      }`}
                    >
                      <td className="py-3.5 pr-4 pl-6 text-[13.5px] leading-[1.45] font-medium text-[#0B0A08]">
                        <div className="inline-flex items-center gap-2">
                          <span>{row.feature}</span>
                          {row.infoTooltip && (
                            <span
                              title={row.infoTooltip}
                              className="group/tip relative inline-flex h-4 w-4 shrink-0 cursor-help items-center justify-center rounded-full bg-[#A75D20] text-[10px] font-bold text-white"
                            >
                              ?
                              <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 hidden w-56 -translate-x-1/2 rounded-[8px] bg-[#2A1A10] px-3 py-2 text-center text-[11.5px] leading-[1.4] font-normal text-white shadow-[0_8px_20px_rgba(42,26,16,0.28)] group-hover/tip:block group-active/tip:block">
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
                      <td className="bg-[#E7A16D]/[0.08] px-3 py-3.5 text-center align-middle">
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
        className={`relative -mt-6 overflow-hidden bg-[#FFFFFF] pt-4 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] sm:-mt-10 sm:pt-6 ${
          isVideoSectionVisible
            ? "translate-x-0 translate-y-0 opacity-100"
            : "translate-y-8 opacity-0 sm:translate-x-24 sm:translate-y-0"
        }`}
      >
        {/* Bottom Full-Width Solid Accent Band Behind Lower Half of Video */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[210px] bg-[#2A1A10] sm:h-[290px] lg:h-[340px]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-3 pb-14 sm:px-5 sm:pb-20">
          {/* Top Centered Header Stack */}
          <div className="mx-auto flex max-w-[1040px] flex-col items-center text-center">
            <h2 className="erp-hero-marker text-[32px] leading-[1.14] tracking-[0.02em] text-[#0B0A08] sm:whitespace-nowrap sm:text-[42px] lg:text-[48px]">
              Elevate{" "}
              <span className="text-[#E7A16D]">How Your Teams</span>{" "}
              Operate.
            </h2>

            <p className="mx-auto mt-4 max-w-[660px] text-[15.5px] leading-[1.7] text-[#0B0A08]/75 sm:text-[16.5px]">
              Streamline your enterprise operations with unified ERP workflows and real-time visibility. We empower every department to execute faster and make data-backed decisions across your entire business.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
              <Link
                href="/schedule-a-demo"
                className="inline-flex items-center justify-center rounded-full bg-[#A75D20] px-7 py-3 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(167,93,32,0.28)] transition-colors hover:bg-[#E7A16D] active:bg-[#E7A16D]"
              >
                Connect us
              </Link>

              <Link
                href="/erp/modules"
                className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0B0A08] transition-colors hover:text-[#A75D20] active:text-[#A75D20]"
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
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-active:translate-x-0.5"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Wide Rounded Video Container Straddling White Top & Dark Brown Bottom Band */}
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
              className="group relative cursor-pointer overflow-hidden rounded-[22px] bg-[#0B0A08] shadow-[0_24px_60px_rgba(42,26,16,0.25)]"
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
                    ? "opacity-85 group-hover:opacity-100 group-active:opacity-100"
                    : "opacity-100"
                }`}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/60 bg-black/35 text-white shadow-[0_8px_28px_rgba(0,0,0,0.3)] backdrop-blur-sm transition-transform duration-200 group-hover:scale-110 group-active:scale-110">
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
      <section className="relative overflow-hidden bg-[#FFFFFF] pt-4 pb-16 text-[#0B0A08] sm:pt-6 sm:pb-24">
        <div className="mx-auto max-w-[1320px] px-3 sm:px-5">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Column: Heading, Horizontal Tabs & Stage Cards */}
            <div className="lg:col-span-5">
              <h2 className="erp-hero-marker text-[32px] leading-[1.14] tracking-[0.02em] text-[#0B0A08] sm:text-[40px]">
                An Unbroken
                <br />
                Operational Pipeline
              </h2>
              <p className="mt-3.5 max-w-[420px] text-[14.5px] leading-[1.6] text-[#0B0A08]/75">
                Fulfill operational ERP workflows from setup to continuous ledger posting.
              </p>

              {/* Horizontal Tab Strip */}
              <div className="mt-7 flex flex-wrap items-center gap-5 border-b border-[#F0D4BB] text-[12px] font-semibold">
                {pipelineItems.map((item, idx) => (
                  <button
                    key={item.tab}
                    type="button"
                    onClick={() => setActivePipelineTab(idx)}
                    className={`cursor-pointer border-b-2 pb-2.5 transition-colors ${
                      activePipelineTab === idx
                        ? "border-[#A75D20] text-[#0B0A08]"
                        : "border-transparent text-[#0B0A08]/55 hover:text-[#0B0A08] active:text-[#0B0A08]"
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
                          ? "border-[#E7A16D] bg-[#F5F2ED] shadow-[0_2px_8px_rgba(167,93,32,0.08)]"
                          : "border-transparent bg-transparent hover:bg-[#F5F2ED]/60 active:bg-[#F5F2ED]/60"
                      }`}
                    >
                      <div className="text-[13.5px] font-bold text-[#0B0A08]">
                        {item.title}
                      </div>
                      <p className="mt-0.5 text-[12.5px] leading-[1.5] text-[#0B0A08]/70">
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
                  "linear-gradient(to right, rgba(167, 93, 32, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(167, 93, 32, 0.06) 1px, transparent 1px)",
                backgroundSize: "34px 34px",
              }}
              className="relative overflow-hidden rounded-[20px] border border-[#F0D4BB] bg-[#F5F2ED] p-6 sm:p-8 lg:col-span-7"
            >
              {/* Subtle Edge Fade */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(255,255,255,0.8)_100%)]"
              />

              {/* Mobile Vertical Connecting Line Between Stacked Cards */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-14 bottom-14 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#A75D20] via-[#E7A16D] to-[#D6B69C] md:hidden"
              />

              {/* Desktop Connected SVG Orthographic Paths & Truck Badges */}
              <svg
                aria-hidden="true"
                viewBox="0 0 640 520"
                fill="none"
                className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
              >
                <path
                  d="M275 82 H 395"
                  stroke="#A75D20"
                  strokeWidth="1.6"
                />
                <path
                  d="M425 82 H 460 Q 472 82 472 94 V 162"
                  stroke="#D6B69C"
                  strokeWidth="1.6"
                />
                <circle cx="275" cy="82" r="4" fill="#A75D20" />
                <circle cx="472" cy="162" r="4" fill="#D6B69C" />
                <circle
                  cx="410"
                  cy="82"
                  r="14"
                  fill="#F5F2ED"
                  stroke="#E7A16D"
                  strokeWidth="1.2"
                />
                <g transform="translate(402, 75)" stroke="#A75D20" strokeWidth="1.5" fill="none">
                  <rect x="1" y="3" width="9" height="7" rx="1" />
                  <path d="M10 5H13L15 7.5V10H10V5Z" />
                  <circle cx="4" cy="11" r="1.3" fill="#A75D20" />
                  <circle cx="12.5" cy="11" r="1.3" fill="#A75D20" />
                </g>

                <path
                  d="M365 245 H 280"
                  stroke="#A75D20"
                  strokeWidth="1.6"
                />
                <path
                  d="M250 245 H 165 Q 153 245 153 257 V 302"
                  stroke="#A75D20"
                  strokeWidth="1.6"
                />
                <circle cx="365" cy="245" r="4" fill="#A75D20" />
                <circle cx="153" cy="302" r="4" fill="#A75D20" />
                <circle
                  cx="265"
                  cy="245"
                  r="14"
                  fill="#F5F2ED"
                  stroke="#E7A16D"
                  strokeWidth="1.2"
                />
                <g transform="translate(257, 238)" stroke="#A75D20" strokeWidth="1.5" fill="none">
                  <rect x="1" y="3" width="9" height="7" rx="1" />
                  <path d="M10 5H13L15 7.5V10H10V5Z" />
                  <circle cx="4" cy="11" r="1.3" fill="#A75D20" />
                  <circle cx="12.5" cy="11" r="1.3" fill="#A75D20" />
                </g>

                <path
                  d="M472 288 V 332 Q 472 344 460 344 H 275"
                  stroke="#E7A16D"
                  strokeWidth="1.6"
                />
                <circle cx="472" cy="288" r="4" fill="#E7A16D" />
                <circle cx="275" cy="344" r="4" fill="#E7A16D" />

                <path
                  d="M153 414 V 448 Q 153 460 165 460 H 365"
                  stroke="#D6B69C"
                  strokeWidth="1.6"
                />
                <path
                  d="M275 344 H 312 Q 324 344 324 356 V 426 Q 324 438 336 438 H 365"
                  stroke="#E7A16D"
                  strokeWidth="1.6"
                />
                <circle cx="153" cy="414" r="4" fill="#D6B69C" />
                <circle cx="365" cy="438" r="4" fill="#E7A16D" />
                <circle cx="365" cy="460" r="4" fill="#D6B69C" />
              </svg>

              {/* 4 Connected Node Cards */}
              <div className="relative z-10 grid grid-cols-1 gap-5 md:h-[465px] md:block">
                {/* Node 1: Procurement */}
                <div
                  onClick={() => setActivePipelineTab(0)}
                  className={`cursor-pointer rounded-[12px] border bg-[#FFFFFF] p-4 shadow-[0_8px_24px_rgba(11,10,8,0.06)] transition-all md:absolute md:top-2 md:left-3 md:w-[245px] ${
                    activePipelineTab === 0
                      ? "border-[#A75D20] ring-2 ring-[#E7A16D]/30"
                      : "border-[#F0D4BB]"
                  }`}
                >
                  <div className="flex items-center gap-2 text-[12px] font-bold text-[#0B0A08]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A75D20" strokeWidth="2">
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    <span>Procurement</span>
                  </div>
                  <div className="mt-2.5 text-[10.5px] text-[#0B0A08]/60">Budget</div>
                  <div className="mt-0.5 text-[15px] font-extrabold text-[#0B0A08]">
                    $2,974.00
                  </div>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-[10.5px] text-[#0B0A08]/60">Replenishment</span>
                    <span className="rounded-full bg-[#E7A16D]/20 px-2 py-0.5 text-[10px] font-bold text-[#A75D20]">
                      ↑ 158%
                    </span>
                  </div>
                </div>

                {/* Node 2: BOM Manufacturing */}
                <div
                  onClick={() => setActivePipelineTab(1)}
                  className={`cursor-pointer rounded-[12px] border bg-[#FFFFFF] p-4 shadow-[0_8px_24px_rgba(11,10,8,0.06)] transition-all md:absolute md:top-[132px] md:right-3 md:w-[255px] ${
                    activePipelineTab === 1
                      ? "border-[#A75D20] ring-2 ring-[#E7A16D]/30"
                      : "border-[#F0D4BB]"
                  }`}
                >
                  <div className="flex items-center gap-2 text-[12px] font-bold text-[#0B0A08]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A75D20" strokeWidth="2">
                      <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                    </svg>
                    <span>BOM Manufacturing</span>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-1.5 rounded-lg bg-[#F5F2ED] p-2">
                    <span className="h-4 w-12 rounded border border-[#E7A16D] bg-[#F0D4BB]/50" />
                    <span className="text-[10px] text-[#A75D20]">→</span>
                    <span className="flex h-6 w-7 items-center justify-center rounded border border-[#F0D4BB] bg-[#FFFFFF]">
                      <span className="h-3 w-3 rounded-xs border border-[#A75D20]" />
                    </span>
                    <span className="text-[10px] text-[#A75D20]">→</span>
                    <span className="h-4 w-12 rounded border border-[#E7A16D] bg-[#F0D4BB]/50" />
                  </div>

                  <div className="mt-2.5 flex items-end justify-between">
                    <div className="text-[10.5px] leading-tight text-[#0B0A08]/60">
                      Production
                      <br />
                      Quantity
                    </div>
                    <span className="rounded-full bg-[#E7A16D]/20 px-2 py-0.5 text-[10px] font-bold text-[#A75D20]">
                      ↑ 83%
                    </span>
                  </div>
                </div>

                {/* Node 3: POS Sales */}
                <div
                  onClick={() => setActivePipelineTab(2)}
                  className={`cursor-pointer rounded-[12px] border bg-[#FFFFFF] p-4 shadow-[0_8px_24px_rgba(11,10,8,0.06)] transition-all md:absolute md:top-[272px] md:left-3 md:w-[245px] ${
                    activePipelineTab === 2
                      ? "border-[#A75D20] ring-2 ring-[#E7A16D]/30"
                      : "border-[#F0D4BB]"
                  }`}
                >
                  <div className="flex items-center gap-2 text-[12px] font-bold text-[#0B0A08]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A75D20" strokeWidth="2">
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    <span>POS Sales</span>
                  </div>
                  <div className="mt-2.5 text-[10.5px] text-[#0B0A08]/60">Subtotal</div>
                  <div className="mt-0.5 text-[15px] font-extrabold text-[#0B0A08]">
                    $563.00
                  </div>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-[10.5px] text-[#0B0A08]/60">Order Flow</span>
                    <span className="rounded-full bg-[#0B0A08]/10 px-2 py-0.5 text-[10px] font-bold text-[#0B0A08]/75">
                      ↓ 0.58%
                    </span>
                  </div>
                </div>

                {/* Node 4: Double-Entry Ledgers */}
                <div
                  onClick={() => setActivePipelineTab(3)}
                  className={`cursor-pointer rounded-[12px] border bg-[#FFFFFF] p-4 shadow-[0_8px_24px_rgba(11,10,8,0.06)] transition-all md:absolute md:right-3 md:bottom-2 md:w-[255px] ${
                    activePipelineTab === 3
                      ? "border-[#A75D20] ring-2 ring-[#E7A16D]/30"
                      : "border-[#F0D4BB]"
                  }`}
                >
                  <div className="flex items-center gap-2 text-[12px] font-bold text-[#0B0A08]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A75D20" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                    <span>Double-Entry Ledgers</span>
                  </div>

                  <div className="mt-2.5 divide-y divide-[#F0D4BB]/60 text-[10.5px]">
                    <div className="flex items-center justify-between py-1">
                      <span className="text-[#0B0A08]/60">Cash Flow</span>
                      <span className="font-mono font-bold text-[#0B0A08]">$763.00</span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-[#0B0A08]/60">Vendor Ledger</span>
                      <span className="font-mono font-bold text-[#0B0A08]">$283.07</span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[#0B0A08]/60">Balance Sheet</span>
                      <span className="font-mono font-bold text-[#0B0A08]">$260.00</span>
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
        onTouchStart={() => setCtaHovering(true)}
        onTouchMove={handleGrowthTouchMove}
        onTouchEnd={() => {
          setCtaHovering(false);
          setCtaPointer({ x: 0, y: 0 });
        }}
        className="relative -mt-6 overflow-hidden bg-[#FFFFFF] pt-0 pb-24 text-center sm:-mt-10 sm:pt-0 sm:pb-32"
      >
        {/* Kinetic Coordinate Crosshairs & Signal Ripples */}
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
            <span className="signal-ripple-expand absolute h-44 w-44 rounded-full border border-[#E7A16D]/45" />
            <span
              style={{ animationDelay: "1.3s" }}
              className="signal-ripple-expand absolute h-44 w-44 rounded-full border border-[#A75D20]/30"
            />
            <span className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#A75D20]/18 to-transparent" />
            <span className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-[#A75D20]/18 to-transparent" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-3 sm:px-5">
          {/* Headline for BlackZero Technologies */}
          <div className="relative mx-auto inline-flex flex-col items-center">
            <h3
              style={{
                transform: `translate3d(${(ctaPointer.x * 12).toFixed(1)}px, ${(ctaPointer.y * 8).toFixed(1)}px, 0)`,
              }}
              className="erp-hero-marker mb-7 text-[36px] leading-[1.15] tracking-[0.02em] text-[#0B0A08] transition-transform duration-200 ease-out sm:text-[50px] lg:text-[60px]"
            >
              <span>Scale Your</span>{" "}
              <span className="relative inline-block">
                <span className="text-[#E7A16D]">Operations</span>
                <span
                  aria-hidden="true"
                  className={`mx-auto mt-1 block h-[4px] rounded-full bg-gradient-to-r from-[#E7A16D] via-[#2A1A10] to-[#E7A16D] transition-all duration-300 ${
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
              href="/schedule-a-demo"
              style={{
                transform: `translate3d(${(ctaPointer.x * -8).toFixed(1)}px, ${(ctaPointer.y * -5).toFixed(1)}px, 0)`,
              }}
              className="mb-4 inline-flex items-center gap-2.5 rounded-[8px] bg-[#2A1A10] px-9 py-4 text-[18px] font-semibold text-white shadow-[0_10px_26px_rgba(42,26,16,0.22)] transition-all duration-200 hover:bg-[#A75D20] active:bg-[#A75D20]"
            >
              <span>Start with BlackZero</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1 group-active:translate-x-1">
                →
              </span>
            </Link>

            <svg
              width="15"
              height="29"
              viewBox="0 0 15 29"
              fill="none"
              className="mx-auto mb-2 block text-[#E7A16D]"
            >
              <path
                d="M4.58212 13.8119C3.01608 13.7248 1.50804 13.6668 0 13.5798C0.261007 12.0131 0.145013 10.2434 0.870031 8.96687C2.34907 6.3558 4.14711 3.88978 6.03216 1.56882C7.88821 -0.694108 9.42526 -0.491024 10.8463 2.06203C12.2673 4.58607 13.7464 7.11011 14.7614 9.80822C15.2834 11.1718 14.7904 12.9125 14.7614 14.4791C13.1954 14.3341 11.6003 14.16 10.0923 14.015C10.0923 17.1192 10.0343 21.0068 10.0923 24.8654C10.1503 26.9253 9.88929 28.8981 7.51123 28.9851C4.90116 29.0722 4.49511 27.0703 4.52411 24.8654C4.58211 21.0358 4.52411 17.2063 4.52411 13.8409L4.58212 13.8119Z"
                fill="currentColor"
              />
            </svg>

            <small className="erp-editorial-copy block text-[14px] leading-[1.55] text-[#0B0A08]/70">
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