"use client";

import React from "react";
import Link from "next/link";
import type {
  LaplaceFeature,
  LaplaceMetric,
} from "../app/products/laplace-mathematics-equation-solver/page";

interface LaplaceMathematicsEquationSolverClientProps {
  metrics: LaplaceMetric[];
  features: LaplaceFeature[];
}

export default function LaplaceMathematicsEquationSolverClient({
  metrics,
  features,
}: LaplaceMathematicsEquationSolverClientProps) {
  return (
    <main className="mth-font relative min-h-screen bg-[#F5F2ED] text-[#0B0A08]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Source+Sans+3:wght@200;300;400;600;700&display=swap");

        .mth-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .mth-heading-font {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          text-shadow: 3px 3px 0px rgba(167, 93, 32, 0.14);
        }

        .mth-hero-grid {
          background-color: #2A1A10;
          background-image:
            radial-gradient(circle at 92% 78%, rgba(231, 161, 109, 0.22) 0%, rgba(167, 93, 32, 0.14) 28%, rgba(42, 26, 16, 0) 58%),
            linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 100% 100%, 72px 72px, 72px 72px;
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="mth-hero-grid relative -mt-32 overflow-hidden px-4 pt-36 pb-16 sm:-mt-32 sm:px-6 sm:pt-44 sm:pb-24 lg:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E7A16D]/18 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-[1240px]">
          <div className="max-w-[960px]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E7A16D]/45 bg-[#2A1A10]/80 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#E7A16D]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E7A16D]" />
                BZ-MTH-05
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white/85">
                Education
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#F0D4BB] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#E7A16D]" />
                Available
              </span>
            </div>

            <h1 className="mth-heading-font mt-5 text-[34px] leading-[1.1] tracking-[-0.02em] text-white sm:text-[54px] xl:text-[64px]">
              Laplace Mathematics{" "}
              <span className="text-[#E7A16D]">Equation Solver</span>
            </h1>

            <p className="mt-5 max-w-[680px] text-[16.5px] leading-[1.65] text-[#F5F2ED]/85 sm:text-[21px] sm:leading-[1.68]">
              Compute forward and inverse Laplace transforms and solve
              differential equations with clear intermediate steps designed for
              students and engineers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/try-free?product=laplace-solver"
                className="rounded-full bg-[#A75D20] px-7 py-3.5 text-[14.5px] font-bold text-white shadow-[0_10px_26px_rgba(167,93,32,0.35)] transition-all hover:scale-[1.03] hover:bg-[#E7A16D] active:scale-[1.02] active:bg-[#E7A16D]"
              >
                Get a Quote
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-[#F0D4BB]/40 bg-white/10 px-7 py-3.5 text-[14.5px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 active:bg-white/20"
              >
                Schedule a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BREADCRUMBS */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-[#F0D4BB] bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-[1240px] px-4 py-3.5 sm:px-6 lg:px-12">
          <ol className="flex flex-wrap items-center gap-2 text-[13.5px] text-[#0B0A08]/65">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-[#A75D20] active:text-[#A75D20]"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#0B0A08]/35">
              /
            </li>
            <li>
              <Link
                href="/products"
                className="transition-colors hover:text-[#A75D20] active:text-[#A75D20]"
              >
                Products
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#0B0A08]/35">
              /
            </li>
            <li aria-current="page" className="font-semibold text-[#0B0A08]">
              Laplace Mathematics Equation Solver
            </li>
          </ol>
        </div>
      </nav>

      {/* METRICS STRIP */}
      <section className="relative z-20 mx-auto mt-10 max-w-[1240px] px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-[#F0D4BB] bg-[#FFFFFF] p-5 shadow-[0_14px_34px_rgba(11,10,8,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A75D20] active:-translate-y-0.5 active:border-[#A75D20]"
            >
              <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#A75D20]">
                {metric.label}
              </div>
              <div className="mth-heading-font mt-1.5 text-[30px] text-[#0B0A08]">
                {metric.value}
              </div>
              <p className="mt-1 text-[13.5px] leading-[1.45] text-[#0B0A08]/70">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CORE MODULES */}
      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 sm:py-20 lg:px-12">
        <div className="mb-10 max-w-[680px]">
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-7 bg-[#A75D20]" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#A75D20]">
              Core Capabilities
            </span>
          </div>
          <h2 className="mth-heading-font mt-2.5 text-[28px] text-[#0B0A08] sm:text-[38px]">
            Built for Engineering &amp; Applied Math
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.65] text-[#0B0A08]/70 sm:text-[16px]">
            Move smoothly from raw differential equations to verified symbolic
            solutions with clear steps and visual feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {features.map((feat) => (
            <article
              key={feat.id}
              className="group relative overflow-hidden rounded-2xl border border-[#F0D4BB] bg-[#FFFFFF] p-6 shadow-[0_10px_28px_rgba(11,10,8,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A75D20] active:-translate-y-1 active:border-[#A75D20] sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-0 w-1 origin-top scale-y-0 bg-[#A75D20] transition-transform duration-300 group-hover:scale-y-100 group-active:scale-y-100"
              />
              <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#E7A16D]">
                {feat.code}
              </span>
              <h3 className="mth-heading-font mt-2 text-[21px] text-[#0B0A08] sm:text-[22px]">
                {feat.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-[#0B0A08]/75">
                {feat.description}
              </p>
              <ul className="mt-5 space-y-2 border-t border-[#F0D4BB]/70 pt-4 text-[13.5px] text-[#0B0A08]/85">
                {feat.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A75D20]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="mx-auto max-w-[1240px] px-4 pb-20 sm:px-6 lg:px-12">
        <div className="relative overflow-hidden rounded-3xl bg-[#2A1A10] p-6 text-white shadow-[0_24px_60px_rgba(42,26,16,0.22)] sm:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-[320px] w-[320px] rounded-full bg-[#E7A16D]/20 blur-[100px]"
          />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-[600px]">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#E7A16D]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E7A16D]" />
                Deploy Laplace Solver
              </span>
              <h2 className="mth-heading-font mt-3 text-[26px] leading-[1.2] text-white sm:text-[36px]">
                Ready to simplify complex Laplace equations?
              </h2>
              <p className="mt-3 text-[15px] leading-[1.68] text-[#F5F2ED]/80 sm:text-[15.5px]">
                Get a tailored walkthrough of BlackZero Laplace Mathematics
                Equation Solver for your university, lab, or engineering team.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="w-full rounded-full border border-[#F0D4BB]/40 bg-white/10 px-7 py-3.5 text-center text-[14.5px] font-semibold text-white transition-colors hover:bg-white/20 active:bg-white/20 sm:w-auto"
              >
                Contact us
              </Link>
              <Link
                href="/try-free?product=laplace-solver"
                className="w-full rounded-full bg-[#A75D20] px-7 py-3.5 text-center text-[14.5px] font-semibold text-white shadow-[0_10px_24px_rgba(167,93,32,0.35)] transition-all hover:scale-[1.03] hover:bg-[#E7A16D] active:scale-[1.02] active:bg-[#E7A16D] sm:w-auto"
              >
                Schedule a demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}