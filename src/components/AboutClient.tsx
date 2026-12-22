"use client";

import React, { useState } from "react";
import Link from "next/link";
import type {
  CoreValue,
  LeaderProfile,
  MilestoneItem,
  ProductPillar,
} from "../app/about/page";

interface AboutClientProps {
  values: CoreValue[];
  products: ProductPillar[];
  leaders: LeaderProfile[];
  timeline: MilestoneItem[];
}

export default function AboutClient({
  values,
  products,
  leaders,
  timeline,
}: AboutClientProps) {
  const [selectedProductCode, setSelectedProductCode] = useState<string>("01");

  const activeProduct =
    products.find((p) => p.code === selectedProductCode) || products[0];

  return (
    <main className="about-font relative min-h-screen bg-white text-[#161513]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@300;400;600;700&display=swap");

        .about-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }
      `}</style>

      {/* HERO BANNER */}
      <section className="relative -mt-32 overflow-hidden border-b border-[#e0e0e0] bg-[#14213D] px-6 pt-32 pb-16 sm:-mt-32 sm:pt-36 sm:pb-20 lg:px-12">
        <img
          src="/erp.jfif"
          alt="BlackZero Technologies Enterprise Engineering"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-30"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#14213D]/88 via-[#14213D]/78 to-[#001845]/95"
        />

        <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B5B]/60 bg-[#14213D]/85 px-4 py-1.5 shadow-sm backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#FF6B5B]" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6B5B]">
              ABOUT BLACKZERO TECHNOLOGIES
            </span>
          </div>

          <h1 className="mt-5 max-w-[860px] text-[38px] font-normal leading-[1.1] tracking-[-0.02em] text-white drop-shadow-[0_2px_16px_rgba(20,33,61,0.85)] sm:text-[52px] xl:text-[60px]">
            Engineering Unified Intelligence for Modern Enterprises
          </h1>

          <p className="mt-4 max-w-[680px] text-[18px] font-normal leading-[1.65] text-[#F4EDE0] drop-shadow-[0_1px_10px_rgba(20,33,61,0.85)] sm:text-[19px]">
            We design and build high-reliability ERP, CRM, AI compliance, and
            optical diagnostic platforms alongside bespoke software systems for
            ambitious organizations worldwide.
          </p>
        </div>
      </section>

      {/* MISSION & METRICS OVERVIEW */}
      <section className="mx-auto max-w-[1240px] px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-1 w-10 rounded-full bg-[#FF6858]" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6858]">
                WHO WE ARE
              </span>
            </div>

            <h2 className="mt-3 text-[32px] font-light leading-[1.16] tracking-[-0.015em] text-[#161513] sm:text-[42px]">
              Replacing Fragmented Software with Cohesive Systems
            </h2>

            <p className="mt-5 text-[16px] leading-[1.72] text-[#3a3a3a]">
              BlackZero Technologies is an enterprise software engineering and
              AI solutions company headquartered in Gulberg III, Lahore,
              Pakistan. We partner with mid-market and enterprise teams across
              North America, the Gulf region, and South Asia to eliminate
              operational bottlenecks and manual spreadsheet workarounds.
            </p>

            <p className="mt-4 text-[16px] leading-[1.72] text-[#3a3a3a]">
              Whether deploying our multi-module SaaS suite or architecting a
              custom ERP, CRM, or AI automation pipeline from the ground up,
              every system we deliver is engineered for speed, security, and
              long-term operational ownership.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/services"
                className="rounded-[6px] bg-[#001845] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(0,24,69,0.2)] transition-colors hover:bg-[#FF6B5B]"
              >
                Explore our services
              </Link>
              <Link
                href="/contact"
                className="rounded-[6px] border border-[#001845] bg-white px-6 py-3 text-[14px] font-semibold text-[#001845] transition-colors hover:bg-[#f4f4f4]"
              >
                Talk to our architects
              </Link>
            </div>
          </div>

          {/* Right Architectural Proof Card */}
          <div className="lg:col-span-5">
            <div className="rounded-[18px] border-2 border-[#001845] bg-[#f4f4f4] p-8 sm:p-10">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6858]">
                OPERATIONAL BENCHMARKS
              </span>
              <h3 className="mt-2 text-[26px] font-light text-[#161513]">
                Built for Production Reliability
              </h3>

              <div className="mt-7 grid grid-cols-2 gap-6 border-t border-[#e0e0e0] pt-6">
                <div>
                  <div className="text-[32px] font-bold leading-none text-[#001845]">
                    99.9%
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-snug text-[#3a3a3a]">
                    Cloud Uptime SLA across enterprise deployments
                  </p>
                </div>

                <div>
                  <div className="text-[32px] font-bold leading-none text-[#FF6B5B]">
                    5+
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-snug text-[#3a3a3a]">
                    Core SaaS platforms & AI diagnostic engines
                  </p>
                </div>

                <div>
                  <div className="text-[32px] font-bold leading-none text-[#001845]">
                    100%
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-snug text-[#3a3a3a]">
                    Client IP & source code ownership on custom builds
                  </p>
                </div>

                <div>
                  <div className="text-[32px] font-bold leading-none text-[#FF6B5B]">
                    24+
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-snug text-[#3a3a3a]">
                    Specialized industry verticals supported
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE ENGINEERING PRINCIPLES */}
      <section className="border-t border-[#e5e5e5] bg-[#f8f8f8] px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="max-w-[680px]">
            <div className="flex items-center gap-3">
              <span className="h-1 w-10 rounded-full bg-[#FF6858]" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6858]">
                ENGINEERING PHILOSOPHY
              </span>
            </div>
            <h2 className="mt-3 text-[32px] font-light leading-[1.16] tracking-[-0.015em] text-[#161513] sm:text-[40px]">
              Four Principles Behind Every System We Ship
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {values.map((item) => (
              <div
                key={item.number}
                className="rounded-[18px] border border-[#e5e5e5] bg-white p-7 shadow-[0_10px_28px_rgba(0,0,0,0.04)] sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#001845] font-mono text-xs font-bold text-[#FF6B5B]">
                    {item.number}
                  </span>
                  <h3 className="text-[20px] font-semibold text-[#001845]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-4 text-[15px] leading-[1.68] text-[#3a3a3a]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE PRODUCT ECOSYSTEM EXPLORER */}
      <section className="border-t border-[#e5e5e5] bg-white px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-1 w-10 rounded-full bg-[#FF6858]" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6858]">
                  PRODUCT ECOSYSTEM
                </span>
              </div>
              <h2 className="mt-3 text-[32px] font-light leading-[1.16] tracking-[-0.015em] text-[#161513] sm:text-[40px]">
                Our Unified Software Suite
              </h2>
            </div>

            <Link
              href="/pricing"
              className="text-sm font-semibold text-[#FF6B5B] hover:underline"
            >
              Compare plans and licensing →
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Selector Tabs */}
            <div className="space-y-2.5 lg:col-span-5">
              {products.map((product) => {
                const isSelected = product.code === selectedProductCode;
                return (
                  <button
                    key={product.code}
                    type="button"
                    onClick={() => setSelectedProductCode(product.code)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-5 py-4 text-left transition-colors ${
                      isSelected
                        ? "border-[#001845] bg-[#001845] text-white shadow-[0_10px_24px_rgba(0,24,69,0.18)]"
                        : "border-[#e5e5e5] bg-[#f8f8f8] text-[#001845] hover:border-[#001845]/30"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="font-mono text-xs font-bold text-[#FF6B5B]">
                        {product.code}
                      </span>
                      <div>
                        <div className="text-[16px] font-bold">
                          {product.title}
                        </div>
                        <div
                          className={`text-[12.5px] ${
                            isSelected ? "text-white/75" : "text-[#6f6f6f]"
                          }`}
                        >
                          {product.subtitle}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`text-sm font-bold ${
                        isSelected ? "text-[#FF6B5B]" : "text-[#001845]"
                      }`}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Active Product Card */}
            <div className="flex flex-col justify-between rounded-[20px] border-2 border-[#001845] bg-[#f8f8f8] p-8 sm:p-10 lg:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FF6B5B]/12 px-3.5 py-1 font-mono text-xs font-bold text-[#FF6B5B]">
                  <span>PLATFORM {activeProduct.code}</span>
                </div>

                <h3 className="mt-4 text-[30px] font-semibold text-[#001845] sm:text-[34px]">
                  {activeProduct.title}
                </h3>

                <p className="mt-1.5 text-[15px] font-semibold text-[#FF6B5B]">
                  {activeProduct.subtitle}
                </p>

                <p className="mt-5 text-[16px] leading-[1.72] text-[#2a2a2a]">
                  {activeProduct.description}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#e0e0e0] pt-6">
                <Link
                  href={activeProduct.href}
                  className="rounded-[6px] bg-[#001845] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#FF6B5B]"
                >
                  Explore {activeProduct.title}
                </Link>
                <Link
                  href="/try-free"
                  className="rounded-[6px] border border-[#001845] bg-white px-6 py-3 text-[14px] font-semibold text-[#001845] transition-colors hover:bg-[#e5e7eb]"
                >
                  Schedule a demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP & EVOLUTION */}
      <section className="border-t border-[#e5e5e5] bg-[#f8f8f8] px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Leadership Column */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-1 w-10 rounded-full bg-[#FF6858]" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6858]">
                  EXECUTIVE LEADERSHIP
                </span>
              </div>
              <h2 className="mt-3 text-[30px] font-light leading-[1.16] text-[#161513] sm:text-[36px]">
                Guided by Engineering & Commercial Discipline
              </h2>

              <div className="mt-8 space-y-5">
                {leaders.map((leader) => (
                  <div
                    key={leader.name}
                    className="rounded-[18px] border border-[#e5e5e5] bg-white p-7 shadow-[0_10px_28px_rgba(0,0,0,0.04)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-[20px] font-bold text-[#001845]">
                        {leader.name}
                      </h3>
                      <span className="rounded-full bg-[#FF6B5B]/12 px-3 py-1 font-mono text-xs font-bold text-[#FF6B5B]">
                        {leader.role}
                      </span>
                    </div>

                    <p className="mt-3.5 text-[15px] leading-[1.68] text-[#3a3a3a]">
                      {leader.bio}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {leader.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-full bg-[#f4f4f4] px-3 py-1 text-xs font-medium text-[#161513]"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Evolution Timeline Column */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-1 w-10 rounded-full bg-[#FF6858]" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6858]">
                  OUR EVOLUTION
                </span>
              </div>
              <h2 className="mt-3 text-[30px] font-light leading-[1.16] text-[#161513] sm:text-[36px]">
                From Custom Builds to an Integrated Enterprise Cloud
              </h2>

              <div className="mt-8 space-y-5">
                {timeline.map((step) => (
                  <div
                    key={step.phase}
                    className="rounded-[18px] border border-[#e5e5e5] bg-white p-7 shadow-[0_10px_28px_rgba(0,0,0,0.04)]"
                  >
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6B5B]">
                      {step.phase}
                    </span>
                    <h3 className="mt-1.5 text-[19px] font-semibold text-[#001845]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.68] text-[#3a3a3a]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* HEAD OFFICE & CTA BANNER */}
          <div className="mt-16 overflow-hidden rounded-[20px] border-2 border-[#001845] bg-[#001845] p-8 text-white shadow-[0_18px_44px_rgba(0,24,69,0.22)] sm:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6B5B]">
                  <span className="h-2 w-2 rounded-full bg-[#FF6B5B]" />
                  HEAD OFFICE // LAHORE, PAKISTAN
                </span>
                <h2 className="mt-3 text-[28px] font-light leading-[1.2] text-white sm:text-[36px]">
                  Ready to Modernize Your Enterprise Operations?
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-white/80">
                  Hotel MayFair 4th Floor, 50-52, E-III, Commercial Zone,
                  Gulberg III, 54660, Lahore, Punjab, Pakistan.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
                <Link
                  href="/contact"
                  className="rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Contact us
                </Link>
                <Link
                  href="/try-free"
                  className="rounded-full bg-[#FF6B5B] px-6 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_8px_20px_rgba(255,107,91,0.35)] transition-colors hover:bg-[#ff5644]"
                >
                  Schedule a demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}