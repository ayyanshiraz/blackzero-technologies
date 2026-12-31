"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { ProductItem } from "../app/products/page";

interface ProductsClientProps {
  initialProducts: ProductItem[];
}

const PRODUCT_CATEGORIES = [
  "All",
  "Enterprise Platforms",
  "HR Tech",
  "Finance",
  "Marketing",
  "Sales Tools",
  "Education",
] as const;

function ProductIcon({ id }: { id: string }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (id) {
    case "prod-erp":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    case "prod-crm":
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "prod-ai-auditor":
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      );
    case "prod-ai-detector":
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
          <path d="M8 11h6" />
        </svg>
      );
    case "prod-ats":
      return (
        <svg {...props}>
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        </svg>
      );
    case "prod-invoicer":
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      );
    case "prod-seo-auditor":
    case "prod-lead-gen":
      return (
        <svg {...props}>
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case "prod-laplace":
      return (
        <svg {...props}>
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <line x1="8" y1="6" x2="16" y2="6" />
          <line x1="8" y1="12" x2="10" y2="12" />
          <line x1="14" y1="12" x2="16" y2="12" />
          <line x1="8" y1="16" x2="10" y2="16" />
          <line x1="14" y1="16" x2="16" y2="16" />
        </svg>
      );
    case "prod-stocks":
      return (
        <svg {...props}>
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      );
    case "prod-email-finder":
      return (
        <svg {...props}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case "prod-phone-finder":
    default:
      return (
        <svg {...props}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
  }
}

/* UNIQUE MINI LIVE VISUAL SCHEMATIC FOR WIDE FLAGSHIP BENTO CARDS */
function FlagshipVisual({ id }: { id: string }) {
  if (id === "prod-erp") {
    return (
      <div className="relative hidden w-48 shrink-0 flex-col justify-between rounded-xl border border-white/12 bg-white/[0.04] p-3.5 sm:flex">
        <div className="flex items-center justify-between text-[10px] font-mono text-white/60">
          <span>SYNC ENGINE</span>
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E7A16D]" />
        </div>
        <div className="my-3 flex items-end gap-1.5 h-16">
          {[42, 68, 54, 88, 76, 95].map((h, i) => (
            <span
              key={i}
              style={{
                height: `${h}%`,
                animationDelay: `${i * 120}ms`,
              }}
              className="prod-bar-pulse flex-1 rounded-t bg-gradient-to-t from-[#A75D20]/60 to-[#E7A16D]"
            />
          ))}
        </div>
        <div className="flex justify-between font-mono text-[9.5px] text-white/55">
          <span>16 SUITES</span>
          <span className="text-[#E7A16D]">LIVE DB</span>
        </div>
      </div>
    );
  }

  if (id === "prod-ai-detector") {
    return (
      <div className="relative hidden w-48 shrink-0 flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-white/[0.04] p-3.5 sm:flex">
        <div className="flex items-center justify-between text-[10px] font-mono text-white/60">
          <span>SYNTAX SCAN</span>
          <span className="text-[#E7A16D]">ACTIVE</span>
        </div>
        <div className="relative my-3 space-y-2 py-1">
          <div className="h-2 w-full rounded bg-white/15" />
          <div className="h-2 w-4/5 rounded bg-[#E7A16D]/55" />
          <div className="h-2 w-11/12 rounded bg-white/15" />
          <div className="h-2 w-3/5 rounded bg-[#F0D4BB]/55" />
          <div className="prod-scan-line pointer-events-none absolute inset-x-0 h-[2px] bg-[#E7A16D] shadow-[0_0_10px_#E7A16D]" />
        </div>
        <div className="flex justify-between font-mono text-[9.5px] text-white/55">
          <span>ZERO RETENTION</span>
          <span className="text-white/90">ISOLATED</span>
        </div>
      </div>
    );
  }

  if (id === "prod-ats") {
    return (
      <div className="relative hidden w-48 shrink-0 flex-col justify-between rounded-xl border border-white/12 bg-white/[0.04] p-3.5 sm:flex">
        <div className="flex items-center justify-between text-[10px] font-mono text-white/60">
          <span>HIRING FUNNEL</span>
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E7A16D]" />
        </div>
        <div className="my-3 space-y-2">
          <div className="h-2 w-full rounded-full bg-white/15">
            <div className="h-2 w-[92%] rounded-full bg-[#F0D4BB]" />
          </div>
          <div className="h-2 w-full rounded-full bg-white/15">
            <div className="h-2 w-[68%] rounded-full bg-[#E7A16D]" />
          </div>
          <div className="h-2 w-full rounded-full bg-white/15">
            <div className="h-2 w-[45%] rounded-full bg-[#A75D20]" />
          </div>
          <div className="h-2 w-full rounded-full bg-white/15">
            <div className="h-2 w-[26%] rounded-full bg-[#E7A16D]/80" />
          </div>
        </div>
        <div className="flex justify-between font-mono text-[9.5px] text-white/55">
          <span>4 STAGES</span>
          <span className="text-[#E7A16D]">RBAC READY</span>
        </div>
      </div>
    );
  }

  if (id === "prod-lead-gen") {
    return (
      <div className="relative hidden w-48 shrink-0 flex-col justify-between rounded-xl border border-white/12 bg-white/[0.04] p-3.5 sm:flex">
        <div className="flex items-center justify-between text-[10px] font-mono text-white/60">
          <span>LEAD RADAR</span>
          <span className="text-[#E7A16D]">FILTERING</span>
        </div>
        <div className="my-3 flex items-center justify-center">
          <svg
            width="100%"
            height="64"
            viewBox="0 0 160 64"
            fill="none"
            className="overflow-visible"
          >
            <path
              d="M8 52 L38 40 L68 44 L98 22 L128 26 L152 10"
              stroke="#E7A16D"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="38" cy="40" r="3" fill="#FFFFFF" />
            <circle cx="68" cy="44" r="3" fill="#FFFFFF" />
            <circle cx="98" cy="22" r="3.5" fill="#E7A16D" />
            <circle cx="152" cy="10" r="4" fill="#F0D4BB" />
          </svg>
        </div>
        <div className="flex justify-between font-mono text-[9.5px] text-white/55">
          <span>DEDUPLICATED</span>
          <span className="text-[#E7A16D]">CSV READY</span>
        </div>
      </div>
    );
  }

  if (id === "prod-laplace") {
    return (
      <div className="relative hidden w-48 shrink-0 flex-col justify-between rounded-xl border border-white/12 bg-white/[0.04] p-3.5 sm:flex">
        <div className="flex items-center justify-between text-[10px] font-mono text-white/60">
          <span>S-DOMAIN</span>
          <span className="text-[#E7A16D]">SOLVED</span>
        </div>
        <div className="my-3 flex items-center justify-center">
          <svg
            width="100%"
            height="64"
            viewBox="0 0 160 64"
            fill="none"
          >
            <line
              x1="6"
              y1="32"
              x2="154"
              y2="32"
              stroke="rgba(255,255,255,0.2)"
              strokeDasharray="3 3"
            />
            <path
              d="M6 32 C 20 2, 34 2, 46 32 C 58 58, 72 58, 84 32 C 96 14, 110 14, 122 32 C 134 44, 144 42, 154 32"
              stroke="#E7A16D"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="flex justify-between font-mono text-[9.5px] text-white/55">
          <span>L&#123;f(t)&#125;</span>
          <span className="text-white/90">STEP MODE</span>
        </div>
      </div>
    );
  }

  if (id === "prod-phone-finder") {
    return (
      <div className="relative hidden w-48 shrink-0 flex-col justify-between rounded-xl border border-white/12 bg-white/[0.04] p-3.5 sm:flex">
        <div className="flex items-center justify-between text-[10px] font-mono text-white/60">
          <span>DIAL LOOKUP</span>
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E7A16D]" />
        </div>
        <div className="my-3 space-y-2 py-1 font-mono text-[10.5px]">
          <div className="flex items-center justify-between rounded bg-white/10 px-2 py-1 text-white/85">
            <span>+1 (415) •••</span>
            <span className="text-[#F0D4BB]">OK</span>
          </div>
          <div className="flex items-center justify-between rounded bg-white/10 px-2 py-1 text-white/85">
            <span>+44 20 ••••</span>
            <span className="text-[#F0D4BB]">OK</span>
          </div>
          <div className="flex items-center justify-between rounded bg-white/10 px-2 py-1 text-white/85">
            <span>+92 324 •••</span>
            <span className="text-[#E7A16D]">E.164</span>
          </div>
        </div>
        <div className="flex justify-between font-mono text-[9.5px] text-white/55">
          <span>ENRICHED</span>
          <span className="text-white/90">EXPORT</span>
        </div>
      </div>
    );
  }

  return null;
}

