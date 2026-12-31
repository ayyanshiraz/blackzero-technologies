"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { FaqItem } from "../app/faqs/page";

interface FaqsClientProps {
  initialFaqs: FaqItem[];
}

const FAQ_CATEGORIES = [
  "All",
  "General & Pricing",
  "ERP",
  "CRM",
  "AI Auditor",
  "AI Content Detector",
  "Application Tracking System",
  "Company Invoicer",
  "SEO Auditor",
  "Lead Generation Software",
  "Laplace Mathematics Equation Solver",
  "Future Stocks Prediction",
  "Email Finder",
  "Phone Number Finder",
  "Services",
  "Security & Deployment",
] as const;

export default function FaqsClient({ initialFaqs }: FaqsClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "faq-01": true,
  });

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: initialFaqs.length };
    initialFaqs.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, [initialFaqs]);

  const filteredFaqs = useMemo(() => {
    return initialFaqs.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesQuery =
        query === "" ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [initialFaqs, selectedCategory, searchQuery]);

  function toggleItem(id: string) {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  function expandAll() {
    const next: Record<string, boolean> = {};
    filteredFaqs.forEach((item) => {
      next[item.id] = true;
    });
    setOpenIds(next);
  }

  function collapseAll() {
    setOpenIds({});
  }

  return (
    <main className="faqs-font relative min-h-screen bg-[#F5F2ED] text-[#0B0A08]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Source+Sans+3:wght@200;300;400;600;700&display=swap");

        .faqs-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .faq-heading-font {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          text-shadow: 3px 3px 0px rgba(167, 93, 32, 0.14);
        }

        .faq-hero-grid {
          background-color: #2A1A10;
          background-image:
            radial-gradient(circle at 92% 78%, rgba(231, 161, 109, 0.22) 0%, rgba(167, 93, 32, 0.14) 28%, rgba(42, 26, 16, 0) 58%),
            linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 100% 100%, 72px 72px, 72px 72px;
        }

        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* HERO BANNER WITH ARCHITECTURAL GRID & AMBIENT DEPTH */}
      <section className="faq-hero-grid relative -mt-32 overflow-hidden px-4 pt-36 pb-20 sm:-mt-32 sm:px-6 sm:pt-40 sm:pb-28 lg:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E7A16D]/15 blur-[120px]"
        />

        <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-center text-center">
          <h1 className="faq-heading-font max-w-[920px] text-[34px] leading-[1.08] tracking-[-0.025em] text-white sm:text-[62px] xl:text-[74px]">
            Frequently Asked{" "}
            <span className="text-[#E7A16D]">Questions</span>
          </h1>

          <p className="mt-4 max-w-[740px] text-[16.5px] font-normal leading-[1.6] text-[#F5F2ED]/85 sm:mt-5 sm:text-[22px] sm:leading-[1.65]">
            Clear answers on BlackZero ERP, CRM, AI Auditor, AI Content
            Detector, security architecture, and deployment models.
          </p>
        </div>
      </section>

      {/* FLOATING COMMAND SEARCH BAR */}
      <div className="relative z-20 mx-auto -mt-8 max-w-[780px] px-4 sm:px-6">
        <div className="flex items-center rounded-2xl border border-[#F0D4BB] bg-[#FFFFFF] p-2 shadow-[0_20px_50px_rgba(42,26,16,0.12)] transition-shadow focus-within:shadow-[0_24px_60px_rgba(42,26,16,0.18)]">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2A1A10] text-[#E7A16D]">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.6-3.6" />
            </svg>
          </div>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions, modules, security, or pricing..."
            className="w-full bg-transparent px-3 py-2.5 text-[15px] text-[#0B0A08] placeholder-[#0B0A08]/45 outline-none sm:px-4 sm:text-[15.5px]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="mr-1 shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold text-[#0B0A08]/60 transition-colors hover:bg-[#F5F2ED] hover:text-[#0B0A08] active:bg-[#F5F2ED] active:text-[#0B0A08]"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* MAIN TWO-COLUMN EDITORIAL LAYOUT */}
      <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-10 sm:py-16 lg:px-12">
        {/* MOBILE / TABLET HORIZONTAL CATEGORY RAIL */}
        <div className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:-mx-10 sm:px-10 lg:hidden">
          {FAQ_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-all ${
                  active
                    ? "border-[#2A1A10] bg-[#2A1A10] text-white shadow-sm"
                    : "border-[#F0D4BB] bg-[#FFFFFF] text-[#0B0A08]/80 hover:border-[#A75D20] active:border-[#A75D20] active:bg-[#F5F2ED]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    active
                      ? "bg-[#A75D20] text-white"
                      : "bg-[#F5F2ED] text-[#0B0A08]/65"
                  }`}
                >
                  {categoryCounts[category] || 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-12">
          {/* DESKTOP STICKY CATEGORY SIDEBAR */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-2xl border border-[#F0D4BB] bg-[#FFFFFF] p-4 shadow-[0_8px_30px_rgba(11,10,8,0.05)]">
              <div className="mb-3 flex items-center gap-2 px-3 pt-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A75D20]" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B0A08]/60">
                  Categories
                </span>
              </div>

              <nav className="space-y-1">
                {FAQ_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`group flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[14px] font-semibold transition-all duration-150 ${
                        active
                          ? "bg-[#2A1A10] text-white shadow-[0_6px_16px_rgba(42,26,16,0.18)]"
                          : "text-[#0B0A08]/80 hover:bg-[#F5F2ED] hover:text-[#0B0A08] active:bg-[#F5F2ED] active:text-[#0B0A08]"
                      }`}
                    >
                      <span className="truncate">{category}</span>
                      <span
                        className={`ml-2 shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold transition-colors ${
                          active
                            ? "bg-[#A75D20] text-white"
                            : "bg-[#F5F2ED] text-[#0B0A08]/65 group-hover:bg-white group-active:bg-white"
                        }`}
                      >
                        {categoryCounts[category] || 0}
                      </span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-5 rounded-xl border border-[#F0D4BB] bg-[#F5F2ED] p-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#A75D20]">
                  Direct Access
                </p>
                <p className="mt-1.5 text-[13px] leading-[1.5] text-[#0B0A08]/75">
                  Have a technical question not covered here?
                </p>
                <Link
                  href="/contact"
                  className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0B0A08] transition-colors hover:text-[#A75D20] active:text-[#A75D20]"
                >
                  <span>Talk to an architect</span>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: HEADER + ACCORDION */}
          <div>
            {/* SECTION HEADER & CONTROLS */}
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#F0D4BB] pb-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="h-[2px] w-7 bg-[#A75D20]" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#A75D20]">
                    Answers &amp; Architecture
                  </span>
                </div>
                <h2 className="faq-heading-font mt-2 text-[24px] leading-[1.15] tracking-[-0.02em] text-[#0B0A08] sm:text-[34px]">
                  {selectedCategory === "All"
                    ? "All Platform & Service Questions"
                    : `${selectedCategory} Questions`}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0B0A08]/60">
                  {filteredFaqs.length}{" "}
                  {filteredFaqs.length === 1 ? "result" : "results"}
                </span>
                {filteredFaqs.length > 0 && (
                  <div className="flex items-center overflow-hidden rounded-lg border border-[#F0D4BB] bg-[#FFFFFF]">
                    <button
                      type="button"
                      onClick={expandAll}
                      className="cursor-pointer border-r border-[#F0D4BB] px-3 py-1.5 text-xs font-semibold text-[#0B0A08] transition-colors hover:bg-[#2A1A10] hover:text-white active:bg-[#2A1A10] active:text-white"
                    >
                      Expand all
                    </button>
                    <button
                      type="button"
                      onClick={collapseAll}
                      className="cursor-pointer px-3 py-1.5 text-xs font-semibold text-[#0B0A08] transition-colors hover:bg-[#2A1A10] hover:text-white active:bg-[#2A1A10] active:text-white"
                    >
                      Collapse all
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* FAQ ACCORDION LIST */}
            {filteredFaqs.length > 0 ? (
              <div className="space-y-3.5">
                {filteredFaqs.map((item, idx) => {
                  const isOpen = Boolean(openIds[item.id]);
                  return (
                    <article
                      key={item.id}
                      className={`group relative overflow-hidden rounded-2xl border bg-[#2A1A10] transition-all duration-200 ${
                        isOpen
                          ? "border-[#2A1A10] shadow-[0_14px_34px_rgba(42,26,16,0.18)]"
                          : "border-[#2A1A10]/80 hover:border-[#E7A16D]/60 hover:shadow-[0_8px_22px_rgba(42,26,16,0.14)] active:border-[#E7A16D]/60 active:shadow-[0_8px_22px_rgba(42,26,16,0.14)]"
                      }`}
                    >
                      {/* ACTIVE ACCENT BAR */}
                      <div
                        aria-hidden="true"
                        className={`absolute top-0 bottom-0 left-0 w-1 transition-colors duration-200 ${
                          isOpen
                            ? "bg-[#E7A16D]"
                            : "bg-transparent group-hover:bg-[#E7A16D]/50 group-active:bg-[#E7A16D]/50"
                        }`}
                      />

                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-start justify-between gap-4 px-5 py-4 text-left sm:gap-5 sm:px-7 sm:py-6"
                      >
                        <div className="flex items-start gap-3 sm:gap-4">
                          <span
                            className={`mt-0.5 font-mono text-[12px] font-bold tabular-nums transition-colors ${
                              isOpen ? "text-[#E7A16D]" : "text-white/60"
                            }`}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <span className="mb-1.5 inline-block font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#E7A16D]">
                              {item.category}
                            </span>
                            <h3 className="faq-heading-font text-[16px] leading-[1.35] text-white transition-colors sm:text-[18.5px]">
                              {item.question}
                            </h3>
                          </div>
                        </div>

                        <span
                          className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                            isOpen
                              ? "rotate-180 border-[#A75D20] bg-[#A75D20] text-white"
                              : "border-white/25 bg-white/10 text-white group-hover:border-white/50 group-active:border-white/50"
                          }`}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                          >
                            {isOpen ? (
                              <path d="M5 12h14" />
                            ) : (
                              <path d="M12 5v14M5 12h14" />
                            )}
                          </svg>
                        </span>
                      </button>

                      {/* SMOOTH EXPANDING ANSWER */}
                      <div
                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="border-t border-[#F0D4BB]/40 bg-[#FFFFFF] px-5 py-4 sm:px-7 sm:py-6 sm:pl-[62px]">
                            <p className="max-w-[760px] text-[15px] leading-[1.7] text-[#0B0A08]/80 sm:text-[15.5px] sm:leading-[1.72]">
                              {item.answer}
                            </p>

                            {item.relatedLink && (
                              <div className="mt-4">
                                <Link
                                  href={item.relatedLink.href}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F0D4BB] bg-[#F5F2ED] px-4 py-1.5 text-[13.5px] font-semibold text-[#0B0A08] shadow-sm transition-all hover:border-[#A75D20] hover:text-[#A75D20] active:border-[#A75D20] active:text-[#A75D20]"
                                >
                                  <span>{item.relatedLink.label}</span>
                                  <svg
                                    width="13"
                                    height="13"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.4"
                                  >
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                  </svg>
                                </Link>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#F0D4BB] bg-[#FFFFFF] px-6 py-16 text-center shadow-sm">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#A75D20]">
                  No Matching Questions
                </p>
                <h3 className="faq-heading-font mt-2 text-[24px] text-[#0B0A08]">
                  No FAQs matched your current filter or search term
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="mt-6 cursor-pointer rounded-full bg-[#A75D20] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#E7A16D] active:bg-[#E7A16D]"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* STILL HAVE QUESTIONS CTA CARD */}
        <section className="relative mt-16 overflow-hidden rounded-3xl bg-[#2A1A10] p-6 text-white shadow-[0_24px_60px_rgba(42,26,16,0.22)] sm:mt-20 sm:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-[340px] w-[340px] rounded-full bg-[#E7A16D]/20 blur-[100px]"
          />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-[620px]">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#E7A16D]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E7A16D]" />
                Direct Engineering Support
              </span>
              <h2 className="faq-heading-font mt-3 text-[24px] leading-[1.18] tracking-[-0.015em] text-white sm:text-[38px]">
                Need a tailored architectural answer for your business?
              </h2>
              <p className="mt-3 text-[15px] leading-[1.68] text-[#F5F2ED]/80 sm:text-[15.5px]">
                Speak directly with our solutions architects to review module
                integrations, custom development timelines, or live product
                demos.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="w-full rounded-full border border-[#F0D4BB]/40 bg-white/10 px-7 py-3.5 text-center text-[14.5px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 active:bg-white/20 sm:w-auto"
              >
                Contact us
              </Link>
              <Link
                href="/schedule-a-demo"
                className="w-full rounded-full bg-[#A75D20] px-7 py-3.5 text-center text-[14.5px] font-semibold text-white shadow-[0_10px_24px_rgba(167,93,32,0.35)] transition-colors hover:bg-[#E7A16D] active:bg-[#E7A16D] sm:w-auto"
              >
                Schedule a demo
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}