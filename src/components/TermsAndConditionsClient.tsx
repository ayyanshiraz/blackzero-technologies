"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { TermsClause } from "../app/terms-and-conditions/page";

interface TermsAndConditionsClientProps {
  sections: TermsClause[];
  lastUpdated: string;
}

export default function TermsAndConditionsClient({
  sections,
  lastUpdated,
}: TermsAndConditionsClientProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id || "");

  function handleJumpToSection(id: string) {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <main className="policy-font relative min-h-screen bg-[#F5F2ED] text-[#0B0A08]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Source+Sans+3:wght@200;300;400;600;700&display=swap");

        .policy-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .policy-heading-font {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          text-shadow: 3px 3px 0px rgba(167, 93, 32, 0.14);
        }

        .policy-hero-grid {
          background-color: #2A1A10;
          background-image:
            radial-gradient(circle at 92% 78%, rgba(231, 161, 109, 0.22) 0%, rgba(167, 93, 32, 0.14) 28%, rgba(42, 26, 16, 0) 58%),
            linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 100% 100%, 72px 72px, 72px 72px;
        }
      `}</style>

      {/* HERO BANNER */}
      <section className="policy-hero-grid relative -mt-32 overflow-hidden border-b border-[#F0D4BB] px-4 pt-32 pb-12 sm:-mt-32 sm:px-6 sm:pt-36 sm:pb-20 lg:px-12">
        <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-center text-center">
          <h1 className="policy-heading-font max-w-[920px] text-[34px] leading-[1.1] tracking-[-0.02em] text-white sm:text-[62px] xl:text-[74px]">
            Terms and Conditions
          </h1>

          <p className="mt-4 max-w-[740px] text-[16.5px] font-normal leading-[1.6] text-[#F5F2ED]/85 sm:mt-5 sm:text-[22px] sm:leading-[1.65]">
            Service usage rules, intellectual property ownership, uptime
            commitments, and commercial terms governing BlackZero Technologies
            platforms and custom software engagements.
          </p>

          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium text-[#F5F2ED] backdrop-blur-md sm:gap-3">
            <span>Effective Date: {lastUpdated}</span>
            <span className="hidden text-white/40 sm:inline">|</span>
            <span>Applies to: All Products &amp; Custom Services</span>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT WITH STICKY TABLE OF CONTENTS */}
      <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-10 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT STICKY NAVIGATION */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="rounded-[18px] border border-[#F0D4BB] bg-[#FFFFFF] p-5 shadow-[0_10px_28px_rgba(11,10,8,0.05)] sm:p-6">
              <div className="flex items-center gap-2.5 border-b border-[#F0D4BB] pb-4">
                <span className="h-2 w-2 rounded-full bg-[#A75D20]" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0B0A08]">
                  AGREEMENT CLAUSES
                </span>
              </div>

              <nav
                aria-label="Terms and conditions sections"
                className="mt-4 space-y-1.5"
              >
                {sections.map((section) => {
                  const isCurrent = activeId === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => handleJumpToSection(section.id)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[14px] transition-colors ${
                        isCurrent
                          ? "bg-[#2A1A10] font-semibold text-white"
                          : "font-medium text-[#0B0A08]/80 hover:bg-[#F5F2ED] hover:text-[#0B0A08] active:bg-[#F5F2ED] active:text-[#0B0A08]"
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-bold ${
                          isCurrent ? "text-[#E7A16D]" : "text-[#A75D20]"
                        }`}
                      >
                        {section.number}
                      </span>
                      <span className="line-clamp-1">{section.title}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-6 border-t border-[#F0D4BB] pt-5">
                <p className="text-[13px] leading-relaxed text-[#0B0A08]/65">
                  Related legal documents:
                </p>
                <div className="mt-2.5 flex flex-col gap-2 text-[13.5px] font-semibold text-[#0B0A08]">
                  <Link
                    href="/privacy-policy"
                    className="transition-colors hover:text-[#A75D20] active:text-[#A75D20]"
                  >
                    → Privacy Policy
                  </Link>
                  <Link
                    href="/return-policy"
                    className="transition-colors hover:text-[#A75D20] active:text-[#A75D20]"
                  >
                    → Return &amp; Subscription Policy
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT CLAUSES COLUMN */}
          <div className="space-y-6 sm:space-y-8 lg:col-span-8">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 rounded-[18px] border border-[#F0D4BB] bg-[#FFFFFF] p-5 shadow-[0_10px_30px_rgba(11,10,8,0.04)] sm:p-9"
              >
                <div className="flex items-start gap-3 sm:items-center">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E7A16D]/20 font-mono text-xs font-bold text-[#A75D20] sm:mt-0">
                    {section.number}
                  </span>
                  <h2 className="policy-heading-font text-[20px] leading-[1.25] text-[#0B0A08] sm:text-[26px]">
                    {section.title}
                  </h2>
                </div>

                {/* Executive Summary Strip */}
                <div className="mt-4 rounded-xl border-l-3 border-[#A75D20] bg-[#F5F2ED] px-4 py-3 text-[14px] font-medium leading-relaxed text-[#0B0A08]">
                  {section.summary}
                </div>

                <div className="mt-5 space-y-4">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[15px] leading-[1.72] text-[#0B0A08]/80 sm:text-[15.5px] sm:leading-[1.75]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-5 space-y-3 border-t border-[#F0D4BB]/70 pt-5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[14.5px] leading-[1.65] text-[#0B0A08]/85 sm:text-[15px]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A75D20]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* LEGAL & COMMERCIAL INQUIRIES CARD */}
            <section className="overflow-hidden rounded-[20px] border-2 border-[#2A1A10] bg-[#2A1A10] p-6 text-white shadow-[0_18px_44px_rgba(42,26,16,0.22)] sm:p-10">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E7A16D]">
                <span className="h-2 w-2 rounded-full bg-[#E7A16D]" />
                ENTERPRISE AGREEMENTS &amp; LEGAL
              </span>
              <h2 className="policy-heading-font mt-3 text-[24px] leading-[1.2] text-white sm:text-[32px]">
                Need a Custom Master Services Agreement or NDA?
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#F5F2ED]/80">
                For custom software contracts, enterprise SLAs, or mutual
                non-disclosure agreements, reach out directly to our commercial
                and legal team.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:gap-4">
                <a
                  href="mailto:info@blackzero.org"
                  className="w-full rounded-full bg-[#A75D20] px-6 py-3 text-center text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(167,93,32,0.35)] transition-colors hover:bg-[#E7A16D] active:bg-[#E7A16D] sm:w-auto"
                >
                  Email info@blackzero.org
                </a>
                <Link
                  href="/contact"
                  className="w-full rounded-full border border-[#F0D4BB]/40 bg-white/10 px-6 py-3 text-center text-[14px] font-semibold text-white transition-colors hover:bg-white/20 active:bg-white/20 sm:w-auto"
                >
                  Contact our team
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}