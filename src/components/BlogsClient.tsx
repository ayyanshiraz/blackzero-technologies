"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { NormalizedBlogPost } from "../data/blogs";

interface BlogsClientProps {
  initialPosts: NormalizedBlogPost[];
}

const CATEGORIES = [
  "All",
  "AI & LLMs",
  "ERP",
  "CRM",
  "Data & Analytics",
  "Web & 3D",
  "Marketing & SEO",
] as const;

export default function BlogsClient({ initialPosts }: BlogsClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const featuredPost = useMemo(
    () => initialPosts.find((p) => p.featured) || initialPosts[0],
    [initialPosts]
  );

  const filteredPosts = useMemo(() => {
    return initialPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesQuery =
        query === "" ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.seoKeywords.some((tag) => tag.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [initialPosts, selectedCategory, searchQuery]);

  const showFeaturedBanner =
    selectedCategory === "All" && searchQuery.trim() === "" && Boolean(featuredPost);

  const gridPosts = useMemo(() => {
    if (showFeaturedBanner && featuredPost) {
      return filteredPosts.filter((p) => p.id !== featuredPost.id);
    }
    return filteredPosts;
  }, [filteredPosts, showFeaturedBanner, featuredPost]);

  return (
    <main className="blogs-font relative min-h-screen bg-white text-[#161513]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@300;400;600;700&display=swap");

        .blogs-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }
      `}</style>

      {/* HERO BANNER WITH BACKGROUND IMAGE & CENTER-ALIGNED CONTENT */}
      <section className="relative -mt-32 overflow-hidden border-b border-[#e0e0e0] bg-[#14213D] px-6 pt-40 pb-20 sm:-mt-32 sm:pt-48 sm:pb-24 lg:px-12">
        {/* Background Image */}
        <img
          src="/erp.jfif"
          alt="Enterprise Systems and AI Architecture"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />

        {/* Navy Gradient Overlay for Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#14213D]/85 via-[#14213D]/75 to-[#001845]/95"
        />

        <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B5B]/60 bg-[#14213D]/85 px-4 py-1.5 shadow-sm backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#FF6B5B]" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6B5B]">
              JOURNAL & ENGINEERING
            </span>
          </div>

          <h1 className="mt-6 max-w-[820px] text-[38px] font-normal leading-[1.1] tracking-[-0.02em] text-white drop-shadow-[0_2px_16px_rgba(20,33,61,0.85)] sm:text-[52px] xl:text-[60px]">
            Insights on Enterprise Systems & AI Architecture
          </h1>

          <p className="mt-5 max-w-[660px] text-[18px] font-normal leading-[1.65] text-[#F4EDE0] drop-shadow-[0_1px_10px_rgba(20,33,61,0.85)] sm:text-[19px]">
            Deep dives into ERP automation, revenue pipeline engineering,
            continuous AI compliance auditing, and calibrated optical diagnostics.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT CONTAINER */}
      <div className="mx-auto max-w-[1240px] px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
        {/* FILTER & SEARCH BAR PLACED AFTER HERO SECTION */}
        <div className="mb-14 flex flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-[#001845] p-4 shadow-[0_18px_40px_rgba(0,12,36,0.18)] lg:flex-row lg:items-center">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-semibold transition-all duration-200 ${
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

          {/* Search Input */}
          <div className="relative w-full lg:w-[320px]">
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
              placeholder="Search articles, modules, topics..."
              className="w-full rounded-xl border border-white/15 bg-white/10 py-2.5 pr-4 pl-10 text-[14px] text-white placeholder-white/55 outline-none transition-colors focus:border-[#FF6B5B]"
            />
          </div>
        </div>

        {/* FEATURED ARTICLE CARD */}
        {showFeaturedBanner && featuredPost && (
          <section className="mb-16 overflow-hidden rounded-[20px] border border-[#e5e5e5] bg-[#f8f8f8] shadow-[0_12px_36px_rgba(0,0,0,0.05)]">
            <div className="grid grid-cols-1 items-center lg:grid-cols-12">
              <div className="relative aspect-[1200/630] w-full overflow-hidden bg-[#001845] lg:col-span-6">
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.imgAltText || featuredPost.title}
                  className="h-full w-full object-contain transition-transform duration-700 hover:scale-105"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#001845]/90 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF6B5B] backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B5B]" />
                  FEATURED BRIEF
                </span>
              </div>

              <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 lg:p-14">
                <div className="flex flex-wrap items-center gap-3 text-[13px] font-semibold">
                  <span className="rounded-full bg-[#FF6B5B]/12 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#FF6B5B]">
                    {featuredPost.category}
                  </span>
                  <span className="text-[#6f6f6f]">{featuredPost.publishedAt}</span>
                  <span className="text-[#6f6f6f]">•</span>
                  <span className="text-[#6f6f6f]">{featuredPost.readTime}</span>
                </div>

                <h2 className="mt-4 text-[28px] font-light leading-[1.18] tracking-[-0.015em] text-[#161513] sm:text-[36px]">
                  <Link
                    href={`/blogs/${featuredPost.slug}`}
                    className="transition-colors hover:text-[#FF6B5B]"
                  >
                    {featuredPost.title}
                  </Link>
                </h2>

                <p className="mt-4 text-[15.5px] leading-[1.68] text-[#3a3a3a]">
                  {featuredPost.excerpt}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e5e5] pt-6">
                  <div>
                    <div className="text-[14.5px] font-bold text-[#001845]">
                      {featuredPost.author.name}
                    </div>
                    <div className="text-[12.5px] text-[#6f6f6f]">
                      {featuredPost.author.role}
                    </div>
                  </div>

                  <Link
                    href={`/blogs/${featuredPost.slug}`}
                    className="group/feat relative inline-flex items-center gap-2 overflow-hidden rounded-[6px] bg-[#001845] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(0,24,69,0.2)] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -translate-x-full bg-[#FF6B5B] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/feat:translate-x-0"
                    />
                    <span className="relative z-10">Read article</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      className="relative z-10 transition-transform duration-300 group-hover/feat:translate-x-1"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SECTION HEADING */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-1 w-10 rounded-full bg-[#FF6858]" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6858]">
                LATEST PUBLICATIONS
              </span>
            </div>
            <h2 className="mt-2.5 text-[30px] font-light leading-[1.16] tracking-[-0.015em] text-[#161513] sm:text-[38px]">
              {selectedCategory === "All"
                ? "All Engineering & Product Articles"
                : `${selectedCategory} Insights`}
            </h2>
          </div>

          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6f6f6f]">
            Showing {filteredPosts.length}{" "}
            {filteredPosts.length === 1 ? "article" : "articles"}
          </p>
        </div>

        {/* BLOG CARDS GRID */}
        {gridPosts.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {gridPosts.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col overflow-hidden rounded-[18px] border border-[#e5e5e5] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#001845]/30 hover:shadow-[0_18px_40px_rgba(0,24,69,0.1)]"
              >
                {/* Cover Image */}
                <Link
                  href={`/blogs/${post.slug}`}
                  className="relative block aspect-[1200/630] w-full overflow-hidden bg-[#001845]"
                >
                  <img
                    src={post.coverImage}
                    alt={post.imgAltText || post.title}
                    className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#001845]/90 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    {post.category}
                  </span>
                </Link>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-2.5 text-[12.5px] font-medium text-[#6f6f6f]">
                    <span>{post.publishedAt}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="mt-3 text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#001845] transition-colors group-hover:text-[#FF6B5B]">
                    <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                  </h3>

                  <p className="mt-3 flex-1 text-[14.5px] leading-[1.65] text-[#3a3a3a]">
                    {post.excerpt}
                  </p>

                  {/* Card Footer */}
                  <div className="mt-6 flex items-center justify-between border-t border-[#eeeeee] pt-4">
                    <div>
                      <div className="text-[13.5px] font-bold text-[#161513]">
                        {post.author.name}
                      </div>
                      <div className="text-[11.5px] text-[#6f6f6f]">
                        {post.author.role}
                      </div>
                    </div>

                    <Link
                      href={`/blogs/${post.slug}`}
                      aria-label={`Read ${post.title}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#001845] text-white transition-colors duration-200 group-hover:bg-[#FF6B5B]"
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          !showFeaturedBanner && (
            <div className="rounded-[18px] border border-[#e5e5e5] bg-[#f8f8f8] px-6 py-16 text-center">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FF6B5B]">
                NO MATCHING ARTICLES
              </p>
              <h3 className="mt-2 text-[24px] font-light text-[#161513]">
                No posts matched your current filter or search term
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
          )
        )}
      </div>
    </main>
  );
}