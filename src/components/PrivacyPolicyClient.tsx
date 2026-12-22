"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { PolicyClause } from "../app/privacy-policy/page";

interface PrivacyPolicyClientProps {
  sections: PolicyClause[];
  lastUpdated: string;
}

export default function PrivacyPolicyClient({
  sections,
  lastUpdated,
}: PrivacyPolicyClientProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id || "");

  function handleJumpToSection(id: string) {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <main className="policy-font relative min-h-screen bg-white text-[#161513]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@300;400;600;700&display=swap");

        .policy-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }
      `}</style>

      {/* HERO BANNER */}
      <section className="relative -mt-32 overflow-hidden border-b border-[#e0e0e0] bg-[#14213D] px-6 pt-32 pb-16 sm:-mt-32 sm:pt-36 sm:pb-20 lg:px-12">
        <img
          src="/erp.jfif"
          alt="BlackZero Technologies Data Privacy and Security"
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
              LEGAL & DATA GOVERNANCE
            </span>
          </div>

          <h1 className="mt-5 max-w-[820px] text-[38px] font-normal leading-[1.1] tracking-[-0.02em] text-white drop-shadow-[0_2px_16px_rgba(20,33,61,0.85)] sm:text-[52px] xl:text-[60px]">
            Privacy Policy
          </h1>

          <p className="mt-4 max-w-[680px] text-[18px] font-normal leading-[1.65] text-[#F4EDE0] drop-shadow-[0_1px_10px_rgba(20,33,61,0.85)] sm:text-[19px]">
            How BlackZero Technologies collects, isolates, encrypts, and
            protects personal and enterprise operational data across all cloud
            products and custom software engagements.
          </p>

          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium text-[#F4EDE0] backdrop-blur-md">
            <span>Effective Date: {lastUpdated}</span>
            <span className="text-white/40">|</span>
            <span>Applies to: blackzero.org & All Cloud Modules</span>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT WITH STICKY TABLE OF CONTENTS */}
      <div className="mx-auto max-w-[1240px] px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* LEFT STICKY NAVIGATION */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="rounded-[18px] border border-[#e5e5e5] bg-[#f8f8f8] p-6 shadow-[0_10px_28px_rgba(0,0,0,0.04)]">
              <div className="flex items-center gap-2.5 border-b border-[#e5e5e5] pb-4">
                <span className="h-2 w-2 rounded-full bg-[#FF6B5B]" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#001845]">
                  POLICY CONTENTS
                </span>
              </div>

              <nav aria-label="Privacy policy sections" className="mt-4 space-y-1.5">
                {sections.map((section) => {
                  const isCurrent = activeId === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => handleJumpToSection(section.id)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[14px] transition-colors ${
                        isCurrent
                          ? "bg-[#001845] font-semibold text-white"
                          : "font-medium text-[#2a2a2a] hover:bg-[#e5e7eb] hover:text-[#001845]"
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-bold ${
                          isCurrent ? "text-[#FF6B5B]" : "text-[#FF6B5B]"
                        }`}
                      >
                        {section.number}
                      </span>
                      <span className="line-clamp-1">{section.title}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-6 border-t border-[#e5e5e5] pt-5">
                <p className="text-[13px] leading-relaxed text-[#6f6f6f]">
                  Related legal documents:
                </p>
                <div className="mt-2.5 flex flex-col gap-2 text-[13.5px] font-semibold text-[#001845]">
                  <Link
                    href="/return-policy"
                    className="transition-colors hover:text-[#FF6B5B]"
                  >
                    → Return & Subscription Policy
                  </Link>
                  <Link
                    href="/terms-and-conditions"
                    className="transition-colors hover:text-[#FF6B5B]"
                  >
                    → Terms and Conditions
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT CLAUSES COLUMN */}
          <div className="space-y-8 lg:col-span-8">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 rounded-[18px] border border-[#e5e5e5] bg-white p-7 shadow-[0_10px_30px_rgba(0,0,0,0.04)] sm:p-9"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#FF6B5B]/12 font-mono text-xs font-bold text-[#FF6B5B]">
                    {section.number}
                  </span>
                  <h2 className="text-[23px] font-semibold leading-[1.25] text-[#001845] sm:text-[26px]">
                    {section.title}
                  </h2>
                </div>

                {/* Executive Summary Strip */}
                <div className="mt-4 rounded-xl border-l-3 border-[#FF6B5B] bg-[#f8f8f8] px-4 py-3 text-[14px] font-medium leading-relaxed text-[#001845]">
                  {section.summary}
                </div>

                <div className="mt-5 space-y-4">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[15.5px] leading-[1.75] text-[#2a2a2a]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-5 space-y-3 border-t border-[#eeeeee] pt-5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[15px] leading-[1.65] text-[#161513]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B5B]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* DATA PROTECTION OFFICER / CONTACT CARD */}
            <section className="overflow-hidden rounded-[20px] border-2 border-[#001845] bg-[#001845] p-8 text-white shadow-[0_18px_44px_rgba(0,24,69,0.22)] sm:p-10">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6B5B]">
                <span className="h-2 w-2 rounded-full bg-[#FF6B5B]" />
                PRIVACY & COMPLIANCE INQUIRIES
              </span>
              <h2 className="mt-3 text-[26px] font-light leading-[1.2] text-white sm:text-[32px]">
                Request a Data Processing Agreement or Security Review
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-white/80">
                For enterprise DPA requests, data access or deletion inquiries,
                or architecture security documentation, reach out directly to
                our compliance desk.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="mailto:info@blackzero.org"
                  className="rounded-full bg-[#FF6B5B] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(255,107,91,0.35)] transition-colors hover:bg-[#ff5644]"
                >
                  Email info@blackzero.org
                </a>
                <Link
                  href="/contact"
                  className="rounded-full border border-white/25 bg-white/10 px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-white/20"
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