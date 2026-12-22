"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

type CrmMatrixCell = "check" | "cross" | "ask" | string;

interface CrmMatrixRow {
  feature: string;
  infoTooltip?: string;
  separateTools: CrmMatrixCell;
  tailored15: CrmMatrixCell;
  tailored50: CrmMatrixCell;
}

const CRM_FEATURE_MATRIX: CrmMatrixRow[] = [
  {
    feature: "Multi-Stage Sales Pipelines",
    separateTools: "check",
    tailored15: "check",
    tailored50: "check",
  },
  {
    feature: "Quotes, Proposals & Custom Invoice Design",
    separateTools: "check",
    tailored15: "check",
    tailored50: "check",
  },
  {
    feature: "Unified Social, Email & WhatsApp/Chat Inbox",
    separateTools: "check",
    tailored15: "check",
    tailored50: "check",
  },
  {
    feature: "Tailored AI Chatbot Automation",
    infoTooltip: "Custom menus, lead capture, status lookups, and live agent handoff",
    separateTools: "check",
    tailored15: "check",
    tailored50: "check",
  },
  {
    feature: "User Licenses Included",
    separateTools: "3 users",
    tailored15: "15 users",
    tailored50: "35–50 users",
  },
  {
    feature: "Dedicated Server / Environment Installation",
    infoTooltip: "Installed directly on the client's dedicated server or environment",
    separateTools: "Shared hosting",
    tailored15: "Dedicated hosting",
    tailored50: "Dedicated hosting",
  },
  {
    feature: "Data Import & Initial Migration",
    separateTools: "Manual CSV uploads",
    tailored15: "check",
    tailored50: "check",
  },
  {
    feature: "Custom Chatbot Flow (Menus, Lead Capture, Status Lookups & Handoff)",
    separateTools: "check",
    tailored15: "check",
    tailored50: "check",
  },
  {
    feature: "Optional Server Care",
    separateTools: "check",
    tailored15: "check",
    tailored50: "check",
  },
  {
    feature: "Optional Add-Ons (Extra Bots, New Channels, Workflow Expansions)",
    separateTools: "check",
    tailored15: "check",
    tailored50: "check",
  },
];

function CrmMatrixCellContent({
  value,
  isPopularCol,
}: {
  value: CrmMatrixCell;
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
        href="/try-free?inquiry=crm-addon"
        className="inline-flex items-center gap-1 rounded-full border border-[#ff4f00]/30 bg-[#ff4f00]/[0.06] px-3 py-1 text-[12px] font-semibold text-[#ff4f00] transition-colors hover:bg-[#ff4f00] hover:text-white"
      >
        <span>Optional</span>
      </Link>
    );
  }

  return (
    <span
      className={`inline-block max-w-[185px] text-center text-[12.5px] leading-[1.45] font-semibold ${
        isPopularCol ? "text-[#ff4f00]" : "text-[#001845]"
      }`}
    >
      {value}
    </span>
  );
}