function FlagshipBentoCard({
  product,
  index,
  isWide,
  onPreview,
}: {
  product: ProductItem;
  index: number;
  isWide: boolean;
  onPreview: (p: ProductItem) => void;
}) {
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [hovering, setHovering] = useState(false);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      style={{ animationDelay: `${index * 80}ms` }}
      className={`prod-card-enter group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#F0D4BB]/20 bg-[#2A1A10] p-6 text-white shadow-[0_20px_50px_rgba(42,26,16,0.2)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E7A16D]/80 hover:shadow-[0_30px_64px_rgba(42,26,16,0.3)] active:-translate-y-1 active:border-[#E7A16D]/80 active:shadow-[0_30px_64px_rgba(42,26,16,0.3)] sm:p-7 ${
        isWide ? "md:col-span-2" : "md:col-span-1"
      }`}
    >
      {/* CURSOR SPOTLIGHT */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(420px circle at ${coords.x}% ${coords.y}%, rgba(231, 161, 109, 0.22), transparent 62%)`,
          opacity: hovering ? 1 : 0,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      {/* AMBIENT INDEX WATERMARK */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -bottom-6 font-mono text-[108px] font-black leading-none text-white/[0.03] transition-transform duration-500 group-hover:scale-110 group-hover:text-[#E7A16D]/[0.08] group-active:scale-110 group-active:text-[#E7A16D]/[0.08]"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative z-10 flex h-full flex-col justify-between gap-6">
        <div className="flex items-start justify-between gap-5">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#E7A16D] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 group-active:scale-110 group-active:rotate-6">
                <ProductIcon id={product.id} />
              </span>
              <span className="rounded-full border border-[#E7A16D]/40 bg-[#E7A16D]/15 px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#E7A16D] uppercase">
                {product.code}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold tracking-wider text-[#F0D4BB] uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E7A16D] opacity-65" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E7A16D]" />
                </span>
                {product.status}
              </span>
            </div>

            <h3 className="products-heading-font mt-5 text-[24px] leading-[1.2] text-white transition-colors group-hover:text-[#E7A16D] group-active:text-[#E7A16D] sm:text-[26px]">
              {product.name}
            </h3>

            <p className="mt-2.5 max-w-[520px] text-[15px] leading-[1.62] text-[#F5F2ED]/80">
              {product.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {product.highlights.map((feat) => (
                <span
                  key={feat}
                  className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-[12px] font-medium text-[#F0D4BB]"
                >
                  {feat}
                </span>
              ))}
            </div>
          </div>

          {isWide && <FlagshipVisual id={product.id} />}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-4">
          <div className="flex items-center gap-2.5">
            <Link
              href={product.quoteHref}
              className="rounded-full bg-[#A75D20] px-5 py-2 text-[13px] font-bold text-white shadow-[0_8px_20px_rgba(167,93,32,0.3)] transition-all hover:scale-[1.03] hover:bg-[#E7A16D] active:scale-[1.03] active:bg-[#E7A16D]"
            >
              Get a Quote
            </Link>
            <button
              type="button"
              onClick={() => onPreview(product)}
              className="cursor-pointer rounded-full border border-white/20 bg-white/8 px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:border-[#E7A16D]/60 hover:bg-white/15 active:border-[#E7A16D]/60 active:bg-white/15"
            >
              Quick Preview
            </button>
          </div>

          <Link
            href={product.detailsHref}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/90 transition-colors hover:text-[#E7A16D] active:text-[#E7A16D]"
          >
            <span>Explore Platform</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              className="transition-transform duration-200 group-hover:translate-x-1 group-active:translate-x-1"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ProductsClient({
  initialProducts,
}: ProductsClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [previewProduct, setPreviewProduct] = useState<ProductItem | null>(
    null
  );
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    function handleScroll() {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight <= 0 ? 0 : Math.min(100, (window.scrollY / docHeight) * 100)
      );
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: initialProducts.length };
    initialProducts.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, [initialProducts]);

  const filteredProducts = useMemo(() => {
    return initialProducts.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesQuery =
        query === "" ||
        item.name.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [initialProducts, selectedCategory, searchQuery]);

  const flagshipProducts = useMemo(
    () => filteredProducts.filter((item) => item.featured),
    [filteredProducts]
  );

  const toolProducts = useMemo(
    () => filteredProducts.filter((item) => !item.featured),
    [filteredProducts]
  );

  const tickerItems = useMemo(
    () => [...initialProducts, ...initialProducts],
    [initialProducts]
  );

  return (
    <main className="products-font relative min-h-screen bg-[#F5F2ED] text-[#0B0A08]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Source+Sans+3:wght@300;400;600;700&display=swap");

        .products-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .products-heading-font {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          text-shadow: 3px 3px 0px rgba(167, 93, 32, 0.14);
        }

        .products-hero-grid {
          background-color: #2A1A10;
          background-image:
            radial-gradient(circle at 92% 78%, rgba(231, 161, 109, 0.22) 0%, rgba(167, 93, 32, 0.14) 28%, rgba(42, 26, 16, 0) 58%),
            linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 100% 100%, 72px 72px, 72px 72px;
        }

        .products-cta-surface {
          background-color: #2A1A10;
          background-image: radial-gradient(circle at 92% 78%, rgba(231, 161, 109, 0.22) 0%, rgba(167, 93, 32, 0.14) 28%, rgba(42, 26, 16, 0) 58%);
        }

        @keyframes prodMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .prod-marquee-track {
          animation: prodMarquee 34s linear infinite;
        }
        .prod-marquee-wrap:hover .prod-marquee-track {
          animation-play-state: paused;
        }

        @keyframes prodCardEnter {
          0% { opacity: 0; transform: translateY(18px) scale(0.985); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .prod-card-enter {
          animation: prodCardEnter 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes prodBarPulse {
          0%, 100% { transform: scaleY(0.82); opacity: 0.75; }
          50% { transform: scaleY(1); opacity: 1; }
        }
        .prod-bar-pulse {
          transform-origin: bottom;
          animation: prodBarPulse 2.4s ease-in-out infinite;
        }

        @keyframes prodScanLine {
          0% { top: 6%; }
          50% { top: 90%; }
          100% { top: 6%; }
        }
        .prod-scan-line {
          animation: prodScanLine 2.8s ease-in-out infinite;
        }

        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* TOP LASER SCROLL PROGRESS BAR */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px]"
      >
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-[#A75D20] via-[#E7A16D] to-[#E7A16D] shadow-[0_0_12px_rgba(231,161,109,0.8)] transition-[width] duration-75"
        />
      </div>

      {/* HERO BANNER */}
      <section className="products-hero-grid relative -mt-32 overflow-hidden border-b border-[#F0D4BB] px-6 pt-36 pb-20 sm:-mt-32 sm:pt-40 sm:pb-24 lg:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E7A16D]/16 blur-[120px]"
        />

        <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-center text-center">
          <h1 className="products-heading-font mt-6 max-w-none text-[36px] leading-[1.1] tracking-[-0.025em] text-[#FFFFFF] sm:whitespace-nowrap sm:text-[64px] xl:text-[74px]">
            Engineered to Run{" "}
            <span className="text-[#E7A16D]">Every Layer</span>
          </h1>

          <p className="mt-4 max-w-[740px] text-[17px] leading-[1.6] text-[#F5F2ED]/85 sm:text-[22px] sm:leading-[1.65]">
            Explore our flagship enterprise platforms ERP, CRM, AI Auditor, and
            AI Content Detector plus specialized tools built for HR, finance,
            marketing, sales, and education.
          </p>

          {/* INLINE SEARCH COMMAND BAR */}
          <div className="mt-8 w-full max-w-[680px]">
            <div className="flex items-center rounded-2xl border border-[#F0D4BB]/30 bg-white/10 p-2 backdrop-blur-md transition-all focus-within:border-[#E7A16D] focus-within:bg-[#FFFFFF]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A75D20] text-white">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.6-3.6" />
                </svg>
              </div>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by product name, code (BZ-ERP-01), or category..."
                className="w-full bg-transparent px-4 py-2 text-[15px] text-white placeholder-white/65 outline-none focus:text-[#0B0A08] focus:placeholder-[#0B0A08]/45"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mr-1 shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold text-white/80 hover:text-[#E7A16D] active:text-[#E7A16D]"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* KINETIC PRODUCT TICKER */}
      <div className="prod-marquee-wrap relative z-20 -mt-6 overflow-hidden border-y border-[#F0D4BB]/25 bg-[#A75D20] py-3 text-white shadow-[0_12px_28px_rgba(42,26,16,0.18)]">
        <div className="prod-marquee-track flex w-max items-center gap-8">
          {tickerItems.map((item, i) => (
            <button
              key={`${item.id}-${i}`}
              type="button"
              onClick={() => setPreviewProduct(item)}
              className="flex shrink-0 cursor-pointer items-center gap-2.5 text-[16px] font-semibold tracking-wide text-white/90 transition-colors hover:text-[#F0D4BB] active:text-[#F0D4BB]"
            >
              <span className="font-mono text-[13.5px] text-[#F0D4BB]">
                {item.code}
              </span>
              <span>{item.name}</span>
              <span className="h-1 w-1 rounded-full bg-white/40" />
            </button>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-[1320px] px-6 py-12 sm:px-10 sm:py-16 lg:px-12">
        {/* MAGNETIC CATEGORY DOCK */}
        <div className="no-scrollbar mb-10 flex items-center gap-2 overflow-x-auto pb-2">
          {PRODUCT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[13.5px] font-semibold transition-all duration-200 ${
                  active
                    ? "border-[#2A1A10] bg-[#2A1A10] text-white shadow-[0_8px_20px_rgba(42,26,16,0.2)]"
                    : "border-[#F0D4BB] bg-[#FFFFFF] text-[#0B0A08]/80 hover:border-[#E7A16D] hover:text-[#0B0A08] active:border-[#E7A16D] active:text-[#0B0A08]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[10.5px] font-bold ${
                    active
                      ? "bg-[#E7A16D] text-white"
                      : "bg-[#F5F2ED] text-[#A75D20]"
                  }`}
                >
                  {categoryCounts[category] || 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* PRODUCT SECTIONS */}
        <div className="space-y-16" key={`${selectedCategory}-${searchQuery}`}>
          {filteredProducts.length > 0 ? (
            <>
              {flagshipProducts.length > 0 && (
                <section>
                  <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#F0D4BB] pb-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="h-[2px] w-7 bg-[#E7A16D]" />
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#A75D20]">
                          Core Suite
                        </span>
                      </div>
                      <h2 className="products-heading-font mt-2 text-[28px] text-[#0B0A08] sm:text-[34px]">
                        Flagship Enterprise Platforms
                      </h2>
                    </div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0B0A08]/60">
                      {flagshipProducts.length} platforms
                    </span>
                  </div>

                  {/* ASYMMETRIC 3-COLUMN BENTO GRID */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {flagshipProducts.map((product, idx) => (
                      <FlagshipBentoCard
                        key={product.id}
                        product={product}
                        index={idx}
                        isWide={idx === 0 || idx === 3}
                        onPreview={setPreviewProduct}
                      />
                    ))}
                  </div>
                </section>
              )}

              {toolProducts.length > 0 && (
                <section>
                  <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#F0D4BB] pb-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="h-[2px] w-7 bg-[#E7A16D]" />
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#A75D20]">
                          Specialized Software
                        </span>
                      </div>
                      <h2 className="products-heading-font mt-2 text-[28px] text-[#0B0A08] sm:text-[34px]">
                        {selectedCategory === "All"
                          ? "Business Tools & AI Utilities"
                          : `${selectedCategory} Products`}
                      </h2>
                    </div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0B0A08]/60">
                      {toolProducts.length}{" "}
                      {toolProducts.length === 1 ? "product" : "products"}
                    </span>
                  </div>

                  {/* SAME ASYMMETRIC 3-COLUMN BENTO GRID AS FLAGSHIP CARDS */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {toolProducts.map((product, idx) => (
                      <FlagshipBentoCard
                        key={product.id}
                        product={product}
                        index={idx}
                        isWide={idx % 4 === 0 || idx % 4 === 3}
                        onPreview={setPreviewProduct}
                      />
                    ))}
                  </div>
                </section>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-[#F0D4BB] bg-[#FFFFFF] px-6 py-16 text-center shadow-sm">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E7A16D]">
                No Matching Products
              </p>
              <h3 className="products-heading-font mt-2 text-[24px] text-[#0B0A08]">
                No products matched your current filter or search term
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

        {/* BOTTOM CTA */}
        <section className="products-cta-surface relative mt-20 overflow-hidden rounded-3xl border border-[#F0D4BB]/25 p-8 text-white shadow-[0_24px_60px_rgba(42,26,16,0.2)] sm:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-[340px] w-[340px] rounded-full bg-[#E7A16D]/20 blur-[100px]"
          />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-[620px]">
              <h2 className="products-heading-font mt-3 text-[28px] leading-[1.2] text-white sm:text-[36px]">
                Need a custom deployment or dedicated product demo?
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.68] text-[#F5F2ED]/80">
                Talk directly with our team to explore licensing, integrations,
                or bespoke software tailored to your workflows.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="rounded-full border border-[#F0D4BB] bg-[#FFFFFF] px-7 py-3.5 text-[14.5px] font-semibold text-[#0B0A08] shadow-[0_4px_14px_rgba(11,10,8,0.05)] transition-all hover:-translate-y-0.5 hover:border-[#A75D20] active:-translate-y-0.5 active:border-[#A75D20]"
              >
                Contact us
              </Link>
              <Link
                href="/schedule-a-demo"
                className="rounded-full bg-[#A75D20] px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_10px_24px_rgba(167,93,32,0.35)] transition-all hover:scale-[1.03] hover:bg-[#E7A16D] active:scale-[1.03] active:bg-[#E7A16D]"
              >
                Schedule a demo
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* SLIDE-OVER QUICK PREVIEW DRAWER */}
      {previewProduct && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#2A1A10]/60 backdrop-blur-sm"
          onClick={() => setPreviewProduct(null)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-[460px] flex-col justify-between bg-[#2A1A10] p-7 text-white shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/12 pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#E7A16D]">
                    <ProductIcon id={previewProduct.id} />
                  </span>
                  <div>
                    <div className="font-mono text-[10.5px] font-bold tracking-wider text-[#E7A16D]">
                      {previewProduct.code}
                    </div>
                    <div className="text-[12px] text-[#F5F2ED]/75">
                      {previewProduct.category}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewProduct(null)}
                  className="cursor-pointer rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white/80 hover:border-[#E7A16D] hover:text-[#E7A16D] active:border-[#E7A16D] active:text-[#E7A16D]"
                >
                  Close ✕
                </button>
              </div>

              <h3 className="products-heading-font mt-6 text-[26px] leading-[1.2] text-white">
                {previewProduct.name}
              </h3>
              <p className="mt-1.5 text-[14px] font-semibold text-[#E7A16D]">
                {previewProduct.tagline}
              </p>

              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#F5F2ED]/85">
                {previewProduct.description}
              </p>

              <div className="mt-6 rounded-2xl border border-white/12 bg-white/[0.05] p-5">
                <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/60">
                  Key Capabilities
                </div>
                <ul className="mt-3 space-y-2.5 text-[14px] text-[#F5F2ED]/90">
                  {previewProduct.highlights.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#E7A16D]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/12 pt-5">
              <Link
                href={previewProduct.detailsHref}
                className="flex w-full items-center justify-center rounded-full bg-[#A75D20] px-6 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#E7A16D] active:bg-[#E7A16D]"
              >
                Open Full Product Page →
              </Link>
              <Link
                href={previewProduct.quoteHref}
                className="flex w-full items-center justify-center rounded-full border border-[#F0D4BB] bg-[#FFFFFF] px-6 py-3 text-[14px] font-semibold text-[#0B0A08] transition-colors hover:border-[#A75D20] active:border-[#A75D20]"
              >
                Request Custom Quote
              </Link>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}