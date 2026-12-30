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
    <main className="blogs-font relative min-h-screen bg-[#F5F2ED] text-[#0B0A08]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Source+Sans+3:wght@200;300;400;600;700&display=swap");

        .blogs-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .blogs-heading-font {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          text-shadow: 3px 3px 0px rgba(167, 93, 32, 0.14);
        }

        .blogs-hero-grid {
          background-color: #2A1A10;
          background-image:
            radial-gradient(circle at 92% 78%, rgba(231, 161, 109, 0.22) 0%, rgba(167, 93, 32, 0.14) 28%, rgba(42, 26, 16, 0) 58%),
            linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 100% 100%, 72px 72px, 72px 72px;
        }
      `}</style>

      {/* HERO BANNER WITH HOMEPAGE GRID & CENTER-ALIGNED CONTENT */}
      <section className="blogs-hero-grid relative -mt-32 overflow-hidden border-b border-[#F0D4BB] px-4 pt-32 pb-10 sm:-mt-32 sm:px-6 sm:pt-36 sm:pb-14 lg:px-12">
        <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-center text-center">
          <h1 className="blogs-heading-font max-w-[920px] text-[32px] leading-[1.1] tracking-[-0.02em] text-white sm:text-[60px] xl:text-[72px]">
            Insights on Enterprise Systems & AI Architecture
          </h1>

          <p className="mt-4 max-w-[740px] text-[16px] font-normal leading-[1.6] text-[#F5F2ED]/85 sm:mt-5 sm:text-[22px] sm:leading-[1.65]">
            Deep dives into ERP automation, revenue pipeline engineering,
            continuous AI compliance auditing, and calibrated optical diagnostics.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT CONTAINER */}
      <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-10 sm:py-20 lg:px-12">
        {/* FILTER & SEARCH BAR PLACED AFTER HERO SECTION */}
        <div className="mb-10 flex flex-col justify-between gap-4 rounded-2xl border border-[#F0D4BB]/25 bg-[#2A1A10] p-4 shadow-[0_18px_40px_rgba(42,26,16,0.18)] sm:mb-14 lg:flex-row lg:items-center">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full px-3.5 py-2 text-[13px] font-semibold transition-all duration-200 sm:px-4 sm:text-[13.5px] ${
                    active
                      ? "bg-[#A75D20] text-white shadow-[0_6px_16px_rgba(167,93,32,0.35)]"
                      : "bg-white/8 text-white/85 hover:bg-white/15 hover:text-white active:bg-white/20 active:text-white"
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
              className="w-full rounded-xl border border-white/15 bg-white/10 py-2.5 pr-4 pl-10 text-[14px] text-white placeholder-white/55 outline-none transition-colors focus:border-[#E7A16D]"
            />
          </div>
        </div>

        {/* FEATURED ARTICLE CARD */}
        {showFeaturedBanner && featuredPost && (
          <section className="mb-12 overflow-hidden rounded-[20px] border border-[#F0D4BB] bg-[#FFFFFF] shadow-[0_12px_36px_rgba(11,10,8,0.05)] sm:mb-16">
            <div className="grid grid-cols-1 items-center lg:grid-cols-12">
              <div className="relative aspect-[1200/630] w-full overflow-hidden bg-[#2A1A10] lg:col-span-6">
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.imgAltText || featuredPost.title}
                  className="h-full w-full object-contain transition-transform duration-700 hover:scale-105 active:scale-105"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#2A1A10]/90 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#E7A16D] backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E7A16D]" />
                  FEATURED BRIEF
                </span>
              </div>

              <div className="flex flex-col justify-center p-5 sm:p-12 lg:col-span-6 lg:p-14">
                <div className="flex flex-wrap items-center gap-3 text-[13px] font-semibold">
                  <span className="rounded-full bg-[#E7A16D]/20 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#A75D20]">
                    {featuredPost.category}
                  </span>
                  <span className="text-[#0B0A08]/60">{featuredPost.publishedAt}</span>
                  <span className="text-[#0B0A08]/60">•</span>
                  <span className="text-[#0B0A08]/60">{featuredPost.readTime}</span>
                </div>

                <h2 className="blogs-heading-font mt-4 text-[24px] leading-[1.18] tracking-[-0.015em] text-[#0B0A08] sm:text-[36px]">
                  <Link
                    href={`/blogs/${featuredPost.slug}`}
                    className="transition-colors hover:text-[#A75D20] active:text-[#A75D20]"
                  >
                    {featuredPost.title}
                  </Link>
                </h2>

                <p className="mt-4 text-[15px] leading-[1.68] text-[#0B0A08]/75 sm:text-[15.5px]">
                  {featuredPost.excerpt}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0D4BB] pt-6">
                  <div>
                    <div className="text-[14.5px] font-bold text-[#0B0A08]">
                      {featuredPost.author.name}
                    </div>
                    <div className="text-[12.5px] text-[#0B0A08]/60">
                      {featuredPost.author.role}
                    </div>
                  </div>

                  <Link
                    href={`/blogs/${featuredPost.slug}`}
                    className="group/feat relative inline-flex items-center gap-2 overflow-hidden rounded-[6px] bg-[#A75D20] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(167,93,32,0.24)] transition-transform duration-200 hover:-translate-y-0.5 active:-translate-y-0.5"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -translate-x-full bg-[#E7A16D] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/feat:translate-x-0 group-active/feat:translate-x-0"
                    />
                    <span className="relative z-10">Read article</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      className="relative z-10 transition-transform duration-300 group-hover/feat:translate-x-1 group-active/feat:translate-x-1"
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
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-1 w-10 rounded-full bg-[#A75D20]" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#A75D20]">
                LATEST PUBLICATIONS
              </span>
            </div>
            <h2 className="blogs-heading-font mt-2.5 text-[26px] leading-[1.16] tracking-[-0.015em] text-[#0B0A08] sm:text-[38px]">
              {selectedCategory === "All"
                ? "All Engineering & Product Articles"
                : `${selectedCategory} Insights`}
            </h2>
          </div>

          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0B0A08]/60">
            Showing {filteredPosts.length}{" "}
            {filteredPosts.length === 1 ? "article" : "articles"}
          </p>
        </div>

        {/* BLOG CARDS GRID */}
        {gridPosts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {gridPosts.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col overflow-hidden rounded-[18px] border border-[#F0D4BB] bg-[#FFFFFF] shadow-[0_10px_30px_rgba(11,10,8,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A75D20] hover:shadow-[0_18px_40px_rgba(167,93,32,0.12)] active:-translate-y-1 active:border-[#A75D20] active:shadow-[0_18px_40px_rgba(167,93,32,0.12)]"
              >
                {/* Cover Image */}
                <Link
                  href={`/blogs/${post.slug}`}
                  className="relative block aspect-[1200/630] w-full overflow-hidden bg-[#2A1A10]"
                >
                  <img
                    src={post.coverImage}
                    alt={post.imgAltText || post.title}
                    className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105 group-active:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#2A1A10]/90 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    {post.category}
                  </span>
                </Link>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <div className="flex items-center gap-2.5 text-[12.5px] font-medium text-[#0B0A08]/60">
                    <span>{post.publishedAt}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="blogs-heading-font mt-3 text-[19px] leading-[1.3] tracking-[-0.01em] text-[#0B0A08] transition-colors group-hover:text-[#A75D20] group-active:text-[#A75D20] sm:text-[20px]">
                    <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                  </h3>

                  <p className="mt-3 flex-1 text-[14.5px] leading-[1.65] text-[#0B0A08]/75">
                    {post.excerpt}
                  </p>

                  {/* Card Footer */}
                  <div className="mt-6 flex items-center justify-between border-t border-[#F0D4BB]/70 pt-4">
                    <div>
                      <div className="text-[13.5px] font-bold text-[#0B0A08]">
                        {post.author.name}
                      </div>
                      <div className="text-[11.5px] text-[#0B0A08]/60">
                        {post.author.role}
                      </div>
                    </div>

                    <Link
                      href={`/blogs/${post.slug}`}
                      aria-label={`Read ${post.title}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#A75D20] text-white transition-colors duration-200 group-hover:bg-[#E7A16D] group-active:bg-[#E7A16D]"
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
            <div className="rounded-[18px] border border-[#F0D4BB] bg-[#FFFFFF] px-6 py-16 text-center">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#A75D20]">
                NO MATCHING ARTICLES
              </p>
              <h3 className="blogs-heading-font mt-2 text-[24px] text-[#0B0A08]">
                No posts matched your current filter or search term
              </h3>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-6 cursor-pointer rounded-[6px] bg-[#A75D20] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#E7A16D] active:bg-[#E7A16D]"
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