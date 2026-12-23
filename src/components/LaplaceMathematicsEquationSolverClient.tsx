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
    <main className="mth-font relative min-h-screen bg-[#F5F7FA] text-[#161513]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Source+Sans+3:wght@300;400;600;700&display=swap");

        .mth-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .mth-heading-font {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
        }

        .mth-hero-grid {
          background-image: linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 48px 48px;
          animation: mthGridDrift 22s linear infinite;
        }

        @keyframes mthGridDrift {
          0% { background-position: 0 0; }
          100% { background-position: 48px 48px; }
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="relative -mt-32 overflow-hidden bg-[#001845] px-6 pt-36 pb-20 sm:-mt-32 sm:pt-44 sm:pb-24 lg:px-12">
        <img
          src="/erp.jfif"
          alt="BlackZero Laplace Mathematics Equation Solver"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-25 mix-blend-luminosity"
        />
        <div
          aria-hidden="true"
          className="mth-hero-grid pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#001845]/85 via-[#001845]/75 to-[#001845]/95"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B5B]/15 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-[1240px]">
          <div className="max-w-[960px]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B5B]/45 bg-[#001845]/80 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF6B5B]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF6B5B]" />
                BZ-MTH-05
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white/85">
                Education
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#34D399] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#34D399]" />
                Available
              </span>
            </div>

            <h1 className="mth-heading-font mt-5 text-[42px] leading-[1.08] tracking-[-0.02em] text-white sm:text-[54px] xl:text-[64px]">
              Laplace Mathematics{" "}
              <span className="text-[#FF6B5B]">Equation Solver</span>
            </h1>

            <p className="mt-5 max-w-[680px] text-[18.5px] leading-[1.68] text-white/75 sm:text-[21px]">
              Compute forward and inverse Laplace transforms and solve
              differential equations with clear intermediate steps designed for
              students and engineers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/try-free?product=laplace-solver"
                className="rounded-full bg-[#FF6B5B] px-7 py-3.5 text-[14.5px] font-bold text-white shadow-[0_10px_26px_rgba(255,107,91,0.35)] transition-all hover:scale-[1.03] hover:bg-[#ff5644]"
              >
                Get a Quote
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-[14.5px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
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
        className="border-b border-[#001845]/10 bg-white"
      >
        <div className="mx-auto max-w-[1240px] px-6 py-3.5 lg:px-12">
          <ol className="flex flex-wrap items-center gap-2 text-[13.5px] text-[#555f71]">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-[#FF6B5B]"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#94A3B8]">
              /
            </li>
            <li>
              <Link
                href="/products"
                className="transition-colors hover:text-[#FF6B5B]"
              >
                Products
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#94A3B8]">
              /
            </li>
            <li aria-current="page" className="font-semibold text-[#001845]">
              Laplace Mathematics Equation Solver
            </li>
          </ol>
        </div>
      </nav>

      {/* METRICS STRIP */}
      <section className="relative z-20 mx-auto mt-10 max-w-[1240px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-[#001845]/10 bg-white p-5 shadow-[0_14px_34px_rgba(0,24,69,0.08)]"
            >
              <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#FF6B5B]">
                {metric.label}
              </div>
              <div className="mth-heading-font mt-1.5 text-[30px] text-[#001845]">
                {metric.value}
              </div>
              <p className="mt-1 text-[13.5px] leading-[1.45] text-[#454f60]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CORE MODULES */}
      <section className="mx-auto max-w-[1240px] px-6 py-16 sm:py-20 lg:px-12">
        <div className="mb-10 max-w-[680px]">
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-7 bg-[#FF6B5B]" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF6B5B]">
              Core Capabilities
            </span>
          </div>
          <h2 className="mth-heading-font mt-2.5 text-[30px] text-[#001845] sm:text-[38px]">
            Built for Engineering &amp; Applied Math
          </h2>
          <p className="mt-3 text-[16px] leading-[1.65] text-[#454f60]">
            Move smoothly from raw differential equations to verified symbolic
            solutions with clear steps and visual feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {features.map((feat) => (
            <article
              key={feat.id}
              className="group relative overflow-hidden rounded-2xl border border-[#001845]/12 bg-white p-7 shadow-[0_10px_28px_rgba(0,24,69,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B5B]"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-0 w-1 origin-top scale-y-0 bg-[#FF6B5B] transition-transform duration-300 group-hover:scale-y-100"
              />
              <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#FF6B5B]">
                {feat.code}
              </span>
              <h3 className="mth-heading-font mt-2 text-[22px] text-[#001845]">
                {feat.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-[#454f60]">
                {feat.description}
              </p>
              <ul className="mt-5 space-y-2 border-t border-[#001845]/8 pt-4 text-[13.5px] text-[#2c3442]">
                {feat.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B5B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="mx-auto max-w-[1240px] px-6 pb-20 lg:px-12">
        <div className="relative overflow-hidden rounded-3xl bg-[#001845] p-8 text-white shadow-[0_24px_60px_rgba(0,24,69,0.2)] sm:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="mth-hero-grid pointer-events-none absolute inset-0 opacity-60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-[320px] w-[320px] rounded-full bg-[#FF6B5B]/20 blur-[100px]"
          />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-[600px]">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF6B5B]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF6B5B]" />
                Deploy Laplace Solver
              </span>
              <h2 className="mth-heading-font mt-3 text-[28px] leading-[1.2] text-white sm:text-[36px]">
                Ready to simplify complex Laplace equations?
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.68] text-white/75">
                Get a tailored walkthrough of BlackZero Laplace Mathematics
                Equation Solver for your university, lab, or engineering team.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-white/20"
              >
                Contact us
              </Link>
              <Link
                href="/try-free?product=laplace-solver"
                className="rounded-full bg-[#FF6B5B] px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_10px_24px_rgba(255,107,91,0.35)] transition-all hover:scale-[1.03] hover:bg-[#ff5644]"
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