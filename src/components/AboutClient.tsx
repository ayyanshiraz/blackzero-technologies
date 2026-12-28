"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { StatItem } from "../app/about/page";

interface AboutClientProps {
  stats: StatItem[];
}

function useInView(threshold = 0.18) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function AnimatedStatValue({
  raw,
  start,
}: {
  raw: string;
  start: boolean;
}) {
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!start) return;

    if (raw.includes("/")) {
      setDisplay(raw);
      return;
    }

    const match = raw.match(/^([\d.]+)(.*)$/);
    if (!match) {
      setDisplay(raw);
      return;
    }

    const target = parseFloat(match[1]);
    const suffix = match[2] || "";
    const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;
    const duration = 1400;
    const startTime = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = (target * eased).toFixed(decimals);
      setDisplay(`${current}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(raw);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [raw, start]);

  return <>{start ? display : "0"}</>;
}

function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className: string;
}) {
  const [style, setStyle] = useState<React.CSSProperties>({});

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - y) * 6;
    const rotateY = (x - 0.5) * 6;

    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`,
      transition: "transform 140ms ease-out",
    });
  }

  function handleLeave() {
    setStyle({
      transform: "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)",
      transition: "transform 520ms cubic-bezier(0.16, 1, 0.3, 1)",
    });
  }

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={style}
      className={className}
    >
      {children}
    </div>
  );
}

