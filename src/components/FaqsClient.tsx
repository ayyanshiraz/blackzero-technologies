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
  "ClearSight",
  "AI Content Detector",
  "Security & Deployment",
] as const;

export default function FaqsClient({ initialFaqs }: FaqsClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "faq-01": true,
  });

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
    <main className="faqs-font relative min-h-screen bg-white text-[#161513]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@300;400;600;700&display=swap");

        .faqs-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }
      `}</style>

      {/* HERO BANNER WITH FULL TOP BLEED & REDUCED TEXT TOP PADDING */}
      <section className="relative -mt-32 overflow-hidden border-b border-[#e0e0e0] bg-[#14213D] px-6 pt-32 pb-16 sm:-mt-32 sm:pt-36 sm:pb-20 lg:px-12">
        <img
          src="/erp.jfif"
          alt="BlackZero Technologies Support and Knowledge Base"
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
              HELP CENTER & FAQS
            </span>
          </div>

          <h1 className="mt-5 max-w-[820px] text-[38px] font-normal leading-[1.1] tracking-[-0.02em] text-white drop-shadow-[0_2px_16px_rgba(20,33,61,0.85)] sm:text-[52px] xl:text-[60px]">
            Frequently Asked Questions
          </h1>

          <p className="mt-4 max-w-[660px] text-[18px] font-normal leading-[1.65] text-[#F4EDE0] drop-shadow-[0_1px_10px_rgba(20,33,61,0.85)] sm:text-[19px]">
            Everything you need to know about our enterprise ERP, CRM, AI
            Auditor, ClearSight Diagnostics, security standards, and deployment
            models.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT CONTAINER */}
      <div className="mx-auto max-w-[1240px] px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
        {/* CATEGORY FILTER & SEARCH BAR */}
        <div className="mb-12 flex flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-[#001845] p-4 shadow-[0_18px_40px_rgba(0,12,36,0.18)] lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            {FAQ_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-colors duration-200 ${
                    active
                      ? "bg-[#FF6B5B] text-white shadow-[0_6px_16px_rgba(255,107,91,0.35)]"
                      : "bg-white/8 text-white/85 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-[300px]">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-white/60"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.6-3.6" />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions or modules..."
              className="w-full rounded-xl border border-white/15 bg-white/10 py-2.5 pr-4 pl-10 text-[14px] text-white placeholder-white/55 outline-none transition-colors focus:border-[#FF6B5B]"
            />
          </div>
        </div>

        {/* HEADER & EXPAND/COLLAPSE CONTROLS */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-1 w-10 rounded-full bg-[#FF6858]" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6858]">
                ANSWERS & ARCHITECTURE
              </span>
            </div>
            <h2 className="mt-2.5 text-[28px] font-light leading-[1.16] tracking-[-0.015em] text-[#161513] sm:text-[36px]">
              {selectedCategory === "All"
                ? "All Platform & Service Questions"
                : `${selectedCategory} Questions`}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6f6f6f]">
              {filteredFaqs.length}{" "}
              {filteredFaqs.length === 1 ? "question" : "questions"}
            </span>
            {filteredFaqs.length > 0 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={expandAll}
                  className="cursor-pointer rounded-lg border border-[#e0e0e0] bg-[#f8f8f8] px-3 py-1.5 text-xs font-semibold text-[#001845] transition-colors hover:border-[#FF6B5B] hover:text-[#FF6B5B]"
                >
                  Expand all
                </button>
                <button
                  type="button"
                  onClick={collapseAll}
                  className="cursor-pointer rounded-lg border border-[#e0e0e0] bg-[#f8f8f8] px-3 py-1.5 text-xs font-semibold text-[#001845] transition-colors hover:border-[#FF6B5B] hover:text-[#FF6B5B]"
                >
                  Collapse all
                </button>
              </div>
            )}
          </div>
        </div>

        {/* FAQ ACCORDION LIST */}
        {filteredFaqs.length > 0 ? (
          <div className="space-y-4">
            {filteredFaqs.map((item, idx) => {
              const isOpen = Boolean(openIds[item.id]);
              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-[16px] border transition-colors duration-200 ${
                    isOpen
                      ? "border-[#001845] bg-[#001845] shadow-[0_12px_30px_rgba(0,24,69,0.14)]"
                      : "border-[#001845]/80 bg-[#001845] hover:border-[#FF6B5B]/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left sm:px-8 sm:py-6"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                      <span className="w-fit rounded-full bg-[#FF6B5B]/20 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FF6B5B]">
                        {item.category}
                      </span>
                      <span className="text-[17px] font-semibold leading-snug text-white sm:text-[18.5px]">
                        <span className="mr-2 font-mono text-xs text-white/65">
                          {String(idx + 1).padStart(2, "0")}.
                        </span>
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                        isOpen
                          ? "border-[#FF6B5B] bg-[#FF6B5B] text-white"
                          : "border-white/25 bg-white/10 text-white"
                      }`}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                      >
                        {isOpen ? (
                          <path d="M5 12h14" />
                        ) : (
                          <path d="M12 5v14M5 12h14" />
                        )}
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#e5e5e5] bg-white px-6 py-5 sm:px-8 sm:py-6">
                      <p className="max-w-[880px] text-[15.5px] leading-[1.72] text-[#2a2a2a]">
                        {item.answer}
                      </p>

                      {item.relatedLink && (
                        <div className="mt-4">
                          <Link
                            href={item.relatedLink.href}
                            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#FF6B5B] transition-colors hover:text-[#001845]"
                          >
                            <span>{item.relatedLink.label}</span>
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                            >
                              <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-[18px] border border-[#e5e5e5] bg-[#f8f8f8] px-6 py-16 text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6B5B]">
              NO MATCHING QUESTIONS
            </p>
            <h3 className="mt-2 text-[24px] font-light text-[#161513]">
              No FAQs matched your current filter or search term
            </h3>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-6 cursor-pointer rounded-[6px] bg-[#001845] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#FF6B5B]"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* STILL HAVE QUESTIONS CTA CARD */}
        <section className="mt-16 overflow-hidden rounded-[20px] border-2 border-[#001845] bg-[#001845] p-8 text-white shadow-[0_18px_44px_rgba(0,24,69,0.22)] sm:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-[640px]">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6B5B]">
                <span className="h-2 w-2 rounded-full bg-[#FF6B5B]" />
                DIRECT ENGINEERING SUPPORT
              </span>
              <h2 className="mt-3 text-[28px] font-light leading-[1.2] text-white sm:text-[36px]">
                Need a tailored architectural answer for your business?
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-white/80">
                Speak directly with our solutions architects to review module
                integrations, custom development timelines, or live product
                demos.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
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
        </section>
      </div>
    </main>
  );
}