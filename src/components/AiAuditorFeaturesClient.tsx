"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { AuditorFeatureCategory } from "../app/products/ai-auditor/features/page";

interface AiAuditorFeaturesClientProps {
  categories: AuditorFeatureCategory[];
}

export default function AiAuditorFeaturesClient({
  categories,
}: AiAuditorFeaturesClientProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    categories[0]?.id || "core-accounting"
  );

  useEffect(() => {
    const sectionElements = categories
      .map((cat) => document.getElementById(cat.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveCategoryId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-18% 0px -65% 0px",
        threshold: 0.05,
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [categories]);

  const activeIndex = Math.max(
    0,
    categories.findIndex((cat) => cat.id === activeCategoryId)
  );

  return (
    <main className="auditor-features-font min-h-screen bg-white text-[#151828]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Permanent+Marker&family=Source+Sans+3:wght@300;400;600;700&display=swap");

        html {
          scroll-behavior: smooth;
        }

        .auditor-features-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .auditor-features-marker {
          font-family: "Permanent Marker", cursive;
          font-weight: 400;
          letter-spacing: 0.02em;
          text-shadow: 3px 3px 0px rgba(0, 24, 69, 0.14);
        }

        .auditor-features-copy {
          font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }
      `}</style>

      {/* HERO SECTION MATCHING REFERENCE BREADCRUMB + SINGLE-LINE MARKER HEADLINE */}
      <section className="auditor-features-copy bg-white pt-10 pb-14 sm:pt-12 sm:pb-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
          {/* Breadcrumb Trail */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2.5 text-[14px] font-medium text-[#6B7280]"
          >
            <Link href="/" className="transition-colors hover:text-[#151828]">
              Home
            </Link>
            <span aria-hidden="true" className="text-[#9CA3AF]">
              /
            </span>
            <Link
              href="/ai-auditor"
              className="transition-colors hover:text-[#151828]"
            >
              Ledgerly AI Auditor
            </Link>
            <span aria-hidden="true" className="text-[#9CA3AF]">
              /
            </span>
            <span className="font-semibold text-[#ff4f00]">All Features</span>
          </nav>

          {/* Single-Line Permanent Marker Headline with Two Coral Brush Underlines */}
          <h1 className="auditor-features-marker mt-6 text-[36px] leading-[1.15] text-[#151828] sm:text-[52px] lg:text-[62px]">
            <span>EVERY </span>
            <span className="relative inline-block">
              <span>AUDIT,</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 220 18"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-2 left-0 h-3.5 w-full"
              >
                <path
                  d="M4 11 Q 110 6, 216 11"
                  fill="none"
                  stroke="#ff4f00"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span> ONE </span>
            <span className="relative inline-block">
              <span>PLATFORM.</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 280 18"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-2 left-0 h-3.5 w-full"
              >
                <path
                  d="M4 11 Q 140 6, 276 11"
                  fill="none"
                  stroke="#ff4f00"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
        </div>
      </section>

      {/* MAIN TWO-COLUMN FEATURES DIRECTORY + STICKY RIGHT SIDEBAR */}
      <section className="auditor-features-copy relative bg-[#F8F9FA] pt-14 pb-28 sm:pt-20 sm:pb-36">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
            {/* LEFT COLUMN (8 COLS): ALL FEATURE SECTIONS */}
            <div className="space-y-20 lg:col-span-8">
              {categories.map((category) => (
                <div
                  key={category.id}
                  id={category.id}
                  className="scroll-mt-28"
                >
                  {/* Permanent Marker Category Heading */}
                  <h2 className="auditor-features-marker text-[32px] leading-[1.18] text-[#151828] sm:text-[42px]">
                    {category.heading}
                  </h2>

                  {/* 2-Column Blue Feature Cards */}
                  <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {category.cards.map((card) => (
                      <div
                        key={card.title}
                        className="flex flex-col justify-between rounded-[12px] border border-[#002366] bg-[#001845] p-7 shadow-[0_14px_34px_rgba(0,24,69,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff4f00]/60 hover:shadow-[0_18px_38px_rgba(0,24,69,0.24)] sm:p-8"
                      >
                        <div>
                          <h3 className="text-[19px] leading-[1.35] font-bold text-white sm:text-[20px]">
                            {card.title}
                          </h3>
                          <p className="mt-3 text-[15px] leading-[1.68] text-white/85 sm:text-[15.5px]">
                            {card.description}
                          </p>
                        </div>

                        {card.badge && (
                          <div className="mt-5 pt-1">
                            <span className="inline-flex items-center rounded-[6px] bg-[#ff4f00] px-3.5 py-1.5 text-[12.5px] font-semibold text-white">
                              {card.badge}
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT COLUMN (4 COLS): MINIMAL EDITORIAL INDEX RAIL */}
            <aside className="lg:sticky lg:top-32 lg:col-span-4 lg:pl-3">
              {/* Minimal Product Anchor */}
              <Link
                href="/ai-auditor"
                className="group inline-flex items-center gap-3.5 pb-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#001845] font-mono text-[13px] font-bold text-[#ff4f00] transition-transform duration-200 group-hover:scale-105">
                  AI
                </span>
                <div>
                  <div className="text-[15px] font-bold tracking-tight text-[#151828]">
                    Ledgerly AI Auditor
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 text-[13px] font-medium text-[#ff4f00]">
                    <span>Back to overview</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </div>
                </div>
              </Link>

              <div className="h-px w-full bg-[#E5E7EB]" />

              {/* Gliding Spine Index */}
              <nav aria-label="Feature categories" className="relative mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#9CA3AF] uppercase">
                    Capabilities
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#9CA3AF]">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(categories.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative border-l border-[#E5E7EB]">
                  {/* Smooth Gliding Active Indicator */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[-1.5px] h-9 w-[2px] rounded-full bg-[#ff4f00] transition-transform duration-300 ease-out"
                    style={{
                      transform: `translateY(${activeIndex * 40}px)`,
                    }}
                  />

                  <ul className="space-y-1">
                    {categories.map((category, idx) => {
                      const isActive = activeCategoryId === category.id;
                      return (
                        <li key={category.id}>
                          <a
                            href={`#${category.id}`}
                            onClick={() => setActiveCategoryId(category.id)}
                            className={`group flex h-9 items-center gap-3 pl-5 text-[14.5px] transition-colors duration-200 ${
                              isActive
                                ? "font-semibold text-[#151828]"
                                : "font-normal text-[#6B7280] hover:text-[#151828]"
                            }`}
                          >
                            <span
                              className={`font-mono text-[11.5px] transition-colors ${
                                isActive
                                  ? "font-semibold text-[#ff4f00]"
                                  : "text-[#9CA3AF] group-hover:text-[#6B7280]"
                              }`}
                            >
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="truncate">{category.navLabel}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </nav>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}