export default function AboutClient({ stats }: AboutClientProps) {
  const whoWeAre = useInView(0.2);
  const statsBar = useInView(0.35);
  const beliefSection = useInView(0.16);
  const aiFirst = useInView(0.2);

  return (
    <main className="about-font relative min-h-screen bg-[#FFFFFF] text-[#0B0A08]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Source+Sans+3:wght@300;400;500;600;700;800&display=swap");

        .about-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .about-heading {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          text-shadow: 3px 3px 0px rgba(167, 93, 32, 0.14);
        }

        @keyframes maskRise {
          0% {
            transform: translateY(110%);
            opacity: 0;
          }
          100% {
            transform: translateY(0%);
            opacity: 1;
          }
        }

        @keyframes auroraDrift {
          0%, 100% {
            transform: translate(0px, 0px) scale(1);
          }
          50% {
            transform: translate(-36px, 28px) scale(1.12);
          }
        }

        @keyframes auroraDriftReverse {
          0%, 100% {
            transform: translate(0px, 0px) scale(1);
          }
          50% {
            transform: translate(32px, -24px) scale(1.08);
          }
        }

        @keyframes statPulseBar {
          0%, 100% {
            transform: scaleX(0.45);
            opacity: 0.45;
          }
          50% {
            transform: scaleX(1);
            opacity: 1;
          }
        }

        @keyframes statShimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(250%);
          }
        }

        .animate-mask-1 {
          animation: maskRise 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.08s both;
        }

        .animate-mask-2 {
          animation: maskRise 0.95s cubic-bezier(0.16, 1, 0.3, 1) 0.22s both;
        }

        .animate-aurora {
          animation: auroraDrift 9s ease-in-out infinite;
        }

        .animate-aurora-reverse {
          animation: auroraDriftReverse 11s ease-in-out infinite;
        }

        .animate-stat-pulse {
          animation: statPulseBar 2.8s ease-in-out infinite;
        }

        .animate-stat-shimmer {
          animation: statShimmer 5.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}</style>

      {/* SECTION 1: HERO SECTION (CLEAN BACKGROUND IMAGE, NO BROWN CIRCLE) */}
      <section className="relative -mt-32 flex min-h-[460px] items-center justify-center overflow-hidden bg-[#FFFFFF] px-6 pt-36 pb-20 sm:min-h-[520px] sm:pt-44 sm:pb-24 lg:px-12">
        {/* Hero Background Image */}
        <img
          src="/about-hero.webp"
          alt="BlackZero Technologies engineering team and workspace"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />

        {/* Soft White Fade Overlay for High Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/65 via-[#FFFFFF]/45 to-[#FFFFFF]/90"
        />

        <div className="relative z-10 mx-auto max-w-[940px] text-center">
          <p className="animate-mask-1 font-mono text-[13px] font-semibold uppercase tracking-[0.18em] text-[#A75D20]">
            ABOUT BLACKZERO TECHNOLOGIES
          </p>

          <h1 className="about-heading mt-5 text-[38px] font-bold leading-[1.16] tracking-[-0.025em] text-[#0B0A08] sm:text-[52px] lg:text-[62px]">
            <span className="block overflow-hidden">
              <span className="animate-mask-1 block">
                We Build Unified Software
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="animate-mask-2 block">
                For Real Enterprise Operations
              </span>
            </span>
          </h1>
        </div>
      </section>

      {/* SECTION 2: WHO WE ARE (TWO-COLUMN HEADER + LIVE 3-COLUMN STAT BAR) */}
      <section ref={whoWeAre.ref} className="relative bg-[#FFFFFF]">
        {/* Top White Two-Column Block */}
        <div
          className={`mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-6 py-20 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:py-24 lg:grid-cols-12 lg:gap-16 lg:px-12 ${
            whoWeAre.inView
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="lg:col-span-6">
            <h2 className="about-heading text-[32px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0B0A08] sm:text-[42px]">
              Making businesses work better, one system at a time.
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="max-w-[520px] text-[16.5px] leading-[1.7] text-[#0B0A08]/70 sm:text-[18px]">
              We believe enterprise software should handle complex operations
              without feeling complicated. At BlackZero Technologies, our
              mission is to build intuitive, tightly integrated platforms across
              ERP, CRM, AI auditing, and digital growth—engineered to run
              smoothly for every team and every workflow.
            </p>
          </div>
        </div>

        {/* Bottom Subtle 3-Column Live Stat Bar */}
        <div
          ref={statsBar.ref}
          className="relative w-full overflow-hidden bg-[#F5F2ED] px-6 py-14 sm:py-16 lg:px-12"
        >
          {/* Ambient Horizontal Light Sweep */}
          <div
            aria-hidden="true"
            className="animate-stat-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#E7A16D]/10 to-transparent"
          />

          <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 gap-10 text-center sm:grid-cols-3 sm:gap-8">
            {stats.slice(0, 3).map((stat, idx) => (
              <div
                key={stat.label}
                style={{ transitionDelay: `${idx * 130}ms` }}
                className={`group flex flex-col items-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 ${
                  statsBar.inView
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
              >
                <p className="about-heading tabular-nums text-[44px] font-bold leading-none tracking-[-0.02em] text-[#E7A16D] transition-colors duration-300 group-hover:text-[#A75D20] sm:text-[54px]">
                  <AnimatedStatValue raw={stat.value} start={statsBar.inView} />
                </p>
                <span
                  aria-hidden="true"
                  style={{ animationDelay: `${idx * 0.45}s` }}
                  className={`mt-3 block h-[2px] w-10 origin-center rounded-full bg-[#E7A16D] transition-opacity duration-500 ${
                    statsBar.inView
                      ? "animate-stat-pulse opacity-100"
                      : "opacity-0"
                  }`}
                />
                <p className="mt-2.5 text-[16px] font-medium text-[#0B0A08] sm:text-[17px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: OVERLAPPING BELIEF & MISSION CARDS */}
      <section
        ref={beliefSection.ref}
        className="relative overflow-hidden bg-[#1D1611] px-6 py-16 sm:py-20 lg:px-12 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(231,161,109,0.16),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(167,93,32,0.22),transparent_60%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1280px]">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-0">
            {/* LEFT OVERLAPPING CARD */}
            <div
              className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] lg:col-span-6 ${
                beliefSection.inView
                  ? "translate-x-0 translate-y-0 opacity-100"
                  : "-translate-x-8 translate-y-8 opacity-0"
              }`}
            >
              <TiltCard className="group flex min-h-[380px] flex-col justify-between bg-[#3A2E25]/90 p-8 text-white backdrop-blur-sm hover:shadow-[0_24px_60px_rgba(0,0,0,0.4)] sm:min-h-[430px] sm:p-11">
                <div>
                  <p className="font-mono text-[12.5px] font-medium uppercase tracking-[0.18em] text-[#F0D4BB]">
                    OUR FOUNDATION
                  </p>
                  <h2 className="about-heading mt-6 text-[30px] font-bold leading-[1.2] tracking-[-0.02em] text-white sm:text-[38px]">
                    Built to replace disconnected tools with one source of truth.
                  </h2>
                </div>

                <p className="mt-10 max-w-[470px] text-[15.5px] leading-[1.7] text-white/85">
                  From inventory, BOM production, and accounting in BlackZero
                  ERP to revenue pipelines in BlackZero CRM, hiring workflows in
                  ATS, and automated checks in Ledgerly AI Auditor—our suite
                  connects the daily operations that move a business forward.
                </p>
              </TiltCard>
            </div>

            {/* RIGHT STAGGERED MISSION CARD */}
            <div
              style={{ transitionDelay: "160ms" }}
              className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] lg:col-span-6 lg:mt-20 ${
                beliefSection.inView
                  ? "translate-x-0 translate-y-0 opacity-100"
                  : "translate-x-8 translate-y-12 opacity-0"
              }`}
            >
              <TiltCard className="group flex min-h-[380px] flex-col justify-between bg-gradient-to-br from-[#A75D20] to-[#E7A16D] p-8 text-white shadow-[0_24px_60px_rgba(11,10,8,0.35)] hover:shadow-[0_30px_70px_rgba(231,161,109,0.28)] sm:min-h-[430px] sm:p-11">
                <div>
                  <p className="font-mono text-[12.5px] font-medium uppercase tracking-[0.18em] text-white/85">
                    OUR MISSION
                  </p>
                  <h2 className="about-heading mt-6 text-[30px] font-bold leading-[1.2] tracking-[-0.02em] text-white sm:text-[38px]">
                    Fits growing teams and large enterprises alike.
                  </h2>
                </div>

                <div className="mt-10 max-w-[470px] space-y-4 text-[15.5px] leading-[1.7] text-white/95">
                  <p>
                    Our mission is to provide easy-to-use, unified business
                    applications that form a complete suite of tools for real
                    operational needs—giving companies direct access to the
                    software they need to run and expand.
                  </p>
                  <p>
                    At BlackZero Technologies, we have built 12 core products
                    backed by 6 integrated services that are continuously
                    upgraded to cover everything from ERP, CRM, and AI auditing
                    to web portals and growth.
                  </p>
                  <p>
                    With dedicated client-hosted deployments out of Gulberg III,
                    Lahore, our platforms adapt smoothly from lean startup teams
                    to large enterprise operations.
                  </p>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: AI-FIRST RESPONSIBILITY BANNER */}
      <section
        ref={aiFirst.ref}
        className="relative overflow-hidden bg-[#2A1A10] px-6 py-20 text-white sm:py-24 lg:px-12"
      >
        <div
          aria-hidden="true"
          className="animate-aurora pointer-events-none absolute right-[-6%] top-[-20%] h-[420px] w-[420px] rounded-full bg-[#E7A16D]/22 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="animate-aurora-reverse pointer-events-none absolute left-[-8%] bottom-[-25%] h-[360px] w-[360px] rounded-full bg-[#A75D20]/20 blur-[90px]"
        />

        <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT HEADLINE & CTA */}
          <div
            className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:col-span-5 ${
              aiFirst.inView
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <h2 className="about-heading text-[34px] font-bold leading-[1.2] tracking-[-0.02em] text-white sm:text-[44px]">
              Practical{" "}
              <span className="relative inline-block pb-0.5 text-[#F0D4BB]">
                AI-first
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[3px] origin-left bg-[#E7A16D] transition-transform duration-700 delay-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    aiFirst.inView ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </span>{" "}
              engineering,
              <br />
              built for accountability
            </h2>

            <div className="mt-8">
              <Link
                href="/services"
                className="group/btn inline-flex items-center gap-2.5 bg-[#FFFFFF] px-6 py-3 text-[15px] font-semibold text-[#0B0A08] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F0D4BB]"
              >
                <span>Explore our 6 services</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover/btn:translate-x-1"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>

          {/* RIGHT DESCRIPTION PARAGRAPHS */}
          <div className="space-y-6 text-[16.5px] leading-[1.7] text-white/85 sm:text-[18px] lg:col-span-7">
            <p
              style={{ transitionDelay: "120ms" }}
              className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                aiFirst.inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              At BlackZero Technologies, AI is never added just for show. We
              deploy intelligence where it catches ledger discrepancies in
              Ledgerly AI Auditor, verifies authorship in our AI Content
              Detector, and speeds up daily decisions across your teams.
            </p>
            <p
              style={{ transitionDelay: "240ms" }}
              className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                aiFirst.inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              Paired with custom web portals, data analytics, Hybrid SEO
              (Traditional + AI), performance marketing, and our creative design
              studio, every system we ship is built to remain secure, auditable,
              and ready to scale.
            </p>
            <p
              style={{ transitionDelay: "360ms" }}
              className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                aiFirst.inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              Clear workflows. Full ownership. Measurable operational value.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}