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
    <main className="faqs-font relative min-h-screen bg-[#F7F8FA] text-[#161513]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Source+Sans+3:wght@300;400;600;700&display=swap");

        .faqs-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .faq-heading-font {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
        }

        .faq-hero-grid {
          background-image: linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
          background-size: 48px 48px;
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
      <section className="relative -mt-32 overflow-hidden bg-[#001845] px-6 pt-36 pb-24 sm:-mt-32 sm:pt-40 sm:pb-28 lg:px-12">
        <img
          src="/erp.jfif"
          alt="BlackZero Technologies Support and Knowledge Base"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-20 mix-blend-luminosity"
        />

        <div
          aria-hidden="true"
          className="faq-hero-grid pointer-events-none absolute inset-0"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#001845]/90 via-[#14213D]/80 to-[#001845]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B5B]/12 blur-[120px]"
        />

        <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B5B]/40 bg-[#001845]/70 px-4 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B5B]" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF6B5B]">
              Knowledge Base &amp; Architecture
            </span>
          </div>

          <h1 className="faq-heading-font mt-6 max-w-[820px] text-[40px] font-light leading-[1.08] tracking-[-0.025em] text-white sm:text-[54px] xl:text-[62px]">
            Frequently Asked{" "}
            <span className="font-semibold text-white">Questions</span>
          </h1>

          <p className="mt-4 max-w-[640px] text-[17.5px] font-normal leading-[1.65] text-white/75 sm:text-[19px]">
            Clear answers on BlackZero ERP, CRM, AI Auditor, AI Content
            Detector, security architecture, and deployment models.
          </p>
        </div>
      </section>

      {/* FLOATING COMMAND SEARCH BAR */}
      <div className="relative z-20 mx-auto -mt-8 max-w-[780px] px-6">
        <div className="flex items-center rounded-2xl border border-[#001845]/10 bg-white p-2 shadow-[0_20px_50px_rgba(0,24,69,0.12)] transition-shadow focus-within:shadow-[0_24px_60px_rgba(0,24,69,0.18)]">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#001845] text-[#FF6B5B]">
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
            className="w-full bg-transparent px-4 py-2.5 text-[15.5px] text-[#001845] placeholder-[#6f7889] outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="mr-1 shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold text-[#6f7889] transition-colors hover:bg-[#F2F4F8] hover:text-[#001845]"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* MAIN TWO-COLUMN EDITORIAL LAYOUT */}
      <div className="mx-auto max-w-[1240px] px-6 py-14 sm:px-10 sm:py-16 lg:px-12">
        {/* MOBILE / TABLET HORIZONTAL CATEGORY RAIL */}
        <div className="no-scrollbar -mx-6 mb-8 flex gap-2 overflow-x-auto px-6 pb-2 lg:hidden">
          {FAQ_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-all ${
                  active
                    ? "border-[#001845] bg-[#001845] text-white shadow-sm"
                    : "border-[#001845]/12 bg-white text-[#161513]/80 hover:border-[#001845]/30"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    active
                      ? "bg-[#FF6B5B] text-white"
                      : "bg-[#F2F4F8] text-[#555f71]"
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
            <div className="sticky top-28 rounded-2xl border border-[#001845]/8 bg-white p-4 shadow-[0_8px_30px_rgba(0,24,69,0.04)]">
              <div className="mb-3 flex items-center gap-2 px-3 pt-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B5B]" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#555f71]">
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
                          ? "bg-[#001845] text-white shadow-[0_6px_16px_rgba(0,24,69,0.16)]"
                          : "text-[#2c3442] hover:bg-[#F2F4F8] hover:text-[#001845]"
                      }`}
                    >
                      <span className="truncate">{category}</span>
                      <span
                        className={`ml-2 shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold transition-colors ${
                          active
                            ? "bg-[#FF6B5B] text-white"
                            : "bg-[#F2F4F8] text-[#555f71] group-hover:bg-white"
                        }`}
                      >
                        {categoryCounts[category] || 0}
                      </span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-5 rounded-xl border border-[#001845]/8 bg-[#F7F8FA] p-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF6B5B]">
                  Direct Access
                </p>
                <p className="mt-1.5 text-[13px] leading-[1.5] text-[#454f60]">
                  Have a technical question not covered here?
                </p>
                <Link
                  href="/contact"
                  className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#001845] transition-colors hover:text-[#FF6B5B]"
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
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#001845]/10 pb-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="h-[2px] w-7 bg-[#FF6B5B]" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF6B5B]">
                    Answers &amp; Architecture
                  </span>
                </div>
                <h2 className="faq-heading-font mt-2 text-[28px] font-light leading-[1.15] tracking-[-0.02em] text-[#001845] sm:text-[34px]">
                  {selectedCategory === "All"
                    ? "All Platform & Service Questions"
                    : `${selectedCategory} Questions`}
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#555f71]">
                  {filteredFaqs.length}{" "}
                  {filteredFaqs.length === 1 ? "result" : "results"}
                </span>
                {filteredFaqs.length > 0 && (
                  <div className="flex items-center overflow-hidden rounded-lg border border-[#001845]/15 bg-white">
                    <button
                      type="button"
                      onClick={expandAll}
                      className="cursor-pointer border-r border-[#001845]/12 px-3 py-1.5 text-xs font-semibold text-[#001845] transition-colors hover:bg-[#001845] hover:text-white"
                    >
                      Expand all
                    </button>
                    <button
                      type="button"
                      onClick={collapseAll}
                      className="cursor-pointer px-3 py-1.5 text-xs font-semibold text-[#001845] transition-colors hover:bg-[#001845] hover:text-white"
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
                      className={`group relative overflow-hidden rounded-2xl border bg-[#001845] transition-all duration-200 ${
                        isOpen
                          ? "border-[#001845] shadow-[0_14px_34px_rgba(0,24,69,0.16)]"
                          : "border-[#001845]/80 hover:border-[#FF6B5B]/60 hover:shadow-[0_8px_22px_rgba(0,24,69,0.12)]"
                      }`}
                    >
                      {/* ACTIVE ACCENT BAR */}
                      <div
                        aria-hidden="true"
                        className={`absolute top-0 bottom-0 left-0 w-1 transition-colors duration-200 ${
                          isOpen
                            ? "bg-[#FF6B5B]"
                            : "bg-transparent group-hover:bg-[#FF6B5B]/50"
                        }`}
                      />

                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-start justify-between gap-5 px-6 py-5 text-left sm:px-7 sm:py-6"
                      >
                        <div className="flex items-start gap-4">
                          <span
                            className={`mt-0.5 font-mono text-[12px] font-bold tabular-nums transition-colors ${
                              isOpen ? "text-[#FF6B5B]" : "text-white/60"
                            }`}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <span className="mb-1.5 inline-block font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#FF6B5B]">
                              {item.category}
                            </span>
                            <h3 className="faq-heading-font text-[17px] leading-[1.35] font-semibold text-white transition-colors sm:text-[18.5px]">
                              {item.question}
                            </h3>
                          </div>
                        </div>

                        <span
                          className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                            isOpen
                              ? "rotate-180 border-[#FF6B5B] bg-[#FF6B5B] text-white"
                              : "border-white/25 bg-white/10 text-white group-hover:border-white/50"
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
                          <div className="border-t border-[#001845]/8 bg-[#FAFBFD] px-6 py-5 sm:px-7 sm:py-6 sm:pl-[62px]">
                            <p className="max-w-[760px] text-[15.5px] leading-[1.72] text-[#2e3542]">
                              {item.answer}
                            </p>

                            {item.relatedLink && (
                              <div className="mt-4">
                                <Link
                                  href={item.relatedLink.href}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-[#001845]/12 bg-white px-4 py-1.5 text-[13.5px] font-semibold text-[#001845] shadow-sm transition-all hover:border-[#FF6B5B] hover:text-[#FF6B5B]"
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
              <div className="rounded-2xl border border-[#001845]/10 bg-white px-6 py-16 text-center shadow-sm">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6B5B]">
                  No Matching Questions
                </p>
                <h3 className="faq-heading-font mt-2 text-[24px] font-light text-[#001845]">
                  No FAQs matched your current filter or search term
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="mt-6 cursor-pointer rounded-full bg-[#001845] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#FF6B5B]"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* STILL HAVE QUESTIONS CTA CARD */}
        <section className="relative mt-20 overflow-hidden rounded-3xl bg-[#001845] p-8 text-white shadow-[0_24px_60px_rgba(0,24,69,0.2)] sm:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="faq-hero-grid pointer-events-none absolute inset-0 opacity-60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-[340px] w-[340px] rounded-full bg-[#FF6B5B]/20 blur-[100px]"
          />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-[620px]">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF6B5B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B5B]" />
                Direct Engineering Support
              </span>
              <h2 className="faq-heading-font mt-3 text-[28px] font-light leading-[1.18] tracking-[-0.015em] text-white sm:text-[38px]">
                Need a tailored architectural answer for your business?
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.68] text-white/75">
                Speak directly with our solutions architects to review module
                integrations, custom development timelines, or live product
                demos.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-[14.5px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                Contact us
              </Link>
              <Link
                href="/try-free"
                className="rounded-full bg-[#FF6B5B] px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_10px_24px_rgba(255,107,91,0.35)] transition-colors hover:bg-[#ff5644]"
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