export default function CrmClient() {
  const [suitesVisible, setSuitesVisible] = useState<boolean>(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string>("crm-tailored-15");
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
  const growthStageRef = useRef<HTMLElement | null>(null);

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

  function handleGrowthPointerMove(e: React.MouseEvent<HTMLElement>) {
    const el = growthStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setCtaPointer({ x: nx, y: ny });
  }

  const crmPricingTiers = [
    {
      id: "crm-setup",
      code: "SETUP // ONE-TIME",
      name: "ONE-TIME TAILORED SETUP & LAUNCH",
      priceTitle: "One-Time Fee",
      priceSubtitle: "Full done-for-you launch",
      ctaLabel: "REQUEST QUOTE",
      href: "/try-free?plan=crm-setup",
      popular: false,
      features: [
        { text: "3 Users included", bold: true },
        { text: "Install on client's dedicated server/environment", bold: false },
        { text: "Custom Invoice & Quote Design templates", bold: false },
        { text: "Connect social, WhatsApp, email & web channels", bold: false },
        { text: "Custom AI chatbot flow (menus, lead capture, status lookups, agent handoff)", bold: false },
        { text: "Data import from existing spreadsheets or tools", bold: false },
        { text: "Removes the setup burden for busy founders and sales managers", bold: false },
      ],
      optionalServices: [
        "Optional server care",
        "Extra bots, new channel integrations & major workflow expansions",
      ],
    },
    {
      id: "crm-tailored-15",
      code: "SUITE // 01",
      name: "TAILORED SUITE (15 USERS)",
      priceTitle: "15 Users",
      priceSubtitle: "Monthly software fee",
      ctaLabel: "GET STARTED",
      href: "/try-free?plan=crm-15",
      popular: true,
      features: [
        { text: "BlackZero CRM Tailored Suite for 15 users", bold: true },
        { text: "Multi-company support (2 companies)", bold: false },
        { text: "Multi-stage pipelines & deal tracking", bold: false },
        { text: "Send quotes, proposals & invoices", bold: false },
        { text: "Follow up across email + WhatsApp/chat", bold: false },
        { text: "Unified Social & WhatsApp Inbox", bold: false },
        { text: "Tailored AI Chatbot Automation", bold: false },
        { text: "Dedicated server/environment deployment", bold: false },
      ],
      optionalServices: [
        "Optional server care",
        "Optional add-ons later for extra bots, new channels, or workflow expansions",
      ],
    },
    {
      id: "crm-tailored-50",
      code: "SUITE // 02",
      name: "CUSTOMISED SUITE (UNLIMITED USERS)",
      priceTitle: "Unlimited Users",
      priceSubtitle: "Monthly software fee",
      ctaLabel: "CONTACT SALES",
      href: "/try-free?plan=crm-50",
      popular: false,
      features: [
        { text: "BlackZero CRM Customised Suite for Unlimited Users", bold: true },
        { text: "Multi-company support (4 companies)", bold: false },
        { text: "Multi-stage pipelines & deal tracking", bold: false },
        { text: "Send quotes, proposals & invoices", bold: false },
        { text: "Follow up across email + WhatsApp/chat", bold: false },
        { text: "Unified Social & WhatsApp Inbox", bold: false },
        { text: "Tailored AI Chatbot Automation", bold: false },
        { text: "Dedicated server/environment deployment", bold: false },
      ],
      optionalServices: [
        "Optional server care",
        "Optional add-ons later for extra bots, new channels, or workflow expansions",
      ],
    },
  ];

  const setupSteps = [
    {
      step: "STEP // 01",
      title: "Discovery & Workflow Mapping",
      description:
        "We map your sales stages, follow-up cadence, invoice requirements, and team roles before configuring a single setting.",
    },
    {
      step: "STEP // 02",
      title: "Invoice, Channel & Bot Configuration",
      description:
        "We install on your dedicated environment, design custom invoice & quote templates, connect email/social/WhatsApp, and build your AI chatbot flow.",
    },
    {
      step: "STEP // 03",
      title: "Launch & Team Handover",
      description:
        "We complete your data import, test end-to-end pipelines and bot handoffs, and hand over a ready-to-sell workspace to your team.",
    },
  ];

  return (
    <main className="crm-ui-copy min-h-screen overflow-x-hidden bg-white text-[#151828]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Inter:wght@400;500;600;700&family=Merriweather:wght@400;700;900&display=swap");

        html {
          scroll-behavior: smooth;
        }

        .crm-hero-marker {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          letter-spacing: 0.02em;
          text-shadow: 3px 3px 0px rgba(21, 24, 40, 0.14);
        }

        .crm-script-heading {
          font-family: "Caveat", cursive;
          font-weight: 700;
        }

        .crm-ui-copy {
          font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        @keyframes crmSignalRippleExpand {
          0% {
            transform: scale(0.65);
            opacity: 0.7;
          }
          100% {
            transform: scale(1.95);
            opacity: 0;
          }
        }

        .crm-signal-ripple {
          animation: crmSignalRippleExpand 2.6s cubic-bezier(0.12, 0.8, 0.25, 1) infinite;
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

      {/* CRM HERO SECTION (MATCHING ERP HERO LAYOUT & VISUAL STYLE) */}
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
            BLACKZERO CRM PLATFORM — INTELLIGENT REVENUE ENGINE
          </div>

          <h1 className="crm-hero-marker mx-auto mt-3.5 max-w-[1040px] text-[34px] leading-[1.13] tracking-[0.02em] text-[#0F172A] sm:text-[50px] lg:whitespace-nowrap lg:text-[56px]">
            <span>Customer Growth </span>
            <span className="text-[#ff4f00]">Accelerated.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-[580px] text-[14.5px] leading-[1.6] text-[#475569] sm:text-[16px]">
            Intelligent CRM built to capture prospects, forecast revenue with precision,
            <br />
            and win more deals across one unified pipeline.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/try-free"
              className="rounded-[7px] bg-[#ff4f00] px-6 py-3 text-[13.5px] font-semibold text-white shadow-[0_8px_24px_rgba(255,79,0,0.3)] transition-all hover:bg-[#e64700]"
            >
              Launch free workspace
            </Link>
            <Link
              href="/contact"
              className="rounded-[7px] border border-[#CBD5E1] bg-white px-6 py-3 text-[13.5px] font-semibold text-[#0F172A] shadow-sm transition-all hover:border-[#94A3B8] hover:bg-[#F8FAFC]"
            >
              Book a consultation
            </Link>
          </div>
        </div>

        {/* CRM Dashboard Stage (Matching ERP Hero Stage & Circuit Trace Lines) */}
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
            {/* Left Circuit Traces */}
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

            {/* Right Circuit Traces */}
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
              src="/CRM page/dashboard.png"
              alt="BlackZero CRM Platform Dashboard"
              className="mx-auto block h-auto w-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: 15 CONNECTED CRM & REVENUE SUITES BENTO GRID
         ===================================================================== */}
      <section
        id="crm-suites"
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
            <h2 className="crm-hero-marker mx-auto mt-2.5 max-w-[1040px] text-[30px] leading-[1.15] tracking-[0.02em] text-[#0F172A] sm:whitespace-nowrap sm:text-[42px] lg:text-[48px]">
              15 Integrated Sales &amp; CRM Suites
            </h2>
            <p className="mx-auto mt-3 max-w-[580px] text-[14.5px] leading-[1.6] text-[#475569] sm:text-[16px]">
              Every module connected natively on one real-time database zero data silos or fragile third-party connectors.
            </p>
          </div>

          {/* ROW 1: Lead Capture, Deal Pipeline, Inbox (3 Columns) */}
          <div
            className={`grid grid-cols-1 gap-4 transition-all delay-100 duration-700 ease-out md:grid-cols-3 ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* 1. Lead Capture */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 pb-0 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div className="pb-5">
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Lead Capture</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Web Forms &amp; Ads
                    <br />
                    Auto Routing
                  </p>
                </div>
                <svg width="132" height="92" viewBox="0 0 132 92" fill="none" className="shrink-0 transition-transform duration-300 group-hover:translate-y-[-2px]">
                  <circle cx="38" cy="14" r="4" fill="#38BDF8" />
                  <circle cx="66" cy="10" r="4.5" fill="#ff4f00" />
                  <circle cx="94" cy="14" r="4" fill="#10B981" />
                  <path d="M38 18 L 54 32" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="3 3" />
                  <path d="M66 15 L 66 32" stroke="#ff4f00" strokeWidth="1.2" strokeDasharray="3 3" />
                  <path d="M94 18 L 78 32" stroke="#10B981" strokeWidth="1.2" strokeDasharray="3 3" />
                  <path d="M26 30 H 106 L 94 46 H 38 Z" fill="#002B7A" stroke="#38BDF8" strokeWidth="1.2" />
                  <path d="M40 49 H 92 L 82 65 H 50 Z" fill="#002366" stroke="#64748B" strokeWidth="1.2" />
                  <path d="M52 68 H 80 L 72 82 H 60 Z" fill="#ff4f00" />
                  <circle cx="66" cy="87" r="3.5" fill="#10B981" />
                </svg>
              </div>
            </div>

            {/* 2. Deal Pipeline */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 pb-0 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#ff4f00] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="5" height="16" rx="1" />
                    <rect x="10" y="4" width="5" height="11" rx="1" />
                    <rect x="17" y="4" width="4" height="7" rx="1" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div className="pb-5">
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Deal Pipeline</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Visual Kanban
                    <br />
                    Stage Tracking
                  </p>
                </div>
                <svg width="132" height="92" viewBox="0 0 132 92" fill="none" className="shrink-0 transition-transform duration-300 group-hover:translate-y-[-2px]">
                  <path
                    d="M4 92V10C4 6.68629 6.68629 4 10 4H122C125.314 4 128 6.68629 128 10V92"
                    fill="#002366"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1.2"
                  />
                  <rect x="12" y="14" width="32" height="4" rx="2" fill="#38BDF8" />
                  <rect x="12" y="24" width="32" height="22" rx="4" fill="#001845" stroke="#334155" strokeWidth="1" />
                  <rect x="16" y="30" width="20" height="3" rx="1.5" fill="#94A3B8" />
                  <rect x="16" y="37" width="12" height="3" rx="1.5" fill="#38BDF8" />
                  <rect x="12" y="52" width="32" height="22" rx="4" fill="#001845" stroke="#334155" strokeWidth="1" />
                  <rect x="16" y="58" width="22" height="3" rx="1.5" fill="#94A3B8" />
                  <rect x="16" y="65" width="14" height="3" rx="1.5" fill="#64748B" />
                  <rect x="50" y="14" width="32" height="4" rx="2" fill="#ff4f00" />
                  <rect x="50" y="24" width="32" height="28" rx="4" fill="#002B7A" stroke="#ff4f00" strokeWidth="1.2" />
                  <rect x="54" y="30" width="22" height="3" rx="1.5" fill="#FDBA74" />
                  <rect x="54" y="37" width="16" height="3" rx="1.5" fill="#94A3B8" />
                  <rect x="54" y="44" width="10" height="3" rx="1.5" fill="#ff4f00" />
                  <rect x="50" y="58" width="32" height="20" rx="4" fill="#001845" stroke="#334155" strokeWidth="1" />
                  <rect x="54" y="65" width="18" height="3" rx="1.5" fill="#64748B" />
                  <rect x="88" y="14" width="32" height="4" rx="2" fill="#10B981" />
                  <rect x="88" y="24" width="32" height="22" rx="4" fill="#001845" stroke="#10B981" strokeWidth="1" />
                  <rect x="92" y="30" width="20" height="3" rx="1.5" fill="#6EE7B7" />
                  <rect x="92" y="37" width="14" height="3" rx="1.5" fill="#10B981" />
                </svg>
              </div>
            </div>

            {/* 3. Inbox */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 pb-0 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div className="pb-5">
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Inbox</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Omnichannel Sync
                    <br />
                    Shared Threads
                  </p>
                </div>
                <svg width="132" height="92" viewBox="0 0 132 92" fill="none" className="shrink-0 transition-transform duration-300 group-hover:translate-y-[-2px]">
                  <path
                    d="M4 92V10C4 6.68629 6.68629 4 10 4H122C125.314 4 128 6.68629 128 10V92"
                    fill="#002366"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1.2"
                  />
                  <rect x="14" y="16" width="68" height="22" rx="8" fill="#001845" stroke="#38BDF8" strokeWidth="1.1" />
                  <rect x="22" y="22" width="44" height="3.5" rx="1.75" fill="#94A3B8" />
                  <rect x="22" y="29" width="28" height="3" rx="1.5" fill="#64748B" />
                  <circle cx="88" cy="18" r="4" fill="#ff4f00" />
                  <rect x="46" y="45" width="70" height="20" rx="8" fill="#ff4f00" />
                  <rect x="54" y="51" width="46" height="3" rx="1.5" fill="#FFFFFF" opacity="0.9" />
                  <rect x="54" y="57" width="32" height="2.5" rx="1.25" fill="#FFFFFF" opacity="0.65" />
                  <rect x="14" y="72" width="40" height="14" rx="7" fill="#001845" stroke="#334155" strokeWidth="1" />
                  <circle cx="25" cy="79" r="2" fill="#10B981" />
                  <circle cx="34" cy="79" r="2" fill="#38BDF8" />
                  <circle cx="43" cy="79" r="2" fill="#64748B" />
                </svg>
              </div>
            </div>
          </div>

          {/* ROW 2: Follow-Ups (1 Col) + Forecasting (Wide 2 Cols) */}
          <div
            className={`mt-4 grid grid-cols-1 gap-4 transition-all delay-200 duration-700 ease-out md:grid-cols-3 ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* 4. Follow-Ups */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Follow-Ups</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Automated Cadences
                    <br />
                    Smart Reminders
                  </p>
                </div>
                <svg width="108" height="68" viewBox="0 0 108 68" fill="none" className="shrink-0">
                  <path d="M18 18 H 52 V 50 H 88" stroke="#64748B" strokeWidth="1.6" strokeDasharray="3 3" />
                  <circle cx="18" cy="18" r="10" fill="#002366" stroke="#38BDF8" strokeWidth="1.8" />
                  <path d="M14 18 L 17 21 L 23 15" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="52" cy="18" r="10" fill="#002366" stroke="#ff4f00" strokeWidth="1.8" />
                  <path d="M52 13 V 18 L 55 20" stroke="#ff4f00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="52" cy="50" r="10" fill="#002366" stroke="#10B981" strokeWidth="1.8" />
                  <circle cx="52" cy="50" r="3" fill="#10B981" />
                  <circle cx="88" cy="50" r="11" fill="#ff4f00" />
                  <path d="M84 50 L 87 53 L 93 47" stroke="#001845" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            {/* 5. Forecasting (Wide 2-Column Featured Bento Card) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)] md:col-span-2">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                  </svg>
                </div>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="shrink-0">
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Forecasting</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Revenue Predictions
                    <br />
                    Win-Rate Analytics
                  </p>
                </div>

                <div className="flex flex-1 items-center justify-end gap-4">
                  <svg width="240" height="114" viewBox="0 0 240 114" fill="none" className="hidden shrink-0 sm:block">
                    <defs>
                      <linearGradient id="crmForecastArea" x1="0" y1="12" x2="0" y2="100" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#ff4f00" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#ff4f00" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <line x1="12" y1="22" x2="232" y2="22" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
                    <line x1="12" y1="48" x2="232" y2="48" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
                    <line x1="12" y1="74" x2="232" y2="74" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
                    <line x1="12" y1="100" x2="232" y2="100" stroke="rgba(255,255,255,0.16)" />
                    <rect x="26" y="76" width="16" height="24" rx="3" fill="#002B7A" />
                    <rect x="64" y="64" width="16" height="36" rx="3" fill="#002B7A" />
                    <rect x="102" y="54" width="16" height="46" rx="3" fill="#0284C7" opacity="0.65" />
                    <rect x="140" y="38" width="16" height="62" rx="3" fill="#38BDF8" opacity="0.8" />
                    <rect x="178" y="24" width="16" height="76" rx="3" fill="#ff4f00" opacity="0.85" />
                    <rect x="210" y="14" width="16" height="86" rx="3" fill="#FB923C" />
                    <path
                      d="M34 74 C 66 64, 92 54, 110 50 C 138 42, 162 28, 186 22 C 200 18, 210 15, 218 12 L 218 100 L 34 100 Z"
                      fill="url(#crmForecastArea)"
                    />
                    <path
                      d="M34 74 C 66 64, 92 54, 110 50 C 138 42, 162 28, 186 22 C 200 18, 210 15, 218 12"
                      stroke="#ff4f00"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <circle cx="110" cy="50" r="3.5" fill="#FFFFFF" stroke="#ff4f00" strokeWidth="2" />
                    <circle cx="186" cy="22" r="3.5" fill="#FFFFFF" stroke="#ff4f00" strokeWidth="2" />
                    <circle cx="218" cy="12" r="4.5" fill="#10B981" stroke="#001845" strokeWidth="2" />
                  </svg>

                  <div className="w-full max-w-[210px] rounded-lg border border-white/[0.12] bg-[#002366] p-3">
                    <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5 text-[10.5px] font-semibold text-white/90">
                      <span>Q4 Projection</span>
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981]" />
                    </div>
                    <div className="space-y-2.5 text-[10.5px]">
                      <div>
                        <div className="mb-1 flex justify-between text-white/75">
                          <span>Closed Won</span>
                          <span className="font-semibold text-[#10B981]">$142k</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div className="h-full w-[78%] rounded-full bg-[#10B981]" />
                        </div>
                      </div>
                      <div>
                        <div className="mb-1 flex justify-between text-white/75">
                          <span>Commit</span>
                          <span className="font-semibold text-[#38BDF8]">$94k</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div className="h-full w-[56%] rounded-full bg-[#38BDF8]" />
                        </div>
                      </div>
                      <div>
                        <div className="mb-1 flex justify-between text-white/75">
                          <span>Pipeline</span>
                          <span className="font-semibold text-[#ff4f00]">$218k</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div className="h-full w-[88%] rounded-full bg-[#ff4f00]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 3: Accounts, Activities, Quotes (3 Columns) */}
          <div
            className={`mt-4 grid grid-cols-1 gap-4 transition-all delay-300 duration-700 ease-out md:grid-cols-3 ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* 6. Accounts */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 21h18M5 21V7l7-4 7 4v14" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Accounts</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    360° Profiles
                    <br />
                    Org Charts
                  </p>
                </div>
                <svg width="108" height="68" viewBox="0 0 108 68" fill="none" className="shrink-0">
                  <line x1="54" y1="22" x2="54" y2="34" stroke="#64748B" strokeWidth="1.5" />
                  <line x1="20" y1="34" x2="88" y2="34" stroke="#64748B" strokeWidth="1.5" />
                  <line x1="20" y1="34" x2="20" y2="44" stroke="#64748B" strokeWidth="1.5" />
                  <line x1="54" y1="34" x2="54" y2="44" stroke="#64748B" strokeWidth="1.5" />
                  <line x1="88" y1="34" x2="88" y2="44" stroke="#64748B" strokeWidth="1.5" />
                  <rect x="34" y="6" width="40" height="18" rx="4" fill="#002B7A" stroke="#38BDF8" strokeWidth="1.4" />
                  <circle cx="44" cy="15" r="3" fill="#38BDF8" />
                  <rect x="51" y="13.5" width="16" height="3" rx="1.5" fill="#CBD5E1" />
                  <rect x="6" y="44" width="28" height="16" rx="4" fill="#002366" stroke="#64748B" strokeWidth="1.2" />
                  <rect x="12" y="50.5" width="16" height="3" rx="1.5" fill="#94A3B8" />
                  <rect x="40" y="44" width="28" height="16" rx="4" fill="#ff4f00" />
                  <rect x="46" y="50.5" width="16" height="3" rx="1.5" fill="#FFFFFF" />
                  <rect x="74" y="44" width="28" height="16" rx="4" fill="#002366" stroke="#10B981" strokeWidth="1.2" />
                  <rect x="80" y="50.5" width="16" height="3" rx="1.5" fill="#6EE7B7" />
                </svg>
              </div>
            </div>

            {/* 7. Activities */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Activities</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Call Logs &amp; Tasks
                    <br />
                    Touchpoint Sync
                  </p>
                </div>
                <svg width="96" height="66" viewBox="0 0 96 66" fill="none" className="shrink-0">
                  <line x1="16" y1="12" x2="16" y2="54" stroke="#475569" strokeWidth="1.6" />
                  <circle cx="16" cy="14" r="6" fill="#10B981" />
                  <path d="M13 14 L 15 16 L 19 12" stroke="#001845" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="28" y="10" width="44" height="4" rx="2" fill="#CBD5E1" />
                  <rect x="28" y="17" width="26" height="3" rx="1.5" fill="#64748B" />
                  <circle cx="16" cy="34" r="6" fill="#ff4f00" />
                  <circle cx="16" cy="34" r="2.2" fill="#FFFFFF" />
                  <rect x="28" y="30" width="54" height="4" rx="2" fill="#FDBA74" />
                  <rect x="28" y="37" width="34" height="3" rx="1.5" fill="#94A3B8" />
                  <circle cx="16" cy="54" r="6" fill="#002366" stroke="#38BDF8" strokeWidth="1.6" />
                  <rect x="28" y="50" width="38" height="4" rx="2" fill="#94A3B8" />
                  <rect x="28" y="57" width="20" height="3" rx="1.5" fill="#475569" />
                </svg>
              </div>
            </div>

            {/* 8. Quotes */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Quotes</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    2-Click Proposals
                    <br />
                    Instant Approvals
                  </p>
                </div>
                <svg width="96" height="68" viewBox="0 0 96 68" fill="none" className="shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <rect x="10" y="6" width="64" height="56" rx="5" fill="#002366" stroke="#64748B" strokeWidth="1.4" />
                  <rect x="10" y="6" width="64" height="12" rx="5" fill="#002B7A" />
                  <rect x="18" y="10.5" width="22" height="3" rx="1.5" fill="#38BDF8" />
                  <rect x="18" y="25" width="44" height="3" rx="1.5" fill="#94A3B8" />
                  <rect x="18" y="33" width="32" height="3" rx="1.5" fill="#64748B" />
                  <rect x="18" y="41" width="38" height="3" rx="1.5" fill="#64748B" />
                  <line x1="18" y1="49" x2="66" y2="49" stroke="#334155" strokeWidth="1" />
                  <rect x="44" y="53" width="22" height="4" rx="2" fill="#10B981" />
                  <circle cx="74" cy="48" r="12" fill="#ff4f00" stroke="#001845" strokeWidth="2.5" />
                  <path d="M69 48 L 72.5 51.5 L 79.5 44.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>

          {/* ROW 4: Campaigns, Renewals, Contracts, Territories (4 Columns) */}
          <div
            className={`mt-4 grid grid-cols-1 gap-4 transition-all delay-[400ms] duration-700 ease-out sm:grid-cols-2 lg:grid-cols-4 ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* 9. Campaigns */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 11l18-5v12L3 14v-3z" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Campaigns</h3>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-white/75">
                    Email Sequences
                    <br />
                    Attribution
                  </p>
                </div>
                <svg width="68" height="62" viewBox="0 0 68 62" fill="none" className="shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <path d="M12 26 L 38 14 V 44 L 12 34 Z" fill="#002B7A" stroke="#38BDF8" strokeWidth="1.6" strokeLinejoin="round" />
                  <rect x="6" y="26" width="6" height="8" rx="2" fill="#ff4f00" />
                  <path d="M16 35 L 20 48 H 14 L 11 35" fill="#475569" />
                  <path d="M45 21 C 49 25, 49 33, 45 37" stroke="#ff4f00" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M51 15 C 58 22, 58 36, 51 43" stroke="#FB923C" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="42" cy="14" r="3" fill="#10B981" />
                </svg>
              </div>
            </div>

            {/* 10. Renewals */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                    <path d="M21 3v5h-5" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Renewals</h3>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-white/75">
                    Subscriptions
                    <br />
                    Upsell Alerts
                  </p>
                </div>
                <svg width="68" height="68" viewBox="0 0 68 68" fill="none" className="shrink-0">
                  <defs>
                    <linearGradient id="crmRenewalCoralGrad" x1="12" y1="34" x2="54" y2="18" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#EA580C" />
                      <stop offset="100%" stopColor="#FB923C" />
                    </linearGradient>
                    <linearGradient id="crmRenewalCyanGrad" x1="56" y1="34" x2="14" y2="50" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#0284C7" />
                    </linearGradient>
                  </defs>
                  <g className="anim-asset-cycle">
                    <path
                      d="M14 31C15 19 25 11 37 12C43 12.5 48 15 51 19"
                      stroke="url(#crmRenewalCoralGrad)"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <polygon points="55,24 53,12 45,19" fill="#FB923C" />
                    <path
                      d="M54 37C53 49 43 57 31 56C25 55.5 20 53 17 49"
                      stroke="url(#crmRenewalCyanGrad)"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <polygon points="13,44 15,56 23,49" fill="#38BDF8" />
                  </g>
                </svg>
              </div>
            </div>

            {/* 11. Contracts */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Contracts</h3>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-white/75">
                    E-Signatures
                    <br />
                    SLAs
                  </p>
                </div>
                <svg width="74" height="62" viewBox="0 0 74 62" fill="none" className="shrink-0">
                  <rect x="8" y="6" width="46" height="50" rx="5" fill="#002366" stroke="#64748B" strokeWidth="1.4" />
                  <rect x="16" y="14" width="28" height="3" rx="1.5" fill="#94A3B8" />
                  <rect x="16" y="22" width="24" height="3" rx="1.5" fill="#64748B" />
                  <rect x="16" y="30" width="20" height="3" rx="1.5" fill="#64748B" />
                  <path d="M16 45 C 21 38, 25 48, 30 42 C 33 39, 36 46, 42 43" stroke="#ff4f00" strokeWidth="2.2" strokeLinecap="round" />
                  <g transform="rotate(35 54 28)">
                    <rect x="50" y="10" width="7" height="28" rx="2" fill="#38BDF8" />
                    <polygon points="50,38 57,38 53.5,46" fill="#FDBA74" />
                  </g>
                </svg>
              </div>
            </div>

            {/* 12. Territories */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Territories</h3>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-white/75">
                    Region Rules
                    <br />
                    Quotas
                  </p>
                </div>
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="shrink-0">
                  <circle cx="32" cy="32" r="22" fill="#002366" stroke="#38BDF8" strokeWidth="1.6" />
                  <ellipse cx="32" cy="32" rx="11" ry="22" stroke="#475569" strokeWidth="1.2" />
                  <line x1="10" y1="32" x2="54" y2="32" stroke="#475569" strokeWidth="1.2" />
                  <path d="M14 21 H 50 M 14 43 H 50" stroke="#334155" strokeWidth="1" />
                  <circle cx="24" cy="24" r="4" fill="#ff4f00" stroke="#FFFFFF" strokeWidth="1.2" />
                  <circle cx="42" cy="36" r="3.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.2" />
                  <circle cx="30" cy="44" r="3" fill="#38BDF8" />
                </svg>
              </div>
            </div>
          </div>

          {/* ROW 5: AI Scoring, Meetings, Catalog (3 Columns) */}
          <div
            className={`mt-4 grid grid-cols-1 gap-4 transition-all delay-500 duration-700 ease-out md:grid-cols-3 ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* 13. AI Scoring */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">AI Scoring</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Intent Signals
                    <br />
                    Deal Health
                  </p>
                </div>
                <svg width="96" height="64" viewBox="0 0 96 64" fill="none" className="shrink-0">
                  <path d="M16 52 A 32 32 0 0 1 80 52" stroke="#1E3A8A" strokeWidth="8" strokeLinecap="round" />
                  <path d="M16 52 A 32 32 0 0 1 68 28" stroke="#38BDF8" strokeWidth="8" strokeLinecap="round" />
                  <path d="M68 28 A 32 32 0 0 1 78 44" stroke="#ff4f00" strokeWidth="8" strokeLinecap="round" />
                  <circle cx="48" cy="52" r="5" fill="#FFFFFF" />
                  <line x1="48" y1="52" x2="67" y2="30" stroke="#ff4f00" strokeWidth="2.8" strokeLinecap="round" />
                  <text x="48" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="sans-serif">
                    92
                  </text>
                </svg>
              </div>
            </div>

            {/* 14. Meetings */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Meetings</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Calendar Sync
                    <br />
                    Instant Booking
                  </p>
                </div>
                <svg width="72" height="66" viewBox="0 0 72 66" fill="none" className="shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <rect x="10" y="12" width="52" height="46" rx="7" fill="#002366" stroke="#64748B" strokeWidth="1.4" />
                  <path d="M10 19C10 15.134 13.134 12 17 12H55C58.866 12 62 15.134 62 19V25H10V19Z" fill="#002B7A" />
                  <rect x="22" y="7" width="4" height="9" rx="2" fill="#38BDF8" />
                  <rect x="46" y="7" width="4" height="9" rx="2" fill="#38BDF8" />
                  <rect x="17" y="32" width="9" height="8" rx="2" fill="#334155" />
                  <rect x="31.5" y="32" width="9" height="8" rx="2" fill="#ff4f00" />
                  <rect x="46" y="32" width="9" height="8" rx="2" fill="#334155" />
                  <rect x="17" y="44" width="9" height="8" rx="2" fill="#10B981" />
                  <rect x="31.5" y="44" width="9" height="8" rx="2" fill="#334155" />
                  <rect x="46" y="44" width="9" height="8" rx="2" fill="#38BDF8" />
                </svg>
              </div>
            </div>

            {/* 15. Catalog */}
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
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Catalog</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Price Books
                    <br />
                    Bundles &amp; SKUs
                  </p>
                </div>
                <svg width="88" height="64" viewBox="0 0 88 64" fill="none" className="shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <rect x="10" y="6" width="30" height="24" rx="5" fill="#002B7A" stroke="#38BDF8" strokeWidth="1.2" />
                  <rect x="16" y="12" width="12" height="3" rx="1.5" fill="#94A3B8" />
                  <rect x="16" y="19" width="18" height="5" rx="2.5" fill="#38BDF8" />
                  <rect x="46" y="6" width="32" height="24" rx="5" fill="#ff4f00" />
                  <rect x="52" y="12" width="14" height="3" rx="1.5" fill="#FFFFFF" opacity="0.85" />
                  <rect x="52" y="19" width="20" height="5" rx="2.5" fill="#001845" opacity="0.45" />
                  <rect x="10" y="34" width="30" height="24" rx="5" fill="#002366" stroke="#64748B" strokeWidth="1.2" />
                  <rect x="16" y="40" width="14" height="3" rx="1.5" fill="#94A3B8" />
                  <rect x="16" y="47" width="16" height="5" rx="2.5" fill="#10B981" />
                  <rect x="46" y="34" width="32" height="24" rx="5" fill="#002366" stroke="#64748B" strokeWidth="1.2" />
                  <rect x="52" y="40" width="16" height="3" rx="1.5" fill="#94A3B8" />
                  <rect x="52" y="47" width="14" height="5" rx="2.5" fill="#FDBA74" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PRICING STRATEGY & COMPARISON SECTION (ERP DESIGN SYSTEM)
         ===================================================================== */}
      <section
        id="pricing"
        className="crm-ui-copy relative overflow-hidden border-t border-[#E2E8F0] bg-[#F5F7FA] py-16 text-[#0F172A] sm:py-24"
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
          {/* Header */}
          <div className="text-center">
            <h2 className="crm-hero-marker mx-auto text-[34px] leading-[1.14] tracking-[0.02em] text-[#151828] sm:text-[48px] lg:text-[56px]">
              BlackZero CRM{" "}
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
                <span>Tailored</span>
              </span>{" "}
              <span className="relative inline-block">
                <span>Suite</span>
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

            <p className="mx-auto mt-4 max-w-[700px] text-[15.5px] leading-[1.68] text-[#4B5563] sm:text-[16.5px]">
              Manage multi-stage pipelines, track deals from lead to close, and automate follow-ups across email and WhatsApp/chat—powered by a Unified Social &amp; WhatsApp Inbox, Custom Invoice &amp; Quote Design, and Tailored AI Chatbot Automation.
            </p>
          </div>

          {/* 3-Column Architectural Tier Cards */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {crmPricingTiers.map((tier) => {
              const isSelected = selectedPlanId === tier.id;
              const isHeroDark = tier.popular;

              return (
                <div
                  key={tier.id}
                  onClick={() => setSelectedPlanId(tier.id)}
                  className={`relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[18px] p-6 pt-9 pb-7 ${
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
                        className={`text-[18px] font-bold tracking-[0.04em] uppercase ${
                          isHeroDark ? "text-white" : "text-[#001845]"
                        }`}
                      >
                        {tier.name}
                      </h3>

                      <div
                        className={`mt-3 text-[30px] leading-[1.15] font-extrabold ${
                          isHeroDark ? "text-white" : "text-[#111827]"
                        }`}
                      >
                        {tier.priceTitle}
                      </div>
                      <div
                        className={`mt-1 text-[13px] font-medium ${
                          isHeroDark ? "text-white/75" : "text-[#6B7280]"
                        }`}
                      >
                        {tier.priceSubtitle}
                      </div>

                      <div className="mt-5 flex justify-center">
                        <Link
                          href={tier.href}
                          className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[12px] font-bold tracking-[0.05em] uppercase ${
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
                      Optional services &amp; add-ons:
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

        {/* COMPARISON MATRIX: ALL-IN-ONE SETUP WITHOUT BUYING 4 EXTRA TOOLS */}
        <div className="crm-ui-copy relative z-10 mx-auto mt-20 max-w-[1320px] px-3 sm:px-5">
          <div className="text-center">
            <h2 className="crm-hero-marker mx-auto text-[32px] leading-[1.15] tracking-[0.02em] text-[#151828] sm:text-[44px] lg:text-[52px]">
              All-in-One Setup{" "}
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
                <span>Without Buying</span>
              </span>{" "}
              4 Extra Tools<span className="text-[#ff4f00]">.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-[660px] text-[15.5px] leading-[1.68] text-[#4B5563] sm:text-[16.5px]">
              Compare BlackZero CRM Tailored Suite against piecing together separate tools for pipelines, invoicing, inbox, and AI chatbot automation.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-[18px] border border-[#001845]/14 bg-white shadow-[0_20px_54px_rgba(0,24,69,0.09)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-[#ff4f00] bg-[#001845] text-white">
                    <th className="w-[40%] py-4 pr-4 pl-6 text-[13px] font-bold tracking-[0.06em] text-white/80 uppercase">
                      CRM Capabilities &amp; Deliverables
                    </th>
                    <th className="w-[20%] px-3 py-4 text-center text-[14px] font-bold tracking-[0.04em] uppercase">
                      Basic
                    </th>
                    <th className="w-[20%] bg-[#ff4f00] px-3 py-4 text-center text-[14px] font-extrabold tracking-[0.05em] text-white uppercase">
                      <div>Tailored Suite (15)</div>
                      <div className="mt-0.5 text-[10px] font-bold tracking-[0.08em] text-white/95">
                        ★ MOST POPULAR
                      </div>
                    </th>
                    <th className="w-[20%] px-3 py-4 text-center text-[14px] font-bold tracking-[0.04em] uppercase">
                      Tailored Suite (35–50)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#001845]/[0.06]">
                  {CRM_FEATURE_MATRIX.map((row, idx) => (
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
                        <CrmMatrixCellContent value={row.separateTools} />
                      </td>
                      <td className="bg-[#ff4f00]/[0.04] px-3 py-3.5 text-center align-middle">
                        <CrmMatrixCellContent value={row.tailored15} isPopularCol />
                      </td>
                      <td className="px-3 py-3.5 text-center align-middle">
                        <CrmMatrixCellContent value={row.tailored50} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* HOW YOUR CRM IS SET UP (3-STEP PROCESS) */}
        <div className="relative z-10 mx-auto mt-20 max-w-[1320px] px-3 sm:px-5">
          <div className="text-center">
            <h2 className="crm-hero-marker mx-auto text-[32px] leading-[1.15] tracking-[0.02em] text-[#151828] sm:text-[44px] lg:text-[50px]">
              How Your CRM Is <span className="text-[#ff4f00]">Set Up</span>
            </h2>
            <p className="mx-auto mt-3 max-w-[640px] text-[15.5px] leading-[1.68] text-[#4B5563] sm:text-[16.5px]">
              Done-for-you implementation that removes the setup burden for busy founders and sales managers.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {setupSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-[16px] border border-[#E5E7EB] bg-white p-6 shadow-[0_12px_32px_rgba(15,23,42,0.06)] transition-all hover:border-[#ff4f00]/50"
              >
                <div className="font-mono text-[11px] font-bold tracking-wider text-[#ff4f00]">
                  {item.step}
                </div>
                <h3 className="mt-2.5 text-[18px] font-bold text-[#001845]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#4B5563]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO SHOWCASE SECTION - CENTERED HEADER & OVERLAPPING BANNER STAGE */}
      <section
        id="pipeline"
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
            <h2 className="crm-hero-marker text-[32px] leading-[1.14] tracking-[0.02em] text-[#0F172A] sm:whitespace-nowrap sm:text-[42px] lg:text-[48px]">
              Elevate{" "}
              <span className="text-[#ff4f00]">How Your Sales Team</span>{" "}
              Closes.
            </h2>

            <p className="mx-auto mt-4 max-w-[660px] text-[15.5px] leading-[1.7] text-[#6B7280] sm:text-[16.5px]">
              Streamline your customer pipeline with visual deal tracking, automated follow-ups, and real-time revenue forecasting. Empower every rep to convert leads faster and keep every client conversation aligned in one workspace.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
              <Link
                href="/try-free"
                className="inline-flex items-center justify-center rounded-full bg-[#ff4f00] px-7 py-3 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(255,79,0,0.28)] transition-colors hover:bg-[#001845]"
              >
                Connect us
              </Link>

              <Link
                href="/crm/modules"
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

      {/* SECTION 4: AUTOMATED FOLLOW-UPS (STAY AHEAD) */}
      <section
        id="automation"
       className="bg-white pt-10 pb-24 sm:pt-12 sm:pb-32"
      >
        <style>{`
          @keyframes followUpDashFlow {
            to {
              stroke-dashoffset: -20;
            }
          }

          @keyframes followUpNodePulse {
            0%, 100% {
              transform: translate(-50%, -50%) scale(1);
              box-shadow: 0 0 0 0 rgba(255, 79, 0, 0.35);
            }
            50% {
              transform: translate(-50%, -50%) scale(1.12);
              box-shadow: 0 0 0 10px rgba(255, 79, 0, 0);
            }
          }

          @keyframes followUpCardFloat {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-6px);
            }
          }

          .fu-dash-flow {
            animation: followUpDashFlow 1.6s linear infinite;
          }

          .fu-node-pulse {
            animation: followUpNodePulse 2.4s ease-in-out infinite;
          }

          .fu-card-float {
            animation: followUpCardFloat 4s ease-in-out infinite;
          }
        `}</style>

        <div className="mx-auto max-w-[1440px] px-2 text-center sm:px-3">
          {/* Eyebrow */}
          <div className="text-[12px] font-bold tracking-[0.16em] text-[#ff4f00] uppercase sm:text-[13px]">
            AUTOMATED FOLLOW-UPS (STAY AHEAD)
          </div>

          {/* Heading with hand-drawn coral underline loop on "follow-up" */}
          <h2 className="crm-hero-marker mt-3 text-[34px] leading-[1.18] tracking-[0.02em] text-[#151828] sm:text-[44px] lg:text-[50px]">
            <span>Stay Ahead Of Every </span>
           <span className="relative isolate inline-block px-2">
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
              <span className="relative z-10 text-[#151828]">Follow-Up</span>
            </span>
          </h2>

          {/* Subtitle */}
          <p className="mx-auto mt-4 max-w-[620px] text-[16px] leading-[1.65] text-[#64748B] sm:text-[17.5px]">
            Queue calls, demos, email sequences, and proposals in seconds
            inside your contact workspace.
          </p>

          {/* Horizontal Alternating Timeline (Desktop) */}
          <div className="relative mx-auto mt-20 hidden h-[270px] w-full max-w-[1360px] md:block">
            {/* Center Horizontal Dashed Line + Curved Connectors for ALL 6 Cards */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1360 270"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {/* Main horizontal dashed axis */}
              <line
                x1="150"
                y1="135"
                x2="1170"
                y2="135"
                stroke="#CBD5E1"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="fu-dash-flow"
              />

              {/* Day 1 card (bottom center) -> Node 1 */}
              <path
                d="M150 86 V 124"
                stroke="#CBD5E1"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="fu-dash-flow"
              />

              {/* Node 1 -> Day 2 card (left) */}
              <path
                d="M150 146 C 150 202, 180 214, 224 214"
                stroke="#CBD5E1"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="fu-dash-flow"
              />
              <path
                d="M216 207 L 226 214 L 216 221"
                stroke="#CBD5E1"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Day 2 card (top center) -> Node 2 */}
              <path
                d="M360 180 V 146"
                stroke="#CBD5E1"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="fu-dash-flow"
              />

              {/* Day 3 card (bottom center) -> Node 3 */}
              <path
                d="M548 86 V 124"
                stroke="#CBD5E1"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="fu-dash-flow"
              />

              {/* Day 3 card (right) -> Node 4 */}
              <path
                d="M645 54 C 696 54, 730 74, 730 124"
                stroke="#CBD5E1"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="fu-dash-flow"
              />

              {/* Node 4 -> Day 5 card (top center) */}
              <path
                d="M730 146 V 180"
                stroke="#CBD5E1"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="fu-dash-flow"
              />

              {/* Day 5 card (right) -> Node 5 */}
              <path
                d="M825 214 C 896 214, 932 194, 932 146"
                stroke="#CBD5E1"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="fu-dash-flow"
              />

              {/* Node 5 -> Day 6 card (bottom center) */}
              <path
                d="M932 124 V 86"
                stroke="#CBD5E1"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="fu-dash-flow"
              />

              {/* Day 6 card (right) -> Node 6 */}
              <path
                d="M1042 54 C 1134 54, 1170 74, 1170 124"
                stroke="#CBD5E1"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="fu-dash-flow"
              />

              {/* Node 6 -> Day 7 card (top center) */}
              <path
                d="M1170 146 V 180"
                stroke="#CBD5E1"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="fu-dash-flow"
              />
            </svg>

            {/* 6 Animated Glowing Orange Nodes along y=135 */}
            {[150, 360, 548, 730, 932, 1170].map((leftPx, idx) => (
              <div
                key={idx}
                style={{
                  left: `${(leftPx / 1360) * 100}%`,
                  animationDelay: `${idx * 0.25}s`,
                }}
                className="fu-node-pulse absolute top-[135px] z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#ff4f00]/20"
              >
                <span className="h-4 w-4 rounded-full bg-[#ff4f00] shadow-[0_0_0_2.5px_rgba(255,255,255,0.95)]" />
              </div>
            ))}

            {/* TOP ROW CARDS */}
            {/* Day 1: Inbound Lead */}
            <div
              style={{ animationDelay: "0s" }}
              className="fu-card-float absolute top-[12px] left-[2.5%] z-20 w-[210px] rounded-[12px] border border-white/[0.12] bg-[#001845] px-5 py-4 text-center shadow-[0_12px_30px_rgba(0,24,69,0.18)] transition-colors duration-200 hover:border-[#ff4f00]/55"
            >
              <div className="text-[13px] font-medium text-white/75">Day 1:</div>
              <div className="mt-1 text-[15px] font-bold text-white">
                Inbound Lead
              </div>
            </div>

            {/* Day 3: Call Scheduled */}
            <div
              style={{ animationDelay: "0.4s" }}
              className="fu-card-float absolute top-[12px] left-[32%] z-20 w-[220px] rounded-[12px] border border-white/[0.12] bg-[#001845] px-5 py-4 text-center shadow-[0_12px_30px_rgba(0,24,69,0.18)] transition-colors duration-200 hover:border-[#ff4f00]/55"
            >
              <div className="text-[13px] font-medium text-white/75">Day 3:</div>
              <div className="mt-1 text-[15px] font-bold text-white">
                Call Scheduled
              </div>
            </div>

            {/* Day 6: Proposal Sent */}
            <div
              style={{ animationDelay: "0.8s" }}
              className="fu-card-float absolute top-[12px] left-[60.5%] z-20 w-[220px] rounded-[12px] border border-white/[0.12] bg-[#001845] px-5 py-4 text-center shadow-[0_12px_30px_rgba(0,24,69,0.18)] transition-colors duration-200 hover:border-[#ff4f00]/55"
            >
              <div className="text-[13px] font-medium text-white/75">Day 6:</div>
              <div className="mt-1 text-[15px] font-bold text-white">
                Proposal Sent
              </div>
            </div>

            {/* BOTTOM ROW CARDS */}
            {/* Day 2: Automated Email Sequence */}
            <div
              style={{ animationDelay: "0.2s" }}
              className="fu-card-float absolute bottom-[12px] left-[16%] z-20 w-[270px] rounded-[12px] border border-white/[0.12] bg-[#001845] px-5 py-4 text-center shadow-[0_12px_30px_rgba(0,24,69,0.18)] transition-colors duration-200 hover:border-[#ff4f00]/55"
            >
              <div className="text-[13px] font-medium text-white/75">Day 2:</div>
              <div className="mt-1 text-[15px] font-bold text-white">
                Automated Email Sequence
              </div>
            </div>

            {/* Day 5: Product Demo */}
            <div
              style={{ animationDelay: "0.6s" }}
              className="fu-card-float absolute bottom-[12px] left-[45%] z-20 w-[214px] rounded-[12px] border border-white/[0.12] bg-[#001845] px-5 py-4 text-center shadow-[0_12px_30px_rgba(0,24,69,0.18)] transition-colors duration-200 hover:border-[#ff4f00]/55"
            >
              <div className="text-[13px] font-medium text-white/75">Day 5:</div>
              <div className="mt-1 text-[15px] font-bold text-white">
                Product Demo
              </div>
            </div>

            {/* Day 7: Contract Signed */}
            <div
              style={{ animationDelay: "1s" }}
              className="fu-card-float absolute bottom-[12px] left-[78.5%] z-20 w-[220px] rounded-[12px] border border-white/[0.12] bg-[#001845] px-5 py-4 text-center shadow-[0_12px_30px_rgba(0,24,69,0.18)] transition-colors duration-200 hover:border-[#ff4f00]/55"
            >
              <div className="text-[13px] font-medium text-white/75">Day 7:</div>
              <div className="mt-1 text-[15px] font-bold text-white">
                Contract Signed
              </div>
            </div>
          </div>

          {/* Mobile Stacked Fallback */}
          <div className="mx-auto mt-10 grid max-w-[420px] grid-cols-1 gap-3.5 text-left md:hidden">
            {[
              { day: "Day 1:", title: "Inbound Lead" },
              { day: "Day 2:", title: "Automated Email Sequence" },
              { day: "Day 3:", title: "Call Scheduled" },
              { day: "Day 5:", title: "Product Demo" },
              { day: "Day 6:", title: "Proposal Sent" },
              { day: "Day 7:", title: "Contract Signed" },
            ].map((item, idx) => (
              <div
                key={item.day}
                style={{ animationDelay: `${idx * 0.15}s` }}
                className="fu-card-float flex items-center gap-3.5 rounded-[12px] border border-white/[0.12] bg-[#001845] px-4 py-3.5 shadow-[0_8px_22px_rgba(0,24,69,0.18)]"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ff4f00]/20">
                  <span className="h-3 w-3 rounded-full bg-[#ff4f00]" />
                </span>
                <div>
                  <span className="text-[13px] font-medium text-white/75">
                    {item.day}{" "}
                  </span>
                  <span className="text-[14.5px] font-bold text-white">
                    {item.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: ATTRACTIVE QUOTATIONS IN TWO CLICKS */}
      <section
        id="accounts"
        className="bg-white pt-8 pb-20 sm:pt-12 sm:pb-28"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Heading, Copy & Video */}
            <div className="lg:col-span-7">
              <div className="lg:pr-8">
                <h2 className="crm-hero-marker text-[34px] leading-[1.18] tracking-[0.02em] text-[#151828] sm:text-[44px] lg:text-[50px]">
                  <span className="sm:whitespace-nowrap">
                    Polished Proposals
                  </span>
                  <br />
                  <span>In </span>
                  <span className="relative isolate inline-block px-2">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 260 46"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute -inset-x-2 top-[56%] z-0 h-[48%] w-[calc(100%+16px)] -translate-y-1/2"
                    >
                      <path
                        d="M4 22 C 74 10, 184 9, 256 16 L 248 36 C 176 42, 68 41, 8 34 Z"
                        fill="#ff4f00"
                      />
                    </svg>
                    <span className="relative z-10 text-[#151828]">
                      Two Clicks
                    </span>
                  </span>
                </h2>

                <p className="mt-6 max-w-[560px] text-[18px] leading-[1.65] text-[#374151] sm:text-[20px]">
                  Build branded, client-ready quotes in moments using our
                  intuitive proposal generator. Pick items straight from your
                  product catalog and let BlackZero CRM assemble pricing and
                  terms automatically.
                </p>
              </div>

              {/* Quotation Video Card */}
              <div className="mt-12 w-full overflow-hidden rounded-[12px] shadow-[0_18px_46px_rgba(15,23,42,0.08)] lg:w-[112%]">
                <video
                  src="/CRM%20page/two%20clicks.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="block h-auto w-full object-cover"
                />
              </div>
            </div>

            {/* Right Column: Curved Arrow + Image */}
            <div className="relative lg:col-span-5">
              <div className="flex flex-col items-center sm:flex-row sm:items-start sm:gap-4 lg:-ml-24">
                {/* Curved Arrow Pointing to Image */}
                <svg
                  aria-hidden="true"
                  width="160"
                  height="152"
                  viewBox="0 0 128 122"
                  fill="none"
                  className="mt-8 mb-4 shrink-0 text-[#001845] sm:mt-16 sm:mb-0"
                >
                  <path
                    d="M46 106 C 16 74, 24 22, 102 28"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M84 11 L 106 28 L 85 47"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* Catalog Selector Image */}
                <div className="w-full overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white p-2 shadow-[0_20px_54px_rgba(15,23,42,0.1)]">
                  <img
                    src="/CRM page/5.png"
                    alt="Product catalog picker for assembling client quotations"
                    className="block h-auto w-full rounded-[8px] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: KINETIC VECTOR GROWTH STAGE */}
      <section
        ref={growthStageRef}
        onMouseMove={handleGrowthPointerMove}
        onMouseEnter={() => setCtaHovering(true)}
        onMouseLeave={() => {
          setCtaHovering(false);
          setCtaPointer({ x: 0, y: 0 });
        }}
        className="relative overflow-hidden bg-white pt-6 pb-24 text-center sm:pt-8 sm:pb-32"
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
            <span className="crm-signal-ripple absolute h-44 w-44 rounded-full border border-[#ff4f00]/35" />
            <span
              style={{ animationDelay: "1.3s" }}
              className="crm-signal-ripple absolute h-44 w-44 rounded-full border border-[#001845]/25"
            />
            <span className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#001845]/12 to-transparent" />
            <span className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-[#001845]/12 to-transparent" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[1040px] px-6 sm:px-10">
          <div className="relative mx-auto inline-flex flex-col items-center">
            <h2
              style={{
                transform: `translate3d(${(ctaPointer.x * 12).toFixed(1)}px, ${(ctaPointer.y * 8).toFixed(1)}px, 0)`,
              }}
              className="crm-hero-marker text-[36px] leading-[1.15] tracking-[0.02em] text-[#111827] transition-transform duration-200 ease-out sm:text-[50px] lg:text-[60px]"
            >
              <span>Win More Revenue With </span>
              <span className="relative inline-block">
                <span className="text-[#ff4f00]">BlackZero CRM</span>
                <span
                  aria-hidden="true"
                  className={`mx-auto mt-1 block h-[4px] rounded-full bg-gradient-to-r from-[#ff4f00] via-[#001845] to-[#ff4f00] transition-all duration-300 ${
                    ctaHovering ? "w-full opacity-100" : "w-14 opacity-70"
                  }`}
                />
              </span>
            </h2>
          </div>

          <p className="mx-auto mt-5 max-w-[660px] text-[17.5px] leading-[1.65] text-[#4B5563] sm:text-[19px]">
            Centralize every deal stage, automate prospect outreach, and sync
            closed-won contracts straight into your ERP workflow.
          </p>

          <div className="mt-9 flex flex-col items-center">
            <Link
              href="/try-free"
              style={{
                transform: `translate3d(${(ctaPointer.x * -8).toFixed(1)}px, ${(ctaPointer.y * -5).toFixed(1)}px, 0)`,
              }}
              className="group inline-flex items-center gap-2.5 rounded-[8px] bg-[#001845] px-9 py-4 text-[18px] font-semibold text-white shadow-[0_10px_26px_rgba(0,24,69,0.22)] transition-all duration-200 hover:bg-[#ff4f00]"
            >
              <span>Launch free workspace</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <svg
              width="15"
              height="29"
              viewBox="0 0 15 29"
              fill="none"
              className="mx-auto mt-4 mb-2 block text-[#ff4f00]"
            >
              <path
                d="M4.58212 13.8119C3.01608 13.7248 1.50804 13.6668 0 13.5798C0.261007 12.0131 0.145013 10.2434 0.870031 8.96687C2.34907 6.3558 4.14711 3.88978 6.03216 1.56882C7.88821 -0.694108 9.42526 -0.491024 10.8463 2.06203C12.2673 4.58607 13.7464 7.11011 14.7614 9.80822C15.2834 11.1718 14.7904 12.9125 14.7614 14.4791C13.1954 14.3341 11.6003 14.16 10.0923 14.015C10.0923 17.1192 10.0343 21.0068 10.0923 24.8654C10.1503 26.9253 9.88929 28.8981 7.51123 28.9851C4.90116 29.0722 4.49511 27.0703 4.52411 24.8654C4.58211 21.0358 4.52411 17.2063 4.52411 13.8409L4.58212 13.8119Z"
                fill="currentColor"
              />
            </svg>

            <small className="block text-[14px] leading-[1.55] text-[#495057]">
              Free forever with unlimited seats · Ready in seconds
              <br />
              BlackZero Technologies — Building unified enterprise systems
            </small>
          </div>
        </div>
      </section>
    </main>
  );
}