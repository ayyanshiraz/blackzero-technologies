"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function AiAuditorClient() {
  const [suitesVisible, setSuitesVisible] = useState<boolean>(false);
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

  return (
    <main className="auditor-font min-h-screen overflow-x-hidden bg-white text-[#151828]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Merriweather:wght@400;700;900&family=Source+Sans+3:wght@200;300;400;600;700&display=swap");

        html {
          scroll-behavior: smooth;
        }

        .auditor-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .auditor-handwriting-tag {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        .auditor-brush-title {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          letter-spacing: 0.02em;
          text-shadow: 3px 3px 0px rgba(0, 24, 69, 0.16);
        }

        .auditor-ui-copy {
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

        @keyframes assetCycleSpin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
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

        .anim-asset-cycle {
          animation: assetCycleSpin 12s linear infinite;
          transform-origin: 34px 34px;
        }

        .anim-clock-hand {
          animation: clockSweep 16s linear infinite;
          transform-origin: 31px 31px;
        }

        .anim-shield-pulse {
          animation: shieldSoftPulse 2.8s ease-in-out infinite;
          transform-origin: 58px 48px;
        }

        @keyframes telemetrySweepLight {
          0% {
            transform: translateX(-120%);
            opacity: 0;
          }
          18% {
            opacity: 1;
          }
          82% {
            opacity: 1;
          }
          100% {
            transform: translateX(420%);
            opacity: 0;
          }
        }

        @keyframes ringFill97 {
          0% {
            stroke-dashoffset: 188.5;
          }
          100% {
            stroke-dashoffset: 5.65;
          }
        }

        @keyframes orbitSlow {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes ledgerWave {
          0% {
            stroke-dashoffset: 120;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }

        @keyframes vaultDialSpin {
          0% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(180deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        .anim-telemetry-sweep-light {
          animation: telemetrySweepLight 5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .anim-ring-97 {
          stroke-dasharray: 188.5;
          stroke-dashoffset: 5.65;
          animation: ringFill97 2.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .anim-orbit-slow {
          animation: orbitSlow 18s linear infinite;
          transform-origin: 40px 40px;
        }

        .anim-ledger-wave {
          stroke-dasharray: 120;
          animation: ledgerWave 2.8s linear infinite;
        }

        .anim-vault-dial {
          animation: vaultDialSpin 20s linear infinite;
          transform-origin: 40px 40px;
        }

        @keyframes journalScanSweep {
          0% {
            transform: translateY(-20%);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            transform: translateY(340px);
            opacity: 0;
          }
        }

        @keyframes badgeFloatLeft {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        @keyframes badgeFloatRight {
          0%, 100% {
            transform: translateY(-4px);
          }
          50% {
            transform: translateY(0px);
          }
        }

        @keyframes pipelinePulseDown {
          0% {
            transform: translateY(-100%);
            opacity: 0;
          }
          30% {
            opacity: 1;
          }
          100% {
            transform: translateY(200%);
            opacity: 0;
          }
        }

        @keyframes rowHighlightPulse {
          0%, 100% {
            border-color: rgba(255, 255, 255, 0.08);
            box-shadow: 0 10px 24px rgba(0, 24, 69, 0.14);
          }
          50% {
            border-color: rgba(255, 79, 0, 0.55);
            box-shadow: 0 12px 28px rgba(255, 79, 0, 0.18);
          }
        }

        .anim-journal-scan {
          animation: journalScanSweep 3.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .anim-badge-left {
          animation: badgeFloatLeft 3.4s ease-in-out infinite;
        }

        .anim-badge-right {
          animation: badgeFloatRight 3.4s ease-in-out infinite;
        }

        .anim-pipeline-drop {
          animation: pipelinePulseDown 2.1s ease-in-out infinite;
        }

        .anim-row-pulse-1 {
          animation: rowHighlightPulse 4.2s ease-in-out infinite;
        }

        .anim-row-pulse-2 {
          animation: rowHighlightPulse 4.2s ease-in-out 1.4s infinite;
        }

        .anim-row-pulse-3 {
          animation: rowHighlightPulse 4.2s ease-in-out 2.8s infinite;
        }
      `}</style>

      {/* LEDGERLY AI AUDITOR HERO SECTION (ORIGINAL HEADING STYLE + EXACT ERP STAGE ALIGNMENT) */}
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

        {/* Hero Copy & CTA Header (Original Ledgerly Heading Style Restored) */}
        <div className="relative z-10 mx-auto flex max-w-[1220px] flex-col items-center justify-center px-6 pt-8 text-center sm:px-10 sm:pt-12">
          {/* Headline Wrapper with Top-Left Handwritten "AI-Powered" Callout & Curved Arrow */}
          <div className="relative inline-block max-w-full">
            <div className="pointer-events-none mb-1 flex flex-col items-center sm:absolute sm:-top-12 sm:-left-20 sm:mb-0 sm:items-start lg:-left-24">
              <span className="auditor-handwriting-tag -rotate-12 text-[22px] leading-none text-[#ff4f00] sm:text-[25px]">
                AI-Powered
              </span>
              <svg
                aria-hidden="true"
                width="48"
                height="42"
                viewBox="0 0 36 32"
                fill="none"
                className="mt-4 ml-5 hidden text-[#001845] sm:block"
              >
                <path
                  d="M4 3 C 8 15, 18 23, 30 25"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M23 19 L 31 25 L 23 30"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h1 className="auditor-brush-title text-[46px] leading-[1.08] sm:text-[68px] lg:text-[82px]">
              <span className="text-[#ff4f00]">Ledgerly</span>{" "}
              <span className="text-[#151828]">AI Auditor</span>
            </h1>
          </div>

          <p className="mx-auto mt-4 max-w-[580px] text-[14.5px] leading-[1.6] text-[#475569] sm:text-[16px]">
            Match your bank statements and see where every rupee went automatically.
            <br />
            Manage up to 8 companies under one login with AI built in from day one.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="https://ai-auditor-pink.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[7px] bg-[#ff4f00] px-6 py-3 text-[13.5px] font-semibold text-white shadow-[0_8px_24px_rgba(255,79,0,0.3)] transition-all hover:bg-[#e64700]"
            >
              Try live demo - No setup
            </a>
            <Link
              href="/contact?product=ai-auditor"
              className="rounded-[7px] border border-[#CBD5E1] bg-white px-6 py-3 text-[13.5px] font-semibold text-[#0F172A] shadow-sm transition-all hover:border-[#94A3B8] hover:bg-[#F8FAFC]"
            >
              Meet an advisor
            </Link>
          </div>
        </div>

        {/* Enterprise Dashboard Stage (Exact ERP Alignment & Positioning) */}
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
              src="/auditor page/auditorpage.webp"
              alt="Ledgerly AI Auditor dashboard workspace"
              className="mx-auto block h-auto w-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2C: LEDGERLY AI AUDITOR METRICS & TRUST STRIP (WHITE BG + KINETIC)
         ===================================================================== */}
      <section className="auditor-ui-copy relative -mt-10 overflow-hidden bg-white pt-0 pb-24 text-[#001845] sm:-mt-14 sm:pt-0 sm:pb-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          {/* Top Hairline Rail with Travelling Coral & Navy Laser Beam */}
          <div
            aria-hidden="true"
            className="relative h-[1px] w-full overflow-hidden bg-[#E2E8F0]"
          >
            <div className="anim-telemetry-sweep-light h-full w-1/4 bg-gradient-to-r from-transparent via-[#ff4f00] to-[#001845]" />
          </div>

          {/* 4-Column White-Background Kinetic Telemetry Grid */}
          <div className="relative z-10 grid grid-cols-1 divide-y divide-[#E2E8F0] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {/* METRIC 01: 97% Auto-Match Radial Precision Ring */}
            <div className="group relative flex flex-col items-center px-6 py-10 text-center transition-all duration-300 hover:-translate-y-1 sm:py-12">
              <div className="mb-4 font-mono text-[10px] font-bold tracking-[0.18em] text-[#64748B] uppercase transition-colors group-hover:text-[#ff4f00]">
                SYS // 01 — AI MATCH
              </div>

              <div className="relative flex h-[86px] w-[86px] items-center justify-center">
                <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
                  <circle
                    cx="40"
                    cy="40"
                    r="30"
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="5"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="30"
                    fill="none"
                    stroke="url(#matchRingGradLight)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    className="anim-ring-97"
                  />
                  <defs>
                    <linearGradient id="matchRingGradLight" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#ff4f00" />
                      <stop offset="100%" stopColor="#001845" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="absolute text-[22px] font-extrabold tracking-tight text-[#001845] transition-transform duration-300 group-hover:scale-110">
                  97%
                </span>
              </div>

              <div className="mt-4 text-[16px] font-bold text-[#0F172A] transition-colors group-hover:text-[#ff4f00]">
                Auto-Match
              </div>
              <p className="mt-1 max-w-[205px] text-[12.5px] leading-[1.45] text-[#64748B]">
                AI automatic reconciliation rate
              </p>

              <span
                aria-hidden="true"
                className="mt-5 h-[2px] w-8 rounded-full bg-[#CBD5E1] transition-all duration-300 group-hover:w-20 group-hover:bg-[#ff4f00]"
              />
            </div>

            {/* METRIC 02: 8 Companies Orbital Constellation */}
            <div className="group relative flex flex-col items-center px-6 py-10 text-center transition-all duration-300 hover:-translate-y-1 sm:py-12">
              <div className="mb-4 font-mono text-[10px] font-bold tracking-[0.18em] text-[#64748B] uppercase transition-colors group-hover:text-[#001845]">
                SYS // 02 — TENANCY
              </div>

              <div className="relative flex h-[86px] w-[86px] items-center justify-center">
                <svg viewBox="0 0 80 80" className="h-full w-full">
                  <circle
                    cx="40"
                    cy="40"
                    r="28"
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="1.2"
                    strokeDasharray="3 4"
                  />
                  <g className="anim-orbit-slow">
                    <circle cx="40" cy="12" r="3.4" fill="#ff4f00" />
                    <circle cx="59.8" cy="20.2" r="2.8" fill="#001845" />
                    <circle cx="68" cy="40" r="3.2" fill="#10B981" />
                    <circle cx="59.8" cy="59.8" r="2.8" fill="#001845" />
                    <circle cx="40" cy="68" r="3.4" fill="#ff4f00" />
                    <circle cx="20.2" cy="59.8" r="2.8" fill="#001845" />
                    <circle cx="12" cy="40" r="3.2" fill="#10B981" />
                    <circle cx="20.2" cy="20.2" r="2.8" fill="#001845" />
                  </g>
                </svg>
                <span className="absolute text-[26px] font-extrabold tracking-tight text-[#001845] transition-transform duration-300 group-hover:scale-110">
                  8
                </span>
              </div>

              <div className="mt-4 text-[16px] font-bold text-[#0F172A] transition-colors group-hover:text-[#001845]">
                Companies
              </div>
              <p className="mt-1 max-w-[205px] text-[12.5px] leading-[1.45] text-[#64748B]">
                Multi-entity isolated workspace
              </p>

              <span
                aria-hidden="true"
                className="mt-5 h-[2px] w-8 rounded-full bg-[#CBD5E1] transition-all duration-300 group-hover:w-20 group-hover:bg-[#001845]"
              />
            </div>

            {/* METRIC 03: Real-Time Audit Live Pulse Waveform */}
            <div className="group relative flex flex-col items-center px-6 py-10 text-center transition-all duration-300 hover:-translate-y-1 sm:py-12">
              <div className="mb-4 font-mono text-[10px] font-bold tracking-[0.18em] text-[#64748B] uppercase transition-colors group-hover:text-[#10B981]">
                SYS // 03 — LIVE SYNC
              </div>

              <div className="relative flex h-[86px] w-[124px] items-center justify-center">
                <svg viewBox="0 0 124 64" fill="none" className="h-full w-full">
                  <path
                    d="M4 34 H 26 L 36 16 L 48 50 L 60 22 L 72 34 H 96 L 106 24 L 114 34 H 120"
                    stroke="#E2E8F0"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4 34 H 26 L 36 16 L 48 50 L 60 22 L 72 34 H 96 L 106 24 L 114 34 H 120"
                    stroke="#10B981"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="anim-ledger-wave"
                  />
                </svg>
                <span className="absolute top-2 right-0 flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#10B981]" />
                </span>
              </div>

              <div className="mt-4 text-[16px] font-bold text-[#0F172A] transition-colors group-hover:text-[#10B981]">
                Real-Time Audit
              </div>
              <p className="mt-1 max-w-[215px] text-[12.5px] leading-[1.45] text-[#64748B]">
                Continuous ledger verification &amp; trail
              </p>

              <span
                aria-hidden="true"
                className="mt-5 h-[2px] w-8 rounded-full bg-[#CBD5E1] transition-all duration-300 group-hover:w-20 group-hover:bg-[#10B981]"
              />
            </div>

            {/* METRIC 04: Period Locking Mechanical Vault Dial */}
            <div className="group relative flex flex-col items-center px-6 py-10 text-center transition-all duration-300 hover:-translate-y-1 sm:py-12">
              <div className="mb-4 font-mono text-[10px] font-bold tracking-[0.18em] text-[#64748B] uppercase transition-colors group-hover:text-[#ff4f00]">
                SYS // 04 — SECURITY
              </div>

              <div className="relative flex h-[86px] w-[86px] items-center justify-center">
                <svg viewBox="0 0 80 80" fill="none" className="h-full w-full">
                  <g className="anim-vault-dial">
                    <circle
                      cx="40"
                      cy="40"
                      r="30"
                      stroke="rgba(255,79,0,0.45)"
                      strokeWidth="2"
                      strokeDasharray="6 6"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="23"
                      stroke="#CBD5E1"
                      strokeWidth="1.5"
                      strokeDasharray="2 5"
                    />
                  </g>
                  <path
                    d="M40 24 L 52 29 V 39 C 52 46.5 46.8 52.5 40 55 C 33.2 52.5 28 46.5 28 39 V 29 L 40 24 Z"
                    fill="#ff4f00"
                    fillOpacity="0.1"
                    stroke="#ff4f00"
                    strokeWidth="2"
                  />
                  <rect
                    x="35.5"
                    y="38.5"
                    width="9"
                    height="7"
                    rx="1.5"
                    fill="#ff4f00"
                  />
                  <path
                    d="M37 38.5 V 36 C 37 34.3 38.3 33 40 33 C 41.7 33 43 34.3 43 36 V 38.5"
                    stroke="#ff4f00"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="mt-4 text-[16px] font-bold text-[#0F172A] transition-colors group-hover:text-[#ff4f00]">
                Period Locking
              </div>
              <p className="mt-1 max-w-[215px] text-[12.5px] leading-[1.45] text-[#64748B]">
                bcrypt, RBAC &amp; isolated DB security
              </p>

              <span
                aria-hidden="true"
                className="mt-5 h-[2px] w-8 rounded-full bg-[#CBD5E1] transition-all duration-300 group-hover:w-20 group-hover:bg-[#ff4f00]"
              />
            </div>
          </div>

          {/* Bottom Hairline Rail with Reverse-Phase Travelling Beam */}
          <div
            aria-hidden="true"
            className="relative h-[1px] w-full overflow-hidden bg-[#E2E8F0]"
          >
            <div
              style={{ animationDelay: "2.5s" }}
              className="anim-telemetry-sweep-light h-full w-1/4 bg-gradient-to-r from-transparent via-[#001845] to-[#10B981]"
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2B: LEDGERLY AI AUDITOR MODULES BENTO GRID (EXACT ERP LAYOUT)
         ===================================================================== */}
      <section
        id="auditor-modules"
        ref={suitesSectionRef}
        className="auditor-ui-copy relative overflow-hidden bg-white pt-0 pb-16 text-[#0F172A] sm:pb-24"
      >
        <div className="mx-auto max-w-[1320px] px-3 sm:px-5">
          {/* Section Heading */}
          <div
            className={`mb-10 text-center transition-all duration-700 ease-out ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <div className="text-[11px] font-bold tracking-[0.16em] text-[#ff4f00] uppercase sm:text-[12px]">
              ACCOUNTING &amp; AUDIT ARCHITECTURE
            </div>
            <h2 className="auditor-brush-title mx-auto mt-2.5 max-w-[1040px] text-[30px] leading-[1.15] tracking-[0.02em] text-[#0F172A] sm:whitespace-nowrap sm:text-[42px] lg:text-[48px]">
              17 Integrated AI Auditor Modules
            </h2>
            <p className="mx-auto mt-3 max-w-[600px] text-[14.5px] leading-[1.6] text-[#475569] sm:text-[16px]">
              Every ledger, report, record, and administrative control connected natively inside Ledgerly built for multi-company precision.
            </p>
          </div>

          {/* ROW 1: Dashboard, General Entries, Journal (3 Columns) */}
          <div
            className={`grid grid-cols-1 gap-4 transition-all delay-100 duration-700 ease-out md:grid-cols-3 ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* 1. Dashboard */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 pb-0 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div className="pb-5">
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Dashboard</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Cash &amp; Bank Position
                    <br />
                    Net Profit &amp; KPIs
                  </p>
                </div>
                <svg width="132" height="92" viewBox="0 0 132 92" fill="none" className="shrink-0 transition-transform duration-300 group-hover:translate-y-[-2px]">
                  <path d="M4 92V10C4 6.68629 6.68629 4 10 4H122C125.314 4 128 6.68629 128 10V92" fill="#002366" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
                  <rect x="12" y="14" width="48" height="22" rx="4" fill="#001845" stroke="rgba(255,255,255,0.12)" />
                  <rect x="18" y="21" width="22" height="3.5" rx="1.75" fill="#38BDF8" />
                  <rect x="68" y="14" width="48" height="22" rx="4" fill="#001845" stroke="rgba(255,255,255,0.12)" />
                  <rect x="74" y="21" width="22" height="3.5" rx="1.75" fill="#10B981" />
                  <path d="M14 78 L 36 62 L 58 68 L 82 50 L 116 46" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="82" cy="50" r="3" fill="#ff4f00" />
                </svg>
              </div>
            </div>

            {/* 2. General Entries */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 pb-0 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#ff4f00] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="12" y1="18" x2="12" y2="12" />
                    <line x1="9" y1="15" x2="15" y2="15" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div className="pb-5">
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">General Entries</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Income, Expenses
                    <br />
                    Purchases &amp; Equity
                  </p>
                </div>
                <svg width="132" height="92" viewBox="0 0 132 92" fill="none" className="shrink-0 transition-transform duration-300 group-hover:translate-y-[-2px]">
                  <path d="M4 92V10C4 6.68629 6.68629 4 10 4H122C125.314 4 128 6.68629 128 10V92" fill="#002366" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
                  <rect x="14" y="16" width="104" height="12" rx="3" fill="#001845" />
                  <rect x="18" y="20" width="44" height="4" rx="2" fill="#38BDF8" />
                  <rect x="14" y="34" width="48" height="10" rx="3" fill="#10B981" fillOpacity="0.85" />
                  <rect x="68" y="34" width="50" height="10" rx="3" fill="#ff4f00" fillOpacity="0.85" />
                  <rect x="14" y="50" width="104" height="8" rx="2.5" fill="#475569" opacity="0.6" />
                  <rect x="14" y="64" width="76" height="8" rx="2.5" fill="#475569" opacity="0.45" />
                  <rect x="78" y="76" width="40" height="10" rx="5" fill="#ff4f00" />
                </svg>
              </div>
            </div>

            {/* 3. Journal */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 pb-0 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div className="pb-5">
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Journal</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Drafts &amp; Posting
                    <br />
                    Double-Entry Lines
                  </p>
                </div>
                <svg width="132" height="92" viewBox="0 0 132 92" fill="none" className="shrink-0 transition-transform duration-300 group-hover:translate-y-[-2px]">
                  <path d="M4 92V10C4 6.68629 6.68629 4 10 4H122C125.314 4 128 6.68629 128 10V92" fill="#002366" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
                  <rect x="13" y="13" width="38" height="3.5" rx="1.75" fill="#64748B" />
                  <rect x="82" y="13" width="12" height="2.5" rx="1.25" fill="#475569" />
                  <rect x="102" y="13" width="14" height="2.5" rx="1.25" fill="#475569" />
                  <line x1="4" y1="23" x2="128" y2="23" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                  <rect x="13" y="31" width="42" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.65" />
                  <rect x="82" y="31" width="12" height="3.5" rx="1.75" fill="#10B981" />
                  <rect x="102" y="31" width="14" height="3.5" rx="1.75" fill="#38BDF8" />
                  <rect x="13" y="45" width="36" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.55" />
                  <rect x="82" y="45" width="12" height="3.5" rx="1.75" fill="#10B981" />
                  <rect x="102" y="45" width="14" height="3.5" rx="1.75" fill="#38BDF8" />
                  <rect x="13" y="59" width="44" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.5" />
                  <rect x="82" y="59" width="12" height="3.5" rx="1.75" fill="#ff4f00" />
                  <rect x="102" y="59" width="14" height="3.5" rx="1.75" fill="#38BDF8" />
                </svg>
              </div>
            </div>
          </div>

          {/* ROW 2: General Ledger (1 Col) + Trial Balance (Wide 2 Cols) */}
          <div
            className={`mt-4 grid grid-cols-1 gap-4 transition-all delay-200 duration-700 ease-out md:grid-cols-3 ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* 4. General Ledger */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">General Ledger</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Account History
                    <br />
                    Running Balances
                  </p>
                </div>
                <svg width="104" height="64" viewBox="0 0 104 64" fill="none" className="shrink-0">
                  <rect x="8" y="8" width="88" height="48" rx="6" fill="#002366" stroke="#64748B" strokeWidth="1.2" />
                  <rect x="16" y="18" width="38" height="4" rx="2" fill="#38BDF8" />
                  <rect x="68" y="18" width="20" height="4" rx="2" fill="#10B981" />
                  <rect x="16" y="30" width="44" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.6" />
                  <rect x="68" y="30" width="20" height="3.5" rx="1.75" fill="#ff4f00" />
                  <rect x="16" y="42" width="32" height="3.5" rx="1.75" fill="#94A3B8" opacity="0.5" />
                  <rect x="68" y="42" width="20" height="3.5" rx="1.75" fill="#10B981" />
                </svg>
              </div>
            </div>

            {/* 5. Trial Balance (Wide 2-Column Featured Bento Card) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)] md:col-span-2">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 3v18" />
                    <path d="M5 7h14" />
                    <path d="M3 14l2-7 2 7a2 2 0 0 1-4 0Z" />
                    <path d="M17 14l2-7 2 7a2 2 0 0 1-4 0Z" />
                    <path d="M8 21h8" />
                  </svg>
                </div>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="shrink-0">
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Trial Balance</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Real-Time Debit / Credit Check
                    <br />
                    AI Imbalance Diagnosis
                  </p>
                </div>

                <div className="flex flex-1 items-center justify-end gap-4">
                  <div className="w-full max-w-[320px] rounded-lg border border-white/[0.12] bg-[#002366] p-3.5">
                    <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2 text-[10.5px] font-semibold text-white/90">
                      <span>Debit / Credit Reconciliation</span>
                      <span className="rounded-full bg-[#10B981]/20 px-2 py-0.5 text-[10px] font-bold text-[#10B981]">
                        BALANCED
                      </span>
                    </div>
                    <div className="space-y-2 text-[11px]">
                      <div className="flex items-center justify-between">
                        <span className="text-white/70">Total Debits</span>
                        <span className="font-mono font-bold text-[#38BDF8]">PKR 4,820,000</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-white/70">Total Credits</span>
                        <span className="font-mono font-bold text-[#10B981]">PKR 4,820,000</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#10B981] to-[#ff4f00]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 3: Income Statement, Balance Sheet, Cash Flow (3 Columns) */}
          <div
            className={`mt-4 grid grid-cols-1 gap-4 transition-all delay-300 duration-700 ease-out md:grid-cols-3 ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* 6. Income Statement */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                    <polyline points="16 7 22 7 22 13" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Income Statement</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Profit &amp; Loss
                    <br />
                    Revenue vs Expenses
                  </p>
                </div>
                <svg width="74" height="58" viewBox="0 0 74 58" fill="none" className="shrink-0">
                  <rect x="8" y="38" width="8" height="15" rx="2" fill="#334155" />
                  <rect x="21" y="31" width="8" height="22" rx="2" fill="#475569" />
                  <rect x="34" y="24" width="8" height="29" rx="2" fill="#64748B" />
                  <rect x="47" y="18" width="8" height="35" rx="2" fill="#10B981" />
                  <path d="M8 38 L 26 24 L 38 28 L 62 10" stroke="#ff4f00" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            {/* 7. Balance Sheet */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="3" y1="22" x2="21" y2="22" />
                    <line x1="6" y1="18" x2="6" y2="11" />
                    <line x1="10" y1="18" x2="10" y2="11" />
                    <line x1="14" y1="18" x2="14" y2="11" />
                    <line x1="18" y1="18" x2="18" y2="11" />
                    <polygon points="12 2 20 7 4 7" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Balance Sheet</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Assets, Liabilities
                    <br />
                    Owner&apos;s Equity
                  </p>
                </div>
                <svg width="96" height="62" viewBox="0 0 96 62" fill="none" className="shrink-0">
                  <rect x="8" y="10" width="36" height="44" rx="4" fill="#002366" stroke="#38BDF8" strokeWidth="1.2" />
                  <rect x="14" y="18" width="24" height="4" rx="2" fill="#38BDF8" />
                  <rect x="14" y="28" width="20" height="4" rx="2" fill="#94A3B8" />
                  <rect x="14" y="38" width="24" height="4" rx="2" fill="#10B981" />
                  <rect x="52" y="10" width="36" height="20" rx="4" fill="#002366" stroke="#ff4f00" strokeWidth="1.2" />
                  <rect x="58" y="18" width="24" height="4" rx="2" fill="#ff4f00" />
                  <rect x="52" y="34" width="36" height="20" rx="4" fill="#002366" stroke="#10B981" strokeWidth="1.2" />
                  <rect x="58" y="42" width="24" height="4" rx="2" fill="#10B981" />
                </svg>
              </div>
            </div>

            {/* 8. Cash Flow */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
                    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
                    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Cash Flow</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Deposits &amp; Withdrawals
                    <br />
                    Bank Transfers
                  </p>
                </div>
                <svg width="86" height="58" viewBox="0 0 86 58" fill="none" className="shrink-0">
                  <g transform="rotate(-10 44 26)">
                    <rect x="18" y="6" width="60" height="36" rx="6" fill="#002B7A" stroke="#64748B" strokeWidth="1.2" />
                    <rect x="18" y="14" width="60" height="6" fill="#1E3A8A" />
                  </g>
                  <rect x="6" y="18" width="62" height="36" rx="6" fill="#002366" stroke="#94A3B8" strokeWidth="1.2" />
                  <rect x="13" y="26" width="16" height="3" rx="1.5" fill="#94A3B8" />
                  <rect x="13" y="42" width="28" height="3" rx="1.5" fill="#10B981" />
                  <circle cx="54" cy="43" r="4" fill="#EA580C" />
                  <circle cx="59" cy="43" r="4" fill="#FB923C" fillOpacity="0.85" />
                </svg>
              </div>
            </div>
          </div>

          {/* ROW 4: Chart of Accounts, Assets, Customers, Suppliers (4 Columns) */}
          <div
            className={`mt-4 grid grid-cols-1 gap-4 transition-all delay-[400ms] duration-700 ease-out sm:grid-cols-2 lg:grid-cols-4 ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* 9. Chart of Accounts */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="8" y1="6" x2="21" y2="6" />
                    <line x1="8" y1="12" x2="21" y2="12" />
                    <line x1="8" y1="18" x2="21" y2="18" />
                    <line x1="3" y1="6" x2="3.01" y2="6" />
                    <line x1="3" y1="12" x2="3.01" y2="12" />
                    <line x1="3" y1="18" x2="3.01" y2="18" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Chart of Accounts</h3>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-white/75">
                    Account Tree
                    <br />
                    Code Mapping
                  </p>
                </div>
                <svg width="64" height="58" viewBox="0 0 64 58" fill="none" className="shrink-0">
                  <rect x="6" y="8" width="22" height="8" rx="2" fill="#38BDF8" />
                  <path d="M17 16 V 44 H 28" stroke="#64748B" strokeWidth="1.5" />
                  <line x1="17" y1="29" x2="28" y2="29" stroke="#64748B" strokeWidth="1.5" />
                  <rect x="28" y="25" width="28" height="8" rx="2" fill="#ff4f00" />
                  <rect x="28" y="40" width="28" height="8" rx="2" fill="#10B981" />
                </svg>
              </div>
            </div>

            {/* 10. Assets */}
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

              <div className="mt-5 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Assets</h3>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-white/75">
                    Fixed Register
                    <br />
                    Depreciation
                  </p>
                </div>
                <svg width="64" height="64" viewBox="0 0 68 68" fill="none" className="shrink-0">
                  <g className="anim-asset-cycle">
                    <path d="M14 31C15 19 25 11 37 12C43 12.5 48 15 51 19" stroke="#FB923C" strokeWidth="4.5" strokeLinecap="round" />
                    <polygon points="55,24 53,12 45,19" fill="#FB923C" />
                    <path d="M54 37C53 49 43 57 31 56C25 55.5 20 53 17 49" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" />
                    <polygon points="13,44 15,56 23,49" fill="#38BDF8" />
                  </g>
                </svg>
              </div>
            </div>

            {/* 11. Customers */}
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

              <div className="mt-5 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Customers</h3>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-white/75">
                    Receivables
                    <br />
                    Aging Reports
                  </p>
                </div>
                <svg width="76" height="54" viewBox="0 0 106 60" fill="none" className="shrink-0">
                  <circle cx="24" cy="24" r="6.5" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.4" />
                  <path d="M10 49C10 40.5 16 36 24 36C32 36 38 40.5 38 49" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.2" />
                  <circle cx="82" cy="24" r="6.5" fill="#1E293B" stroke="#64748B" strokeWidth="1.4" />
                  <path d="M68 49C68 40.5 74 36 82 36C90 36 96 40.5 96 49" fill="#1E293B" stroke="#64748B" strokeWidth="1.2" />
                  <circle cx="53" cy="21" r="8" fill="#EA580C" stroke="#FDBA74" strokeWidth="1.5" />
                  <path d="M35 52C35 42 42.5 36.5 53 36.5C63.5 36.5 71 42 71 52" fill="#ff4f00" stroke="#FDBA74" strokeWidth="1.2" />
                </svg>
              </div>
            </div>

            {/* 12. Suppliers */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Suppliers</h3>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-white/75">
                    Vendor Ledgers
                    <br />
                    Payables Aging
                  </p>
                </div>
                <svg width="72" height="54" viewBox="0 0 72 54" fill="none" className="shrink-0">
                  <rect x="6" y="14" width="38" height="26" rx="3" fill="#002366" stroke="#38BDF8" strokeWidth="1.4" />
                  <path d="M44 20 H 56 L 64 28 V 40 H 44 V 20 Z" fill="#ff4f00" />
                  <circle cx="20" cy="42" r="5" fill="#001845" stroke="#94A3B8" strokeWidth="2" />
                  <circle cx="54" cy="42" r="5" fill="#001845" stroke="#94A3B8" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>

          {/* ROW 5: Employees, Taxes, Accounting Periods (3 Columns) */}
          <div
            className={`mt-4 grid grid-cols-1 gap-4 transition-all delay-500 duration-700 ease-out md:grid-cols-3 ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* 13. Employees */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="12" cy="10" r="3" />
                    <path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Employees</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Salary Entries
                    <br />
                    Team Records
                  </p>
                </div>
                <svg width="64" height="58" viewBox="0 0 64 58" fill="none" className="shrink-0">
                  <rect x="10" y="6" width="44" height="46" rx="6" fill="#002366" stroke="#64748B" strokeWidth="1.4" />
                  <circle cx="32" cy="23" r="7" fill="#38BDF8" />
                  <path d="M18 42 C 18 35, 24 32, 32 32 C 40 32, 46 35, 46 42" fill="#ff4f00" />
                </svg>
              </div>
            </div>

            {/* 14. Taxes */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                    <path d="M14 8H8" />
                    <path d="M16 12H8" />
                    <path d="M13 16H8" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Taxes</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Tax Expenses
                    <br />
                    Tax Payments
                  </p>
                </div>
                <svg width="82" height="66" viewBox="0 0 82 66" fill="none" className="shrink-0">
                  <path d="M14 12C14 8.68629 16.6863 6 20 6H48L58 16V52C58 55.3137 55.3137 58 52 58H20C16.6863 58 14 55.3137 14 52V12Z" fill="#334155" stroke="#64748B" strokeWidth="1.3" />
                  <text x="24" y="29" fill="#94A3B8" fontSize="15" fontWeight="800" fontFamily="sans-serif">%</text>
                  <rect x="22" y="37" width="22" height="3" rx="1.5" fill="#64748B" />
                  <rect x="22" y="44" width="18" height="3" rx="1.5" fill="#64748B" />
                  <g className="anim-shield-pulse">
                    <path d="M58 34L70 39V47C70 54.5 64.8 60.2 58 62.5C51.2 60.2 46 54.5 46 47V39L58 34Z" fill="#ff4f00" stroke="#FDBA74" strokeWidth="1.3" />
                    <polyline points="53 48 56.5 51.5 63.5 44.5" stroke="#001845" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </div>
            </div>

            {/* 15. Accounting Periods */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#38BDF8]">Accounting Periods</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Fiscal Locks
                    <br />
                    Period Controls
                  </p>
                </div>
                <svg width="62" height="62" viewBox="0 0 62 62" fill="none" className="shrink-0">
                  <circle cx="31" cy="31" r="22" fill="#002366" stroke="#334155" strokeWidth="5.5" />
                  <path d="M31 9A22 22 0 1 1 11 41" stroke="#ff4f00" strokeWidth="5.5" strokeLinecap="round" />
                  <line x1="31" y1="31" x2="31" y2="18" stroke="#94A3B8" strokeWidth="2.8" strokeLinecap="round" className="anim-clock-hand" />
                  <line x1="31" y1="31" x2="40" y2="36" stroke="#94A3B8" strokeWidth="2.8" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>

          {/* ROW 6: Audit Trail & Settings (2 Columns) */}
          <div
            className={`mt-4 grid grid-cols-1 gap-4 transition-all delay-[600ms] duration-700 ease-out md:grid-cols-2 ${
              suitesVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {/* 16. Audit Trail */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#10B981] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#10B981]">Audit Trail</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Immutable Action Log
                    <br />
                    User Timestamps &amp; Compliance
                  </p>
                </div>
                <svg width="132" height="58" viewBox="0 0 132 58" fill="none" className="shrink-0">
                  <rect x="6" y="8" width="120" height="42" rx="6" fill="#002366" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
                  <circle cx="18" cy="21" r="3" fill="#10B981" />
                  <rect x="28" y="19" width="66" height="4" rx="2" fill="#94A3B8" />
                  <rect x="100" y="19" width="18" height="4" rx="2" fill="#38BDF8" />
                  <circle cx="18" cy="36" r="3" fill="#ff4f00" />
                  <rect x="28" y="34" width="54" height="4" rx="2" fill="#94A3B8" />
                  <rect x="100" y="34" width="18" height="4" rx="2" fill="#10B981" />
                </svg>
              </div>
            </div>

            {/* 17. Settings */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#001845] p-5 text-white shadow-[0_14px_32px_rgba(0,24,69,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#ff4f00]/55 hover:shadow-[0_22px_44px_rgba(0,24,69,0.28)]">
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#002366] text-[#FB923C] transition-transform duration-300 group-hover:scale-110">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white transition-colors group-hover:text-[#FB923C]">Settings</h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/75">
                    Multi-Company Controls
                    <br />
                    Currency, Roles &amp; Adjustments
                  </p>
                </div>
                <svg width="132" height="58" viewBox="0 0 132 58" fill="none" className="shrink-0">
                  <rect x="6" y="8" width="120" height="42" rx="6" fill="#002366" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
                  <rect x="18" y="18" width="52" height="4" rx="2" fill="#94A3B8" />
                  <rect x="92" y="14" width="24" height="12" rx="6" fill="#ff4f00" />
                  <circle cx="110" cy="20" r="4" fill="#FFFFFF" />
                  <rect x="18" y="34" width="42" height="4" rx="2" fill="#94A3B8" />
                  <rect x="92" y="30" width="24" height="12" rx="6" fill="#38BDF8" />
                  <circle cx="98" cy="36" r="4" fill="#001845" />
                </svg>
              </div>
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
            <h2 className="auditor-brush-title text-[32px] leading-[1.14] tracking-[0.02em] text-[#0F172A] sm:whitespace-nowrap sm:text-[42px] lg:text-[48px]">
              Turn Hours Of{" "}
              <span className="text-[#ff4f00]">Manual Accounting</span>{" "}
              Into Minutes.
            </h2>

            <p className="auditor-ui-copy mx-auto mt-4 max-w-[660px] text-[15.5px] leading-[1.7] text-[#6B7280] sm:text-[16.5px]">
              Ledgerly combines standard double-entry accounting with AI built in from day one. Keep your books balanced, match bank statements in seconds, and manage up to 8 companies under one login automatically.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
              <a
                href="https://ai-auditor-delta.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#ff4f00] px-7 py-3 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(255,79,0,0.28)] transition-colors hover:bg-[#001845]"
              >
                Try live demo
              </a>

              <Link
                href="/ai-auditor/features"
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
          SECTION 3B: DOUBLE-ENTRY VERIFICATION & AI BANK RECONCILIATION
         ===================================================================== */}
      <section className="auditor-ui-copy relative overflow-hidden">
        {/* Band 1: Double-Entry Verification (White Background) */}
        <div className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-[1360px] px-3 sm:px-5">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left Copy Column */}
              <div className="lg:col-span-6">
                <div className="text-[11.5px] font-bold tracking-[0.14em] text-[#ff4f00] uppercase">
                  DOUBLE-ENTRY VERIFICATION
                </div>

                <h2 className="auditor-brush-title mt-3 text-[34px] leading-[1.15] tracking-[0.02em] text-[black] sm:text-[42px] lg:text-[46px]">
                  <span className="sm:whitespace-nowrap">Zero-Trust Automated</span>
                  <br />
                  Journal Validation
                </h2>

                <p className="mt-4 max-w-[490px] text-[16px] leading-[1.68] text-[#475569]">
                  Every transaction has two sides a debit and a credit. Ledgerly
                  enforces double-entry balance automatically before saving,
                  protecting your books from costly data-entry mistakes.
                </p>

                <ul className="mt-6 space-y-3.5 text-[15px] font-medium text-[#334155]">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff4f00] text-white shadow-[0_4px_10px_rgba(255,79,0,0.28)]">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>Blocks unbalanced entries automatically before saving</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff4f00] text-white shadow-[0_4px_10px_rgba(255,79,0,0.28)]">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>Attach invoices or receipts and lock closed periods</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff4f00] text-white shadow-[0_4px_10px_rgba(255,79,0,0.28)]">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>Full history of who posted, approved, or reversed entries</span>
                  </li>
                </ul>
              </div>

              {/* Right Deep Navy Journal Entry Verification Card (Live Animated) */}
              <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
                <div className="group relative w-full max-w-[560px] overflow-visible rounded-[20px] border border-[#002B7A] bg-[#001845] p-6 text-white shadow-[0_28px_64px_rgba(0,24,69,0.28)] transition-transform duration-500 ease-out hover:-translate-y-1.5 sm:p-7">
                  {/* Live Vertical Coral Scan Line Inside Card */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]"
                  >
                    <div className="anim-journal-scan h-[2px] w-full bg-gradient-to-r from-transparent via-[#ff4f00] to-transparent shadow-[0_0_18px_3px_rgba(255,79,0,0.65)]" />
                  </div>

                  {/* Card Header */}
                  <div className="relative z-10 flex items-center justify-between border-b border-white/12 pb-4">
                    <div className="flex items-center gap-2.5 text-[15px] font-semibold text-white">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#93C5FD"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                      </svg>
                      <span>Journal Entry</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff4f00]/20 px-3 py-1 text-[11.5px] font-semibold text-[#FF8A54] ring-1 ring-[#ff4f00]/40">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff4f00]" />
                      Balanced ✓✓
                    </span>
                  </div>

                  {/* Column Headers */}
                  <div className="relative z-10 mt-4 grid grid-cols-12 text-[11px] font-medium tracking-wide text-[#93C5FD]">
                    <div className="col-span-6">Account</div>
                    <div className="col-span-3 text-right">Debit</div>
                    <div className="col-span-3 text-right">Credit</div>
                  </div>

                  {/* Row 1: Debit */}
                  <div className="relative z-10 mt-3 rounded-[10px] border border-white/[0.08] bg-[#002366] px-3.5 py-3 transition-colors duration-300 group-hover:border-[#ff4f00]/40">
                    <div className="grid grid-cols-12 items-center text-[13px]">
                      <div className="col-span-6">
                        <div className="font-semibold text-[#93C5FD]">
                          Cash at Bank
                        </div>
                        <div className="mt-0.5 text-[11px] text-white/55">
                          Customer payment received
                        </div>
                      </div>
                      <div className="col-span-3 text-right font-mono font-semibold text-white">
                        PKR 50,000
                      </div>
                      <div className="col-span-3 text-right font-mono text-white/40">
                        —
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Credit */}
                  <div className="relative z-10 mt-2.5 rounded-[10px] border border-white/[0.08] bg-[#002366] px-3.5 py-3 transition-colors duration-300 group-hover:border-[#ff4f00]/40">
                    <div className="grid grid-cols-12 items-center text-[13px]">
                      <div className="col-span-6">
                        <div className="font-semibold text-white">
                          Accounts Receivable
                        </div>
                        <div className="mt-0.5 text-[11px] text-white/55">
                          Invoice settled in full
                        </div>
                      </div>
                      <div className="col-span-3 text-right font-mono text-white/40">
                        —
                      </div>
                      <div className="col-span-3 text-right font-mono font-semibold text-[#FF8A54]">
                        PKR 50,000
                      </div>
                    </div>
                  </div>

                  {/* Totals Row */}
                  <div className="relative z-10 mt-3 grid grid-cols-12 items-center border-t border-white/12 px-3.5 pt-3 text-[13px] font-bold">
                    <div className="col-span-6 text-white/80">Total</div>
                    <div className="col-span-3 text-right font-mono text-[#FF8A54]">
                      PKR 50,000
                    </div>
                    <div className="col-span-3 text-right font-mono text-white">
                      PKR 50,000
                    </div>
                  </div>

                  {/* Floating Coral Verification Callout Badges */}
                  <div className="relative z-20 mt-4 flex flex-wrap items-center justify-between gap-2 sm:-mx-9">
                    <span className="anim-badge-left inline-flex items-center gap-1.5 rounded-full bg-[#ff4f00] px-3.5 py-1.5 text-[11.5px] font-bold text-white shadow-[0_8px_22px_rgba(255,79,0,0.42)]">
                      <span className="h-2 w-2 animate-ping rounded-full bg-white" />
                      AI Verified Before Saving
                    </span>
                    <span className="anim-badge-right inline-flex items-center gap-1.5 rounded-full bg-[#ff4f00] px-3.5 py-1.5 text-[11.5px] font-bold text-white shadow-[0_8px_22px_rgba(255,79,0,0.42)]">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                      Period Lock Active
                    </span>
                  </div>

                  {/* Audit Log Footer */}
                  <div className="relative z-10 mt-5 border-t border-white/12 pt-3.5 text-[11px] text-white/70">
                    <div className="mb-1.5 flex items-center gap-1.5 font-semibold text-white/90">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#ff4f00"
                        strokeWidth="2.2"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      <span>Audit Log</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>• Balanced — Debit &amp; credit verified</span>
                      <span className="font-mono text-[#93C5FD]">Just now</span>
                    </div>
                    <div className="mt-1 flex items-center justify-between">
                      <span>• Attached receipt &amp; posted to ledger</span>
                      <span className="font-mono text-[#93C5FD]">Auto-logged</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
{/* Band 2: AI Bank Reconciliation (White Background) */}
        <div className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-[1360px] px-3 sm:px-5">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left Reconciliation Pipeline Diagram (Live Animated) */}
              <div className="order-2 flex flex-col items-center lg:order-1 lg:col-span-6">
                {/* Deep Navy Upload Node */}
                <div className="group w-full max-w-[440px] rounded-[18px] border border-[#002B7A] bg-[#001845] px-7 py-9 text-center text-white shadow-[0_18px_40px_rgba(0,24,69,0.22)] transition-transform duration-300 hover:-translate-y-1">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#002366] text-[#93C5FD] ring-1 ring-white/10">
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
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="12" y1="18" x2="12" y2="12" />
                      <line x1="9" y1="15" x2="15" y2="15" />
                    </svg>
                  </div>
                  <div className="mt-3.5 text-[16.5px] font-bold text-white">
                    CSV / PDF Bank Statement
                  </div>
                  <div className="mt-1 text-[13px] text-white/65">
                    Drop statement to auto-match journal lines
                  </div>
                </div>

                {/* Vertical Animated Connector & Coral Sync Icon */}
                <div className="relative flex h-14 flex-col items-center justify-center overflow-hidden">
                  <div className="h-full w-[2px] bg-[#001845]/20" />
                  <div
                    aria-hidden="true"
                    className="anim-pipeline-drop absolute h-5 w-[3px] rounded-full bg-[#ff4f00] shadow-[0_0_10px_#ff4f00]"
                  />
                  <div className="absolute flex h-8 w-8 items-center justify-center rounded-full bg-[#ff4f00] text-white shadow-[0_4px_14px_rgba(255,79,0,0.45)]">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                </div>

                {/* Stacked Bank Match Rows (Sequential Live Glow) */}
                <div className="w-full max-w-[500px] space-y-3">
                  <div className="anim-row-pulse-1 flex items-center justify-between rounded-[14px] border border-[#002B7A] bg-[#001845] px-5 py-3.5 text-white">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#003494] text-[12px] font-bold text-[#93C5FD]">
                        B
                      </span>
                      <div>
                        <div className="text-[13.5px] font-semibold">
                          Bank Balance
                        </div>
                        <div className="text-[11px] text-white/60">
                          October 2026 Statement
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[13px] font-semibold">
                        PKR 2,845,000
                      </span>
                      <span className="rounded-full bg-[#ff4f00]/20 px-2.5 py-0.5 text-[10.5px] font-bold text-[#FF8A54]">
                        Matched
                      </span>
                    </div>
                  </div>

                  <div className="anim-row-pulse-2 flex items-center justify-between rounded-[14px] border border-[#002B7A] bg-[#001845] px-5 py-3.5 text-white">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ff4f00] text-[12px] font-bold">
                        L
                      </span>
                      <div>
                        <div className="text-[13.5px] font-semibold">
                          Book Balance
                        </div>
                        <div className="text-[11px] text-white/60">
                          Difference: PKR 0 ✓
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[13px] font-semibold">
                        PKR 2,845,000
                      </span>
                      <span className="rounded-full bg-[#ff4f00]/20 px-2.5 py-0.5 text-[10.5px] font-bold text-[#FF8A54]">
                        97% AI
                      </span>
                    </div>
                  </div>

                  {/* Highlighted Navy-to-Coral Summary Row */}
                  <div className="anim-row-pulse-3 flex items-center justify-between rounded-[14px] border border-[#ff4f00]/50 bg-gradient-to-r from-[#001845] via-[#002366] to-[#ff4f00] px-5 py-3.5 text-white shadow-[0_12px_28px_rgba(255,79,0,0.22)]">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-[12px] font-bold">
                        AI
                      </span>
                      <div>
                        <div className="text-[13.5px] font-semibold">
                          Auto-Matched by AI
                        </div>
                        <div className="text-[11px] text-white/80">
                          5 items flagged for quick check
                        </div>
                      </div>
                    </div>
                    <span className="rounded-full bg-white/20 px-3 py-0.5 text-[10.5px] font-bold text-white">
                      143 / 148 Lines
                    </span>
                  </div>
                </div>

                {/* Supported Formats Strip */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[12px] font-bold tracking-wide text-[#001845]">
                  <span className="rounded-md bg-white px-3 py-1.5 shadow-sm">
                    CSV
                  </span>
                  <span className="rounded-md bg-white px-3 py-1.5 shadow-sm">
                    PDF
                  </span>
                  <span className="rounded-md bg-white px-3 py-1.5 shadow-sm">
                    MULTI-BANK
                  </span>
                  <span className="rounded-md bg-white px-3 py-1.5 text-[#ff4f00] shadow-sm">
                    AI ENGINE
                  </span>
                </div>
              </div>

              {/* Right Copy Column */}
              <div className="order-1 lg:order-2 lg:col-span-6">
                <div className="text-[11.5px] font-bold tracking-[0.14em] text-[#ff4f00] uppercase">
                  AI BANK RECONCILIATION
                </div>

                <h2 className="auditor-brush-title mt-3 text-[34px] leading-[1.15] tracking-[0.02em] text-[black] sm:text-[42px] lg:text-[46px]">
                  Connect, Upload, And
                  Auto-Match Instantly
                </h2>

                <p className="mt-4 max-w-[500px] text-[16px] leading-[1.68] text-[#475569]">
                  Upload your bank statement in CSV or PDF format. Ledgerly&apos;s
                  AI reads each line, finds the matching journal entry, and
                  reconciles your bank and book balances in minutes instead of
                  hours.
                </p>

                <ul className="mt-6 space-y-3.5 text-[15px] font-medium text-[#334155]">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff4f00] text-white shadow-[0_4px_10px_rgba(255,79,0,0.28)]">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>97% AI confidence auto-matching across statement lines</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff4f00] text-white shadow-[0_4px_10px_rgba(255,79,0,0.28)]">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>Unmatched items flagged with clear reasons for review</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff4f00] text-white shadow-[0_4px_10px_rgba(255,79,0,0.28)]">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>Approve and lock reconciliation with a complete audit trail</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: THE AUTONOMOUS AUDIT STACK (6-CARD BENTO GRID)
         ===================================================================== */}
     <section className="auditor-ui-copy relative overflow-hidden bg-white pt-8 pb-20 sm:pt-12 sm:pb-28">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          {/* Centered Heading */}
          <div className="text-center">
            <h2 className="auditor-brush-title text-[34px] leading-[1.15] tracking-[0.02em] text-[black] sm:text-[44px] lg:text-[50px]">
              The Autonomous Audit Stack
            </h2>
            <p className="mt-3 text-[15.5px] font-normal text-[#475569] sm:text-[16.5px]">
              Powering multi-company accounting teams with AI built in from day one
            </p>
          </div>

          {/* 3 x 2 Dark Navy Bento Grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Card 1: Multi-company workspace switcher */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#002B7A] bg-[#001845] p-5 text-white shadow-[0_18px_42px_rgba(0,24,69,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ff4f00]/60 hover:shadow-[0_24px_54px_rgba(0,24,69,0.28)]">
              <div className="rounded-[12px] border border-white/10 bg-[#001030] p-4">
                <div className="text-[11px] font-semibold tracking-wide text-[#93C5FD]">
                  8 Companies / Single Login
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#ff4f00]/50 bg-[#ff4f00]/15 px-2.5 py-1.5 text-[11px] font-semibold text-white">
                    <span className="h-2 w-2 rounded-full bg-[#ff4f00]" />
                    BlackZero Tech
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium text-white/75">
                    Ledgerly AI
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium text-white/75">
                    +6 More
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[10.5px] text-white/60">
                  <span>1-click workspace switch</span>
                  <span className="font-mono font-semibold text-[#FF8A54]">
                    100% isolated
                  </span>
                </div>
              </div>

              <div className="mt-5 px-1 pb-1">
                <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#FF8A54]">
                  Multi-company workspace switcher
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-white/70">
                  Manage up to 8 separate businesses under one login with isolated
                  accounts, journals, reports, and per-company team permissions.
                </p>
              </div>
            </div>

            {/* Card 2: AI bank matching */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#002B7A] bg-[#001845] p-5 text-white shadow-[0_18px_42px_rgba(0,24,69,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ff4f00]/60 hover:shadow-[0_24px_54px_rgba(0,24,69,0.28)]">
              <div className="rounded-[12px] border border-white/10 bg-[#001030] p-4">
                <div className="grid grid-cols-2 gap-2.5 text-[10.5px]">
                  <div className="rounded-lg border border-white/10 bg-[#001845] p-2.5">
                    <div className="flex items-center gap-1.5 font-semibold text-white">
                      <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                      Bank CSV/PDF
                    </div>
                    <div className="mt-1 text-white/55">148 lines read</div>
                  </div>
                  <div className="rounded-lg border border-[#ff4f00]/40 bg-[#001845] p-2.5">
                    <div className="flex items-center gap-1.5 font-semibold text-white">
                      <span className="h-2 w-2 rounded-full bg-[#ff4f00]" />
                      Matched
                    </div>
                    <div className="mt-1 text-[#FF8A54]">143 / 148 auto</div>
                  </div>
                </div>
                <div className="mt-3 rounded-lg border border-white/10 bg-[#001845] p-2.5">
                  <div className="flex items-center justify-between text-[10.5px]">
                    <span className="text-white/75">AI Confidence</span>
                    <span className="font-mono font-bold text-[#FF8A54]">97%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[97%] rounded-full bg-gradient-to-r from-[#38BDF8] to-[#ff4f00]" />
                  </div>
                </div>
              </div>

              <div className="mt-5 px-1 pb-1">
                <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#FF8A54]">
                  AI bank matching
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-white/70">
                  Import bank statements in CSV or PDF format. AI reads each line,
                  auto-matches journal entries at 97% confidence, and flags only
                  exceptions.
                </p>
              </div>
            </div>

            {/* Card 3: Real-time P&L & Balance Sheet reports */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#002B7A] bg-[#001845] p-5 text-white shadow-[0_18px_42px_rgba(0,24,69,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ff4f00]/60 hover:shadow-[0_24px_54px_rgba(0,24,69,0.28)]">
              <div className="grid grid-cols-2 gap-2.5 rounded-[12px] border border-white/10 bg-[#001030] p-3.5">
                <div className="flex flex-col justify-between rounded-lg bg-[#001845] p-2.5">
                  <div className="text-[10px] font-semibold text-[#93C5FD]">
                    Real-time P&amp;L
                  </div>
                  <div className="mt-3 flex h-12 items-end gap-1.5">
                    <span className="h-[40%] w-2 rounded-t bg-white/20" />
                    <span className="h-[58%] w-2 rounded-t bg-[#38BDF8]" />
                    <span className="h-[48%] w-2 rounded-t bg-white/25" />
                    <span className="h-[80%] w-2 rounded-t bg-[#ff4f00]" />
                    <span className="h-[95%] w-2 rounded-t bg-[#ff4f00]" />
                  </div>
                </div>
                <div className="rounded-lg bg-[#001845] p-2.5 text-[10px]">
                  <div className="font-semibold text-white">Balance Sheet</div>
                  <div className="mt-2 space-y-1.5 font-mono text-white/75">
                    <div className="flex justify-between">
                      <span>Rev</span>
                      <span className="text-white">8.42M</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Exp</span>
                      <span className="text-white">5.18M</span>
                    </div>
                    <div className="flex justify-between border-t border-white/10 pt-1 text-[#FF8A54]">
                      <span>Net</span>
                      <span>3.24M</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 px-1 pb-1">
                <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#FF8A54]">
                  Real-time P&amp;L &amp; Balance Sheet reports
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-white/70">
                  Generate live Profit &amp; Loss, Balance Sheet, Trial Balance,
                  and Cash Flow for any date range with plain-English AI narration.
                </p>
              </div>
            </div>

            {/* Card 4: AI statement balancing */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#002B7A] bg-[#001845] p-5 text-white shadow-[0_18px_42px_rgba(0,24,69,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ff4f00]/60 hover:shadow-[0_24px_54px_rgba(0,24,69,0.28)]">
              <div className="rounded-[12px] border border-white/10 bg-[#001030] p-4">
                <div className="flex items-center justify-between text-[10.5px]">
                  <span className="font-semibold text-white">
                    Imbalance Scanner
                  </span>
                  <span className="rounded-full bg-[#ff4f00]/20 px-2 py-0.5 font-mono font-bold text-[#FF8A54]">
                    Diff: PKR 0
                  </span>
                </div>
                <svg
                  viewBox="0 0 220 68"
                  fill="none"
                  className="mt-3 h-16 w-full"
                >
                  <path
                    d="M4 52 C 38 48, 56 30, 88 38 C 120 46, 138 18, 174 22 C 194 24, 206 16, 216 12"
                    stroke="#ff4f00"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M4 52 C 38 48, 56 30, 88 38 C 120 46, 138 18, 174 22 C 194 24, 206 16, 216 12 L 216 64 L 4 64 Z"
                    fill="url(#balanceAreaGrad)"
                  />
                  <circle cx="216" cy="12" r="4" fill="#ff4f00" />
                  <defs>
                    <linearGradient
                      id="balanceAreaGrad"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#ff4f00" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#ff4f00" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="mt-1 flex justify-between font-mono text-[9.5px] text-white/50">
                  <span>Scan</span>
                  <span>Diagnose</span>
                  <span>1-Click Fix</span>
                </div>
              </div>

              <div className="mt-5 px-1 pb-1">
                <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#FF8A54]">
                  AI statement balancing
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-white/70">
                  Flagship AI scans every journal entry in real time, pinpoints
                  exact debit/credit mismatches, explains the error, and suggests a
                  one-click fix.
                </p>
              </div>
            </div>

            {/* Card 5: Immutable audit trail & period locks */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#002B7A] bg-[#001845] p-5 text-white shadow-[0_18px_42px_rgba(0,24,69,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ff4f00]/60 hover:shadow-[0_24px_54px_rgba(0,24,69,0.28)]">
              <div className="flex flex-col items-center justify-center rounded-[12px] border border-white/10 bg-[#001030] px-4 py-5 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ff4f00]/45 bg-[#ff4f00]/15 text-[#ff4f00]">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <div className="mt-3 rounded-md border border-white/10 bg-[#001845] px-3.5 py-2 text-[11px]">
                  <div className="font-mono text-white/80">
                    Audit Trail Hash: #BLZ-2026
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1.5 font-semibold text-[#FF8A54]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff4f00]" />
                    Period Locked • Q4 2026
                  </div>
                </div>
              </div>

              <div className="mt-5 px-1 pb-1">
                <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#FF8A54]">
                  Immutable audit trail &amp; period locks
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-white/70">
                  Every posting, edit, and approval is permanently timestamped by
                  user role, secured with bcrypt hashing and locked financial
                  periods.
                </p>
              </div>
            </div>

            {/* Card 6: Receipt OCR & smart categorization */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#002B7A] bg-[#001845] p-5 text-white shadow-[0_18px_42px_rgba(0,24,69,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ff4f00]/60 hover:shadow-[0_24px_54px_rgba(0,24,69,0.28)]">
              <div className="relative flex items-center justify-center rounded-[12px] border border-white/10 bg-[#001030] px-4 py-4">
                <div className="w-[160px] rounded-md bg-white p-3 text-[#0F172A] shadow-md">
                  <div className="text-center text-[9px] font-bold tracking-wider text-[#64748B] uppercase">
                    Vendor Receipt
                  </div>
                  <div className="mt-2 space-y-1.5 border-y border-dashed border-[#CBD5E1] py-2 text-[9px]">
                    <div className="flex justify-between">
                      <span>Office Eq.</span>
                      <span className="font-mono font-bold">120,000</span>
                    </div>
                    <div className="flex justify-between text-[#64748B]">
                      <span>Cloud R2</span>
                      <span className="font-mono">Stored</span>
                    </div>
                  </div>
                  <div className="mt-1.5 flex justify-between text-[9.5px] font-extrabold">
                    <span>Mapped</span>
                    <span className="text-[#ff4f00]">Verified</span>
                  </div>
                </div>

                {/* Floating Auto-Categorized Pill */}
                <div className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#ff4f00] text-white shadow-[0_6px_16px_rgba(255,79,0,0.45)]">
                  <svg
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
                </div>
              </div>

              <div className="mt-5 px-1 pb-1">
                <h3 className="text-[16px] font-bold text-white transition-colors group-hover:text-[#FF8A54]">
                  Receipt OCR &amp; smart categorization
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-white/70">
                  Attach vendor bills and invoices stored on encrypted Cloudflare
                  R2 while AI automatically maps each line to your chart of
                  accounts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEDGERLY AI AUDITOR - KINETIC VECTOR GROWTH STAGE */}
      <section
        ref={growthStageRef}
        onMouseMove={handleGrowthPointerMove}
        onMouseEnter={() => setCtaHovering(true)}
        onMouseLeave={() => {
          setCtaHovering(false);
          setCtaPointer({ x: 0, y: 0 });
        }}
        className="relative overflow-hidden bg-white pt-8 pb-24 text-center sm:pt-12 sm:pb-32"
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

        <div className="relative z-10 mx-auto max-w-[1140px] px-6 sm:px-10">
          {/* Headline for Ledgerly AI Auditor */}
          <div className="relative mx-auto inline-flex flex-col items-center">
            <h3
              style={{
                transform: `translate3d(${(ctaPointer.x * 12).toFixed(1)}px, ${(ctaPointer.y * 8).toFixed(1)}px, 0)`,
              }}
              className="auditor-brush-title mb-7 text-[36px] leading-[1.15] tracking-[0.02em] text-[black] transition-transform duration-200 ease-out sm:text-[50px] lg:text-[60px]"
            >
              <span>Close Your</span>{" "}
              <span className="relative inline-block">
                <span className="text-[#ff4f00]">Books</span>
                <span
                  aria-hidden="true"
                  className={`mx-auto mt-1 block h-[4px] rounded-full bg-gradient-to-r from-[#ff4f00] via-[#001845] to-[#ff4f00] transition-all duration-300 ${
                    ctaHovering ? "w-full opacity-100" : "w-14 opacity-70"
                  }`}
                />
              </span>{" "}
              <br />
              <span>With Ledgerly AI Auditor</span>
            </h3>
          </div>

          <div className="mt-2 flex flex-col items-center">
            <a
              href="https://ai-auditor-delta.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                transform: `translate3d(${(ctaPointer.x * -8).toFixed(1)}px, ${(ctaPointer.y * -5).toFixed(1)}px, 0)`,
              }}
              className="group mb-4 inline-flex items-center gap-2.5 rounded-[8px] bg-[#001845] px-9 py-4 text-[18px] font-semibold text-white shadow-[0_10px_26px_rgba(0,24,69,0.22)] transition-all duration-200 hover:bg-[#ff4f00]"
            >
              <span>Try live demo</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>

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

            <small className="auditor-ui-copy block text-[14px] leading-[1.55] text-[#495057]">
              Automated double-entry, bank reconciliation &amp; audit trails ·
              Built for precision
              <br />
              Ledgerly AI Auditor — Powered by BlackZero Technologies
            </small>
          </div>
        </div>
      </section>
    </main>
  );
}